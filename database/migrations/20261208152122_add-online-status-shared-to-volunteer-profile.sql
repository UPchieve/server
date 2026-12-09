-- migrate:up
ALTER TABLE upchieve.volunteer_profiles
    ADD COLUMN is_sharing_online_status boolean NOT NULL DEFAULT TRUE;

COMMENT ON COLUMN upchieve.volunteer_profiles.is_sharing_online_status IS 'not_pii: Whether or not volunteer is sharing their online status';

-- migrate:down
ALTER TABLE upchieve.volunteer_profiles
    DROP COLUMN is_sharing_online_status;

