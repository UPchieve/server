-- migrate:up
CREATE INDEX idx_avh_recorded_at ON upchieve.availability_histories (recorded_at);

CREATE INDEX sessions_volunteer_subject_tutored_covering_idx ON upchieve.sessions (volunteer_id) INCLUDE (subject_id, time_tutored);

ALTER TABLE upchieve.censored_session_messages
    ALTER COLUMN shown SET DEFAULT FALSE;

-- migrate:down
