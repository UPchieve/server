/* @name latestCandidateApplicationStatus */
SELECT
    status
FROM
    nths_candidate_applications
WHERE
    user_id = :userId!
ORDER BY
    created_at DESC,
    id DESC
LIMIT 1;


/* Separate from latestCandidateApplicationStatus because the groups page reads
 the status for every user without a chapter and has no use for the responses
 blob. */
/* @name latestCandidateApplication */
SELECT
    id,
    user_id,
    status,
    school_id,
    unlisted_school,
    form_version,
    responses,
    denied_notes,
    decided_at,
    activated_at,
    created_at
FROM
    nths_candidate_applications
WHERE
    user_id = :userId!
ORDER BY
    created_at DESC,
    id DESC
LIMIT 1;


/* The inner join to volunteer_profiles is what excludes students: they have no
 row, so the query returns nothing. current_grade_name comes from a view that
 advances the stored grade by academic year, so it is the value to show an
 applicant rather than the raw users_grade_levels row. */
/* @name candidateApplicationEligibility */
SELECT
    users.ban_type,
    current_grade_levels.current_grade_name,
    EXISTS (
        SELECT
            1
        FROM
            nths_group_members
        WHERE
            nths_group_members.user_id = users.id
            AND nths_group_members.deactivated_at IS NULL) AS is_active_chapter_member,
    EXISTS (
        SELECT
            1
        FROM
            nths_candidate_applications
        WHERE
            nths_candidate_applications.user_id = users.id) AS has_previous_application
FROM
    users
    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
    LEFT JOIN current_grade_levels ON current_grade_levels.user_id = users.id
WHERE
    users.id = :userId!;


/* Dedup is the partial unique index on (user_id) WHERE status = 'applied'; a
 duplicate raises 23505. The returned columns match latestCandidateApplication so
 both feed the same mapper. */
/* @name createCandidateApplication */
INSERT INTO nths_candidate_applications (user_id, status, school_id, unlisted_school, form_version, responses)
    VALUES (:userId!, 'applied', :schoolId, :unlistedSchool, :formVersion!, :responses!)
RETURNING
    id, user_id, status, school_id, unlisted_school, form_version, responses, denied_notes, decided_at, activated_at, created_at;


/* Deciding in place rather than inserting a second row; an 'applied' row left
 behind would hold nths_one_pending_application_per_user forever and lock the
 applicant out of reapplying. The outer status check is rechecked after the row
 lock, so of two concurrent decisions the loser updates nothing instead of
 overwriting the winner.

 activated_at is stamped with the approval, which makes the reveal delay zero for
 now. Introducing the real delay means leaving it null here and letting a job set
 it later, rather than another schema change. The CASE keeps
 activation_requires_approval satisfied on a denial. */
/* @name decideCandidateApplication */
UPDATE
    nths_candidate_applications
SET
    status = :status!,
    denied_notes = :deniedNotes,
    decided_at = NOW(),
    activated_at = CASE WHEN :status!::nths_candidate_application_status = 'approved' THEN
        NOW()
    END,
    updated_at = NOW()
WHERE
    id = (
        SELECT
            id
        FROM
            nths_candidate_applications
        WHERE
            user_id = :userId!
            AND status = 'applied'
        ORDER BY
            created_at DESC,
            id DESC
        LIMIT 1)
AND status = 'applied'
RETURNING
    id,
    user_id,
    status,
    school_id,
    unlisted_school,
    form_version,
    responses,
    denied_notes,
    decided_at,
    activated_at,
    created_at;


/* The approval a coach founds from: its school, and activated_at for the
 founding deadline. Ordered by activation so a later approval wins if a user
 somehow holds two. */
/* @name activatedCandidateApplication */
SELECT
    id,
    school_id,
    activated_at
FROM
    nths_candidate_applications
WHERE
    user_id = :userId!
    AND activated_at IS NOT NULL
ORDER BY
    activated_at DESC,
    id DESC
LIMIT 1;


/* @name needsApplicationStatusEmail */
SELECT
    nths.user_id,
    COALESCE(u.proxy_email, u.email) AS "email!",
    u.first_name,
    nths.activated_at
