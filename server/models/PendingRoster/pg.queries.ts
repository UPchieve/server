/** Types generated for queries found in "server/models/PendingRoster/pending_roster.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type stringArray = (string)[];

/** 'UpsertPendingRosterStudents' parameters type */
export interface IUpsertPendingRosterStudentsParams {
  students: readonly ({
    classId: string,
    cleverStudentId: string,
    userId: string,
    firstName: string,
    lastName: string
  })[];
}

/** 'UpsertPendingRosterStudents' return type */
export type IUpsertPendingRosterStudentsResult = void;

/** 'UpsertPendingRosterStudents' query type */
export interface IUpsertPendingRosterStudentsQuery {
  params: IUpsertPendingRosterStudentsParams;
  result: IUpsertPendingRosterStudentsResult;
}

const upsertPendingRosterStudentsIR: any = {"usedParamSet":{"students":true},"params":[{"name":"students","required":false,"transform":{"type":"pick_array_spread","keys":[{"name":"classId","required":true},{"name":"cleverStudentId","required":true},{"name":"userId","required":true},{"name":"firstName","required":true},{"name":"lastName","required":true}]},"locs":[{"a":108,"b":116}]}],"statement":"INSERT INTO pending_roster (class_id, clever_student_id, user_id, first_name, last_name)\n    VALUES\n        :students\n    ON CONFLICT (class_id, clever_student_id)\n        DO UPDATE SET\n            user_id = EXCLUDED.user_id, first_name = EXCLUDED.first_name, last_name = EXCLUDED.last_name, updated_at = NOW()\n        WHERE (pending_roster.user_id, pending_roster.first_name, pending_roster.last_name) IS DISTINCT FROM (EXCLUDED.user_id, EXCLUDED.first_name, EXCLUDED.last_name)"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO pending_roster (class_id, clever_student_id, user_id, first_name, last_name)
 *     VALUES
 *         :students
 *     ON CONFLICT (class_id, clever_student_id)
 *         DO UPDATE SET
 *             user_id = EXCLUDED.user_id, first_name = EXCLUDED.first_name, last_name = EXCLUDED.last_name, updated_at = NOW()
 *         WHERE (pending_roster.user_id, pending_roster.first_name, pending_roster.last_name) IS DISTINCT FROM (EXCLUDED.user_id, EXCLUDED.first_name, EXCLUDED.last_name)
 * ```
 */
export const upsertPendingRosterStudents = new PreparedQuery<IUpsertPendingRosterStudentsParams,IUpsertPendingRosterStudentsResult>(upsertPendingRosterStudentsIR);


/** 'SyncPendingRosterForClass' parameters type */
export interface ISyncPendingRosterForClassParams {
  classId: string;
  keepCleverStudentIds: stringArray;
}

/** 'SyncPendingRosterForClass' return type */
export type ISyncPendingRosterForClassResult = void;

/** 'SyncPendingRosterForClass' query type */
export interface ISyncPendingRosterForClassQuery {
  params: ISyncPendingRosterForClassParams;
  result: ISyncPendingRosterForClassResult;
}

const syncPendingRosterForClassIR: any = {"usedParamSet":{"classId":true,"keepCleverStudentIds":true},"params":[{"name":"classId","required":true,"transform":{"type":"scalar"},"locs":[{"a":44,"b":52}]},{"name":"keepCleverStudentIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":92,"b":113}]}],"statement":"DELETE FROM pending_roster\nWHERE class_id = :classId!\n    AND NOT (clever_student_id = ANY (:keepCleverStudentIds!::text[]))"};

/**
 * Query generated from SQL:
 * ```
 * DELETE FROM pending_roster
 * WHERE class_id = :classId!
 *     AND NOT (clever_student_id = ANY (:keepCleverStudentIds!::text[]))
 * ```
 */
export const syncPendingRosterForClass = new PreparedQuery<ISyncPendingRosterForClassParams,ISyncPendingRosterForClassResult>(syncPendingRosterForClassIR);


/** 'GetPendingRosterForClass' parameters type */
export interface IGetPendingRosterForClassParams {
  classId: string;
}

/** 'GetPendingRosterForClass' return type */
export interface IGetPendingRosterForClassResult {
  /** pii: First name from Clever */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name from Clever */
  lastName: string;
}

/** 'GetPendingRosterForClass' query type */
export interface IGetPendingRosterForClassQuery {
  params: IGetPendingRosterForClassParams;
  result: IGetPendingRosterForClassResult;
}

const getPendingRosterForClassIR: any = {"usedParamSet":{"classId":true},"params":[{"name":"classId","required":true,"transform":{"type":"scalar"},"locs":[{"a":90,"b":98}]}],"statement":"SELECT\n    id,\n    first_name,\n    last_name\nFROM\n    pending_roster\nWHERE\n    class_id = :classId!\nORDER BY\n    last_name ASC,\n    first_name ASC"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     id,
 *     first_name,
 *     last_name
 * FROM
 *     pending_roster
 * WHERE
 *     class_id = :classId!
 * ORDER BY
 *     last_name ASC,
 *     first_name ASC
 * ```
 */
export const getPendingRosterForClass = new PreparedQuery<IGetPendingRosterForClassParams,IGetPendingRosterForClassResult>(getPendingRosterForClassIR);


/** 'HasPendingRosterForCleverStudent' parameters type */
export interface IHasPendingRosterForCleverStudentParams {
  cleverStudentId: string;
}

/** 'HasPendingRosterForCleverStudent' return type */
export interface IHasPendingRosterForCleverStudentResult {
  exists: boolean;
}

/** 'HasPendingRosterForCleverStudent' query type */
export interface IHasPendingRosterForCleverStudentQuery {
  params: IHasPendingRosterForCleverStudentParams;
  result: IHasPendingRosterForCleverStudentResult;
}

const hasPendingRosterForCleverStudentIR: any = {"usedParamSet":{"cleverStudentId":true},"params":[{"name":"cleverStudentId","required":true,"transform":{"type":"scalar"},"locs":[{"a":135,"b":151}]}],"statement":"SELECT\n    EXISTS (\n        SELECT\n            1\n        FROM\n            pending_roster\n        WHERE\n            clever_student_id = :cleverStudentId!) AS \"exists!\""};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             pending_roster
 *         WHERE
 *             clever_student_id = :cleverStudentId!) AS "exists!"
 * ```
 */
export const hasPendingRosterForCleverStudent = new PreparedQuery<IHasPendingRosterForCleverStudentParams,IHasPendingRosterForCleverStudentResult>(hasPendingRosterForCleverStudentIR);


/** 'GetActivePendingClassIdsForCleverStudent' parameters type */
export interface IGetActivePendingClassIdsForCleverStudentParams {
  cleverStudentId: string;
}

/** 'GetActivePendingClassIdsForCleverStudent' return type */
export interface IGetActivePendingClassIdsForCleverStudentResult {
  /** not_pii: Foreign key to upchieve.teacher_classes */
  classId: string;
}

/** 'GetActivePendingClassIdsForCleverStudent' query type */
export interface IGetActivePendingClassIdsForCleverStudentQuery {
  params: IGetActivePendingClassIdsForCleverStudentParams;
  result: IGetActivePendingClassIdsForCleverStudentResult;
}

const getActivePendingClassIdsForCleverStudentIR: any = {"usedParamSet":{"cleverStudentId":true},"params":[{"name":"cleverStudentId","required":true,"transform":{"type":"scalar"},"locs":[{"a":134,"b":150}]}],"statement":"SELECT\n    pr.class_id\nFROM\n    pending_roster pr\n    JOIN teacher_classes tc ON tc.id = pr.class_id\nWHERE\n    pr.clever_student_id = :cleverStudentId!\n    AND tc.deactivated_on IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     pr.class_id
 * FROM
 *     pending_roster pr
 *     JOIN teacher_classes tc ON tc.id = pr.class_id
 * WHERE
 *     pr.clever_student_id = :cleverStudentId!
 *     AND tc.deactivated_on IS NULL
 * ```
 */
