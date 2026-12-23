/* @name getGroupsByUser */
SELECT
    ngm.title AS member_title,
    ngm.joined_at,
    ng.id AS group_id,
    ng.name AS group_name,
    ng.key AS group_key,
    ng.invite_code,
    ng.created_at AS group_created_at,
    roles.name AS role_name,
    aff_statuses.name AS school_affiliation_status,
    aff.school_id IS NOT NULL AS has_school_on_record
FROM
    nths_group_members ngm
    INNER JOIN nths_groups ng ON ng.id = ngm.nths_group_id
    INNER JOIN nths_group_member_roles member_roles ON member_roles.user_id = :userId!
        AND member_roles.nths_group_id = ng.id
    INNER JOIN nths_group_roles roles ON roles.id = member_roles.role_id
    LEFT JOIN nths_group_school_affiliation aff ON aff.nths_group_id = ngm.nths_group_id
    LEFT JOIN nths_school_affiliation_statuses aff_statuses ON aff_statuses.id = aff.nths_school_affiliation_status_id
WHERE
    ngm.user_id = :userId!
    AND ngm.deactivated_at IS NULL;


/* @name getNTHSWelcomeEmailContext */
SELECT
    chapter.name AS "chapterName!",
    president.first_name AS "presidentFirstName"
FROM
    nths_group_members member
    JOIN nths_groups chapter ON chapter.id = member.nths_group_id
    LEFT JOIN LATERAL (
        SELECT
            users.first_name
        FROM
            nths_group_members president
            JOIN users ON users.id = president.user_id
            LEFT JOIN LATERAL (
                SELECT
                    recorded_at
                FROM
                    nths_group_member_title_histories histories
                WHERE
                    histories.nths_group_id = president.nths_group_id
                    AND histories.user_id = president.user_id
                    AND histories.title = 'President'
                ORDER BY
                    recorded_at DESC
                LIMIT 1) appointment ON TRUE
        WHERE
            president.nths_group_id = chapter.id
            AND president.title = 'President'
            AND president.deactivated_at IS NULL
            AND users.deleted IS NOT TRUE
            AND users.deactivated IS NOT TRUE
        ORDER BY
            COALESCE(appointment.recorded_at, president.joined_at) DESC,
            president.user_id
        LIMIT 1) president ON TRUE
WHERE
    member.user_id = :userId!
    AND member.deactivated_at IS NULL
    AND chapter.closed_at IS NULL
ORDER BY
    member.joined_at DESC,
    chapter.id
LIMIT 1;


/* @name getInviteCodeForGroup */
SELECT
    invite_code
FROM
    nths_groups
WHERE
    id = :id!;


/* @name getGroupByInviteCode */
SELECT
    id,
    name,
    KEY,
    created_at,
    invite_code,
    closed_at
FROM
    nths_groups
WHERE
    invite_code = :inviteCode!;


/* @name getGroupById */
SELECT
    id,
    name,
    KEY,
    created_at,
    invite_code,
    closed_at
FROM
    nths_groups
WHERE
    id = :groupId!;


/* FOR SHARE makes a close that sets closed_at before ending memberships wait
 for the caller's transaction to commit. */
/* @name getGroupClosedAtForShare */
SELECT
    closed_at
FROM
    nths_groups
WHERE
    id = :groupId! FOR SHARE;


/* NO KEY UPDATE leaves FK checks from rows that reference the chapter
 unblocked. */
/* @name lockGroupForMemberChange */
SELECT
    id
FROM
    nths_groups
WHERE
    id = :groupId!
FOR NO KEY UPDATE;


/* Leaving a chapter keeps the nths_group_member_roles row, so without the
 nths_group_members join a departed admin still reads as an admin contact. */
/* @name getNTHSGroupAdminsContactInfo */
SELECT
    u.id AS user_id,
    u.first_name,
    COALESCE(u.proxy_email, u.email) AS "email!",
    g.name AS chapter_name,
    :groupId!::uuid AS nths_group_id
FROM
    nths_group_member_roles mr
    JOIN nths_group_roles roles ON roles.id = mr.role_id
    JOIN nths_groups g ON g.id = mr.nths_group_id
    JOIN users u ON U.id = mr.user_id
    JOIN nths_group_members ngm ON ngm.user_id = mr.user_id
        AND ngm.nths_group_id = mr.nths_group_id
        AND ngm.deactivated_at IS NULL
WHERE
    mr.nths_group_id = :groupId!::uuid
    AND roles.name = 'admin'
    AND u.deleted IS NOT TRUE;


