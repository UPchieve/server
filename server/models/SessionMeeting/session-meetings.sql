/* @name getActiveSessionMeetingBySessionId */
SELECT
    session_meetings.*
FROM
    session_meetings
WHERE
    session_meetings.session_id = :sessionId!
    AND NOT EXISTS (
        SELECT
            1
        FROM
            session_meetings AS replacement
        WHERE
            replacement.replaces_id = session_meetings.id);


/* @name insertSessionMeeting */
INSERT INTO session_meetings (id, external_id, provider, session_id, replaces_id, created_at, updated_at)
    VALUES (:id!, :externalId!, :provider!, :sessionId!, :replacesId, NOW(), NOW())
RETURNING
    *;


/* @name addRecordingIdToSessionMeeting */
UPDATE
    session_meetings
SET
    recording_id = :recordingId!
WHERE
    id = :id!
RETURNING
    *;

