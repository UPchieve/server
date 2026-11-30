-- migrate:up
ALTER TABLE upchieve.question_tags
    ALTER COLUMN created_at SET DEFAULT NOW(),
    ALTER COLUMN updated_at SET DEFAULT NOW();

-- migrate:down