/* @name getAdvisorContactInfo */
SELECT
    first_name,
    last_name,
    email,
    nths_group_id,
    g.name AS chapter_name
FROM
    nths_advisors
    JOIN nths_groups g ON g.id = nths_advisors.nths_group_id
WHERE
    nths_group_id = :groupId!;


/* @name joinGroupById */
INSERT INTO nths_group_members ("nths_group_id", "user_id", "title")
    VALUES (:groupId!, :userId!, :title)
RETURNING
    *;


/* @name insertNthsGroupMemberRole */
INSERT INTO nths_group_member_roles (user_id, nths_group_id, role_id)
SELECT
    :userId!,
    :nthsGroupId!,
    roles.id
FROM
    nths_group_roles roles
WHERE
    roles.name = :roleName!
RETURNING
    *;


/* @name upsertNthsGroupMemberRole */
INSERT INTO nths_group_member_roles (user_id, nths_group_id, role_id)
SELECT
    :userId!,
    :nthsGroupId!,
    roles.id
FROM
    nths_group_roles roles
WHERE
    roles.name = :roleName!
ON CONFLICT (user_id,
    nths_group_id)
    DO UPDATE SET
        role_id = EXCLUDED.role_id,
        updated_at = NOW()
    RETURNING
        *,
        :roleName AS role_name;


/* Leaving a chapter keeps the nths_group_member_roles row, so without the
 deactivated_at predicate a departed admin still reads as an admin. */
/* @name getActiveGroupMember */
SELECT
    m.*,
    roles.name AS role_name
FROM
    nths_group_members m
    JOIN nths_group_member_roles member_roles ON member_roles.user_id = m.user_id
        AND member_roles.nths_group_id = m.nths_group_id
    JOIN nths_group_roles roles ON roles.id = member_roles.role_id
WHERE
    m.user_id = :userId!
    AND m.nths_group_id = :nthsGroupId!
    AND m.deactivated_at IS NULL;


/* @name getGroupMembers */
SELECT
    ngm.*,
    roles.name AS role_name,
    LEFT (users.last_name,
        1) AS last_initial,
    users.first_name,
    users.deleted IS TRUE AS deleted
FROM
    nths_group_members ngm
    JOIN nths_group_member_roles member_roles ON member_roles.nths_group_id = :groupId!
        AND member_roles.user_id = ngm.user_id
    JOIN nths_group_roles roles ON roles.id = member_roles.role_id
    JOIN users ON users.id = ngm.user_id
WHERE
    ngm.nths_group_id = :groupId!;


/* @name updateNthsGroupMemberTitle */
UPDATE
    nths_group_members
SET
    title = :title,
    updated_at = NOW()
WHERE
    user_id = :userId!
    AND nths_group_id = :nthsGroupId!
    AND deactivated_at IS NULL;


/* @name nextDefaultChapterNumber */
SELECT
    nextval('upchieve.nths_chapter_number_seq')::int AS "number!";


/* @name createGroup */
INSERT INTO nths_groups (id, invite_code, name, KEY)
    VALUES (generate_ulid (), :inviteCode!, :name!, :key!)
RETURNING
    id, name, KEY, created_at, invite_code;


/* Removing someone who already left keeps their original departure time, which
 bounds the sessions their chapter counts. */
/* @name deactivateGroupMember */
UPDATE
    nths_group_members
SET
    deactivated_at = NOW(),
    updated_at = NOW()
WHERE
    user_id = :userId!
    AND nths_group_id = :groupId!
    AND deactivated_at IS NULL;


/* @name updateGroupName */
UPDATE
    nths_groups
SET
    name = :name!,
    updated_at = NOW()
WHERE
    id = :groupId!
RETURNING
    id,
    name,
    KEY,
    created_at,
    invite_code;


/* @name insertNthsGroupAction */
INSERT INTO nths_group_actions (nths_group_id, nths_action_id)
SELECT
    :groupId!,
    actions.id
FROM
    nths_actions actions
WHERE
    actions.name = :actionName!
RETURNING
    id,
    nths_group_id AS group_id,
    nths_action_id AS action_id,
    created_at,
    :actionName! AS action_name;


/* No unique_action_per_group constraint since 20260213143219, so an action
 recorded twice has two rows and this deletes both. */
/* @name deleteNthsGroupAction */
DELETE FROM nths_group_actions
WHERE nths_group_id = :groupId!
    AND nths_action_id IN (
        SELECT
            id
        FROM
            nths_actions
        WHERE
            name = :actionName!);


