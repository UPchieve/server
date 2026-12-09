-- migrate:up
UPDATE
    upchieve.volunteer_profiles
SET
    is_sharing_online_status = FALSE
WHERE
    info_shared_with_students IS NOT NULL
    AND NOT ('onlineStatus' = ANY (info_shared_with_students));

-- migrate:down
UPDATE
    upchieve.volunteer_profiles
SET
    is_sharing_online_status = TRUE
WHERE
    info_shared_with_students IS NOT NULL
    AND NOT ('onlineStatus' = ANY (info_shared_with_students));

