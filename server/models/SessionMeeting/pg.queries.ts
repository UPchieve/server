/** Types generated for queries found in "server/models/SessionMeeting/session-meetings.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

/** 'GetActiveSessionMeetingBySessionId' parameters type */
export interface IGetActiveSessionMeetingBySessionIdParams {
  sessionId: string;
}

/** 'GetActiveSessionMeetingBySessionId' return type */
export interface IGetActiveSessionMeetingBySessionIdResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: External meeting provider identifier */
  externalId: string;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Audio/screenshare meeting provider name */
  provider: string;
  /** not_pii: External identifier for the meeting recording */
  recordingId: string | null;
  /** not_pii: Foreign key to upchieve.session_meetings; the meeting this one replaced after the provider ended it, null for the session's first meeting */
  replacesId: string | null;
  /** not_pii: Foreign key to upchieve.sessions */
  sessionId: string;
  /** not_pii */
  updatedAt: Date;
}

/** 'GetActiveSessionMeetingBySessionId' query type */
export interface IGetActiveSessionMeetingBySessionIdQuery {
  params: IGetActiveSessionMeetingBySessionIdParams;
  result: IGetActiveSessionMeetingBySessionIdResult;
}

const getActiveSessionMeetingBySessionIdIR: any = {"usedParamSet":{"sessionId":true},"params":[{"name":"sessionId","required":true,"transform":{"type":"scalar"},"locs":[{"a":96,"b":106}]}],"statement":"SELECT\n    session_meetings.*\nFROM\n    session_meetings\nWHERE\n    session_meetings.session_id = :sessionId!\n    AND NOT EXISTS (\n        SELECT\n            1\n        FROM\n            session_meetings AS replacement\n        WHERE\n            replacement.replaces_id = session_meetings.id)"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     session_meetings.*
 * FROM
 *     session_meetings
 * WHERE
 *     session_meetings.session_id = :sessionId!
 *     AND NOT EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             session_meetings AS replacement
 *         WHERE
 *             replacement.replaces_id = session_meetings.id)
 * ```
 */
export const getActiveSessionMeetingBySessionId = new PreparedQuery<IGetActiveSessionMeetingBySessionIdParams,IGetActiveSessionMeetingBySessionIdResult>(getActiveSessionMeetingBySessionIdIR);


/** 'InsertSessionMeeting' parameters type */
export interface IInsertSessionMeetingParams {
  externalId: string;
  id: string;
  provider: string;
  replacesId?: string | null | void;
  sessionId: string;
}

/** 'InsertSessionMeeting' return type */
export interface IInsertSessionMeetingResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: External meeting provider identifier */
  externalId: string;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Audio/screenshare meeting provider name */
  provider: string;
  /** not_pii: External identifier for the meeting recording */
  recordingId: string | null;
  /** not_pii: Foreign key to upchieve.session_meetings; the meeting this one replaced after the provider ended it, null for the session's first meeting */
  replacesId: string | null;
  /** not_pii: Foreign key to upchieve.sessions */
  sessionId: string;
  /** not_pii */
  updatedAt: Date;
}

/** 'InsertSessionMeeting' query type */
export interface IInsertSessionMeetingQuery {
  params: IInsertSessionMeetingParams;
  result: IInsertSessionMeetingResult;
}

const insertSessionMeetingIR: any = {"usedParamSet":{"id":true,"externalId":true,"provider":true,"sessionId":true,"replacesId":true},"params":[{"name":"id","required":true,"transform":{"type":"scalar"},"locs":[{"a":118,"b":121}]},{"name":"externalId","required":true,"transform":{"type":"scalar"},"locs":[{"a":124,"b":135}]},{"name":"provider","required":true,"transform":{"type":"scalar"},"locs":[{"a":138,"b":147}]},{"name":"sessionId","required":true,"transform":{"type":"scalar"},"locs":[{"a":150,"b":160}]},{"name":"replacesId","required":false,"transform":{"type":"scalar"},"locs":[{"a":163,"b":173}]}],"statement":"INSERT INTO session_meetings (id, external_id, provider, session_id, replaces_id, created_at, updated_at)\n    VALUES (:id!, :externalId!, :provider!, :sessionId!, :replacesId, NOW(), NOW())\nRETURNING\n    *"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO session_meetings (id, external_id, provider, session_id, replaces_id, created_at, updated_at)
 *     VALUES (:id!, :externalId!, :provider!, :sessionId!, :replacesId, NOW(), NOW())
 * RETURNING
 *     *
 * ```
 */
export const insertSessionMeeting = new PreparedQuery<IInsertSessionMeetingParams,IInsertSessionMeetingResult>(insertSessionMeetingIR);


/** 'AddRecordingIdToSessionMeeting' parameters type */
export interface IAddRecordingIdToSessionMeetingParams {
  id: string;
  recordingId: string;
}

/** 'AddRecordingIdToSessionMeeting' return type */
export interface IAddRecordingIdToSessionMeetingResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: External meeting provider identifier */
  externalId: string;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Audio/screenshare meeting provider name */
  provider: string;
  /** not_pii: External identifier for the meeting recording */
  recordingId: string | null;
  /** not_pii: Foreign key to upchieve.session_meetings; the meeting this one replaced after the provider ended it, null for the session's first meeting */
  replacesId: string | null;
  /** not_pii: Foreign key to upchieve.sessions */
  sessionId: string;
  /** not_pii */
  updatedAt: Date;
}

/** 'AddRecordingIdToSessionMeeting' query type */
export interface IAddRecordingIdToSessionMeetingQuery {
  params: IAddRecordingIdToSessionMeetingParams;
  result: IAddRecordingIdToSessionMeetingResult;
}

const addRecordingIdToSessionMeetingIR: any = {"usedParamSet":{"recordingId":true,"id":true},"params":[{"name":"recordingId","required":true,"transform":{"type":"scalar"},"locs":[{"a":51,"b":63}]},{"name":"id","required":true,"transform":{"type":"scalar"},"locs":[{"a":80,"b":83}]}],"statement":"UPDATE\n    session_meetings\nSET\n    recording_id = :recordingId!\nWHERE\n    id = :id!\nRETURNING\n    *"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     session_meetings
 * SET
 *     recording_id = :recordingId!
 * WHERE
 *     id = :id!
 * RETURNING
 *     *
 * ```
 */
export const addRecordingIdToSessionMeeting = new PreparedQuery<IAddRecordingIdToSessionMeetingParams,IAddRecordingIdToSessionMeetingResult>(addRecordingIdToSessionMeetingIR);


