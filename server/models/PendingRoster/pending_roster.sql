/*
 @name upsertPendingRosterStudents
 @param students -> ((classId!, cleverStudentId!, userId!, firstName!, lastName!)...)
 */
INSERT INTO pending_roster (class_id, clever_student_id, user_id, first_name, last_name)
    VALUES
        :students
    ON CONFLICT (class_id, clever_student_id)
        DO UPDATE SET
            user_id = EXCLUDED.user_id, first_name = EXCLUDED.first_name, last_name = EXCLUDED.last_name, updated_at = NOW()
        WHERE (pending_roster.user_id, pending_roster.first_name, pending_roster.last_name) IS DISTINCT FROM (EXCLUDED.user_id, EXCLUDED.first_name, EXCLUDED.last_name);


/* @name syncPendingRosterForClass */
DELETE FROM pending_roster
WHERE class_id = :classId!
    AND NOT (clever_student_id = ANY (:keepCleverStudentIds!::text[]));


/* @name getPendingRosterForClass */
SELECT
    id,
    first_name,
    last_name
FROM
    pending_roster
WHERE
    class_id = :classId!
ORDER BY
    last_name ASC,
    first_name ASC;


/* @name hasPendingRosterForCleverStudent */
SELECT
    EXISTS (
        SELECT
            1
        FROM
            pending_roster
        WHERE
            clever_student_id = :cleverStudentId!) AS "exists!";


/* @name getActivePendingClassIdsForCleverStudent */
SELECT
    pr.class_id
FROM
    pending_roster pr
    JOIN teacher_classes tc ON tc.id = pr.class_id
WHERE
    pr.clever_student_id = :cleverStudentId!
    AND tc.deactivated_on IS NULL;


/* @name deletePendingRosterForCleverStudent */
DELETE FROM pending_roster
WHERE clever_student_id = :cleverStudentId!;


/* NO KEY UPDATE makes a teacher's sync and the student's claim wait for each
 other, and leaves FK checks from rows that reference the user unblocked. */
/* @name lockStudentAccounts */
SELECT
    id
FROM
    users
WHERE
    id = ANY (:userIds!::uuid[])
ORDER BY
    id
FOR NO KEY UPDATE;