export const getActivePendingClassIdsForCleverStudent = new PreparedQuery<IGetActivePendingClassIdsForCleverStudentParams,IGetActivePendingClassIdsForCleverStudentResult>(getActivePendingClassIdsForCleverStudentIR);


/** 'DeletePendingRosterForCleverStudent' parameters type */
export interface IDeletePendingRosterForCleverStudentParams {
  cleverStudentId: string;
}

/** 'DeletePendingRosterForCleverStudent' return type */
export type IDeletePendingRosterForCleverStudentResult = void;

/** 'DeletePendingRosterForCleverStudent' query type */
export interface IDeletePendingRosterForCleverStudentQuery {
  params: IDeletePendingRosterForCleverStudentParams;
  result: IDeletePendingRosterForCleverStudentResult;
}

const deletePendingRosterForCleverStudentIR: any = {"usedParamSet":{"cleverStudentId":true},"params":[{"name":"cleverStudentId","required":true,"transform":{"type":"scalar"},"locs":[{"a":53,"b":69}]}],"statement":"DELETE FROM pending_roster\nWHERE clever_student_id = :cleverStudentId!                                                                                                                                                          "};

/**
 * Query generated from SQL:
 * ```
 * DELETE FROM pending_roster
 * WHERE clever_student_id = :cleverStudentId!                                                                                                                                                          
 * ```
 */
export const deletePendingRosterForCleverStudent = new PreparedQuery<IDeletePendingRosterForCleverStudentParams,IDeletePendingRosterForCleverStudentResult>(deletePendingRosterForCleverStudentIR);


/** 'LockStudentAccounts' parameters type */
export interface ILockStudentAccountsParams {
  userIds: stringArray;
}

/** 'LockStudentAccounts' return type */
export interface ILockStudentAccountsResult {
  /** not_pii: Primary key */
  id: string;
}

/** 'LockStudentAccounts' query type */
export interface ILockStudentAccountsQuery {
  params: ILockStudentAccountsParams;
  result: ILockStudentAccountsResult;
}

const lockStudentAccountsIR: any = {"usedParamSet":{"userIds":true},"params":[{"name":"userIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":49,"b":57}]}],"statement":"SELECT\n    id\nFROM\n    users\nWHERE\n    id = ANY (:userIds!::uuid[])\nORDER BY\n    id\nFOR NO KEY UPDATE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     id
 * FROM
 *     users
 * WHERE
 *     id = ANY (:userIds!::uuid[])
 * ORDER BY
 *     id
 * FOR NO KEY UPDATE
 * ```
 */
export const lockStudentAccounts = new PreparedQuery<ILockStudentAccountsParams,ILockStudentAccountsResult>(lockStudentAccountsIR);


