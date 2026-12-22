/** Types generated for queries found in "server/models/RosterSisId/roster_sis_id.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

/** 'SaveRosterSisId' parameters type */
export interface ISaveRosterSisIdParams {
  sisId: string;
  userId: string;
}

/** 'SaveRosterSisId' return type */
export type ISaveRosterSisIdResult = void;

/** 'SaveRosterSisId' query type */
export interface ISaveRosterSisIdQuery {
  params: ISaveRosterSisIdParams;
  result: ISaveRosterSisIdResult;
}

const saveRosterSisIdIR: any = {"usedParamSet":{"userId":true,"sisId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":57,"b":64}]},{"name":"sisId","required":true,"transform":{"type":"scalar"},"locs":[{"a":67,"b":73}]}],"statement":"INSERT INTO roster_sis_ids (user_id, sis_id)\n    VALUES (:userId!, :sisId!)\nON CONFLICT (user_id)\n    DO UPDATE SET\n        sis_id = EXCLUDED.sis_id, updated_at = NOW()\n    WHERE\n        roster_sis_ids.sis_id IS DISTINCT FROM EXCLUDED.sis_id"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO roster_sis_ids (user_id, sis_id)
 *     VALUES (:userId!, :sisId!)
 * ON CONFLICT (user_id)
 *     DO UPDATE SET
 *         sis_id = EXCLUDED.sis_id, updated_at = NOW()
 *     WHERE
 *         roster_sis_ids.sis_id IS DISTINCT FROM EXCLUDED.sis_id
 * ```
 */
export const saveRosterSisId = new PreparedQuery<ISaveRosterSisIdParams,ISaveRosterSisIdResult>(saveRosterSisIdIR);


/** 'GetRosterSisIdForUser' parameters type */
export interface IGetRosterSisIdForUserParams {
  userId: string;
}

/** 'GetRosterSisIdForUser' return type */
export interface IGetRosterSisIdForUserResult {
  /** pii: Student SIS identifier from Clever (equals the ClassLink SourcedId) */
  sisId: string;
}

/** 'GetRosterSisIdForUser' query type */
export interface IGetRosterSisIdForUserQuery {
  params: IGetRosterSisIdForUserParams;
  result: IGetRosterSisIdForUserResult;
}

const getRosterSisIdForUserIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":62,"b":69}]}],"statement":"SELECT\n    sis_id\nFROM\n    roster_sis_ids\nWHERE\n    user_id = :userId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     sis_id
 * FROM
 *     roster_sis_ids
 * WHERE
 *     user_id = :userId!
 * ```
 */
export const getRosterSisIdForUser = new PreparedQuery<IGetRosterSisIdForUserParams,IGetRosterSisIdForUserResult>(getRosterSisIdForUserIR);


