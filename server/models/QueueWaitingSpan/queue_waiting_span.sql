/* @name openQueueWaitingSpan */
INSERT INTO queue_waiting_spans (id, user_id)
    VALUES (:id!, :userId!)
ON CONFLICT
    DO NOTHING
RETURNING
    joined_at;


/* @name closeQueueWaitingSpan */
UPDATE
    queue_waiting_spans
SET
    -- prevents a join/leave race that would violate the left_at >= joined_at CHECK
    left_at = GREATEST (now(), joined_at),
    leave_reason = :leaveReason!
WHERE
    user_id = :userId!
    AND left_at IS NULL
RETURNING
    id;


/* @name getOpenQueueWaitingSpans */
SELECT
    user_id,
    joined_at AS in_queue_since
FROM
    queue_waiting_spans
WHERE
    left_at IS NULL
ORDER BY
    joined_at;


/* @name getInQueueSince */
SELECT
    joined_at
FROM
    queue_waiting_spans
WHERE
    user_id = :userId!
    AND left_at IS NULL;


/* @name getQueueWaitingSpansForPeriod */
SELECT
    user_id,
    joined_at,
    left_at
FROM
    queue_waiting_spans
WHERE
    user_id = :userId!
    AND joined_at < :endingAt!
    AND (left_at IS NULL
        OR left_at > :startingAt!);

