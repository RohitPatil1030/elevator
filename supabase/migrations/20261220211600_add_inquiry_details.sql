alter table public.contact_inquiries
  add column service_type text not null default 'other'
    check (service_type in ('installation', 'maintenance_amc', 'repair', 'safety_modernisation', 'other')),
  add column building_type text not null default 'other'
    check (building_type in ('residential', 'commercial', 'industrial', 'other')),
  add column location text
    check (location is null or char_length(trim(location)) between 1 and 150);
