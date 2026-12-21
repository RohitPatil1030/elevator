import nodemailer from "nodemailer";
import indiaStatesDistricts from "../../../lib/india-states-districts.json";

export const runtime = "nodejs";

const serviceLabels: Record<string, string> = {
  installation: "New elevator installation",
  maintenance_amc: "Maintenance / AMC",
  repair: "Repair or breakdown",
  safety_modernisation: "Safety upgrade / modernisation",
  other: "Other enquiry",
};

const buildingLabels: Record<string, string> = {
  residential: "Residential",
  commercial: "Commercial / office",
  industrial: "Industrial",
  other: "Other",
};

const districtsByState = new Map(
  indiaStatesDistricts.map(({ state, districts }) => [state, new Set(districts)]),
);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readTrimmedString(value: unknown, minLength: number, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length >= minLength && trimmed.length <= maxLength ? trimmed : null;
}

function isEmail(value: string): boolean {
  return value.length <= 254 && /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) {
    return jsonResponse({ error: "This enquiry request could not be verified." }, 403);
  }
  try {
    if (new URL(origin).origin !== new URL(request.url).origin) {
      return jsonResponse({ error: "This enquiry request could not be verified." }, 403);
    }
  } catch {
    return jsonResponse({ error: "This enquiry request could not be verified." }, 403);
  }

  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return jsonResponse({ error: "The enquiry request format is not supported." }, 415);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "Please check the enquiry details and try again." }, 400);
  }
  if (!isRecord(payload)) {
    return jsonResponse({ error: "Please check the enquiry details and try again." }, 400);
  }

  const name = readTrimmedString(payload.name, 2, 100);
  const email = readTrimmedString(payload.email, 5, 254);
  const phone = readTrimmedString(payload.phone, 7, 30);
  const message = readTrimmedString(payload.message, 10, 2000);
  const serviceType = typeof payload.serviceType === "string" ? payload.serviceType : "";
  const buildingType = typeof payload.buildingType === "string" ? payload.buildingType : "";
  const state = readTrimmedString(payload.state ?? "", 0, 100);
  const district = readTrimmedString(payload.district ?? "", 0, 100);
  const street = readTrimmedString(payload.street ?? "", 0, 150);
  const area = readTrimmedString(payload.area ?? "", 0, 120);
  const postalCode = readTrimmedString(payload.postalCode ?? "", 0, 6);
  const landmark = readTrimmedString(payload.landmark ?? "", 0, 120);
  const website = typeof payload.website === "string" ? payload.website.trim() : "";

  if (website) {
    return jsonResponse({ error: "Please check the enquiry details and try again." }, 400);
  }
  if (
    !name ||
    !email ||
    !isEmail(email) ||
    !phone ||
    !message ||
    !Object.prototype.hasOwnProperty.call(serviceLabels, serviceType) ||
    !Object.prototype.hasOwnProperty.call(buildingLabels, buildingType)
  ) {
    return jsonResponse({ error: "Please complete all required enquiry fields with valid details." }, 400);
  }

  const validAddress =
    state !== null &&
    district !== null &&
    street !== null &&
    area !== null &&
    postalCode !== null &&
    landmark !== null &&
    ((state === "" && district === "") ||
      (state !== "" && district !== "" && districtsByState.get(state)?.has(district) === true)) &&
    (postalCode === "" || /^\d{6}$/.test(postalCode));
  if (!validAddress) {
    return jsonResponse({ error: "Please check the address details and try again." }, 400);
  }

  const service = serviceLabels[serviceType];
  const building = buildingLabels[buildingType];
  const to = process.env.INQUIRY_TO_EMAIL;
  const text = [
    "A new customer service enquiry was submitted.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Service: ${service}`,
    `Building type: ${building}`,
    "Building address:",
    `State / Union territory: ${state || "Not provided"}`,
    `District: ${district || "Not provided"}`,
    `Street / road: ${street || "Not provided"}`,
    `Area / locality: ${area || "Not provided"}`,
    `PIN code: ${postalCode || "Not provided"}`,
    `Landmark: ${landmark || "Not provided"}`,
    "",
    "Requirement:",
    message,
  ].join("\n");
  const html = [
    "<h2>New customer service enquiry</h2>",
    `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
    `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
    `<p><strong>Service:</strong> ${escapeHtml(service)}</p>`,
    `<p><strong>Building type:</strong> ${escapeHtml(building)}</p>`,
    "<h3>Building address</h3>",
    `<p><strong>State / Union territory:</strong> ${escapeHtml(state || "Not provided")}</p>`,
    `<p><strong>District:</strong> ${escapeHtml(district || "Not provided")}</p>`,
    `<p><strong>Street / road:</strong> ${escapeHtml(street || "Not provided")}</p>`,
    `<p><strong>Area / locality:</strong> ${escapeHtml(area || "Not provided")}</p>`,
    `<p><strong>PIN code:</strong> ${escapeHtml(postalCode || "Not provided")}</p>`,
    `<p><strong>Landmark:</strong> ${escapeHtml(landmark || "Not provided")}</p>`,
    `<p><strong>Requirement:</strong><br>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
  ].join("");

  const gmailAddress = process.env.INQUIRY_GMAIL_ADDRESS;
  const gmailAppPassword = process.env.INQUIRY_GMAIL_APP_PASSWORD;
  const hasLocalGmailConfig =
    Object.prototype.hasOwnProperty.call(process.env, "INQUIRY_GMAIL_ADDRESS") ||
    Object.prototype.hasOwnProperty.call(process.env, "INQUIRY_GMAIL_APP_PASSWORD");
  if (process.env.NODE_ENV === "development" && hasLocalGmailConfig) {
    const appPassword = gmailAppPassword?.replace(/\s/g, "");
    const missingGmailConfig = [
      !gmailAddress || !isEmail(gmailAddress) ? "INQUIRY_GMAIL_ADDRESS" : "",
      !appPassword ? "INQUIRY_GMAIL_APP_PASSWORD" : "",
      !to || !isEmail(to) ? "INQUIRY_TO_EMAIL" : "",
    ].filter(Boolean);
    if (missingGmailConfig.length > 0) {
      return jsonResponse({
        error: `Local Gmail is missing valid configuration: ${missingGmailConfig.join(", ")}. Use a Google App Password for INQUIRY_GMAIL_APP_PASSWORD.`,
      }, 503);
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailAddress, pass: appPassword },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 15000,
    });

    try {
      await transporter.sendMail({
        from: { name: "Wintech Elevators", address: gmailAddress },
        to,
        replyTo: { name, address: email },
        subject: `New elevator enquiry: ${service}`,
        text,
        html,
      });
      return jsonResponse({ success: true }, 200);
    } catch (error) {
      console.error(
        "The local Gmail enquiry email request failed.",
        error instanceof Error ? error.message : "Unknown email service error",
      );
      return jsonResponse({ error: "We could not send your enquiry right now. Please try again later." }, 502);
    } finally {
      transporter.close();
    }
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!accountId || !apiToken || !from || !to || !isEmail(from) || !isEmail(to)) {
    return jsonResponse({ error: "The enquiry email service is not configured yet. Please try again later." }, 503);
  }

  try {
    const cloudflareResponse = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/email/sending/send`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: { address: from, name: "Wintech Elevators" },
          to,
          reply_to: { address: email, name },
          subject: `New elevator enquiry: ${service}`,
          text,
          html,
        }),
        signal: AbortSignal.timeout(15000),
        cache: "no-store",
      },
    );

    let responsePayload: unknown = null;
    try {
      responsePayload = await cloudflareResponse.json();
    } catch {
      responsePayload = null;
    }

    const providerResult = isRecord(responsePayload) && isRecord(responsePayload.result)
      ? responsePayload.result
      : null;
    const acceptedRecipients = providerResult
      ? [
          ...(Array.isArray(providerResult.delivered) ? providerResult.delivered : []),
          ...(Array.isArray(providerResult.queued) ? providerResult.queued : []),
        ]
      : [];
    const accepted = acceptedRecipients.some(
      (recipient) => typeof recipient === "string" && recipient.toLowerCase() === to.toLowerCase(),
    );
    if (!cloudflareResponse.ok || !isRecord(responsePayload) || responsePayload.success !== true || !accepted) {
      const errorCodes = isRecord(responsePayload) && Array.isArray(responsePayload.errors)
        ? responsePayload.errors.flatMap((error) => isRecord(error) && typeof error.code === "number" ? [error.code] : [])
        : [];
      console.error("Cloudflare rejected a customer enquiry email.", {
        status: cloudflareResponse.status,
        errorCodes,
      });
      return jsonResponse({ error: "We could not send your enquiry right now. Please try again later." }, 502);
    }

    return jsonResponse({ success: true }, 200);
  } catch (error) {
    console.error(
      "The customer enquiry email request failed.",
      error instanceof Error ? error.message : "Unknown email service error",
    );
    return jsonResponse({ error: "We could not send your enquiry right now. Please try again later." }, 502);
  }
}