/* @name getAllNthsGroupActionsByGroupId */
SELECT
    nga.id,
    nga.nths_group_id AS group_id,
    nga.nths_action_id AS action_id,
    nga.created_at,
    actions.name AS action_name
FROM
    nths_group_actions nga
    JOIN nths_actions actions ON actions.id = nga.nths_action_id
WHERE
    nths_group_id = :groupId!;


/* @name getNthsActions */
SELECT
    actions.id,
    actions.name
FROM
    nths_actions actions;


/* @name lockSchoolAffiliation */
SELECT
    nths_school_affiliation_status_id = (
        SELECT
            id
        FROM
            nths_school_affiliation_statuses
        WHERE
            name = 'AFFILIATED') AS is_affiliated
FROM
    nths_group_school_affiliation
WHERE
    nths_group_id = :nthsGroupId!
FOR UPDATE;


/* @name upsertSchoolAffiliationStatus */
INSERT INTO nths_group_school_affiliation (nths_group_id, nths_school_affiliation_status_id)
SELECT
    :nthsGroupId!,
    statuses.id
FROM
    nths_school_affiliation_statuses statuses
WHERE
    statuses.name = :status!
ON CONFLICT (nths_group_id)
    DO UPDATE SET
        nths_school_affiliation_status_id = EXCLUDED.nths_school_affiliation_status_id,
        updated_at = NOW()
    RETURNING
        *,
        :status! AS status;


/* @name insertSchoolAffiliation */
INSERT INTO nths_group_school_affiliation (nths_group_id, nths_school_affiliation_status_id, school_id)
SELECT
    :nthsGroupId!,
    statuses.id,
    :schoolId!
FROM
    nths_school_affiliation_statuses statuses
WHERE
    statuses.name = :status!
RETURNING
    nths_group_id;


/* @name upsertNthsAdvisor */
INSERT INTO nths_advisors (id, nths_group_id, first_name, last_name, email, phone, phone_extension, title, school_id)
    VALUES (generate_ulid (), :nthsGroupId!, :firstName!, :lastName!, :email!, :phone, :phoneExtension, :title!, :schoolId)
ON CONFLICT (email)
    DO UPDATE SET
        first_name = EXCLUDED.first_name, last_name = EXCLUDED.last_name, phone = EXCLUDED.phone, phone_extension = EXCLUDED.phone_extension, title = EXCLUDED.title, school_id = EXCLUDED.school_id, updated_at = NOW()
    WHERE
        nths_advisors.nths_group_id = EXCLUDED.nths_group_id
    RETURNING
        *;


/* Uses a COALESCE rather than a plain assignment to prevent "moving" a chapter
 to another school than the one it was already associated with. Any mismatch is
 reported from here for use by the calling method to respond appropriately */
/* @name addSchoolToSchoolAffiliation */
UPDATE
    nths_group_school_affiliation
SET
    school_id = COALESCE(school_id, :schoolId),
    updated_at = NOW()
WHERE
    nths_group_id = :nthsGroupId!
RETURNING
    school_id,
    :schoolId::uuid IS NOT NULL
    AND school_id IS DISTINCT FROM :schoolId AS mismatched;


/* @name getLatestNthsChapterStatus */
WITH ranked_by_timestamp AS (
    SELECT
        nths_group_id AS group_id,
        nths_chapter_status_id,
        created_at,
        ROW_NUMBER() OVER (ORDER BY created_at DESC) AS rn
    FROM
        nths_chapters_statuses
    WHERE
        nths_group_id = :groupId!
    LIMIT 1
)
SELECT
    cs.group_id,
    cs.nths_chapter_status_id AS status_id,
    cs.created_at,
    statuses.name AS status_name
FROM
    ranked_by_timestamp cs
    JOIN nths_chapter_statuses statuses ON statuses.id = cs.nths_chapter_status_id
WHERE
    cs.rn = 1;


/* @name insertStatusForNthsChapter */
INSERT INTO nths_chapters_statuses (nths_group_id, nths_chapter_status_id)
SELECT
    :groupId!,
    statuses.id
FROM
    nths_chapter_statuses statuses
WHERE
    statuses.name = :statusName!
RETURNING
    nths_group_id AS group_id,
    nths_chapter_status_id AS status_id,
    created_at,
    :statusName! AS status_name;


