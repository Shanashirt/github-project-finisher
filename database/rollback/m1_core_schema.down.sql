-- =============================================================================
-- MILESTONE 1 CONSOLIDATED ROLLBACK SCRIPT
-- File: database/rollback/m1_core_schema.down.sql
-- =============================================================================

BEGIN;

-- 1. Drop public view
DROP VIEW IF EXISTS public.public_directory CASCADE;

-- 2. Drop triggers
DROP TRIGGER IF EXISTS trg_audit_affiliations ON public.congregation_affiliations;
DROP TRIGGER IF EXISTS trg_audit_members ON public.members;
DROP TRIGGER IF EXISTS trg_audit_congregations ON public.congregations;
DROP TRIGGER IF EXISTS trg_audit_parishes ON public.parishes;
DROP TRIGGER IF EXISTS trg_audit_dioceses ON public.dioceses;
DROP TRIGGER IF EXISTS trg_audit_national_church ON public.national_church;

DROP TRIGGER IF EXISTS trg_affiliations_validate_member ON public.congregation_affiliations;
DROP TRIGGER IF EXISTS trg_members_validate_lifecycle ON public.members;

DROP TRIGGER IF EXISTS trg_affiliations_updated_at ON public.congregation_affiliations;
DROP TRIGGER IF EXISTS trg_members_updated_at ON public.members;
DROP TRIGGER IF EXISTS trg_congregations_updated_at ON public.congregations;
DROP TRIGGER IF EXISTS trg_parishes_updated_at ON public.parishes;
DROP TRIGGER IF EXISTS trg_dioceses_updated_at ON public.dioceses;
DROP TRIGGER IF EXISTS trg_national_church_updated_at ON public.national_church;

-- 3. Drop functions
DROP FUNCTION IF EXISTS public.fn_audit_log_capture() CASCADE;
DROP FUNCTION IF EXISTS public.fn_affiliations_validate_member() CASCADE;
DROP FUNCTION IF EXISTS public.fn_members_validate_lifecycle() CASCADE;
DROP FUNCTION IF EXISTS public.fn_set_updated_at() CASCADE;

-- 4. Drop domain tables and audit logs in reverse dependency order
DROP TABLE IF EXISTS public.audit_logs CASCADE;
DROP TABLE IF EXISTS public.congregation_affiliations CASCADE;
DROP TABLE IF EXISTS public.members CASCADE;
DROP TABLE IF EXISTS public.congregations CASCADE;
DROP TABLE IF EXISTS public.parishes CASCADE;
DROP TABLE IF EXISTS public.dioceses CASCADE;
DROP TABLE IF EXISTS public.national_church CASCADE;

-- 5. Drop enum types
DROP TYPE IF EXISTS public.audit_action CASCADE;
DROP TYPE IF EXISTS public.affiliation_verification_status CASCADE;
DROP TYPE IF EXISTS public.affiliation_classification CASCADE;
DROP TYPE IF EXISTS public.member_gender CASCADE;
DROP TYPE IF EXISTS public.member_lifecycle_status CASCADE;
DROP TYPE IF EXISTS public.congregation_status CASCADE;
DROP TYPE IF EXISTS public.parish_status CASCADE;
DROP TYPE IF EXISTS public.diocese_status CASCADE;
DROP TYPE IF EXISTS public.national_church_status CASCADE;

COMMIT;
