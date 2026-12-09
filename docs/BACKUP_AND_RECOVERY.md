# Backup, Disaster Recovery & Compliance Guide

## 1. Automated Database Backups
- **Supabase Managed PostgreSQL:** Enable Daily Automated Backups + Point-in-Time Recovery (PITR) in **Supabase Dashboard > Database > Backups**.
- **Logical Export Schedule:** Schedule weekly `pg_dump` encrypted backups stored in off-site object storage with 90-day retention.

## 2. Medical Document Storage Recovery
- All sensitive uploads (`medical-documents` bucket) are private (non-public) and accessed via short-lived signed URLs.
- Enable bucket versioning/replication in production.

## 3. Immutable EMR & Audit Compliance
- Finalised `medical_records` rows are protected by database trigger `trg_protect_finalised_emr`, preventing silent overwrites.
- All administrative, clinical, and webhook events are logged in `audit_logs` and `communication_logs`.

## 4. Recovery Procedure
1. Provision target PostgreSQL instance.
2. Restore latest PITR snapshot or apply `supabase/migrations/0001_initial_schema.sql` and `0002_vhms_complete_schema.sql`.
3. Verify RLS policies and `is_staff()` / `is_admin()` functions before re-enabling traffic.
