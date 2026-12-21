"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../lib/supabase/client";
import { getSupabaseConfig } from "../lib/supabase/config";
import indiaStatesDistricts from "../lib/india-states-districts.json";

const serviceOptions = [
  { value: "installation", label: "New elevator installation" },
  { value: "maintenance_amc", label: "Maintenance / AMC" },
  { value: "repair", label: "Repair or breakdown" },
  { value: "safety_modernisation", label: "Safety upgrade / modernisation" },
  { value: "other", label: "Other enquiry" },
];

const buildingOptions = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial / office" },
  { value: "industrial", label: "Industrial" },
  { value: "other", label: "Other" },
];

export function ContactForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"status" | "alert">("status");
  const [busy, setBusy] = useState(false);
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const isStorageConfigured = Boolean(getSupabaseConfig());
  const districts = indiaStatesDistricts.find(({ state }) => state === selectedState)?.districts ?? [];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const inquiry = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      serviceType: String(formData.get("service_type") ?? ""),
      buildingType: String(formData.get("building_type") ?? ""),
      state: String(formData.get("state") ?? "").trim(),
      district: String(formData.get("district") ?? "").trim(),
      street: String(formData.get("street") ?? "").trim(),
      area: String(formData.get("area") ?? "").trim(),
      postalCode: String(formData.get("postal_code") ?? "").trim(),
      landmark: String(formData.get("landmark") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      website: String(formData.get("website") ?? "").trim(),
    };

    setBusy(true);
    setMessage("");
    setMessageType("status");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setMessage(result.error ?? "Your enquiry could not be sent. Please try again later.");
        setMessageType("alert");
        return;
      }

      if (isStorageConfigured) {
        const { error } = await createClient().from("contact_inquiries").insert({
          name: inquiry.name,
          email: inquiry.email,
          phone: inquiry.phone,
          service_type: inquiry.serviceType,
          building_type: inquiry.buildingType,
          location: [
            inquiry.district && inquiry.state ? `${inquiry.district}, ${inquiry.state}` : inquiry.state || inquiry.district,
            inquiry.street,
            inquiry.area,
            inquiry.postalCode ? `PIN code: ${inquiry.postalCode}` : "",
            inquiry.landmark ? `Landmark: ${inquiry.landmark}` : "",
          ].filter(Boolean).join(", ") || null,
          state: inquiry.state || null,
          district: inquiry.district || null,
          street: inquiry.street || null,
          area: inquiry.area || null,
          postal_code: inquiry.postalCode || null,
          landmark: inquiry.landmark || null,
          message: inquiry.message,
        });
        if (error) {
          form.reset();
          setMessage("Your enquiry email was sent, but a copy could not be saved to the website.");
          setMessageType("alert");
          return;
        }
      }

      form.reset();
      router.push("/thank-you");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Your enquiry could not be sent. Please try again later.");
      setMessageType("alert");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <label className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="text-xs font-bold text-slate-600">
        Name
        <input name="name" autoComplete="name" required minLength={2} maxLength={100} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm font-medium text-navy" />
      </label>
      <label className="text-xs font-bold text-slate-600">
        Phone
        <input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={30} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm font-medium text-navy" />
      </label>
      <label className="text-xs font-bold text-slate-600">
        Email
        <input name="email" type="email" autoComplete="email" required maxLength={254} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm font-medium text-navy" />
      </label>
      <label className="text-xs font-bold text-slate-600">
        Service you need
        <select name="service_type" required defaultValue="" className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-navy">
          <option value="" disabled>Select a service</option>
          {serviceOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
      <label className="text-xs font-bold text-slate-600">
        Building type
        <select name="building_type" required defaultValue="" className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-navy">
          <option value="" disabled>Select a building type</option>
          {buildingOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
      <div className="grid gap-4 sm:col-span-2 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <h3 className="text-xs font-extrabold text-navy">Building address <span className="font-medium text-slate-400">(optional)</span></h3>
          <p className="mt-1 text-xs text-slate-500">Choose a state or union territory to see its districts.</p>
        </div>
        <label className="text-xs font-bold text-slate-600">
          State / Union territory
          <select
            name="state"
            autoComplete="address-level1"
            value={selectedState}
            onChange={(event) => {
              setSelectedState(event.target.value);
              setSelectedDistrict("");
            }}
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-navy"
          >
            <option value="">Select a state or union territory</option>
            {indiaStatesDistricts.map(({ state }) => <option key={state} value={state}>{state}</option>)}
          </select>
        </label>
        {selectedState && (
          <label className="text-xs font-bold text-slate-600">
            District
            <select
              name="district"
              autoComplete="address-level2"
              value={selectedDistrict}
              onChange={(event) => setSelectedDistrict(event.target.value)}
              required
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-navy"
            >
              <option value="" disabled>Select a district</option>
              {districts.map((district) => <option key={district} value={district}>{district}</option>)}
            </select>
          </label>
        )}
        <label className="text-xs font-bold text-slate-600">
          Street / road
          <input name="street" autoComplete="address-line1" maxLength={150} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm font-medium text-navy" />
        </label>
        <label className="text-xs font-bold text-slate-600">
          Area / locality
          <input name="area" autoComplete="address-level3" maxLength={120} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm font-medium text-navy" />
        </label>
        <label className="text-xs font-bold text-slate-600">
          PIN code
          <input name="postal_code" type="text" inputMode="numeric" autoComplete="postal-code" maxLength={6} pattern="[0-9]{6}" title="Enter a 6-digit PIN code" className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm font-medium text-navy" />
        </label>
        <label className="text-xs font-bold text-slate-600">
          Landmark
          <input name="landmark" maxLength={120} className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm font-medium text-navy" />
        </label>
      </div>
      <label className="text-xs font-bold text-slate-600 sm:col-span-2">
        Tell us about your requirement
        <textarea name="message" rows={4} required minLength={10} maxLength={2000} placeholder="Share any details that will help us understand your enquiry." className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-navy placeholder:text-slate-400" />
      </label>
      <div className="flex flex-col items-start gap-2 sm:col-span-2">
        <button type="submit" disabled={busy} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-engineering px-5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
          {busy ? "Sending..." : "Send enquiry"}
        </button>
        <p className="text-xs leading-5 text-slate-500">Your details are sent directly to our team. We do not display the receiving email address on the website.</p>
      </div>
      {message && <p role={messageType} className={`text-xs leading-5 ${messageType === "alert" ? "text-rose-700" : "text-emerald-700"} sm:col-span-2`}>{message}</p>}
    </form>
  );
}