/* @name getAllNthsGroupsWithStatus */
SELECT
    groups.id AS group_id,
    chapter_status.nths_chapter_status_id AS status_id,
    chapter_statuses.name AS status_name,
    school_aff.nths_school_affiliation_status_id AS school_affiliation_status_id,
    school_aff_statuses.name AS school_affiliation_status_name
FROM
    nths_groups GROUPS
    LEFT JOIN nths_chapters_statuses chapter_status ON chapter_status.nths_group_id = groups.id
    LEFT JOIN nths_chapter_statuses chapter_statuses ON chapter_statuses.id = chapter_status.nths_chapter_status_id
    LEFT JOIN nths_group_school_affiliation school_aff ON school_aff.nths_group_id = groups.id
    LEFT JOIN nths_school_affiliation_statuses school_aff_statuses ON school_aff_statuses.id = school_aff.nths_school_affiliation_status_id
WHERE
    groups.closed_at IS NULL;


/* Hours stay counted for a member later banned, deleted or departed, since
 dropping a banned member would disclose the ban to their peers.
 users.deactivated is the notifications opt-out, so members_tutoring_this_year
 does not check it. */
/* @name getNthsChapterImpact */
SELECT
    count(*) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
        AND s.volunteer_joined_at < :endsAt!)::int AS sessions_completed_this_year,
    count(*)::int AS sessions_completed_all_time,
    count(DISTINCT s.student_id) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
        AND s.volunteer_joined_at < :endsAt!)::int AS students_helped_this_year,
    count(DISTINCT s.student_id)::int AS students_helped_all_time,
    round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
                AND s.volunteer_joined_at < :endsAt!), 0) / 3600000::numeric, 2)::float AS hours_tutored_this_year,
    round(COALESCE(sum(s.time_tutored), 0) / 3600000::numeric, 2)::float AS hours_tutored_all_time,
    count(DISTINCT m.user_id) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
        AND s.volunteer_joined_at < :endsAt!
        AND m.deactivated_at IS NULL
        AND u.deleted IS NOT TRUE
        AND vp.onboarded IS TRUE
        AND vp.approved IS TRUE)::int AS members_tutoring_this_year,
    EXISTS (
        SELECT
            1
        FROM
            nths_chapters_statuses cs
            JOIN nths_chapter_statuses st ON st.id = cs.nths_chapter_status_id
        WHERE
            cs.nths_group_id = :groupId!
            AND st.name = 'OFFICIAL') AS has_official_status
FROM
    nths_group_members m
    JOIN users u ON u.id = m.user_id
    LEFT JOIN volunteer_profiles vp ON vp.user_id = m.user_id
    JOIN sessions s ON s.volunteer_id = m.user_id
        AND s.ended_at IS NOT NULL
        AND s.time_tutored > :minSessionLength!::int
        AND s.volunteer_joined_at >= m.joined_at
        AND (m.deactivated_at IS NULL
            OR s.volunteer_joined_at < m.deactivated_at)
    JOIN users student ON student.id = s.student_id
        AND student.test_user IS FALSE
WHERE
    m.nths_group_id = :groupId!
    AND u.test_user IS FALSE;


/* users.deactivated is the notifications opt-out, so it leaves account_closed
 false. Some members have no volunteer_profiles row. */
/* @name getNthsChapterRoster */
SELECT
    m.user_id,
    m.title,
    m.joined_at,
    u.first_name,
    LEFT (u.last_name,
        1) AS last_initial,
    roles.name AS role_name,
    COALESCE(vp.onboarded, FALSE) AS training_complete,
    COALESCE(vp.approved, FALSE) AS safety_approved,
    u.deleted IS TRUE AS account_closed,
    act.sessions_this_year,
    act.hours_this_year,
    act.hours_this_week,
    act.hours_last_two_weeks,
    act.hours_this_month,
    act.hours_all_time,
    act.sessions_this_week,
    act.sessions_last_two_weeks,
    act.sessions_this_month,
    act.sessions_all_time,
    act.hours_range,
    act.sessions_range,
    act.last_active_at,
    act.students_helped_this_year,
    COALESCE(subj.subjects, ARRAY[]::text[]) AS subjects
