/** Types generated for queries found in "server/models/QueueWaitingSpan/queue_waiting_span.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type DateOrString = Date | string;

/** 'OpenQueueWaitingSpan' parameters type */
export interface IOpenQueueWaitingSpanParams {
  id: string;
  userId: string;
}

/** 'OpenQueueWaitingSpan' return type */
export interface IOpenQueueWaitingSpanResult {
  /** not_pii: When the coach joined the queue */
  joinedAt: Date;
}

/** 'OpenQueueWaitingSpan' query type */
export interface IOpenQueueWaitingSpanQuery {
  params: IOpenQueueWaitingSpanParams;
  result: IOpenQueueWaitingSpanResult;
}

const openQueueWaitingSpanIR: any = {"usedParamSet":{"id":true,"userId":true},"params":[{"name":"id","required":true,"transform":{"type":"scalar"},"locs":[{"a":58,"b":61}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":64,"b":71}]}],"statement":"INSERT INTO queue_waiting_spans (id, user_id)\n    VALUES (:id!, :userId!)\nON CONFLICT\n    DO NOTHING\nRETURNING\n    joined_at"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO queue_waiting_spans (id, user_id)
 *     VALUES (:id!, :userId!)
 * ON CONFLICT
 *     DO NOTHING
 * RETURNING
 *     joined_at
 * ```
 */
export const openQueueWaitingSpan = new PreparedQuery<IOpenQueueWaitingSpanParams,IOpenQueueWaitingSpanResult>(openQueueWaitingSpanIR);


/** 'CloseQueueWaitingSpan' parameters type */
export interface ICloseQueueWaitingSpanParams {
  leaveReason: string;
  userId: string;
}

/** 'CloseQueueWaitingSpan' return type */
export interface ICloseQueueWaitingSpanResult {
  /** not_pii: Primary key */
  id: string;
}

/** 'CloseQueueWaitingSpan' query type */
export interface ICloseQueueWaitingSpanQuery {
  params: ICloseQueueWaitingSpanParams;
  result: ICloseQueueWaitingSpanResult;
}

const closeQueueWaitingSpanIR: any = {"usedParamSet":{"leaveReason":true,"userId":true},"params":[{"name":"leaveReason","required":true,"transform":{"type":"scalar"},"locs":[{"a":181,"b":193}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":215,"b":222}]}],"statement":"UPDATE\n    queue_waiting_spans\nSET\n    -- prevents a join/leave race that would violate the left_at >= joined_at CHECK\n    left_at = GREATEST (now(), joined_at),\n    leave_reason = :leaveReason!\nWHERE\n    user_id = :userId!\n    AND left_at IS NULL\nRETURNING\n    id"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     queue_waiting_spans
 * SET
 *     -- prevents a join/leave race that would violate the left_at >= joined_at CHECK
 *     left_at = GREATEST (now(), joined_at),
 *     leave_reason = :leaveReason!
 * WHERE
 *     user_id = :userId!
 *     AND left_at IS NULL
 * RETURNING
 *     id
 * ```
 */
export const closeQueueWaitingSpan = new PreparedQuery<ICloseQueueWaitingSpanParams,ICloseQueueWaitingSpanResult>(closeQueueWaitingSpanIR);


/** 'GetOpenQueueWaitingSpans' parameters type */
export type IGetOpenQueueWaitingSpansParams = void;

/** 'GetOpenQueueWaitingSpans' return type */
export interface IGetOpenQueueWaitingSpansResult {
  /** not_pii: When the coach joined the queue */
  inQueueSince: Date;
  /** not_pii: Foreign key to upchieve.users (the coach who waited) */
  userId: string;
}

/** 'GetOpenQueueWaitingSpans' query type */
export interface IGetOpenQueueWaitingSpansQuery {
  params: IGetOpenQueueWaitingSpansParams;
  result: IGetOpenQueueWaitingSpansResult;
}

const getOpenQueueWaitingSpansIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n    user_id,\n    joined_at AS in_queue_since\nFROM\n    queue_waiting_spans\nWHERE\n    left_at IS NULL\nORDER BY\n    joined_at"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     user_id,
 *     joined_at AS in_queue_since
 * FROM
 *     queue_waiting_spans
 * WHERE
 *     left_at IS NULL
 * ORDER BY
 *     joined_at
 * ```
 */
export const getOpenQueueWaitingSpans = new PreparedQuery<IGetOpenQueueWaitingSpansParams,IGetOpenQueueWaitingSpansResult>(getOpenQueueWaitingSpansIR);


/** 'GetInQueueSince' parameters type */
export interface IGetInQueueSinceParams {
  userId: string;
}

/** 'GetInQueueSince' return type */
export interface IGetInQueueSinceResult {
  /** not_pii: When the coach joined the queue */
  joinedAt: Date;
}

/** 'GetInQueueSince' query type */
export interface IGetInQueueSinceQuery {
  params: IGetInQueueSinceParams;
  result: IGetInQueueSinceResult;
}

const getInQueueSinceIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":70,"b":77}]}],"statement":"SELECT\n    joined_at\nFROM\n    queue_waiting_spans\nWHERE\n    user_id = :userId!\n    AND left_at IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     joined_at
 * FROM
 *     queue_waiting_spans
 * WHERE
 *     user_id = :userId!
 *     AND left_at IS NULL
 * ```
 */
export const getInQueueSince = new PreparedQuery<IGetInQueueSinceParams,IGetInQueueSinceResult>(getInQueueSinceIR);


/** 'GetQueueWaitingSpansForPeriod' parameters type */
export interface IGetQueueWaitingSpansForPeriodParams {
  endingAt: DateOrString;
  startingAt: DateOrString;
  userId: string;
}

/** 'GetQueueWaitingSpansForPeriod' return type */
export interface IGetQueueWaitingSpansForPeriodResult {
  /** not_pii: When the coach joined the queue */
  joinedAt: Date;
  /** not_pii: When the coach left the queue, null while they are in it */
  leftAt: Date | null;
  /** not_pii: Foreign key to upchieve.users (the coach who waited) */
  userId: string;
}

/** 'GetQueueWaitingSpansForPeriod' query type */
export interface IGetQueueWaitingSpansForPeriodQuery {
  params: IGetQueueWaitingSpansForPeriodParams;
  result: IGetQueueWaitingSpansForPeriodResult;
}

const getQueueWaitingSpansForPeriodIR: any = {"usedParamSet":{"userId":true,"endingAt":true,"startingAt":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":96,"b":103}]},{"name":"endingAt","required":true,"transform":{"type":"scalar"},"locs":[{"a":125,"b":134}]},{"name":"startingAt","required":true,"transform":{"type":"scalar"},"locs":[{"a":182,"b":193}]}],"statement":"SELECT\n    user_id,\n    joined_at,\n    left_at\nFROM\n    queue_waiting_spans\nWHERE\n    user_id = :userId!\n    AND joined_at < :endingAt!\n    AND (left_at IS NULL\n        OR left_at > :startingAt!)"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     user_id,
 *     joined_at,
 *     left_at
 * FROM
 *     queue_waiting_spans
 * WHERE
 *     user_id = :userId!
 *     AND joined_at < :endingAt!
 *     AND (left_at IS NULL
 *         OR left_at > :startingAt!)
 * ```
 */
export const getQueueWaitingSpansForPeriod = new PreparedQuery<IGetQueueWaitingSpansForPeriodParams,IGetQueueWaitingSpansForPeriodResult>(getQueueWaitingSpansForPeriodIR);


