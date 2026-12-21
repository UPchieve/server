-- migrate:up
SET LOCAL lock_timeout = '5s';

-- The rewrite is not a title change by a member, so it must not add history rows.
ALTER TABLE upchieve.nths_group_members DISABLE TRIGGER trg_record_nths_group_member_title;

UPDATE
    upchieve.nths_group_members
SET
    title = NULL
WHERE
    title = 'Member';

UPDATE
    upchieve.nths_group_members
SET
    title = 'President'
WHERE
    title = 'Co-President';

ALTER TABLE upchieve.nths_group_members ENABLE TRIGGER trg_record_nths_group_member_title;

UPDATE
    upchieve.nths_group_member_title_histories
SET
    title = NULL
WHERE
    title = 'Member';

UPDATE
    upchieve.nths_group_member_title_histories
SET
    title = 'President'
WHERE
    title = 'Co-President';

-- migrate:down
SET LOCAL lock_timeout = '5s';

-- Lossy: Co-President is not restored, and rows that were NULL before up come back as 'Member'. Run after the CHECK is dropped.
ALTER TABLE upchieve.nths_group_members DISABLE TRIGGER trg_record_nths_group_member_title;

UPDATE
    upchieve.nths_group_members
SET
    title = 'Member'
WHERE
    title IS NULL;

ALTER TABLE upchieve.nths_group_members ENABLE TRIGGER trg_record_nths_group_member_title;

UPDATE
    upchieve.nths_group_member_title_histories
SET
    title = 'Member'
WHERE
    title IS NULL;

