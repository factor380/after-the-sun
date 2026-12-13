-- First-touch attribution on table "Spot" (Prisma model Spot, not spots).
--
-- Run this file on the live Supabase project BEFORE deploying the app that
-- inserts these columns. The create path writes them. Deploying first makes
-- new spots fail until the columns exist.
--
-- Do not run `prisma migrate deploy` against that project: it has no Prisma
-- migration history. CI applies the same columns from
-- prisma/migrations/20261213130000_spot_source.
--
-- Nullable text, no default, no backfill. Safe to run more than once.
-- These columns are internal. This file does not grant them and does not
-- change row access. Anonymous visitors must not receive them from the app
-- (public pages, JSON-LD, GET /api/spots, llms.txt).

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
