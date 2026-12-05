-- =============================================================================
-- MILESTONE 1 CONSOLIDATED FORWARD MIGRATION
-- File: database/verification/m1_core_schema.sql
-- =============================================================================

BEGIN;

-- -----------------------------------------------------------------------------
-- 1. EXTENSIONS
-- -----------------------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS btree_gist WITH SCHEMA public;

-- -----------------------------------------------------------------------------
-- 2. ENUM TYPES
-- -----------------------------------------------------------------------------
CREATE TYPE public.national_church_status AS ENUM ('active', 'inactive');
CREATE TYPE public.diocese_status AS ENUM ('active', 'inactive', 'dissolved', 'amalgamated');
CREATE TYPE public.parish_status AS ENUM ('active', 'inactive', 'dissolved', 'amalgamated');
CREATE TYPE public.congregation_status AS ENUM ('active', 'inactive', 'closed', 'amalgamated');
CREATE TYPE public.member_lifecycle_status AS ENUM ('active', 'deceased');
CREATE TYPE public.member_gender AS ENUM ('male', 'female', 'other', 'unspecified');
CREATE TYPE public.affiliation_classification AS ENUM ('regular', 'adherent', 'visitor', 'associate');
CREATE TYPE public.affiliation_verification_status AS ENUM ('unverified', 'verified', 'rejected', 'provisional');
CREATE TYPE public.audit_action AS ENUM ('insert', 'update', 'delete');

-- -----------------------------------------------------------------------------
-- 3. DOMAIN TABLES
-- -----------------------------------------------------------------------------

-- 3.1 National Church (Singleton INTEGER ID = 1 with DEFAULT 1)
CREATE TABLE public.national_church (
  id INTEGER PRIMARY KEY DEFAULT 1,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  status public.national_church_status NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT chk_national_church_singleton CHECK (id = 1)
);