FROM
    nths_group_members m
    JOIN users u ON u.id = m.user_id
    JOIN nths_group_member_roles member_roles ON member_roles.user_id = m.user_id
        AND member_roles.nths_group_id = m.nths_group_id
    JOIN nths_group_roles roles ON roles.id = member_roles.role_id
    LEFT JOIN volunteer_profiles vp ON vp.user_id = m.user_id
    LEFT JOIN LATERAL (
        SELECT
            count(*) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
                    AND s.volunteer_joined_at < :endsAt!)::int AS sessions_this_year,
                round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
                            AND s.volunteer_joined_at < :endsAt!), 0) / 3600000::numeric, 2)::float AS hours_this_year,
                round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :weekStartsAt!
                            AND s.volunteer_joined_at < :periodEndsAt!), 0) / 3600000::numeric, 2)::float AS hours_this_week,
                round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :lastTwoWeeksStartsAt!
                            AND s.volunteer_joined_at < :periodEndsAt!), 0) / 3600000::numeric, 2)::float AS hours_last_two_weeks,
                round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :monthStartsAt!
                            AND s.volunteer_joined_at < :periodEndsAt!), 0) / 3600000::numeric, 2)::float AS hours_this_month,
                round(COALESCE(sum(s.time_tutored), 0) / 3600000::numeric, 2)::float AS hours_all_time,
                count(*) FILTER (WHERE s.volunteer_joined_at >= :weekStartsAt!
                    AND s.volunteer_joined_at < :periodEndsAt!)::int AS sessions_this_week,
                count(*) FILTER (WHERE s.volunteer_joined_at >= :lastTwoWeeksStartsAt!
                    AND s.volunteer_joined_at < :periodEndsAt!)::int AS sessions_last_two_weeks,
                count(*) FILTER (WHERE s.volunteer_joined_at >= :monthStartsAt!
                    AND s.volunteer_joined_at < :periodEndsAt!)::int AS sessions_this_month,
                count(*)::int AS sessions_all_time,
                round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :rangeStartsAt
                            AND s.volunteer_joined_at < :rangeEndsAt), 0) / 3600000::numeric, 2)::float AS hours_range,
                count(*) FILTER (WHERE s.volunteer_joined_at >= :rangeStartsAt
                    AND s.volunteer_joined_at < :rangeEndsAt)::int AS sessions_range,
                max(s.volunteer_joined_at) AS last_active_at,
                count(DISTINCT s.student_id) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
                    AND s.volunteer_joined_at < :endsAt!)::int AS students_helped_this_year
            FROM
                sessions s
            JOIN users student ON student.id = s.student_id
                AND student.test_user IS FALSE
        WHERE
            s.volunteer_id = m.user_id
            AND s.ended_at IS NOT NULL
            AND s.time_tutored > :minSessionLength!::int
            AND s.volunteer_joined_at >= m.joined_at
            AND (m.deactivated_at IS NULL
                OR s.volunteer_joined_at < m.deactivated_at)) act ON TRUE
    LEFT JOIN LATERAL (
        SELECT
            array_agg(subj_row.display_name ORDER BY lower(subj_row.display_name)
                COLLATE "C") AS subjects
        FROM
            users_unlocked_subjects_view unlocked
            CROSS JOIN LATERAL unnest(unlocked.unlocked_subjects) AS unlocked_name
            JOIN subjects subj_row ON subj_row.name = unlocked_name
                AND subj_row.active
        WHERE
            unlocked.user_id = m.user_id) subj ON TRUE
WHERE
    m.nths_group_id = :groupId!
    AND m.deactivated_at IS NULL
    AND u.test_user IS FALSE
ORDER BY
    u.first_name,
    m.user_id;


/* @name closeGroup */
UPDATE
    nths_groups
SET
    closed_at = COALESCE(:closedAt, NOW()),
    updated_at = NOW()
WHERE
    id = :groupId!
    AND closed_at IS NULL
RETURNING
    id;


/* @name endAllGroupMemberships */
UPDATE
    nths_group_members t
SET
    deactivated_at = g.closed_at,
    updated_at = NOW()
FROM
    nths_groups g
WHERE
    g.id = t.nths_group_id
    AND t.nths_group_id = :groupId!
    AND t.deactivated_at IS NULL;


/* @name releaseGroupSchoolAffiliation */
UPDATE
    nths_group_school_affiliation t
SET
    released_at = g.closed_at,
    updated_at = NOW()
FROM
    nths_groups g
WHERE
    g.id = t.nths_group_id
    AND t.nths_group_id = :groupId!
    AND t.released_at IS NULL;


/* @name getChapterCloseReport */
SELECT
    g.id,
    g.name,
    g.created_at,
    g.closed_at,
    s.name AS school_name,
    (
        SELECT
            count(*)::int
        FROM
            nths_group_members m
            JOIN users u ON u.id = m.user_id
        WHERE
            m.nths_group_id = g.id
            AND m.deactivated_at IS NULL
            AND u.deleted IS NOT TRUE) AS current_member_count
