-- migrate:up
CREATE SEQUENCE upchieve.nths_chapter_number_seq;

SELECT
    setval('upchieve.nths_chapter_number_seq', COALESCE((
            SELECT
                max(substring(KEY FROM '^nths-chapter-([0-9]+)$')::int)
            FROM upchieve.nths_groups), 0) + 1, FALSE);

GRANT USAGE, SELECT, UPDATE ON SEQUENCE upchieve.nths_chapter_number_seq
    TO subway, retool;

GRANT SELECT ON SEQUENCE upchieve.nths_chapter_number_seq
    TO staff_ro;

-- migrate:down
DROP SEQUENCE upchieve.nths_chapter_number_seq;