-- 3.2 Dioceses (Parent: National Church ID = 1 with DEFAULT 1)
CREATE TABLE public.dioceses (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  national_church_id INTEGER NOT NULL DEFAULT 1 REFERENCES public.national_church(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  status public.diocese_status NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT chk_dioceses_national_church_id CHECK (national_church_id = 1)
);

-- 3.3 Parishes (Mandatory Code, Parent: Diocese)
CREATE TABLE public.parishes (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  diocese_id INT NOT NULL REFERENCES public.dioceses(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  status public.parish_status NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT uq_parishes_diocese_code UNIQUE (diocese_id, code)
);

-- 3.4 Congregations (Parent: Parish, Preaching Post Flag)
CREATE TABLE public.congregations (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  parish_id INT NOT NULL REFERENCES public.parishes(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  code TEXT,
  physical_address TEXT,
  city_town TEXT,
  country TEXT NOT NULL DEFAULT 'South Africa',
  is_preaching_post BOOLEAN NOT NULL DEFAULT FALSE,
  status public.congregation_status NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT uq_congregations_parish_code UNIQUE NULLS NOT DISTINCT (parish_id, code)
);

-- 3.5 Members (Canonical Identity, Bidirectional Deceased Date Constraint)
CREATE TABLE public.members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_names TEXT NOT NULL,
  last_name TEXT NOT NULL,
  gender public.member_gender NOT NULL DEFAULT 'unspecified',
  date_of_birth DATE,
  date_of_death DATE,
  status public.member_lifecycle_status NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT chk_members_deceased_date_consistency CHECK (
    (status = 'active' AND date_of_death IS NULL) OR
    (status = 'deceased' AND date_of_death IS NOT NULL)
  ),
  CONSTRAINT chk_members_dob_dod_sequence CHECK (
    date_of_birth IS NULL OR date_of_death IS NULL OR date_of_death >= date_of_birth
  )
);

-- 3.6 Congregation Affiliations (Mandatory transfer_reason, Exclusion Overlap Guard)
CREATE TABLE public.congregation_affiliations (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE RESTRICT,
  congregation_id INT NOT NULL REFERENCES public.congregations(id) ON DELETE RESTRICT,
  start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date DATE,
  is_current BOOLEAN NOT NULL DEFAULT TRUE,
  classification public.affiliation_classification NOT NULL DEFAULT 'regular',
  verification_status public.affiliation_verification_status NOT NULL DEFAULT 'unverified',
  transfer_reason TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT chk_affiliations_date_sequence CHECK (
    end_date IS NULL OR end_date >= start_date
  ),
  CONSTRAINT chk_affiliations_current_end_date CHECK (
    (is_current = TRUE AND end_date IS NULL) OR
    (is_current = FALSE AND end_date IS NOT NULL)
  ),
  CONSTRAINT no_overlapping_active_affiliations EXCLUDE USING gist (
    member_id WITH =,
    daterange(start_date, COALESCE(end_date, 'infinity'::date), '[]') WITH &&
  ) WHERE (is_current = TRUE)
);

-- 3.7 Audit Logs (Privacy Sanitized, System Internal)
CREATE TABLE public.audit_logs (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  table_name TEXT NOT NULL,
  record_id TEXT NOT NULL,
  action public.audit_action NOT NULL,
  changed_fields JSONB NOT NULL DEFAULT '{}'::jsonb,
  performed_by UUID,
  performed_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp()
);

-- -----------------------------------------------------------------------------
-- 4. INDEXES
-- -----------------------------------------------------------------------------
CREATE INDEX idx_dioceses_national_church_id ON public.dioceses(national_church_id);
CREATE INDEX idx_parishes_diocese_id ON public.parishes(diocese_id);
CREATE INDEX idx_congregations_parish_id ON public.congregations(parish_id);
CREATE INDEX idx_affiliations_member_id ON public.congregation_affiliations(member_id);
CREATE INDEX idx_affiliations_congregation_id ON public.congregation_affiliations(congregation_id);
CREATE INDEX idx_audit_logs_table_record ON public.audit_logs(table_name, record_id);

-- -----------------------------------------------------------------------------
-- 5. INTEGRITY FUNCTIONS AND TRIGGERS
-- -----------------------------------------------------------------------------

-- 5.1 Updated At Stamp
CREATE OR REPLACE FUNCTION public.fn_set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = clock_timestamp();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_national_church_updated_at BEFORE UPDATE ON public.national_church FOR EACH ROW EXECUTE FUNCTION public.fn_set_updated_at();
CREATE TRIGGER trg_dioceses_updated_at BEFORE UPDATE ON public.dioceses FOR EACH ROW EXECUTE FUNCTION public.fn_set_updated_at();
CREATE TRIGGER trg_parishes_updated_at BEFORE UPDATE ON public.parishes FOR EACH ROW EXECUTE FUNCTION public.fn_set_updated_at();
CREATE TRIGGER trg_congregations_updated_at BEFORE UPDATE ON public.congregations FOR EACH ROW EXECUTE FUNCTION public.fn_set_updated_at();
CREATE TRIGGER trg_members_updated_at BEFORE UPDATE ON public.members FOR EACH ROW EXECUTE FUNCTION public.fn_set_updated_at();
CREATE TRIGGER trg_affiliations_updated_at BEFORE UPDATE ON public.congregation_affiliations FOR EACH ROW EXECUTE FUNCTION public.fn_set_updated_at();

-- 5.2 Member Status Validation (Clean EXISTS, Parent-First Lock Order)
CREATE OR REPLACE FUNCTION public.fn_members_validate_lifecycle()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  IF NEW.status = 'deceased'
     AND OLD.status IS DISTINCT FROM 'deceased' THEN
    IF EXISTS (
      SELECT 1
      FROM public.congregation_affiliations
      WHERE member_id = NEW.id
        AND is_current = TRUE
    ) THEN
      RAISE EXCEPTION
        'Cannot mark member % as deceased while active affiliations exist. Close active affiliations first.',
        NEW.id
        USING ERRCODE = 'check_violation';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_members_validate_lifecycle
BEFORE UPDATE OF status ON public.members
FOR EACH ROW
EXECUTE FUNCTION public.fn_members_validate_lifecycle();

-- 5.3 Affiliation Member Validation & Parent FOR SHARE Lock
CREATE OR REPLACE FUNCTION public.fn_affiliations_validate_member()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_member_status public.member_lifecycle_status;
BEGIN
  -- Immutable member_id check on UPDATE
  IF TG_OP = 'UPDATE' THEN
    IF NEW.member_id <> OLD.member_id THEN
      RAISE EXCEPTION 'member_id in congregation_affiliations is immutable'
        USING ERRCODE = 'check_violation';
    END IF;
    -- Rejection of closed-affiliation reactivation
    IF OLD.is_current = FALSE AND NEW.is_current = TRUE THEN
      RAISE EXCEPTION 'Cannot reactivate a closed affiliation'
        USING ERRCODE = 'check_violation';
    END IF;
  END IF;

  -- Acquire row-level FOR SHARE lock on parent member on INSERT or when maintaining active status
  IF TG_OP = 'INSERT' OR (TG_OP = 'UPDATE' AND NEW.is_current = TRUE) THEN
    SELECT status INTO v_member_status
    FROM public.members
    WHERE id = NEW.member_id
    FOR SHARE;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Member % does not exist', NEW.member_id
        USING ERRCODE = 'foreign_key_violation';
    END IF;

    IF v_member_status = 'deceased' THEN
      RAISE EXCEPTION 'Cannot affiliate or maintain active affiliation for deceased member %', NEW.member_id
        USING ERRCODE = 'check_violation';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_affiliations_validate_member
BEFORE INSERT OR UPDATE ON public.congregation_affiliations
FOR EACH ROW
EXECUTE FUNCTION public.fn_affiliations_validate_member();

-- 5.4 Audit Log Trigger Function (Sanitized: physical_address & city_town redacted)
CREATE OR REPLACE FUNCTION public.fn_audit_log_capture()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_rec_id TEXT;
  v_action public.audit_action;
  v_changed JSONB := '{}'::jsonb;
BEGIN
  IF TG_OP = 'INSERT' THEN
    v_action := 'insert'::public.audit_action;
    v_rec_id := NEW.id::text;
    v_changed := jsonb_build_object('created', true);
  ELSIF TG_OP = 'UPDATE' THEN
    v_action := 'update'::public.audit_action;
    v_rec_id := NEW.id::text;
    v_changed := to_jsonb(NEW) - 'physical_address' - 'city_town' - 'date_of_birth' - 'date_of_death';
  ELSIF TG_OP = 'DELETE' THEN
    v_action := 'delete'::public.audit_action;
    v_rec_id := OLD.id::text;
    v_changed := jsonb_build_object('deleted', true);
  END IF;

  INSERT INTO public.audit_logs (
    table_name,
    record_id,
    action,
    changed_fields,
    performed_by,
    performed_at
  ) VALUES (
    TG_TABLE_NAME,
    v_rec_id,
    v_action,
    v_changed,
    NULL,
    clock_timestamp()
  );

  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_audit_national_church AFTER INSERT OR UPDATE OR DELETE ON public.national_church FOR EACH ROW EXECUTE FUNCTION public.fn_audit_log_capture();
CREATE TRIGGER trg_audit_dioceses AFTER INSERT OR UPDATE OR DELETE ON public.dioceses FOR EACH ROW EXECUTE FUNCTION public.fn_audit_log_capture();
CREATE TRIGGER trg_audit_parishes AFTER INSERT OR UPDATE OR DELETE ON public.parishes FOR EACH ROW EXECUTE FUNCTION public.fn_audit_log_capture();
CREATE TRIGGER trg_audit_congregations AFTER INSERT OR UPDATE OR DELETE ON public.congregations FOR EACH ROW EXECUTE FUNCTION public.fn_audit_log_capture();
CREATE TRIGGER trg_audit_members AFTER INSERT OR UPDATE OR DELETE ON public.members FOR EACH ROW EXECUTE FUNCTION public.fn_audit_log_capture();
CREATE TRIGGER trg_audit_affiliations AFTER INSERT OR UPDATE OR DELETE ON public.congregation_affiliations FOR EACH ROW EXECUTE FUNCTION public.fn_audit_log_capture();

-- -----------------------------------------------------------------------------
-- 6. PUBLIC DIRECTORY VIEW & PRIVILEGES (CITY_TOWN & ADDRESS REMOVED)
-- -----------------------------------------------------------------------------
CREATE OR REPLACE VIEW public.public_directory
WITH (security_invoker = true)
AS
SELECT
  c.id AS congregation_id,
  c.name AS congregation_name,
  c.code AS congregation_code,
  c.is_preaching_post,
  p.name AS parish_name,
  d.name AS diocese_name,
  c.country
FROM public.congregations c
JOIN public.parishes p ON p.id = c.parish_id
JOIN public.dioceses d ON d.id = p.diocese_id
WHERE c.status = 'active'
  AND p.status = 'active'
  AND d.status = 'active';

-- -----------------------------------------------------------------------------
-- 7. ROW LEVEL SECURITY & ROLE PRIVILEGES
-- -----------------------------------------------------------------------------
ALTER TABLE public.national_church ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dioceses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.congregations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.congregation_affiliations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Revoke all on audit_logs from client roles
REVOKE ALL ON public.audit_logs FROM anon, authenticated;

-- Hierarchy grants
GRANT SELECT ON public.national_church TO anon, authenticated;
GRANT SELECT ON public.dioceses TO anon, authenticated;
GRANT SELECT ON public.parishes TO anon, authenticated;

-- Congregations: Specific column grants withholding both physical_address AND city_town
GRANT SELECT (id, parish_id, name, code, country, is_preaching_post, status, created_at, updated_at)
  ON public.congregations TO anon, authenticated;

-- Public directory view grant
GRANT SELECT ON public.public_directory TO anon, authenticated;

-- RLS Policies
CREATE POLICY rls_national_church_select ON public.national_church FOR SELECT TO anon, authenticated USING (status = 'active');
CREATE POLICY rls_dioceses_select ON public.dioceses FOR SELECT TO anon, authenticated USING (status = 'active');
CREATE POLICY rls_parishes_select ON public.parishes FOR SELECT TO anon, authenticated USING (status = 'active');
CREATE POLICY rls_congregations_select ON public.congregations FOR SELECT TO anon, authenticated USING (status = 'active');

-- Members and Affiliations: Zero client access in M1 (fail-closed pending M2 auth model)

COMMIT;