FROM
    nths_groups g
    LEFT JOIN nths_group_school_affiliation aff ON aff.nths_group_id = g.id
        AND aff.released_at IS NULL
    LEFT JOIN schools s ON s.id = aff.school_id
WHERE
    g.id = ANY (:groupIds!::uuid[])
ORDER BY
    g.name;


/* @name getChapterPresidents */
SELECT
    m.nths_group_id,
    u.first_name,
    u.last_name
FROM
    nths_group_members m
    JOIN users u ON u.id = m.user_id
WHERE
    m.nths_group_id = ANY (:groupIds!::uuid[])
    AND m.title = 'President'
    AND m.deactivated_at IS NULL
    AND u.deleted IS NOT TRUE
ORDER BY
    u.last_name,
    u.first_name;


/* @name getNthsGroupMemberForStaff */
SELECT
    u.first_name,
    u.last_name,
    u.email,
    g.name AS chapter_name,
    g.closed_at AS chapter_closed_at
FROM
    nths_group_members m
    JOIN users u ON u.id = m.user_id
    JOIN nths_groups g ON g.id = m.nths_group_id
WHERE
    m.nths_group_id = :groupId!
    AND m.user_id = :userId!;


/* @name hasNthsGroupMemberRow */
SELECT
    EXISTS (
        SELECT
            1
        FROM
            nths_group_members
        WHERE
            nths_group_id = :groupId!
            AND user_id = :userId!) AS "exists!";


/* @name getActiveMemberCounts */
SELECT
    nths_group_id AS group_id,
    count(*)::int AS members_count
FROM
    nths_group_members
WHERE
    nths_group_id = ANY (:groupIds!::uuid[])
    AND deactivated_at IS NULL
GROUP BY
    nths_group_id;


/* @name getTutoringMemberCounts */
SELECT
    membership.nths_group_id AS group_id,
    count(*)::int AS tutoring_members_count
FROM
    nths_group_members membership
    JOIN users volunteer ON volunteer.id = membership.user_id
        AND volunteer.test_user IS FALSE
        AND volunteer.deleted IS NOT TRUE
WHERE
    membership.nths_group_id = ANY (:groupIds!::uuid[])
    AND membership.deactivated_at IS NULL
    AND EXISTS (
        SELECT
            1
        FROM
            sessions session
            JOIN users student ON student.id = session.student_id
                AND student.test_user IS FALSE
        WHERE
            session.volunteer_id = membership.user_id
            AND session.ended_at IS NOT NULL
            AND session.time_tutored > :minSessionLength!::int
            AND session.volunteer_joined_at >= membership.joined_at)
GROUP BY
    membership.nths_group_id;


/* @name getSchoolHasOpenChapter */
SELECT
    EXISTS (
        SELECT
            1
        FROM
            nths_group_school_affiliation aff
            JOIN nths_groups ng ON ng.id = aff.nths_group_id
        WHERE
            aff.school_id = :schoolId!
            AND aff.released_at IS NULL
            AND ng.closed_at IS NULL) AS has_open_chapter;


/* @name getMemberDay3Recipients */
SELECT
    m.user_id,
    COALESCE(u.proxy_email, u.email) AS "email!",
    g.name AS chapter_name,
    g.id AS group_id,
    u.first_name,
    COALESCE(vp.onboarded, FALSE) AS "onboarded!"
FROM
    nths_group_members m
    JOIN users u ON u.id = m.user_id
    JOIN nths_groups g ON g.id = m.nths_group_id
    LEFT JOIN volunteer_profiles vp ON vp.user_id = m.user_id
WHERE
    m.joined_at <= NOW() - INTERVAL '3 days'
    AND m.deactivated_at IS NULL
    AND g.closed_at IS NULL
    AND u.deactivated IS NOT TRUE
    AND u.deleted IS NOT TRUE
    AND m.title IS DISTINCT FROM 'President'
    AND NOT EXISTS (
        SELECT
            1
        FROM
            sessions s
        WHERE
            s.volunteer_id = m.user_id
            AND s.volunteer_joined_at >= m.joined_at
            AND s.time_tutored > 0)
    AND NOT EXISTS (
        SELECT
            1
        FROM
            notifications n
        WHERE
            n.user_id = m.user_id
            AND n.email_template_id = :emailTemplateId!
            AND n.sent_at >= m.joined_at);

