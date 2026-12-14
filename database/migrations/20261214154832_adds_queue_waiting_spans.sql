-- migrate:up
CREATE TABLE upchieve.queue_waiting_spans (
    id uuid PRIMARY KEY DEFAULT upchieve.generate_ulid (),
    user_id uuid NOT NULL REFERENCES upchieve.users (id),
    joined_at timestamptz NOT NULL DEFAULT now(),
    left_at timestamptz,
    leave_reason text,
    created_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT queue_waiting_spans_left_after_joined_check CHECK (left_at >= joined_at),
    CONSTRAINT queue_waiting_spans_closed_check CHECK ((left_at IS NULL) = (leave_reason IS NULL)),
    CONSTRAINT queue_waiting_spans_leave_reason_check CHECK (leave_reason IN ('manually exited queue', 'inactive', 'joined session', 'switched role', 'missed check-in'))
);

CREATE UNIQUE INDEX queue_waiting_spans_one_open_wait_per_user_idx ON upchieve.queue_waiting_spans (user_id)
WHERE
    left_at IS NULL;

CREATE INDEX queue_waiting_spans_user_id_left_at_idx ON upchieve.queue_waiting_spans (user_id, left_at);

COMMENT ON TABLE upchieve.queue_waiting_spans IS 'Each time a coach waited in the session queue. A row with no left_at is a coach in the queue now';

COMMENT ON COLUMN upchieve.queue_waiting_spans.id IS 'not_pii: Primary key';

COMMENT ON COLUMN upchieve.queue_waiting_spans.user_id IS 'not_pii: Foreign key to upchieve.users (the coach who waited)';

COMMENT ON COLUMN upchieve.queue_waiting_spans.joined_at IS 'not_pii: When the coach joined the queue';

COMMENT ON COLUMN upchieve.queue_waiting_spans.left_at IS 'not_pii: When the coach left the queue, null while they are in it';

COMMENT ON COLUMN upchieve.queue_waiting_spans.leave_reason IS 'not_pii: Why the coach left the queue, null while they are in it';

COMMENT ON COLUMN upchieve.queue_waiting_spans.created_at IS 'not_pii: Time of creation';

-- migrate:down
DROP TABLE upchieve.queue_waiting_spans;

