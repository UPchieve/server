-- migrate:up
CREATE TABLE upchieve.roster_sis_ids (
    user_id uuid PRIMARY KEY REFERENCES upchieve.users (id) ON DELETE CASCADE,
    sis_id text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT NOW(),
    updated_at timestamptz NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE upchieve.roster_sis_ids IS 'SIS id Clever reports for students rostered from ClassLink districts (Clever AnySchool). It matches the ClassLink SourcedId, so a ClassLink sign-in can link to the rostered account when they match.';

COMMENT ON COLUMN upchieve.roster_sis_ids.user_id IS 'not_pii: Foreign key to upchieve.users';

COMMENT ON COLUMN upchieve.roster_sis_ids.sis_id IS 'pii: Student SIS identifier from Clever (equals the ClassLink SourcedId)';

COMMENT ON COLUMN upchieve.roster_sis_ids.created_at IS 'not_pii';

COMMENT ON COLUMN upchieve.roster_sis_ids.updated_at IS 'not_pii';

-- migrate:down
DROP TABLE upchieve.roster_sis_ids;

