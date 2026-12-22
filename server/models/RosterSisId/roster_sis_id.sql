/* @name saveRosterSisId */
INSERT INTO roster_sis_ids (user_id, sis_id)
    VALUES (:userId!, :sisId!)
ON CONFLICT (user_id)
    DO UPDATE SET
        sis_id = EXCLUDED.sis_id, updated_at = NOW()
    WHERE
        roster_sis_ids.sis_id IS DISTINCT FROM EXCLUDED.sis_id;


/* @name getRosterSisIdForUser */
SELECT
    sis_id
FROM
    roster_sis_ids
WHERE
    user_id = :userId!;

