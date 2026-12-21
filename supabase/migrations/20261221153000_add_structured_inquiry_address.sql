alter table public.contact_inquiries
  drop constraint if exists contact_inquiries_location_check,
  add constraint contact_inquiries_location_check
    check (location is null or char_length(trim(location)) between 1 and 700),
  add column state text
    check (state is null or char_length(trim(state)) between 1 and 100),
  add column district text
    check (district is null or char_length(trim(district)) between 1 and 100),
  add column street text
    check (street is null or char_length(trim(street)) between 1 and 150),
  add column area text
    check (area is null or char_length(trim(area)) between 1 and 120),
  add column postal_code text
    check (postal_code is null or postal_code ~ '^[0-9]{6}$'),
  add column landmark text
    check (landmark is null or char_length(trim(landmark)) between 1 and 120);
