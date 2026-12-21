-- migrate:up
SET LOCAL lock_timeout = '5s';

-- NOT VALID: deploys run migrations before seed-updates, so existing 'Member' rows are rewritten after this.
ALTER TABLE upchieve.nths_group_members
    ADD CONSTRAINT nths_group_members_title_check CHECK (title IN ('President', 'Vice President', 'Executive Board Member')) NOT VALID;

COMMENT ON COLUMN upchieve.nths_group_members.title IS 'not_pii: Title of the user in the NTHS group; NULL means no title';

COMMENT ON COLUMN upchieve.nths_group_member_title_histories.title IS 'not_pii: Title the member was given; NULL means no title';

-- migrate:down
SET LOCAL lock_timeout = '5s';

ALTER TABLE upchieve.nths_group_members
    DROP CONSTRAINT nths_group_members_title_check;

COMMENT ON COLUMN upchieve.nths_group_members.title IS 'not_pii: Title of the user in the NTHS group';

COMMENT ON COLUMN upchieve.nths_group_member_title_histories.title IS 'not_pii: Title the member was given';

