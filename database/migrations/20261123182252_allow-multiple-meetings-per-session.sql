-- migrate:up
ALTER TABLE upchieve.session_meetings
    ADD COLUMN replaces_id uuid REFERENCES upchieve.session_meetings (id);

COMMENT ON COLUMN upchieve.session_meetings.replaces_id IS 'not_pii: Foreign key to upchieve.session_meetings; the meeting this one replaced after the provider ended it, null for the session''s first meeting';

ALTER TABLE upchieve.session_meetings
    ADD CONSTRAINT session_meetings_replaces_id_unique UNIQUE (replaces_id);

ALTER TABLE upchieve.session_meetings
    DROP CONSTRAINT session_meetings_unique;

CREATE UNIQUE INDEX session_meetings_first_meeting_unique ON upchieve.session_meetings (session_id, provider)
WHERE
    replaces_id IS NULL;

-- migrate:down
DROP INDEX upchieve.session_meetings_first_meeting_unique;

ALTER TABLE upchieve.session_meetings
    ADD CONSTRAINT session_meetings_unique UNIQUE (session_id, provider);

ALTER TABLE upchieve.session_meetings
    DROP COLUMN replaces_id;

