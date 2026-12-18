/** Types generated for queries found in "server/models/NTHSChecklistProgress/nths_checklist_progress.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type stringArray = (string)[];

/** 'GetNthsChecklistProgressByGroupId' parameters type */
export interface IGetNthsChecklistProgressByGroupIdParams {
  nthsGroupId: string;
}

/** 'GetNthsChecklistProgressByGroupId' return type */
export interface IGetNthsChecklistProgressByGroupIdResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Stable key for the checklist item */
  itemKey: string;
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
  /** not_pii: Current checklist item status */
  status: string;
  /** not_pii */
  updatedAt: Date;
  /** pii: User who most recently updated the checklist item */
  updatedByUserId: string;
}

/** 'GetNthsChecklistProgressByGroupId' query type */
export interface IGetNthsChecklistProgressByGroupIdQuery {
  params: IGetNthsChecklistProgressByGroupIdParams;
  result: IGetNthsChecklistProgressByGroupIdResult;
}

const getNthsChecklistProgressByGroupIdIR: any = {"usedParamSet":{"nthsGroupId":true},"params":[{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":185,"b":197}]}],"statement":"SELECT\n    id,\n    nths_group_id,\n    item_key,\n    status,\n    updated_by_user_id,\n    created_at,\n    updated_at\nFROM\n    nths_group_checklist_item_progress\nWHERE\n    nths_group_id = :nthsGroupId!\nORDER BY\n    item_key"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     id,
 *     nths_group_id,
 *     item_key,
 *     status,
 *     updated_by_user_id,
 *     created_at,
 *     updated_at
 * FROM
 *     nths_group_checklist_item_progress
 * WHERE
 *     nths_group_id = :nthsGroupId!
 * ORDER BY
 *     item_key
 * ```
 */
export const getNthsChecklistProgressByGroupId = new PreparedQuery<IGetNthsChecklistProgressByGroupIdParams,IGetNthsChecklistProgressByGroupIdResult>(getNthsChecklistProgressByGroupIdIR);


/** 'DeleteNthsChecklistProgressByGroupId' parameters type */
export interface IDeleteNthsChecklistProgressByGroupIdParams {
  nthsGroupId: string;
  preservedItemKeys: stringArray;
}

/** 'DeleteNthsChecklistProgressByGroupId' return type */
export type IDeleteNthsChecklistProgressByGroupIdResult = void;

/** 'DeleteNthsChecklistProgressByGroupId' query type */
export interface IDeleteNthsChecklistProgressByGroupIdQuery {
  params: IDeleteNthsChecklistProgressByGroupIdParams;
  result: IDeleteNthsChecklistProgressByGroupIdResult;
}

const deleteNthsChecklistProgressByGroupIdIR: any = {"usedParamSet":{"nthsGroupId":true,"preservedItemKeys":true},"params":[{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":69,"b":81}]},{"name":"preservedItemKeys","required":true,"transform":{"type":"scalar"},"locs":[{"a":112,"b":130}]}],"statement":"DELETE FROM nths_group_checklist_item_progress\nWHERE nths_group_id = :nthsGroupId!\n    AND NOT (item_key = ANY (:preservedItemKeys!::text[]))"};

/**
 * Query generated from SQL:
 * ```
 * DELETE FROM nths_group_checklist_item_progress
 * WHERE nths_group_id = :nthsGroupId!
 *     AND NOT (item_key = ANY (:preservedItemKeys!::text[]))
 * ```
 */
export const deleteNthsChecklistProgressByGroupId = new PreparedQuery<IDeleteNthsChecklistProgressByGroupIdParams,IDeleteNthsChecklistProgressByGroupIdResult>(deleteNthsChecklistProgressByGroupIdIR);


/** 'InsertNthsChecklistItemProgressIfMissing' parameters type */
export interface IInsertNthsChecklistItemProgressIfMissingParams {
  itemKey: string;
  nthsGroupId: string;
  status: string;
  updatedByUserId: string;
}

/** 'InsertNthsChecklistItemProgressIfMissing' return type */
export interface IInsertNthsChecklistItemProgressIfMissingResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Stable key for the checklist item */
  itemKey: string;
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
  /** not_pii: Current checklist item status */
  status: string;
  /** not_pii */
  updatedAt: Date;
  /** pii: User who most recently updated the checklist item */
  updatedByUserId: string;
}

/** 'InsertNthsChecklistItemProgressIfMissing' query type */
export interface IInsertNthsChecklistItemProgressIfMissingQuery {
  params: IInsertNthsChecklistItemProgressIfMissingParams;
  result: IInsertNthsChecklistItemProgressIfMissingResult;
}

const insertNthsChecklistItemProgressIfMissingIR: any = {"usedParamSet":{"nthsGroupId":true,"itemKey":true,"status":true,"updatedByUserId":true},"params":[{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":113,"b":125}]},{"name":"itemKey","required":true,"transform":{"type":"scalar"},"locs":[{"a":128,"b":136}]},{"name":"status","required":true,"transform":{"type":"scalar"},"locs":[{"a":139,"b":146}]},{"name":"updatedByUserId","required":true,"transform":{"type":"scalar"},"locs":[{"a":149,"b":165}]}],"statement":"INSERT INTO nths_group_checklist_item_progress (nths_group_id, item_key, status, updated_by_user_id)\n    VALUES (:nthsGroupId!, :itemKey!, :status!, :updatedByUserId!)\nON CONFLICT (nths_group_id, item_key)\n    DO NOTHING\nRETURNING\n    id, nths_group_id, item_key, status, updated_by_user_id, created_at, updated_at"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_group_checklist_item_progress (nths_group_id, item_key, status, updated_by_user_id)
 *     VALUES (:nthsGroupId!, :itemKey!, :status!, :updatedByUserId!)
 * ON CONFLICT (nths_group_id, item_key)
 *     DO NOTHING
 * RETURNING
 *     id, nths_group_id, item_key, status, updated_by_user_id, created_at, updated_at
 * ```
 */
export const insertNthsChecklistItemProgressIfMissing = new PreparedQuery<IInsertNthsChecklistItemProgressIfMissingParams,IInsertNthsChecklistItemProgressIfMissingResult>(insertNthsChecklistItemProgressIfMissingIR);


/** 'UpsertNthsChecklistItemProgress' parameters type */
export interface IUpsertNthsChecklistItemProgressParams {
  itemKey: string;
  nthsGroupId: string;
  status: string;
  updatedByUserId: string;
}

/** 'UpsertNthsChecklistItemProgress' return type */
export interface IUpsertNthsChecklistItemProgressResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Stable key for the checklist item */
  itemKey: string;
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
  /** not_pii: Current checklist item status */
  status: string;
  /** not_pii */
  updatedAt: Date;
  /** pii: User who most recently updated the checklist item */
  updatedByUserId: string;
}

/** 'UpsertNthsChecklistItemProgress' query type */
export interface IUpsertNthsChecklistItemProgressQuery {
  params: IUpsertNthsChecklistItemProgressParams;
  result: IUpsertNthsChecklistItemProgressResult;
}

const upsertNthsChecklistItemProgressIR: any = {"usedParamSet":{"nthsGroupId":true,"itemKey":true,"status":true,"updatedByUserId":true},"params":[{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":113,"b":125}]},{"name":"itemKey","required":true,"transform":{"type":"scalar"},"locs":[{"a":128,"b":136}]},{"name":"status","required":true,"transform":{"type":"scalar"},"locs":[{"a":139,"b":146}]},{"name":"updatedByUserId","required":true,"transform":{"type":"scalar"},"locs":[{"a":149,"b":165}]}],"statement":"INSERT INTO nths_group_checklist_item_progress (nths_group_id, item_key, status, updated_by_user_id)\n    VALUES (:nthsGroupId!, :itemKey!, :status!, :updatedByUserId!)\nON CONFLICT (nths_group_id, item_key)\n    DO UPDATE SET\n        status = EXCLUDED.status, updated_by_user_id = EXCLUDED.updated_by_user_id, updated_at = NOW()\n    RETURNING\n        id, nths_group_id, item_key, status, updated_by_user_id, created_at, updated_at"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_group_checklist_item_progress (nths_group_id, item_key, status, updated_by_user_id)
 *     VALUES (:nthsGroupId!, :itemKey!, :status!, :updatedByUserId!)
 * ON CONFLICT (nths_group_id, item_key)
 *     DO UPDATE SET
 *         status = EXCLUDED.status, updated_by_user_id = EXCLUDED.updated_by_user_id, updated_at = NOW()
 *     RETURNING
 *         id, nths_group_id, item_key, status, updated_by_user_id, created_at, updated_at
 * ```
 */
export const upsertNthsChecklistItemProgress = new PreparedQuery<IUpsertNthsChecklistItemProgressParams,IUpsertNthsChecklistItemProgressResult>(upsertNthsChecklistItemProgressIR);


