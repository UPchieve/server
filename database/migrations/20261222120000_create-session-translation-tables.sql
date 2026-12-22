-- migrate:up
CREATE TABLE upchieve.session_translation_languages (
    session_id uuid NOT NULL REFERENCES upchieve.sessions (id),
    volunteer_id uuid NOT NULL REFERENCES upchieve.users (id),
    student_language text,
    volunteer_language text,
    created_at timestamptz NOT NULL DEFAULT NOW(),
    PRIMARY KEY (session_id, volunteer_id),
    CONSTRAINT session_translation_languages_both_or_neither CHECK ((student_language IS NULL) = (volunteer_language IS NULL))
);

COMMENT ON TABLE upchieve.session_translation_languages IS 'not_pii: The languages a session is translated between';

COMMENT ON COLUMN upchieve.session_translation_languages.session_id IS 'not_pii: Foreign key to upchieve.sessions';

COMMENT ON COLUMN upchieve.session_translation_languages.volunteer_id IS 'not_pii: Identifies the volunteer';

COMMENT ON COLUMN upchieve.session_translation_languages.student_language IS 'not_pii: Amazon Translate code of the student''s language; null when the session is not translated';

COMMENT ON COLUMN upchieve.session_translation_languages.volunteer_language IS 'not_pii: Amazon Translate code of the coach''s language; null when the session is not translated';

COMMENT ON COLUMN upchieve.session_translation_languages.created_at IS 'not_pii';

CREATE TYPE upchieve.session_translation_outcome AS ENUM (
    'translated',
    'failed'
);

CREATE TABLE upchieve.session_message_translations (
    id uuid PRIMARY KEY,
    session_id uuid NOT NULL REFERENCES upchieve.sessions (id),
    session_message_id uuid NOT NULL UNIQUE REFERENCES upchieve.session_messages (id),
    source_language text,
    target_language text NOT NULL,
    translated_text text,
    outcome upchieve.session_translation_outcome NOT NULL,
    created_at timestamptz NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE upchieve.session_message_translations IS 'not_pii: The translation of a chat message into the receiver''s language';

COMMENT ON COLUMN upchieve.session_message_translations.id IS 'not_pii: Primary key';

COMMENT ON COLUMN upchieve.session_message_translations.session_id IS 'not_pii: Foreign key to upchieve.sessions';

COMMENT ON COLUMN upchieve.session_message_translations.session_message_id IS 'not_pii: The chat message translated';

COMMENT ON COLUMN upchieve.session_message_translations.source_language IS 'not_pii: The language Amazon Translate translated from; null when it failed';

COMMENT ON COLUMN upchieve.session_message_translations.target_language IS 'not_pii: The receiver''s language';

COMMENT ON COLUMN upchieve.session_message_translations.translated_text IS 'not_pii: Text content of the translation; null when it failed';

COMMENT ON COLUMN upchieve.session_message_translations.outcome IS 'not_pii: translated, or failed when Amazon Translate errored';

COMMENT ON COLUMN upchieve.session_message_translations.created_at IS 'not_pii';

CREATE INDEX session_message_translations_session_id_idx ON upchieve.session_message_translations (session_id);

-- migrate:down
DROP TABLE upchieve.session_message_translations;

DROP TYPE upchieve.session_translation_outcome;

DROP TABLE upchieve.session_translation_languages;