FROM
    nths_candidate_applications nths
    JOIN users u ON u.id = nths.user_id
WHERE
    nths.status = :application_status!
    AND (:application_status!::nths_candidate_application_status <> 'approved'
        OR nths.activated_at IS NOT NULL)
    AND nths.decided_at >= :cohort_start!
    AND NOT EXISTS (
        SELECT
            1
        FROM
            notifications notifications
        WHERE
            notifications.user_id = nths.user_id
            AND notifications.email_template_id = :email_template_id!
            AND notifications.sent_at >= :cohort_start!);


/* @name activeCampaignPresidents */
SELECT
    application.id AS application_id,
    COALESCE(president.user_id, application.user_id) AS user_id,
    application.activated_at AS approved_at,
    COALESCE(president.first_name, users.first_name) AS first_name,
    COALESCE(president.email, users.proxy_email, users.email) AS "email!",
    ARRAY ( SELECT DISTINCT
            history.user_id
        FROM
            nths_group_member_title_histories history
        WHERE
            history.nths_group_id = chapter.id
            AND history.title = 'President'
        UNION
        SELECT
            application.user_id
        UNION
        SELECT
            president.user_id
        WHERE
            president.user_id IS NOT NULL) AS campaign_user_ids,
    chapter.id AS chapter_id,
    chapter.name AS chapter_name,
    chapter.key AS chapter_key,
    chapter.invite_code,
    (EXISTS (
            SELECT
                1
            FROM
                nths_group_checklist_item_progress progress
            WHERE
                progress.nths_group_id = chapter.id
                AND progress.item_key = 'complete-president-orientation'
                AND progress.status = 'complete')
            OR EXISTS (
                SELECT
                    1
                FROM
                    nths_group_actions group_action
                    JOIN nths_actions action ON action.id = group_action.nths_action_id
                WHERE
                    group_action.nths_group_id = chapter.id
                    AND action.name = 'ATTENDED ORIENTATION')) AS "orientation_complete!",
        latest_status.status_name AS chapter_status
    FROM
        nths_candidate_applications application
        JOIN users ON users.id = application.user_id
        LEFT JOIN nths_group_members membership ON membership.user_id = application.user_id
        LEFT JOIN nths_groups chapter ON chapter.id = membership.nths_group_id
        LEFT JOIN LATERAL (
            SELECT
                member.user_id,
                account.first_name,
                COALESCE(account.proxy_email, account.email) AS email
            FROM
                nths_group_members member
                JOIN users account ON account.id = member.user_id
                LEFT JOIN LATERAL (
                    SELECT
                        recorded_at
                    FROM
                        nths_group_member_title_histories history
                    WHERE
                        history.nths_group_id = member.nths_group_id
                        AND history.user_id = member.user_id
                        AND history.title = 'President'
                    ORDER BY
                        recorded_at DESC
                    LIMIT 1) appointment ON TRUE
            WHERE
                member.nths_group_id = chapter.id
                AND member.title = 'President'
                AND member.deactivated_at IS NULL
                AND account.deleted IS NOT TRUE
                AND account.deactivated IS NOT TRUE
            ORDER BY
                COALESCE(appointment.recorded_at, member.joined_at) DESC,
                member.user_id
            LIMIT 1) president ON TRUE
    LEFT JOIN LATERAL (
        SELECT
            statuses.name AS status_name
        FROM
            nths_chapters_statuses chapter_status
            JOIN nths_chapter_statuses statuses ON statuses.id = chapter_status.nths_chapter_status_id
        WHERE
            chapter_status.nths_group_id = chapter.id
        ORDER BY
            chapter_status.created_at DESC
        LIMIT 1) latest_status ON TRUE
WHERE
    application.activated_at IS NOT NULL
    AND application.activated_at >= :cohortStart!
    AND (chapter.id IS NULL
        AND users.deleted IS NOT TRUE
        AND users.deactivated IS NOT TRUE
        OR chapter.closed_at IS NULL
        AND latest_status.status_name = 'PENDING'
        AND president.user_id IS NOT NULL)
ORDER BY
    application.activated_at,
    application.id;

