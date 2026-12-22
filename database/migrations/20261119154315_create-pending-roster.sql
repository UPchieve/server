-- migrate:up
CREATE TABLE upchieve.pending_roster (
    id uuid PRIMARY KEY DEFAULT upchieve.generate_ulid (),
    class_id uuid NOT NULL REFERENCES upchieve.teacher_classes (id) ON DELETE CASCADE,
    clever_student_id text NOT NULL,
    user_id uuid NOT NULL REFERENCES upchieve.users (id) ON DELETE CASCADE,
    first_name text NOT NULL,
    last_name text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT NOW(),
    updated_at timestamptz NOT NULL DEFAULT NOW(),
    CONSTRAINT pending_roster_class_id_clever_student_id UNIQUE (class_id, clever_student_id)
);

CREATE INDEX pending_roster_clever_student_id ON upchieve.pending_roster (clever_student_id);

CREATE INDEX pending_roster_user_id ON upchieve.pending_roster (user_id);

COMMENT ON TABLE upchieve.pending_roster IS 'Students a teacher rostered from Clever whose email matches an existing, unlinked UPchieve account. They join the class once they link Clever to that account.';

COMMENT ON COLUMN upchieve.pending_roster.id IS 'not_pii: Primary key';

COMMENT ON COLUMN upchieve.pending_roster.class_id IS 'not_pii: Foreign key to upchieve.teacher_classes';

COMMENT ON COLUMN upchieve.pending_roster.clever_student_id IS 'pii: Clever student identifier';

COMMENT ON COLUMN upchieve.pending_roster.user_id IS 'not_pii: Foreign key to upchieve.users (the unlinked account whose email matched)';

COMMENT ON COLUMN upchieve.pending_roster.first_name IS 'pii: First name from Clever';

COMMENT ON COLUMN upchieve.pending_roster.last_name IS 'pii: Last name from Clever';

COMMENT ON COLUMN upchieve.pending_roster.created_at IS 'not_pii';

COMMENT ON COLUMN upchieve.pending_roster.updated_at IS 'not_pii';

-- migrate:down
DROP TABLE upchieve.pending_roster;

