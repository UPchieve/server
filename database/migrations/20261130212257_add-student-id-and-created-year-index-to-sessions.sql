-- migrate:up
-- This schema is here to support the live volunteer stats query
CREATE INDEX sessions_created_year_student_id_idx ON upchieve.sessions (extract(year FROM created_at at time zone 'UTC'), student_id)
WHERE
    volunteer_id IS NOT NULL;

-- migrate:down
DROP INDEX upchieve.sessions_created_year_student_id_idx;

