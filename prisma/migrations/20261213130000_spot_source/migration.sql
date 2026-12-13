-- Same columns as supabase/migrations/20261213130000_spot_source.sql.
-- This folder is only for an empty database (`prisma migrate deploy` in CI).
-- Do not run it against the live Supabase project.

alter table "Spot"
  add column if not exists source_utm_source text,
  add column if not exists source_utm_medium text,
  add column if not exists source_utm_campaign text,
  add column if not exists source_referrer_host text;

alter table "Spot" drop constraint if exists "Spot_source_utm_source_length";
alter table "Spot"
  add constraint "Spot_source_utm_source_length"
  check (source_utm_source is null or char_length(source_utm_source) <= 100);

alter table "Spot" drop constraint if exists "Spot_source_utm_medium_length";
alter table "Spot"
  add constraint "Spot_source_utm_medium_length"
  check (source_utm_medium is null or char_length(source_utm_medium) <= 100);

alter table "Spot" drop constraint if exists "Spot_source_utm_campaign_length";
alter table "Spot"
  add constraint "Spot_source_utm_campaign_length"
  check (source_utm_campaign is null or char_length(source_utm_campaign) <= 100);

alter table "Spot" drop constraint if exists "Spot_source_referrer_host_length";
alter table "Spot"
  add constraint "Spot_source_referrer_host_length"
  check (source_referrer_host is null or char_length(source_referrer_host) <= 100);
