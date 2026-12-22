-- migrate:up
ALTER TYPE upchieve.moderation_system
    ADD VALUE 'guardrail';

-- migrate:down
ALTER TYPE upchieve.moderation_system RENAME TO moderation_system_markedfordelete;

CREATE TYPE upchieve.moderation_system AS ENUM (
    'regex',
    'ai'
);

ALTER TABLE upchieve.censored_session_messages
    ALTER COLUMN censored_by TYPE upchieve.moderation_system
    USING replace(censored_by::text, 'guardrail', 'ai')::upchieve.moderation_system;

ALTER TABLE upchieve.censored_direct_messages
    ALTER COLUMN censored_by TYPE upchieve.moderation_system
    USING censored_by::text::upchieve.moderation_system;

DROP TYPE upchieve.moderation_system_markedfordelete;

