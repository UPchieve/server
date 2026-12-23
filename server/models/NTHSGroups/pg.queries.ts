/** Types generated for queries found in "server/models/NTHSGroups/nths_groups.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type DateOrString = Date | string;

export type stringArray = (string)[];

/** 'GetGroupsByUser' parameters type */
export interface IGetGroupsByUserParams {
  userId: string;
}

/** 'GetGroupsByUser' return type */
export interface IGetGroupsByUserResult {
  /** not_pii */
  groupCreatedAt: Date;
  /** not_pii: Primary key */
  groupId: string;
  /** not_pii: Unique URL-safe slug */
  groupKey: string;
  /** not_pii: Human-readable name */
  groupName: string;
  hasSchoolOnRecord: boolean | null;
  /** not_pii: Short invite code for joining the NTHS group */
  inviteCode: string;
  /** not_pii: Timestamp when the member joined the group */
  joinedAt: Date;
  /** not_pii: Title of the user in the NTHS group; NULL means no title */
  memberTitle: string | null;
  /** not_pii: Human-readable name */
  roleName: string | null;
  /** not_pii: Human-readable name */
  schoolAffiliationStatus: string;
}

/** 'GetGroupsByUser' query type */
export interface IGetGroupsByUserQuery {
  params: IGetGroupsByUserParams;
  result: IGetGroupsByUserResult;
}

const getGroupsByUserIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":495,"b":502},{"a":856,"b":863}]}],"statement":"SELECT\n    ngm.title AS member_title,\n    ngm.joined_at,\n    ng.id AS group_id,\n    ng.name AS group_name,\n    ng.key AS group_key,\n    ng.invite_code,\n    ng.created_at AS group_created_at,\n    roles.name AS role_name,\n    aff_statuses.name AS school_affiliation_status,\n    aff.school_id IS NOT NULL AS has_school_on_record\nFROM\n    nths_group_members ngm\n    INNER JOIN nths_groups ng ON ng.id = ngm.nths_group_id\n    INNER JOIN nths_group_member_roles member_roles ON member_roles.user_id = :userId!\n        AND member_roles.nths_group_id = ng.id\n    INNER JOIN nths_group_roles roles ON roles.id = member_roles.role_id\n    LEFT JOIN nths_group_school_affiliation aff ON aff.nths_group_id = ngm.nths_group_id\n    LEFT JOIN nths_school_affiliation_statuses aff_statuses ON aff_statuses.id = aff.nths_school_affiliation_status_id\nWHERE\n    ngm.user_id = :userId!\n    AND ngm.deactivated_at IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     ngm.title AS member_title,
 *     ngm.joined_at,
 *     ng.id AS group_id,
 *     ng.name AS group_name,
 *     ng.key AS group_key,
 *     ng.invite_code,
 *     ng.created_at AS group_created_at,
 *     roles.name AS role_name,
 *     aff_statuses.name AS school_affiliation_status,
 *     aff.school_id IS NOT NULL AS has_school_on_record
 * FROM
 *     nths_group_members ngm
 *     INNER JOIN nths_groups ng ON ng.id = ngm.nths_group_id
 *     INNER JOIN nths_group_member_roles member_roles ON member_roles.user_id = :userId!
 *         AND member_roles.nths_group_id = ng.id
 *     INNER JOIN nths_group_roles roles ON roles.id = member_roles.role_id
 *     LEFT JOIN nths_group_school_affiliation aff ON aff.nths_group_id = ngm.nths_group_id
 *     LEFT JOIN nths_school_affiliation_statuses aff_statuses ON aff_statuses.id = aff.nths_school_affiliation_status_id
 * WHERE
 *     ngm.user_id = :userId!
 *     AND ngm.deactivated_at IS NULL
 * ```
 */
export const getGroupsByUser = new PreparedQuery<IGetGroupsByUserParams,IGetGroupsByUserResult>(getGroupsByUserIR);


/** 'GetNthsWelcomeEmailContext' parameters type */
export interface IGetNthsWelcomeEmailContextParams {
  userId: string;
}

/** 'GetNthsWelcomeEmailContext' return type */
export interface IGetNthsWelcomeEmailContextResult {
  /** not_pii: Human-readable name */
  chapterName: string;
  /** pii: First name */
  presidentFirstName: string;
}

/** 'GetNthsWelcomeEmailContext' query type */
export interface IGetNthsWelcomeEmailContextQuery {
  params: IGetNthsWelcomeEmailContextParams;
  result: IGetNthsWelcomeEmailContextResult;
}

const getNthsWelcomeEmailContextIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":1285,"b":1292}]}],"statement":"SELECT\n    chapter.name AS \"chapterName!\",\n    president.first_name AS \"presidentFirstName\"\nFROM\n    nths_group_members member\n    JOIN nths_groups chapter ON chapter.id = member.nths_group_id\n    LEFT JOIN LATERAL (\n        SELECT\n            users.first_name\n        FROM\n            nths_group_members president\n            JOIN users ON users.id = president.user_id\n            LEFT JOIN LATERAL (\n                SELECT\n                    recorded_at\n                FROM\n                    nths_group_member_title_histories histories\n                WHERE\n                    histories.nths_group_id = president.nths_group_id\n                    AND histories.user_id = president.user_id\n                    AND histories.title = 'President'\n                ORDER BY\n                    recorded_at DESC\n                LIMIT 1) appointment ON TRUE\n        WHERE\n            president.nths_group_id = chapter.id\n            AND president.title = 'President'\n            AND president.deactivated_at IS NULL\n            AND users.deleted IS NOT TRUE\n            AND users.deactivated IS NOT TRUE\n        ORDER BY\n            COALESCE(appointment.recorded_at, president.joined_at) DESC,\n            president.user_id\n        LIMIT 1) president ON TRUE\nWHERE\n    member.user_id = :userId!\n    AND member.deactivated_at IS NULL\n    AND chapter.closed_at IS NULL\nORDER BY\n    member.joined_at DESC,\n    chapter.id\nLIMIT 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     chapter.name AS "chapterName!",
 *     president.first_name AS "presidentFirstName"
 * FROM
 *     nths_group_members member
 *     JOIN nths_groups chapter ON chapter.id = member.nths_group_id
 *     LEFT JOIN LATERAL (
 *         SELECT
 *             users.first_name
 *         FROM
 *             nths_group_members president
 *             JOIN users ON users.id = president.user_id
 *             LEFT JOIN LATERAL (
 *                 SELECT
 *                     recorded_at
 *                 FROM
 *                     nths_group_member_title_histories histories
 *                 WHERE
 *                     histories.nths_group_id = president.nths_group_id
 *                     AND histories.user_id = president.user_id
 *                     AND histories.title = 'President'
 *                 ORDER BY
 *                     recorded_at DESC
 *                 LIMIT 1) appointment ON TRUE
 *         WHERE
 *             president.nths_group_id = chapter.id
 *             AND president.title = 'President'
 *             AND president.deactivated_at IS NULL
 *             AND users.deleted IS NOT TRUE
 *             AND users.deactivated IS NOT TRUE
 *         ORDER BY
 *             COALESCE(appointment.recorded_at, president.joined_at) DESC,
 *             president.user_id
 *         LIMIT 1) president ON TRUE
 * WHERE
 *     member.user_id = :userId!
 *     AND member.deactivated_at IS NULL
 *     AND chapter.closed_at IS NULL
 * ORDER BY
 *     member.joined_at DESC,
 *     chapter.id
 * LIMIT 1
 * ```
 */
export const getNthsWelcomeEmailContext = new PreparedQuery<IGetNthsWelcomeEmailContextParams,IGetNthsWelcomeEmailContextResult>(getNthsWelcomeEmailContextIR);


/** 'GetInviteCodeForGroup' parameters type */
export interface IGetInviteCodeForGroupParams {
  id: string;
}

/** 'GetInviteCodeForGroup' return type */
export interface IGetInviteCodeForGroupResult {
  /** not_pii: Short invite code for joining the NTHS group */
  inviteCode: string;
}

/** 'GetInviteCodeForGroup' query type */
export interface IGetInviteCodeForGroupQuery {
  params: IGetInviteCodeForGroupParams;
  result: IGetInviteCodeForGroupResult;
}

const getInviteCodeForGroupIR: any = {"usedParamSet":{"id":true},"params":[{"name":"id","required":true,"transform":{"type":"scalar"},"locs":[{"a":59,"b":62}]}],"statement":"SELECT\n    invite_code\nFROM\n    nths_groups\nWHERE\n    id = :id!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     invite_code
 * FROM
 *     nths_groups
 * WHERE
 *     id = :id!
 * ```
 */
export const getInviteCodeForGroup = new PreparedQuery<IGetInviteCodeForGroupParams,IGetInviteCodeForGroupResult>(getInviteCodeForGroupIR);


/** 'GetGroupByInviteCode' parameters type */
export interface IGetGroupByInviteCodeParams {
  inviteCode: string;
}

/** 'GetGroupByInviteCode' return type */
export interface IGetGroupByInviteCodeResult {
  /** not_pii: When the chapter closed; null while open */
  closedAt: Date | null;
  /** not_pii */
  createdAt: Date;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Short invite code for joining the NTHS group */
  inviteCode: string;
  /** not_pii: Unique URL-safe slug */
  key: string;
  /** not_pii: Human-readable name */
  name: string;
}

/** 'GetGroupByInviteCode' query type */
export interface IGetGroupByInviteCodeQuery {
  params: IGetGroupByInviteCodeParams;
  result: IGetGroupByInviteCodeResult;
}

const getGroupByInviteCodeIR: any = {"usedParamSet":{"inviteCode":true},"params":[{"name":"inviteCode","required":true,"transform":{"type":"scalar"},"locs":[{"a":126,"b":137}]}],"statement":"SELECT\n    id,\n    name,\n    KEY,\n    created_at,\n    invite_code,\n    closed_at\nFROM\n    nths_groups\nWHERE\n    invite_code = :inviteCode!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     id,
 *     name,
 *     KEY,
 *     created_at,
 *     invite_code,
 *     closed_at
 * FROM
 *     nths_groups
 * WHERE
 *     invite_code = :inviteCode!
 * ```
 */
export const getGroupByInviteCode = new PreparedQuery<IGetGroupByInviteCodeParams,IGetGroupByInviteCodeResult>(getGroupByInviteCodeIR);


/** 'GetGroupById' parameters type */
export interface IGetGroupByIdParams {
  groupId: string;
}

/** 'GetGroupById' return type */
export interface IGetGroupByIdResult {
  /** not_pii: When the chapter closed; null while open */
  closedAt: Date | null;
  /** not_pii */
  createdAt: Date;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Short invite code for joining the NTHS group */
  inviteCode: string;
  /** not_pii: Unique URL-safe slug */
  key: string;
  /** not_pii: Human-readable name */
  name: string;
}

/** 'GetGroupById' query type */
export interface IGetGroupByIdQuery {
  params: IGetGroupByIdParams;
  result: IGetGroupByIdResult;
}

const getGroupByIdIR: any = {"usedParamSet":{"groupId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":117,"b":125}]}],"statement":"SELECT\n    id,\n    name,\n    KEY,\n    created_at,\n    invite_code,\n    closed_at\nFROM\n    nths_groups\nWHERE\n    id = :groupId!                                                                                                                         "};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     id,
 *     name,
 *     KEY,
 *     created_at,
 *     invite_code,
 *     closed_at
 * FROM
 *     nths_groups
 * WHERE
 *     id = :groupId!                                                                                                                         
 * ```
 */
export const getGroupById = new PreparedQuery<IGetGroupByIdParams,IGetGroupByIdResult>(getGroupByIdIR);


/** 'GetGroupClosedAtForShare' parameters type */
export interface IGetGroupClosedAtForShareParams {
  groupId: string;
}

/** 'GetGroupClosedAtForShare' return type */
export interface IGetGroupClosedAtForShareResult {
  /** not_pii: When the chapter closed; null while open */
  closedAt: Date | null;
}

/** 'GetGroupClosedAtForShare' query type */
export interface IGetGroupClosedAtForShareQuery {
  params: IGetGroupClosedAtForShareParams;
  result: IGetGroupClosedAtForShareResult;
}

const getGroupClosedAtForShareIR: any = {"usedParamSet":{"groupId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":57,"b":65}]}],"statement":"SELECT\n    closed_at\nFROM\n    nths_groups\nWHERE\n    id = :groupId! FOR SHARE                                                                                     "};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     closed_at
 * FROM
 *     nths_groups
 * WHERE
 *     id = :groupId! FOR SHARE                                                                                     
 * ```
 */
export const getGroupClosedAtForShare = new PreparedQuery<IGetGroupClosedAtForShareParams,IGetGroupClosedAtForShareResult>(getGroupClosedAtForShareIR);


/** 'LockGroupForMemberChange' parameters type */
export interface ILockGroupForMemberChangeParams {
  groupId: string;
}

/** 'LockGroupForMemberChange' return type */
export interface ILockGroupForMemberChangeResult {
  /** not_pii: Primary key */
  id: string;
}

/** 'LockGroupForMemberChange' query type */
export interface ILockGroupForMemberChangeQuery {
  params: ILockGroupForMemberChangeParams;
  result: ILockGroupForMemberChangeResult;
}

const lockGroupForMemberChangeIR: any = {"usedParamSet":{"groupId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":50,"b":58}]}],"statement":"SELECT\n    id\nFROM\n    nths_groups\nWHERE\n    id = :groupId!\nFOR NO KEY UPDATE                                                                                                                                                        "};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     id
 * FROM
 *     nths_groups
 * WHERE
 *     id = :groupId!
 * FOR NO KEY UPDATE                                                                                                                                                        
 * ```
 */
export const lockGroupForMemberChange = new PreparedQuery<ILockGroupForMemberChangeParams,ILockGroupForMemberChangeResult>(lockGroupForMemberChangeIR);


/** 'GetNthsGroupAdminsContactInfo' parameters type */
export interface IGetNthsGroupAdminsContactInfoParams {
  groupId: string;
}

/** 'GetNthsGroupAdminsContactInfo' return type */
export interface IGetNthsGroupAdminsContactInfoResult {
  /** not_pii: Human-readable name */
  chapterName: string;
  email: string;
  /** pii: First name */
  firstName: string;
  nthsGroupId: string | null;
  /** not_pii: Primary key */
  userId: string;
}

/** 'GetNthsGroupAdminsContactInfo' query type */
export interface IGetNthsGroupAdminsContactInfoQuery {
  params: IGetNthsGroupAdminsContactInfoParams;
  result: IGetNthsGroupAdminsContactInfoResult;
}

const getNthsGroupAdminsContactInfoIR: any = {"usedParamSet":{"groupId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":128,"b":136},{"a":519,"b":527}]}],"statement":"SELECT\n    u.id AS user_id,\n    u.first_name,\n    COALESCE(u.proxy_email, u.email) AS \"email!\",\n    g.name AS chapter_name,\n    :groupId!::uuid AS nths_group_id\nFROM\n    nths_group_member_roles mr\n    JOIN nths_group_roles roles ON roles.id = mr.role_id\n    JOIN nths_groups g ON g.id = mr.nths_group_id\n    JOIN users u ON U.id = mr.user_id\n    JOIN nths_group_members ngm ON ngm.user_id = mr.user_id\n        AND ngm.nths_group_id = mr.nths_group_id\n        AND ngm.deactivated_at IS NULL\nWHERE\n    mr.nths_group_id = :groupId!::uuid\n    AND roles.name = 'admin'\n    AND u.deleted IS NOT TRUE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     u.id AS user_id,
 *     u.first_name,
 *     COALESCE(u.proxy_email, u.email) AS "email!",
 *     g.name AS chapter_name,
 *     :groupId!::uuid AS nths_group_id
 * FROM
 *     nths_group_member_roles mr
 *     JOIN nths_group_roles roles ON roles.id = mr.role_id
 *     JOIN nths_groups g ON g.id = mr.nths_group_id
 *     JOIN users u ON U.id = mr.user_id
 *     JOIN nths_group_members ngm ON ngm.user_id = mr.user_id
 *         AND ngm.nths_group_id = mr.nths_group_id
 *         AND ngm.deactivated_at IS NULL
 * WHERE
 *     mr.nths_group_id = :groupId!::uuid
 *     AND roles.name = 'admin'
 *     AND u.deleted IS NOT TRUE
 * ```
 */
export const getNthsGroupAdminsContactInfo = new PreparedQuery<IGetNthsGroupAdminsContactInfoParams,IGetNthsGroupAdminsContactInfoResult>(getNthsGroupAdminsContactInfoIR);


/** 'GetAdvisorContactInfo' parameters type */
export interface IGetAdvisorContactInfoParams {
  groupId: string;
}

/** 'GetAdvisorContactInfo' return type */
export interface IGetAdvisorContactInfoResult {
  /** not_pii: Human-readable name */
  chapterName: string;
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** pii: Last name */
  lastName: string;
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
}

/** 'GetAdvisorContactInfo' query type */
export interface IGetAdvisorContactInfoQuery {
  params: IGetAdvisorContactInfoParams;
  result: IGetAdvisorContactInfoResult;
}

const getAdvisorContactInfoIR: any = {"usedParamSet":{"groupId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":205,"b":213}]}],"statement":"SELECT\n    first_name,\n    last_name,\n    email,\n    nths_group_id,\n    g.name AS chapter_name\nFROM\n    nths_advisors\n    JOIN nths_groups g ON g.id = nths_advisors.nths_group_id\nWHERE\n    nths_group_id = :groupId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     first_name,
 *     last_name,
 *     email,
 *     nths_group_id,
 *     g.name AS chapter_name
 * FROM
 *     nths_advisors
 *     JOIN nths_groups g ON g.id = nths_advisors.nths_group_id
 * WHERE
 *     nths_group_id = :groupId!
 * ```
 */
export const getAdvisorContactInfo = new PreparedQuery<IGetAdvisorContactInfoParams,IGetAdvisorContactInfoResult>(getAdvisorContactInfoIR);


/** 'JoinGroupById' parameters type */
export interface IJoinGroupByIdParams {
  groupId: string;
  title?: string | null | void;
  userId: string;
}

/** 'JoinGroupById' return type */
export interface IJoinGroupByIdResult {
  /** not_pii: Timestamp when the membership was deactivated */
  deactivatedAt: Date | null;
  /** not_pii: Timestamp when the member joined the group */
  joinedAt: Date;
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
  /** not_pii: Title of the user in the NTHS group; NULL means no title */
  title: string | null;
  /** not_pii: Timestamp when the record was last updated */
  updatedAt: Date;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'JoinGroupById' query type */
export interface IJoinGroupByIdQuery {
  params: IJoinGroupByIdParams;
  result: IJoinGroupByIdResult;
}

const joinGroupByIdIR: any = {"usedParamSet":{"groupId":true,"userId":true,"title":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":81,"b":89}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":92,"b":99}]},{"name":"title","required":false,"transform":{"type":"scalar"},"locs":[{"a":102,"b":107}]}],"statement":"INSERT INTO nths_group_members (\"nths_group_id\", \"user_id\", \"title\")\n    VALUES (:groupId!, :userId!, :title)\nRETURNING\n    *"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_group_members ("nths_group_id", "user_id", "title")
 *     VALUES (:groupId!, :userId!, :title)
 * RETURNING
 *     *
 * ```
 */
export const joinGroupById = new PreparedQuery<IJoinGroupByIdParams,IJoinGroupByIdResult>(joinGroupByIdIR);


/** 'InsertNthsGroupMemberRole' parameters type */
export interface IInsertNthsGroupMemberRoleParams {
  nthsGroupId: string;
  roleName: string;
  userId: string;
}

/** 'InsertNthsGroupMemberRole' return type */
export interface IInsertNthsGroupMemberRoleResult {
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
  /** not_pii: Foreign key to upchieve.nths_group_roles */
  roleId: number | null;
  /** not_pii: Timestamp when the record was last updated */
  updatedAt: Date;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'InsertNthsGroupMemberRole' query type */
export interface IInsertNthsGroupMemberRoleQuery {
  params: IInsertNthsGroupMemberRoleParams;
  result: IInsertNthsGroupMemberRoleResult;
}

const insertNthsGroupMemberRoleIR: any = {"usedParamSet":{"userId":true,"nthsGroupId":true,"roleName":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":81,"b":88}]},{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":95,"b":107}]},{"name":"roleName","required":true,"transform":{"type":"scalar"},"locs":[{"a":178,"b":187}]}],"statement":"INSERT INTO nths_group_member_roles (user_id, nths_group_id, role_id)\nSELECT\n    :userId!,\n    :nthsGroupId!,\n    roles.id\nFROM\n    nths_group_roles roles\nWHERE\n    roles.name = :roleName!\nRETURNING\n    *"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_group_member_roles (user_id, nths_group_id, role_id)
 * SELECT
 *     :userId!,
 *     :nthsGroupId!,
 *     roles.id
 * FROM
 *     nths_group_roles roles
 * WHERE
 *     roles.name = :roleName!
 * RETURNING
 *     *
 * ```
 */
export const insertNthsGroupMemberRole = new PreparedQuery<IInsertNthsGroupMemberRoleParams,IInsertNthsGroupMemberRoleResult>(insertNthsGroupMemberRoleIR);


/** 'UpsertNthsGroupMemberRole' parameters type */
export interface IUpsertNthsGroupMemberRoleParams {
  nthsGroupId: string;
  roleName: string;
  userId: string;
}

/** 'UpsertNthsGroupMemberRole' return type */
export interface IUpsertNthsGroupMemberRoleResult {
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
  /** not_pii: Foreign key to upchieve.nths_group_roles */
  roleId: number | null;
  roleName: string | null;
  /** not_pii: Timestamp when the record was last updated */
  updatedAt: Date;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'UpsertNthsGroupMemberRole' query type */
export interface IUpsertNthsGroupMemberRoleQuery {
  params: IUpsertNthsGroupMemberRoleParams;
  result: IUpsertNthsGroupMemberRoleResult;
}

const upsertNthsGroupMemberRoleIR: any = {"usedParamSet":{"userId":true,"nthsGroupId":true,"roleName":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":81,"b":88}]},{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":95,"b":107}]},{"name":"roleName","required":true,"transform":{"type":"scalar"},"locs":[{"a":178,"b":187},{"a":344,"b":352}]}],"statement":"INSERT INTO nths_group_member_roles (user_id, nths_group_id, role_id)\nSELECT\n    :userId!,\n    :nthsGroupId!,\n    roles.id\nFROM\n    nths_group_roles roles\nWHERE\n    roles.name = :roleName!\nON CONFLICT (user_id,\n    nths_group_id)\n    DO UPDATE SET\n        role_id = EXCLUDED.role_id,\n        updated_at = NOW()\n    RETURNING\n        *,\n        :roleName AS role_name                                                                                                                                                 "};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_group_member_roles (user_id, nths_group_id, role_id)
 * SELECT
 *     :userId!,
 *     :nthsGroupId!,
 *     roles.id
 * FROM
 *     nths_group_roles roles
 * WHERE
 *     roles.name = :roleName!
 * ON CONFLICT (user_id,
 *     nths_group_id)
 *     DO UPDATE SET
 *         role_id = EXCLUDED.role_id,
 *         updated_at = NOW()
 *     RETURNING
 *         *,
 *         :roleName AS role_name                                                                                                                                                 
 * ```
 */
export const upsertNthsGroupMemberRole = new PreparedQuery<IUpsertNthsGroupMemberRoleParams,IUpsertNthsGroupMemberRoleResult>(upsertNthsGroupMemberRoleIR);


/** 'GetActiveGroupMember' parameters type */
export interface IGetActiveGroupMemberParams {
  nthsGroupId: string;
  userId: string;
}

/** 'GetActiveGroupMember' return type */
export interface IGetActiveGroupMemberResult {
  /** not_pii: Timestamp when the membership was deactivated */
  deactivatedAt: Date | null;
  /** not_pii: Timestamp when the member joined the group */
  joinedAt: Date;
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
  /** not_pii: Human-readable name */
  roleName: string | null;
  /** not_pii: Title of the user in the NTHS group; NULL means no title */
  title: string | null;
  /** not_pii: Timestamp when the record was last updated */
  updatedAt: Date;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetActiveGroupMember' query type */
export interface IGetActiveGroupMemberQuery {
  params: IGetActiveGroupMemberParams;
  result: IGetActiveGroupMemberResult;
}

const getActiveGroupMemberIR: any = {"usedParamSet":{"userId":true,"nthsGroupId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":302,"b":309}]},{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":337,"b":349}]}],"statement":"SELECT\n    m.*,\n    roles.name AS role_name\nFROM\n    nths_group_members m\n    JOIN nths_group_member_roles member_roles ON member_roles.user_id = m.user_id\n        AND member_roles.nths_group_id = m.nths_group_id\n    JOIN nths_group_roles roles ON roles.id = member_roles.role_id\nWHERE\n    m.user_id = :userId!\n    AND m.nths_group_id = :nthsGroupId!\n    AND m.deactivated_at IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     m.*,
 *     roles.name AS role_name
 * FROM
 *     nths_group_members m
 *     JOIN nths_group_member_roles member_roles ON member_roles.user_id = m.user_id
 *         AND member_roles.nths_group_id = m.nths_group_id
 *     JOIN nths_group_roles roles ON roles.id = member_roles.role_id
 * WHERE
 *     m.user_id = :userId!
 *     AND m.nths_group_id = :nthsGroupId!
 *     AND m.deactivated_at IS NULL
 * ```
 */
export const getActiveGroupMember = new PreparedQuery<IGetActiveGroupMemberParams,IGetActiveGroupMemberResult>(getActiveGroupMemberIR);


/** 'GetGroupMembers' parameters type */
export interface IGetGroupMembersParams {
  groupId: string;
}

/** 'GetGroupMembers' return type */
export interface IGetGroupMembersResult {
  /** not_pii: Timestamp when the membership was deactivated */
  deactivatedAt: Date | null;
  deleted: boolean | null;
  /** pii: First name */
  firstName: string;
  /** not_pii: Timestamp when the member joined the group */
  joinedAt: Date;
  lastInitial: string | null;
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
  /** not_pii: Human-readable name */
  roleName: string | null;
  /** not_pii: Title of the user in the NTHS group; NULL means no title */
  title: string | null;
  /** not_pii: Timestamp when the record was last updated */
  updatedAt: Date;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetGroupMembers' query type */
export interface IGetGroupMembersQuery {
  params: IGetGroupMembersParams;
  result: IGetGroupMembersResult;
}

const getGroupMembersIR: any = {"usedParamSet":{"groupId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":271,"b":279},{"a":466,"b":474}]}],"statement":"SELECT\n    ngm.*,\n    roles.name AS role_name,\n    LEFT (users.last_name,\n        1) AS last_initial,\n    users.first_name,\n    users.deleted IS TRUE AS deleted\nFROM\n    nths_group_members ngm\n    JOIN nths_group_member_roles member_roles ON member_roles.nths_group_id = :groupId!\n        AND member_roles.user_id = ngm.user_id\n    JOIN nths_group_roles roles ON roles.id = member_roles.role_id\n    JOIN users ON users.id = ngm.user_id\nWHERE\n    ngm.nths_group_id = :groupId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     ngm.*,
 *     roles.name AS role_name,
 *     LEFT (users.last_name,
 *         1) AS last_initial,
 *     users.first_name,
 *     users.deleted IS TRUE AS deleted
 * FROM
 *     nths_group_members ngm
 *     JOIN nths_group_member_roles member_roles ON member_roles.nths_group_id = :groupId!
 *         AND member_roles.user_id = ngm.user_id
 *     JOIN nths_group_roles roles ON roles.id = member_roles.role_id
 *     JOIN users ON users.id = ngm.user_id
 * WHERE
 *     ngm.nths_group_id = :groupId!
 * ```
 */
export const getGroupMembers = new PreparedQuery<IGetGroupMembersParams,IGetGroupMembersResult>(getGroupMembersIR);


/** 'UpdateNthsGroupMemberTitle' parameters type */
export interface IUpdateNthsGroupMemberTitleParams {
  nthsGroupId: string;
  title?: string | null | void;
  userId: string;
}

/** 'UpdateNthsGroupMemberTitle' return type */
export type IUpdateNthsGroupMemberTitleResult = void;

/** 'UpdateNthsGroupMemberTitle' query type */
export interface IUpdateNthsGroupMemberTitleQuery {
  params: IUpdateNthsGroupMemberTitleParams;
  result: IUpdateNthsGroupMemberTitleResult;
}

const updateNthsGroupMemberTitleIR: any = {"usedParamSet":{"title":true,"userId":true,"nthsGroupId":true},"params":[{"name":"title","required":false,"transform":{"type":"scalar"},"locs":[{"a":46,"b":51}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":97,"b":104}]},{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":130,"b":142}]}],"statement":"UPDATE\n    nths_group_members\nSET\n    title = :title,\n    updated_at = NOW()\nWHERE\n    user_id = :userId!\n    AND nths_group_id = :nthsGroupId!\n    AND deactivated_at IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     nths_group_members
 * SET
 *     title = :title,
 *     updated_at = NOW()
 * WHERE
 *     user_id = :userId!
 *     AND nths_group_id = :nthsGroupId!
 *     AND deactivated_at IS NULL
 * ```
 */
export const updateNthsGroupMemberTitle = new PreparedQuery<IUpdateNthsGroupMemberTitleParams,IUpdateNthsGroupMemberTitleResult>(updateNthsGroupMemberTitleIR);


/** 'NextDefaultChapterNumber' parameters type */
export type INextDefaultChapterNumberParams = void;

/** 'NextDefaultChapterNumber' return type */
export interface INextDefaultChapterNumberResult {
  number: number;
}

/** 'NextDefaultChapterNumber' query type */
export interface INextDefaultChapterNumberQuery {
  params: INextDefaultChapterNumberParams;
  result: INextDefaultChapterNumberResult;
}

const nextDefaultChapterNumberIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n    nextval('upchieve.nths_chapter_number_seq')::int AS \"number!\""};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     nextval('upchieve.nths_chapter_number_seq')::int AS "number!"
 * ```
 */
export const nextDefaultChapterNumber = new PreparedQuery<INextDefaultChapterNumberParams,INextDefaultChapterNumberResult>(nextDefaultChapterNumberIR);


/** 'CreateGroup' parameters type */
export interface ICreateGroupParams {
  inviteCode: string;
  key: string;
  name: string;
}

/** 'CreateGroup' return type */
export interface ICreateGroupResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Short invite code for joining the NTHS group */
  inviteCode: string;
  /** not_pii: Unique URL-safe slug */
  key: string;
  /** not_pii: Human-readable name */
  name: string;
}

/** 'CreateGroup' query type */
export interface ICreateGroupQuery {
  params: ICreateGroupParams;
  result: ICreateGroupResult;
}

const createGroupIR: any = {"usedParamSet":{"inviteCode":true,"name":true,"key":true},"params":[{"name":"inviteCode","required":true,"transform":{"type":"scalar"},"locs":[{"a":83,"b":94}]},{"name":"name","required":true,"transform":{"type":"scalar"},"locs":[{"a":97,"b":102}]},{"name":"key","required":true,"transform":{"type":"scalar"},"locs":[{"a":105,"b":109}]}],"statement":"INSERT INTO nths_groups (id, invite_code, name, KEY)\n    VALUES (generate_ulid (), :inviteCode!, :name!, :key!)\nRETURNING\n    id, name, KEY, created_at, invite_code                                                                                                                             "};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_groups (id, invite_code, name, KEY)
 *     VALUES (generate_ulid (), :inviteCode!, :name!, :key!)
 * RETURNING
 *     id, name, KEY, created_at, invite_code                                                                                                                             
 * ```
 */
export const createGroup = new PreparedQuery<ICreateGroupParams,ICreateGroupResult>(createGroupIR);


/** 'DeactivateGroupMember' parameters type */
export interface IDeactivateGroupMemberParams {
  groupId: string;
  userId: string;
}

/** 'DeactivateGroupMember' return type */
export type IDeactivateGroupMemberResult = void;

/** 'DeactivateGroupMember' query type */
export interface IDeactivateGroupMemberQuery {
  params: IDeactivateGroupMemberParams;
  result: IDeactivateGroupMemberResult;
}

const deactivateGroupMemberIR: any = {"usedParamSet":{"userId":true,"groupId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":105,"b":112}]},{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":138,"b":146}]}],"statement":"UPDATE\n    nths_group_members\nSET\n    deactivated_at = NOW(),\n    updated_at = NOW()\nWHERE\n    user_id = :userId!\n    AND nths_group_id = :groupId!\n    AND deactivated_at IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     nths_group_members
 * SET
 *     deactivated_at = NOW(),
 *     updated_at = NOW()
 * WHERE
 *     user_id = :userId!
 *     AND nths_group_id = :groupId!
 *     AND deactivated_at IS NULL
 * ```
 */
export const deactivateGroupMember = new PreparedQuery<IDeactivateGroupMemberParams,IDeactivateGroupMemberResult>(deactivateGroupMemberIR);


/** 'UpdateGroupName' parameters type */
export interface IUpdateGroupNameParams {
  groupId: string;
  name: string;
}

/** 'UpdateGroupName' return type */
export interface IUpdateGroupNameResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Short invite code for joining the NTHS group */
  inviteCode: string;
  /** not_pii: Unique URL-safe slug */
  key: string;
  /** not_pii: Human-readable name */
  name: string;
}

/** 'UpdateGroupName' query type */
export interface IUpdateGroupNameQuery {
  params: IUpdateGroupNameParams;
  result: IUpdateGroupNameResult;
}

const updateGroupNameIR: any = {"usedParamSet":{"name":true,"groupId":true},"params":[{"name":"name","required":true,"transform":{"type":"scalar"},"locs":[{"a":38,"b":43}]},{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":84,"b":92}]}],"statement":"UPDATE\n    nths_groups\nSET\n    name = :name!,\n    updated_at = NOW()\nWHERE\n    id = :groupId!\nRETURNING\n    id,\n    name,\n    KEY,\n    created_at,\n    invite_code"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     nths_groups
 * SET
 *     name = :name!,
 *     updated_at = NOW()
 * WHERE
 *     id = :groupId!
 * RETURNING
 *     id,
 *     name,
 *     KEY,
 *     created_at,
 *     invite_code
 * ```
 */
export const updateGroupName = new PreparedQuery<IUpdateGroupNameParams,IUpdateGroupNameResult>(updateGroupNameIR);


/** 'InsertNthsGroupAction' parameters type */
export interface IInsertNthsGroupActionParams {
  actionName: string;
  groupId: string;
}

/** 'InsertNthsGroupAction' return type */
export interface IInsertNthsGroupActionResult {
  /** not_pii: Foreign key to upchieve.nths_actions */
  actionId: number | null;
  actionName: string | null;
  /** not_pii */
  createdAt: Date;
  /** not_pii: Foreign key to upchieve.nths_groups */
  groupId: string | null;
  /** not_pii: Primary key */
  id: number;
}

/** 'InsertNthsGroupAction' query type */
export interface IInsertNthsGroupActionQuery {
  params: IInsertNthsGroupActionParams;
  result: IInsertNthsGroupActionResult;
}

const insertNthsGroupActionIR: any = {"usedParamSet":{"groupId":true,"actionName":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":74,"b":82}]},{"name":"actionName","required":true,"transform":{"type":"scalar"},"locs":[{"a":155,"b":166},{"a":270,"b":281}]}],"statement":"INSERT INTO nths_group_actions (nths_group_id, nths_action_id)\nSELECT\n    :groupId!,\n    actions.id\nFROM\n    nths_actions actions\nWHERE\n    actions.name = :actionName!\nRETURNING\n    id,\n    nths_group_id AS group_id,\n    nths_action_id AS action_id,\n    created_at,\n    :actionName! AS action_name                                                                                                                                  "};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_group_actions (nths_group_id, nths_action_id)
 * SELECT
 *     :groupId!,
 *     actions.id
 * FROM
 *     nths_actions actions
 * WHERE
 *     actions.name = :actionName!
 * RETURNING
 *     id,
 *     nths_group_id AS group_id,
 *     nths_action_id AS action_id,
 *     created_at,
 *     :actionName! AS action_name                                                                                                                                  
 * ```
 */
export const insertNthsGroupAction = new PreparedQuery<IInsertNthsGroupActionParams,IInsertNthsGroupActionResult>(insertNthsGroupActionIR);


/** 'DeleteNthsGroupAction' parameters type */
export interface IDeleteNthsGroupActionParams {
  actionName: string;
  groupId: string;
}

/** 'DeleteNthsGroupAction' return type */
export type IDeleteNthsGroupActionResult = void;

/** 'DeleteNthsGroupAction' query type */
export interface IDeleteNthsGroupActionQuery {
  params: IDeleteNthsGroupActionParams;
  result: IDeleteNthsGroupActionResult;
}

const deleteNthsGroupActionIR: any = {"usedParamSet":{"groupId":true,"actionName":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":53,"b":61}]},{"name":"actionName","required":true,"transform":{"type":"scalar"},"locs":[{"a":192,"b":203}]}],"statement":"DELETE FROM nths_group_actions\nWHERE nths_group_id = :groupId!\n    AND nths_action_id IN (\n        SELECT\n            id\n        FROM\n            nths_actions\n        WHERE\n            name = :actionName!)"};

/**
 * Query generated from SQL:
 * ```
 * DELETE FROM nths_group_actions
 * WHERE nths_group_id = :groupId!
 *     AND nths_action_id IN (
 *         SELECT
 *             id
 *         FROM
 *             nths_actions
 *         WHERE
 *             name = :actionName!)
 * ```
 */
export const deleteNthsGroupAction = new PreparedQuery<IDeleteNthsGroupActionParams,IDeleteNthsGroupActionResult>(deleteNthsGroupActionIR);


/** 'GetAllNthsGroupActionsByGroupId' parameters type */
export interface IGetAllNthsGroupActionsByGroupIdParams {
  groupId: string;
}

/** 'GetAllNthsGroupActionsByGroupId' return type */
export interface IGetAllNthsGroupActionsByGroupIdResult {
  /** not_pii: Foreign key to upchieve.nths_actions */
  actionId: number | null;
  /** not_pii: Human-readable name */
  actionName: string;
  /** not_pii */
  createdAt: Date;
  /** not_pii: Foreign key to upchieve.nths_groups */
  groupId: string | null;
  /** not_pii: Primary key */
  id: number;
}

/** 'GetAllNthsGroupActionsByGroupId' query type */
export interface IGetAllNthsGroupActionsByGroupIdQuery {
  params: IGetAllNthsGroupActionsByGroupIdParams;
  result: IGetAllNthsGroupActionsByGroupIdResult;
}

const getAllNthsGroupActionsByGroupIdIR: any = {"usedParamSet":{"groupId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":266,"b":274}]}],"statement":"SELECT\n    nga.id,\n    nga.nths_group_id AS group_id,\n    nga.nths_action_id AS action_id,\n    nga.created_at,\n    actions.name AS action_name\nFROM\n    nths_group_actions nga\n    JOIN nths_actions actions ON actions.id = nga.nths_action_id\nWHERE\n    nths_group_id = :groupId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     nga.id,
 *     nga.nths_group_id AS group_id,
 *     nga.nths_action_id AS action_id,
 *     nga.created_at,
 *     actions.name AS action_name
 * FROM
 *     nths_group_actions nga
 *     JOIN nths_actions actions ON actions.id = nga.nths_action_id
 * WHERE
 *     nths_group_id = :groupId!
 * ```
 */
export const getAllNthsGroupActionsByGroupId = new PreparedQuery<IGetAllNthsGroupActionsByGroupIdParams,IGetAllNthsGroupActionsByGroupIdResult>(getAllNthsGroupActionsByGroupIdIR);


/** 'GetNthsActions' parameters type */
export type IGetNthsActionsParams = void;

/** 'GetNthsActions' return type */
export interface IGetNthsActionsResult {
  /** not_pii: Primary key */
  id: number;
  /** not_pii: Human-readable name */
  name: string;
}

/** 'GetNthsActions' query type */
export interface IGetNthsActionsQuery {
  params: IGetNthsActionsParams;
  result: IGetNthsActionsResult;
}

const getNthsActionsIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n    actions.id,\n    actions.name\nFROM\n    nths_actions actions"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     actions.id,
 *     actions.name
 * FROM
 *     nths_actions actions
 * ```
 */
export const getNthsActions = new PreparedQuery<IGetNthsActionsParams,IGetNthsActionsResult>(getNthsActionsIR);


/** 'LockSchoolAffiliation' parameters type */
export interface ILockSchoolAffiliationParams {
  nthsGroupId: string;
}

/** 'LockSchoolAffiliation' return type */
export interface ILockSchoolAffiliationResult {
  isAffiliated: boolean | null;
}

/** 'LockSchoolAffiliation' query type */
export interface ILockSchoolAffiliationQuery {
  params: ILockSchoolAffiliationParams;
  result: ILockSchoolAffiliationResult;
}

const lockSchoolAffiliationIR: any = {"usedParamSet":{"nthsGroupId":true},"params":[{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":266,"b":278}]}],"statement":"SELECT\n    nths_school_affiliation_status_id = (\n        SELECT\n            id\n        FROM\n            nths_school_affiliation_statuses\n        WHERE\n            name = 'AFFILIATED') AS is_affiliated\nFROM\n    nths_group_school_affiliation\nWHERE\n    nths_group_id = :nthsGroupId!\nFOR UPDATE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     nths_school_affiliation_status_id = (
 *         SELECT
 *             id
 *         FROM
 *             nths_school_affiliation_statuses
 *         WHERE
 *             name = 'AFFILIATED') AS is_affiliated
 * FROM
 *     nths_group_school_affiliation
 * WHERE
 *     nths_group_id = :nthsGroupId!
 * FOR UPDATE
 * ```
 */
export const lockSchoolAffiliation = new PreparedQuery<ILockSchoolAffiliationParams,ILockSchoolAffiliationResult>(lockSchoolAffiliationIR);


/** 'UpsertSchoolAffiliationStatus' parameters type */
export interface IUpsertSchoolAffiliationStatusParams {
  nthsGroupId: string;
  status: string;
}

/** 'UpsertSchoolAffiliationStatus' return type */
export interface IUpsertSchoolAffiliationStatusResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
  /** not_pii: Foreign key to upchieve.nths_school_affiliation_statuses */
  nthsSchoolAffiliationStatusId: number;
  /** not_pii: When the chapter released the school; null while the chapter holds it */
  releasedAt: Date | null;
  /** not_pii: Foreign key to upchieve.schools */
  schoolId: string | null;
  status: string | null;
  /** not_pii */
  updatedAt: Date;
}

/** 'UpsertSchoolAffiliationStatus' query type */
export interface IUpsertSchoolAffiliationStatusQuery {
  params: IUpsertSchoolAffiliationStatusParams;
  result: IUpsertSchoolAffiliationStatusResult;
}

const upsertSchoolAffiliationStatusIR: any = {"usedParamSet":{"nthsGroupId":true,"status":true},"params":[{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":104,"b":116}]},{"name":"status","required":true,"transform":{"type":"scalar"},"locs":[{"a":212,"b":219},{"a":415,"b":422}]}],"statement":"INSERT INTO nths_group_school_affiliation (nths_group_id, nths_school_affiliation_status_id)\nSELECT\n    :nthsGroupId!,\n    statuses.id\nFROM\n    nths_school_affiliation_statuses statuses\nWHERE\n    statuses.name = :status!\nON CONFLICT (nths_group_id)\n    DO UPDATE SET\n        nths_school_affiliation_status_id = EXCLUDED.nths_school_affiliation_status_id,\n        updated_at = NOW()\n    RETURNING\n        *,\n        :status! AS status"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_group_school_affiliation (nths_group_id, nths_school_affiliation_status_id)
 * SELECT
 *     :nthsGroupId!,
 *     statuses.id
 * FROM
 *     nths_school_affiliation_statuses statuses
 * WHERE
 *     statuses.name = :status!
 * ON CONFLICT (nths_group_id)
 *     DO UPDATE SET
 *         nths_school_affiliation_status_id = EXCLUDED.nths_school_affiliation_status_id,
 *         updated_at = NOW()
 *     RETURNING
 *         *,
 *         :status! AS status
 * ```
 */
export const upsertSchoolAffiliationStatus = new PreparedQuery<IUpsertSchoolAffiliationStatusParams,IUpsertSchoolAffiliationStatusResult>(upsertSchoolAffiliationStatusIR);


/** 'InsertSchoolAffiliation' parameters type */
export interface IInsertSchoolAffiliationParams {
  nthsGroupId: string;
  schoolId: string;
  status: string;
}

/** 'InsertSchoolAffiliation' return type */
export interface IInsertSchoolAffiliationResult {
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
}

/** 'InsertSchoolAffiliation' query type */
export interface IInsertSchoolAffiliationQuery {
  params: IInsertSchoolAffiliationParams;
  result: IInsertSchoolAffiliationResult;
}

const insertSchoolAffiliationIR: any = {"usedParamSet":{"nthsGroupId":true,"schoolId":true,"status":true},"params":[{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":115,"b":127}]},{"name":"schoolId","required":true,"transform":{"type":"scalar"},"locs":[{"a":151,"b":160}]},{"name":"status","required":true,"transform":{"type":"scalar"},"locs":[{"a":239,"b":246}]}],"statement":"INSERT INTO nths_group_school_affiliation (nths_group_id, nths_school_affiliation_status_id, school_id)\nSELECT\n    :nthsGroupId!,\n    statuses.id,\n    :schoolId!\nFROM\n    nths_school_affiliation_statuses statuses\nWHERE\n    statuses.name = :status!\nRETURNING\n    nths_group_id"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_group_school_affiliation (nths_group_id, nths_school_affiliation_status_id, school_id)
 * SELECT
 *     :nthsGroupId!,
 *     statuses.id,
 *     :schoolId!
 * FROM
 *     nths_school_affiliation_statuses statuses
 * WHERE
 *     statuses.name = :status!
 * RETURNING
 *     nths_group_id
 * ```
 */
export const insertSchoolAffiliation = new PreparedQuery<IInsertSchoolAffiliationParams,IInsertSchoolAffiliationResult>(insertSchoolAffiliationIR);


/** 'UpsertNthsAdvisor' parameters type */
export interface IUpsertNthsAdvisorParams {
  email: string;
  firstName: string;
  lastName: string;
  nthsGroupId: string;
  phone?: string | null | void;
  phoneExtension?: string | null | void;
  schoolId?: string | null | void;
  title: string;
}

/** 'UpsertNthsAdvisor' return type */
export interface IUpsertNthsAdvisorResult {
  /** not_pii */
  createdAt: Date;
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
  /** pii: Phone number */
  phone: string | null;
  /** pii: Phone extension for the contact */
  phoneExtension: string | null;
  /** not_pii: Foreign key to upchieve.schools */
  schoolId: string | null;
  /** pii: Professional title of the NTHS advisor */
  title: string;
  /** not_pii */
  updatedAt: Date;
  /** not_pii: Whether the advisor has been verified */
  verified: boolean;
}

/** 'UpsertNthsAdvisor' query type */
export interface IUpsertNthsAdvisorQuery {
  params: IUpsertNthsAdvisorParams;
  result: IUpsertNthsAdvisorResult;
}

const upsertNthsAdvisorIR: any = {"usedParamSet":{"nthsGroupId":true,"firstName":true,"lastName":true,"email":true,"phone":true,"phoneExtension":true,"title":true,"schoolId":true},"params":[{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":148,"b":160}]},{"name":"firstName","required":true,"transform":{"type":"scalar"},"locs":[{"a":163,"b":173}]},{"name":"lastName","required":true,"transform":{"type":"scalar"},"locs":[{"a":176,"b":185}]},{"name":"email","required":true,"transform":{"type":"scalar"},"locs":[{"a":188,"b":194}]},{"name":"phone","required":false,"transform":{"type":"scalar"},"locs":[{"a":197,"b":202}]},{"name":"phoneExtension","required":false,"transform":{"type":"scalar"},"locs":[{"a":205,"b":219}]},{"name":"title","required":true,"transform":{"type":"scalar"},"locs":[{"a":222,"b":228}]},{"name":"schoolId","required":false,"transform":{"type":"scalar"},"locs":[{"a":231,"b":239}]}],"statement":"INSERT INTO nths_advisors (id, nths_group_id, first_name, last_name, email, phone, phone_extension, title, school_id)\n    VALUES (generate_ulid (), :nthsGroupId!, :firstName!, :lastName!, :email!, :phone, :phoneExtension, :title!, :schoolId)\nON CONFLICT (email)\n    DO UPDATE SET\n        first_name = EXCLUDED.first_name, last_name = EXCLUDED.last_name, phone = EXCLUDED.phone, phone_extension = EXCLUDED.phone_extension, title = EXCLUDED.title, school_id = EXCLUDED.school_id, updated_at = NOW()\n    WHERE\n        nths_advisors.nths_group_id = EXCLUDED.nths_group_id\n    RETURNING\n        *                                                                                                                                                                                                                                             "};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_advisors (id, nths_group_id, first_name, last_name, email, phone, phone_extension, title, school_id)
 *     VALUES (generate_ulid (), :nthsGroupId!, :firstName!, :lastName!, :email!, :phone, :phoneExtension, :title!, :schoolId)
 * ON CONFLICT (email)
 *     DO UPDATE SET
 *         first_name = EXCLUDED.first_name, last_name = EXCLUDED.last_name, phone = EXCLUDED.phone, phone_extension = EXCLUDED.phone_extension, title = EXCLUDED.title, school_id = EXCLUDED.school_id, updated_at = NOW()
 *     WHERE
 *         nths_advisors.nths_group_id = EXCLUDED.nths_group_id
 *     RETURNING
 *         *                                                                                                                                                                                                                                             
 * ```
 */
export const upsertNthsAdvisor = new PreparedQuery<IUpsertNthsAdvisorParams,IUpsertNthsAdvisorResult>(upsertNthsAdvisorIR);


/** 'AddSchoolToSchoolAffiliation' parameters type */
export interface IAddSchoolToSchoolAffiliationParams {
  nthsGroupId: string;
  schoolId?: string | null | void;
}

/** 'AddSchoolToSchoolAffiliation' return type */
export interface IAddSchoolToSchoolAffiliationResult {
  mismatched: boolean | null;
  /** not_pii: Foreign key to upchieve.schools */
  schoolId: string | null;
}

/** 'AddSchoolToSchoolAffiliation' query type */
export interface IAddSchoolToSchoolAffiliationQuery {
  params: IAddSchoolToSchoolAffiliationParams;
  result: IAddSchoolToSchoolAffiliationResult;
}

const addSchoolToSchoolAffiliationIR: any = {"usedParamSet":{"schoolId":true,"nthsGroupId":true},"params":[{"name":"schoolId","required":false,"transform":{"type":"scalar"},"locs":[{"a":81,"b":89},{"a":185,"b":193},{"a":248,"b":256}]},{"name":"nthsGroupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":142,"b":154}]}],"statement":"UPDATE\n    nths_group_school_affiliation\nSET\n    school_id = COALESCE(school_id, :schoolId),\n    updated_at = NOW()\nWHERE\n    nths_group_id = :nthsGroupId!\nRETURNING\n    school_id,\n    :schoolId::uuid IS NOT NULL\n    AND school_id IS DISTINCT FROM :schoolId AS mismatched"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     nths_group_school_affiliation
 * SET
 *     school_id = COALESCE(school_id, :schoolId),
 *     updated_at = NOW()
 * WHERE
 *     nths_group_id = :nthsGroupId!
 * RETURNING
 *     school_id,
 *     :schoolId::uuid IS NOT NULL
 *     AND school_id IS DISTINCT FROM :schoolId AS mismatched
 * ```
 */
export const addSchoolToSchoolAffiliation = new PreparedQuery<IAddSchoolToSchoolAffiliationParams,IAddSchoolToSchoolAffiliationResult>(addSchoolToSchoolAffiliationIR);


/** 'GetLatestNthsChapterStatus' parameters type */
export interface IGetLatestNthsChapterStatusParams {
  groupId: string;
}

/** 'GetLatestNthsChapterStatus' return type */
export interface IGetLatestNthsChapterStatusResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: Foreign key to upchieve.nths_groups */
  groupId: string;
  /** not_pii: Foreign key to upchieve.nths_chapter_statuses */
  statusId: number;
  /** not_pii: Human-readable name */
  statusName: string;
}

/** 'GetLatestNthsChapterStatus' query type */
export interface IGetLatestNthsChapterStatusQuery {
  params: IGetLatestNthsChapterStatusParams;
  result: IGetLatestNthsChapterStatusResult;
}

const getLatestNthsChapterStatusIR: any = {"usedParamSet":{"groupId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":261,"b":269}]}],"statement":"WITH ranked_by_timestamp AS (\n    SELECT\n        nths_group_id AS group_id,\n        nths_chapter_status_id,\n        created_at,\n        ROW_NUMBER() OVER (ORDER BY created_at DESC) AS rn\n    FROM\n        nths_chapters_statuses\n    WHERE\n        nths_group_id = :groupId!\n    LIMIT 1\n)\nSELECT\n    cs.group_id,\n    cs.nths_chapter_status_id AS status_id,\n    cs.created_at,\n    statuses.name AS status_name\nFROM\n    ranked_by_timestamp cs\n    JOIN nths_chapter_statuses statuses ON statuses.id = cs.nths_chapter_status_id\nWHERE\n    cs.rn = 1"};

/**
 * Query generated from SQL:
 * ```
 * WITH ranked_by_timestamp AS (
 *     SELECT
 *         nths_group_id AS group_id,
 *         nths_chapter_status_id,
 *         created_at,
 *         ROW_NUMBER() OVER (ORDER BY created_at DESC) AS rn
 *     FROM
 *         nths_chapters_statuses
 *     WHERE
 *         nths_group_id = :groupId!
 *     LIMIT 1
 * )
 * SELECT
 *     cs.group_id,
 *     cs.nths_chapter_status_id AS status_id,
 *     cs.created_at,
 *     statuses.name AS status_name
 * FROM
 *     ranked_by_timestamp cs
 *     JOIN nths_chapter_statuses statuses ON statuses.id = cs.nths_chapter_status_id
 * WHERE
 *     cs.rn = 1
 * ```
 */
export const getLatestNthsChapterStatus = new PreparedQuery<IGetLatestNthsChapterStatusParams,IGetLatestNthsChapterStatusResult>(getLatestNthsChapterStatusIR);


/** 'InsertStatusForNthsChapter' parameters type */
export interface IInsertStatusForNthsChapterParams {
  groupId: string;
  statusName: string;
}

/** 'InsertStatusForNthsChapter' return type */
export interface IInsertStatusForNthsChapterResult {
  /** not_pii */
  createdAt: Date;
  /** not_pii: Foreign key to upchieve.nths_groups */
  groupId: string;
  /** not_pii: Foreign key to upchieve.nths_chapter_statuses */
  statusId: number;
  statusName: string | null;
}

/** 'InsertStatusForNthsChapter' query type */
export interface IInsertStatusForNthsChapterQuery {
  params: IInsertStatusForNthsChapterParams;
  result: IInsertStatusForNthsChapterResult;
}

const insertStatusForNthsChapterIR: any = {"usedParamSet":{"groupId":true,"statusName":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":86,"b":94}]},{"name":"statusName","required":true,"transform":{"type":"scalar"},"locs":[{"a":179,"b":190},{"a":294,"b":305}]}],"statement":"INSERT INTO nths_chapters_statuses (nths_group_id, nths_chapter_status_id)\nSELECT\n    :groupId!,\n    statuses.id\nFROM\n    nths_chapter_statuses statuses\nWHERE\n    statuses.name = :statusName!\nRETURNING\n    nths_group_id AS group_id,\n    nths_chapter_status_id AS status_id,\n    created_at,\n    :statusName! AS status_name"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO nths_chapters_statuses (nths_group_id, nths_chapter_status_id)
 * SELECT
 *     :groupId!,
 *     statuses.id
 * FROM
 *     nths_chapter_statuses statuses
 * WHERE
 *     statuses.name = :statusName!
 * RETURNING
 *     nths_group_id AS group_id,
 *     nths_chapter_status_id AS status_id,
 *     created_at,
 *     :statusName! AS status_name
 * ```
 */
export const insertStatusForNthsChapter = new PreparedQuery<IInsertStatusForNthsChapterParams,IInsertStatusForNthsChapterResult>(insertStatusForNthsChapterIR);


/** 'GetAllNthsGroupsWithStatus' parameters type */
export type IGetAllNthsGroupsWithStatusParams = void;

/** 'GetAllNthsGroupsWithStatus' return type */
export interface IGetAllNthsGroupsWithStatusResult {
  /** not_pii: Primary key */
  groupId: string;
  /** not_pii: Foreign key to upchieve.nths_school_affiliation_statuses */
  schoolAffiliationStatusId: number;
  /** not_pii: Human-readable name */
  schoolAffiliationStatusName: string;
  /** not_pii: Foreign key to upchieve.nths_chapter_statuses */
  statusId: number;
  /** not_pii: Human-readable name */
  statusName: string;
}

/** 'GetAllNthsGroupsWithStatus' query type */
export interface IGetAllNthsGroupsWithStatusQuery {
  params: IGetAllNthsGroupsWithStatusParams;
  result: IGetAllNthsGroupsWithStatusResult;
}

const getAllNthsGroupsWithStatusIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n    groups.id AS group_id,\n    chapter_status.nths_chapter_status_id AS status_id,\n    chapter_statuses.name AS status_name,\n    school_aff.nths_school_affiliation_status_id AS school_affiliation_status_id,\n    school_aff_statuses.name AS school_affiliation_status_name\nFROM\n    nths_groups GROUPS\n    LEFT JOIN nths_chapters_statuses chapter_status ON chapter_status.nths_group_id = groups.id\n    LEFT JOIN nths_chapter_statuses chapter_statuses ON chapter_statuses.id = chapter_status.nths_chapter_status_id\n    LEFT JOIN nths_group_school_affiliation school_aff ON school_aff.nths_group_id = groups.id\n    LEFT JOIN nths_school_affiliation_statuses school_aff_statuses ON school_aff_statuses.id = school_aff.nths_school_affiliation_status_id\nWHERE\n    groups.closed_at IS NULL                                                                                                                                                                                                                                                  "};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     groups.id AS group_id,
 *     chapter_status.nths_chapter_status_id AS status_id,
 *     chapter_statuses.name AS status_name,
 *     school_aff.nths_school_affiliation_status_id AS school_affiliation_status_id,
 *     school_aff_statuses.name AS school_affiliation_status_name
 * FROM
 *     nths_groups GROUPS
 *     LEFT JOIN nths_chapters_statuses chapter_status ON chapter_status.nths_group_id = groups.id
 *     LEFT JOIN nths_chapter_statuses chapter_statuses ON chapter_statuses.id = chapter_status.nths_chapter_status_id
 *     LEFT JOIN nths_group_school_affiliation school_aff ON school_aff.nths_group_id = groups.id
 *     LEFT JOIN nths_school_affiliation_statuses school_aff_statuses ON school_aff_statuses.id = school_aff.nths_school_affiliation_status_id
 * WHERE
 *     groups.closed_at IS NULL                                                                                                                                                                                                                                                  
 * ```
 */
export const getAllNthsGroupsWithStatus = new PreparedQuery<IGetAllNthsGroupsWithStatusParams,IGetAllNthsGroupsWithStatusResult>(getAllNthsGroupsWithStatusIR);


/** 'GetNthsChapterImpact' parameters type */
export interface IGetNthsChapterImpactParams {
  endsAt: DateOrString;
  groupId: string;
  minSessionLength: number;
  startsAt: DateOrString;
}

/** 'GetNthsChapterImpact' return type */
export interface IGetNthsChapterImpactResult {
  hasOfficialStatus: boolean | null;
  hoursTutoredAllTime: number | null;
  hoursTutoredThisYear: number | null;
  membersTutoringThisYear: number | null;
  sessionsCompletedAllTime: number | null;
  sessionsCompletedThisYear: number | null;
  studentsHelpedAllTime: number | null;
  studentsHelpedThisYear: number | null;
}

/** 'GetNthsChapterImpact' query type */
export interface IGetNthsChapterImpactQuery {
  params: IGetNthsChapterImpactParams;
  result: IGetNthsChapterImpactResult;
}

const getNthsChapterImpactIR: any = {"usedParamSet":{"startsAt":true,"endsAt":true,"groupId":true,"minSessionLength":true},"params":[{"name":"startsAt","required":true,"transform":{"type":"scalar"},"locs":[{"a":59,"b":68},{"a":276,"b":285},{"a":513,"b":522},{"a":809,"b":818}]},{"name":"endsAt","required":true,"transform":{"type":"scalar"},"locs":[{"a":106,"b":113},{"a":323,"b":330},{"a":568,"b":575},{"a":856,"b":863}]},{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":1255,"b":1263},{"a":1856,"b":1864}]},{"name":"minSessionLength","required":true,"transform":{"type":"scalar"},"locs":[{"a":1569,"b":1586}]}],"statement":"SELECT\n    count(*) FILTER (WHERE s.volunteer_joined_at >= :startsAt!\n        AND s.volunteer_joined_at < :endsAt!)::int AS sessions_completed_this_year,\n    count(*)::int AS sessions_completed_all_time,\n    count(DISTINCT s.student_id) FILTER (WHERE s.volunteer_joined_at >= :startsAt!\n        AND s.volunteer_joined_at < :endsAt!)::int AS students_helped_this_year,\n    count(DISTINCT s.student_id)::int AS students_helped_all_time,\n    round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :startsAt!\n                AND s.volunteer_joined_at < :endsAt!), 0) / 3600000::numeric, 2)::float AS hours_tutored_this_year,\n    round(COALESCE(sum(s.time_tutored), 0) / 3600000::numeric, 2)::float AS hours_tutored_all_time,\n    count(DISTINCT m.user_id) FILTER (WHERE s.volunteer_joined_at >= :startsAt!\n        AND s.volunteer_joined_at < :endsAt!\n        AND m.deactivated_at IS NULL\n        AND u.deleted IS NOT TRUE\n        AND vp.onboarded IS TRUE\n        AND vp.approved IS TRUE)::int AS members_tutoring_this_year,\n    EXISTS (\n        SELECT\n            1\n        FROM\n            nths_chapters_statuses cs\n            JOIN nths_chapter_statuses st ON st.id = cs.nths_chapter_status_id\n        WHERE\n            cs.nths_group_id = :groupId!\n            AND st.name = 'OFFICIAL') AS has_official_status\nFROM\n    nths_group_members m\n    JOIN users u ON u.id = m.user_id\n    LEFT JOIN volunteer_profiles vp ON vp.user_id = m.user_id\n    JOIN sessions s ON s.volunteer_id = m.user_id\n        AND s.ended_at IS NOT NULL\n        AND s.time_tutored > :minSessionLength!::int\n        AND s.volunteer_joined_at >= m.joined_at\n        AND (m.deactivated_at IS NULL\n            OR s.volunteer_joined_at < m.deactivated_at)\n    JOIN users student ON student.id = s.student_id\n        AND student.test_user IS FALSE\nWHERE\n    m.nths_group_id = :groupId!\n    AND u.test_user IS FALSE                                                                                                                                      "};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     count(*) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
 *         AND s.volunteer_joined_at < :endsAt!)::int AS sessions_completed_this_year,
 *     count(*)::int AS sessions_completed_all_time,
 *     count(DISTINCT s.student_id) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
 *         AND s.volunteer_joined_at < :endsAt!)::int AS students_helped_this_year,
 *     count(DISTINCT s.student_id)::int AS students_helped_all_time,
 *     round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
 *                 AND s.volunteer_joined_at < :endsAt!), 0) / 3600000::numeric, 2)::float AS hours_tutored_this_year,
 *     round(COALESCE(sum(s.time_tutored), 0) / 3600000::numeric, 2)::float AS hours_tutored_all_time,
 *     count(DISTINCT m.user_id) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
 *         AND s.volunteer_joined_at < :endsAt!
 *         AND m.deactivated_at IS NULL
 *         AND u.deleted IS NOT TRUE
 *         AND vp.onboarded IS TRUE
 *         AND vp.approved IS TRUE)::int AS members_tutoring_this_year,
 *     EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             nths_chapters_statuses cs
 *             JOIN nths_chapter_statuses st ON st.id = cs.nths_chapter_status_id
 *         WHERE
 *             cs.nths_group_id = :groupId!
 *             AND st.name = 'OFFICIAL') AS has_official_status
 * FROM
 *     nths_group_members m
 *     JOIN users u ON u.id = m.user_id
 *     LEFT JOIN volunteer_profiles vp ON vp.user_id = m.user_id
 *     JOIN sessions s ON s.volunteer_id = m.user_id
 *         AND s.ended_at IS NOT NULL
 *         AND s.time_tutored > :minSessionLength!::int
 *         AND s.volunteer_joined_at >= m.joined_at
 *         AND (m.deactivated_at IS NULL
 *             OR s.volunteer_joined_at < m.deactivated_at)
 *     JOIN users student ON student.id = s.student_id
 *         AND student.test_user IS FALSE
 * WHERE
 *     m.nths_group_id = :groupId!
 *     AND u.test_user IS FALSE                                                                                                                                      
 * ```
 */
export const getNthsChapterImpact = new PreparedQuery<IGetNthsChapterImpactParams,IGetNthsChapterImpactResult>(getNthsChapterImpactIR);


/** 'GetNthsChapterRoster' parameters type */
export interface IGetNthsChapterRosterParams {
  endsAt: DateOrString;
  groupId: string;
  lastTwoWeeksStartsAt: DateOrString;
  minSessionLength: number;
  monthStartsAt: DateOrString;
  periodEndsAt: DateOrString;
  rangeEndsAt?: DateOrString | null | void;
  rangeStartsAt?: DateOrString | null | void;
  startsAt: DateOrString;
  weekStartsAt: DateOrString;
}

/** 'GetNthsChapterRoster' return type */
export interface IGetNthsChapterRosterResult {
  accountClosed: boolean | null;
  /** pii: First name */
  firstName: string;
  hoursAllTime: number | null;
  hoursLastTwoWeeks: number | null;
  hoursRange: number | null;
  hoursThisMonth: number | null;
  hoursThisWeek: number | null;
  hoursThisYear: number | null;
  /** not_pii: Timestamp when the member joined the group */
  joinedAt: Date;
  lastActiveAt: Date | null;
  lastInitial: string | null;
  /** not_pii: Human-readable name */
  roleName: string | null;
  safetyApproved: boolean | null;
  sessionsAllTime: number | null;
  sessionsLastTwoWeeks: number | null;
  sessionsRange: number | null;
  sessionsThisMonth: number | null;
  sessionsThisWeek: number | null;
  sessionsThisYear: number | null;
  studentsHelpedThisYear: number | null;
  subjects: stringArray | null;
  /** not_pii: Title of the user in the NTHS group; NULL means no title */
  title: string | null;
  trainingComplete: boolean | null;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetNthsChapterRoster' query type */
export interface IGetNthsChapterRosterQuery {
  params: IGetNthsChapterRosterParams;
  result: IGetNthsChapterRosterResult;
}

const getNthsChapterRosterIR: any = {"usedParamSet":{"startsAt":true,"endsAt":true,"weekStartsAt":true,"periodEndsAt":true,"lastTwoWeeksStartsAt":true,"monthStartsAt":true,"rangeStartsAt":true,"rangeEndsAt":true,"minSessionLength":true,"groupId":true},"params":[{"name":"startsAt","required":true,"transform":{"type":"scalar"},"locs":[{"a":1170,"b":1179},{"a":1357,"b":1366},{"a":3416,"b":3425}]},{"name":"endsAt","required":true,"transform":{"type":"scalar"},"locs":[{"a":1229,"b":1236},{"a":1424,"b":1431},{"a":3475,"b":3482}]},{"name":"weekStartsAt","required":true,"transform":{"type":"scalar"},"locs":[{"a":1578,"b":1591},{"a":2364,"b":2377}]},{"name":"periodEndsAt","required":true,"transform":{"type":"scalar"},"locs":[{"a":1649,"b":1662},{"a":1888,"b":1901},{"a":2125,"b":2138},{"a":2427,"b":2440},{"a":2606,"b":2619},{"a":2783,"b":2796}]},{"name":"lastTwoWeeksStartsAt","required":true,"transform":{"type":"scalar"},"locs":[{"a":1809,"b":1830},{"a":2535,"b":2556}]},{"name":"monthStartsAt","required":true,"transform":{"type":"scalar"},"locs":[{"a":2053,"b":2067},{"a":2719,"b":2733}]},{"name":"rangeStartsAt","required":false,"transform":{"type":"scalar"},"locs":[{"a":2970,"b":2983},{"a":3169,"b":3182}]},{"name":"rangeEndsAt","required":false,"transform":{"type":"scalar"},"locs":[{"a":3041,"b":3052},{"a":3232,"b":3243}]},{"name":"minSessionLength","required":true,"transform":{"type":"scalar"},"locs":[{"a":3795,"b":3812}]},{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":4497,"b":4505}]}],"statement":"SELECT\n    m.user_id,\n    m.title,\n    m.joined_at,\n    u.first_name,\n    LEFT (u.last_name,\n        1) AS last_initial,\n    roles.name AS role_name,\n    COALESCE(vp.onboarded, FALSE) AS training_complete,\n    COALESCE(vp.approved, FALSE) AS safety_approved,\n    u.deleted IS TRUE AS account_closed,\n    act.sessions_this_year,\n    act.hours_this_year,\n    act.hours_this_week,\n    act.hours_last_two_weeks,\n    act.hours_this_month,\n    act.hours_all_time,\n    act.sessions_this_week,\n    act.sessions_last_two_weeks,\n    act.sessions_this_month,\n    act.sessions_all_time,\n    act.hours_range,\n    act.sessions_range,\n    act.last_active_at,\n    act.students_helped_this_year,\n    COALESCE(subj.subjects, ARRAY[]::text[]) AS subjects\nFROM\n    nths_group_members m\n    JOIN users u ON u.id = m.user_id\n    JOIN nths_group_member_roles member_roles ON member_roles.user_id = m.user_id\n        AND member_roles.nths_group_id = m.nths_group_id\n    JOIN nths_group_roles roles ON roles.id = member_roles.role_id\n    LEFT JOIN volunteer_profiles vp ON vp.user_id = m.user_id\n    LEFT JOIN LATERAL (\n        SELECT\n            count(*) FILTER (WHERE s.volunteer_joined_at >= :startsAt!\n                    AND s.volunteer_joined_at < :endsAt!)::int AS sessions_this_year,\n                round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :startsAt!\n                            AND s.volunteer_joined_at < :endsAt!), 0) / 3600000::numeric, 2)::float AS hours_this_year,\n                round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :weekStartsAt!\n                            AND s.volunteer_joined_at < :periodEndsAt!), 0) / 3600000::numeric, 2)::float AS hours_this_week,\n                round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :lastTwoWeeksStartsAt!\n                            AND s.volunteer_joined_at < :periodEndsAt!), 0) / 3600000::numeric, 2)::float AS hours_last_two_weeks,\n                round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :monthStartsAt!\n                            AND s.volunteer_joined_at < :periodEndsAt!), 0) / 3600000::numeric, 2)::float AS hours_this_month,\n                round(COALESCE(sum(s.time_tutored), 0) / 3600000::numeric, 2)::float AS hours_all_time,\n                count(*) FILTER (WHERE s.volunteer_joined_at >= :weekStartsAt!\n                    AND s.volunteer_joined_at < :periodEndsAt!)::int AS sessions_this_week,\n                count(*) FILTER (WHERE s.volunteer_joined_at >= :lastTwoWeeksStartsAt!\n                    AND s.volunteer_joined_at < :periodEndsAt!)::int AS sessions_last_two_weeks,\n                count(*) FILTER (WHERE s.volunteer_joined_at >= :monthStartsAt!\n                    AND s.volunteer_joined_at < :periodEndsAt!)::int AS sessions_this_month,\n                count(*)::int AS sessions_all_time,\n                round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :rangeStartsAt\n                            AND s.volunteer_joined_at < :rangeEndsAt), 0) / 3600000::numeric, 2)::float AS hours_range,\n                count(*) FILTER (WHERE s.volunteer_joined_at >= :rangeStartsAt\n                    AND s.volunteer_joined_at < :rangeEndsAt)::int AS sessions_range,\n                max(s.volunteer_joined_at) AS last_active_at,\n                count(DISTINCT s.student_id) FILTER (WHERE s.volunteer_joined_at >= :startsAt!\n                    AND s.volunteer_joined_at < :endsAt!)::int AS students_helped_this_year\n            FROM\n                sessions s\n            JOIN users student ON student.id = s.student_id\n                AND student.test_user IS FALSE\n        WHERE\n            s.volunteer_id = m.user_id\n            AND s.ended_at IS NOT NULL\n            AND s.time_tutored > :minSessionLength!::int\n            AND s.volunteer_joined_at >= m.joined_at\n            AND (m.deactivated_at IS NULL\n                OR s.volunteer_joined_at < m.deactivated_at)) act ON TRUE\n    LEFT JOIN LATERAL (\n        SELECT\n            array_agg(subj_row.display_name ORDER BY lower(subj_row.display_name)\n                COLLATE \"C\") AS subjects\n        FROM\n            users_unlocked_subjects_view unlocked\n            CROSS JOIN LATERAL unnest(unlocked.unlocked_subjects) AS unlocked_name\n            JOIN subjects subj_row ON subj_row.name = unlocked_name\n                AND subj_row.active\n        WHERE\n            unlocked.user_id = m.user_id) subj ON TRUE\nWHERE\n    m.nths_group_id = :groupId!\n    AND m.deactivated_at IS NULL\n    AND u.test_user IS FALSE\nORDER BY\n    u.first_name,\n    m.user_id"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     m.user_id,
 *     m.title,
 *     m.joined_at,
 *     u.first_name,
 *     LEFT (u.last_name,
 *         1) AS last_initial,
 *     roles.name AS role_name,
 *     COALESCE(vp.onboarded, FALSE) AS training_complete,
 *     COALESCE(vp.approved, FALSE) AS safety_approved,
 *     u.deleted IS TRUE AS account_closed,
 *     act.sessions_this_year,
 *     act.hours_this_year,
 *     act.hours_this_week,
 *     act.hours_last_two_weeks,
 *     act.hours_this_month,
 *     act.hours_all_time,
 *     act.sessions_this_week,
 *     act.sessions_last_two_weeks,
 *     act.sessions_this_month,
 *     act.sessions_all_time,
 *     act.hours_range,
 *     act.sessions_range,
 *     act.last_active_at,
 *     act.students_helped_this_year,
 *     COALESCE(subj.subjects, ARRAY[]::text[]) AS subjects
 * FROM
 *     nths_group_members m
 *     JOIN users u ON u.id = m.user_id
 *     JOIN nths_group_member_roles member_roles ON member_roles.user_id = m.user_id
 *         AND member_roles.nths_group_id = m.nths_group_id
 *     JOIN nths_group_roles roles ON roles.id = member_roles.role_id
 *     LEFT JOIN volunteer_profiles vp ON vp.user_id = m.user_id
 *     LEFT JOIN LATERAL (
 *         SELECT
 *             count(*) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
 *                     AND s.volunteer_joined_at < :endsAt!)::int AS sessions_this_year,
 *                 round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
 *                             AND s.volunteer_joined_at < :endsAt!), 0) / 3600000::numeric, 2)::float AS hours_this_year,
 *                 round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :weekStartsAt!
 *                             AND s.volunteer_joined_at < :periodEndsAt!), 0) / 3600000::numeric, 2)::float AS hours_this_week,
 *                 round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :lastTwoWeeksStartsAt!
 *                             AND s.volunteer_joined_at < :periodEndsAt!), 0) / 3600000::numeric, 2)::float AS hours_last_two_weeks,
 *                 round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :monthStartsAt!
 *                             AND s.volunteer_joined_at < :periodEndsAt!), 0) / 3600000::numeric, 2)::float AS hours_this_month,
 *                 round(COALESCE(sum(s.time_tutored), 0) / 3600000::numeric, 2)::float AS hours_all_time,
 *                 count(*) FILTER (WHERE s.volunteer_joined_at >= :weekStartsAt!
 *                     AND s.volunteer_joined_at < :periodEndsAt!)::int AS sessions_this_week,
 *                 count(*) FILTER (WHERE s.volunteer_joined_at >= :lastTwoWeeksStartsAt!
 *                     AND s.volunteer_joined_at < :periodEndsAt!)::int AS sessions_last_two_weeks,
 *                 count(*) FILTER (WHERE s.volunteer_joined_at >= :monthStartsAt!
 *                     AND s.volunteer_joined_at < :periodEndsAt!)::int AS sessions_this_month,
 *                 count(*)::int AS sessions_all_time,
 *                 round(COALESCE(sum(s.time_tutored) FILTER (WHERE s.volunteer_joined_at >= :rangeStartsAt
 *                             AND s.volunteer_joined_at < :rangeEndsAt), 0) / 3600000::numeric, 2)::float AS hours_range,
 *                 count(*) FILTER (WHERE s.volunteer_joined_at >= :rangeStartsAt
 *                     AND s.volunteer_joined_at < :rangeEndsAt)::int AS sessions_range,
 *                 max(s.volunteer_joined_at) AS last_active_at,
 *                 count(DISTINCT s.student_id) FILTER (WHERE s.volunteer_joined_at >= :startsAt!
 *                     AND s.volunteer_joined_at < :endsAt!)::int AS students_helped_this_year
 *             FROM
 *                 sessions s
 *             JOIN users student ON student.id = s.student_id
 *                 AND student.test_user IS FALSE
 *         WHERE
 *             s.volunteer_id = m.user_id
 *             AND s.ended_at IS NOT NULL
 *             AND s.time_tutored > :minSessionLength!::int
 *             AND s.volunteer_joined_at >= m.joined_at
 *             AND (m.deactivated_at IS NULL
 *                 OR s.volunteer_joined_at < m.deactivated_at)) act ON TRUE
 *     LEFT JOIN LATERAL (
 *         SELECT
 *             array_agg(subj_row.display_name ORDER BY lower(subj_row.display_name)
 *                 COLLATE "C") AS subjects
 *         FROM
 *             users_unlocked_subjects_view unlocked
 *             CROSS JOIN LATERAL unnest(unlocked.unlocked_subjects) AS unlocked_name
 *             JOIN subjects subj_row ON subj_row.name = unlocked_name
 *                 AND subj_row.active
 *         WHERE
 *             unlocked.user_id = m.user_id) subj ON TRUE
 * WHERE
 *     m.nths_group_id = :groupId!
 *     AND m.deactivated_at IS NULL
 *     AND u.test_user IS FALSE
 * ORDER BY
 *     u.first_name,
 *     m.user_id
 * ```
 */
export const getNthsChapterRoster = new PreparedQuery<IGetNthsChapterRosterParams,IGetNthsChapterRosterResult>(getNthsChapterRosterIR);


/** 'CloseGroup' parameters type */
export interface ICloseGroupParams {
  closedAt?: DateOrString | null | void;
  groupId: string;
}

/** 'CloseGroup' return type */
export interface ICloseGroupResult {
  /** not_pii: Primary key */
  id: string;
}

/** 'CloseGroup' query type */
export interface ICloseGroupQuery {
  params: ICloseGroupParams;
  result: ICloseGroupResult;
}

const closeGroupIR: any = {"usedParamSet":{"closedAt":true,"groupId":true},"params":[{"name":"closedAt","required":false,"transform":{"type":"scalar"},"locs":[{"a":52,"b":60}]},{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":109,"b":117}]}],"statement":"UPDATE\n    nths_groups\nSET\n    closed_at = COALESCE(:closedAt, NOW()),\n    updated_at = NOW()\nWHERE\n    id = :groupId!\n    AND closed_at IS NULL\nRETURNING\n    id"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     nths_groups
 * SET
 *     closed_at = COALESCE(:closedAt, NOW()),
 *     updated_at = NOW()
 * WHERE
 *     id = :groupId!
 *     AND closed_at IS NULL
 * RETURNING
 *     id
 * ```
 */
export const closeGroup = new PreparedQuery<ICloseGroupParams,ICloseGroupResult>(closeGroupIR);


/** 'EndAllGroupMemberships' parameters type */
export interface IEndAllGroupMembershipsParams {
  groupId: string;
}

/** 'EndAllGroupMemberships' return type */
export type IEndAllGroupMembershipsResult = void;

/** 'EndAllGroupMemberships' query type */
export interface IEndAllGroupMembershipsQuery {
  params: IEndAllGroupMembershipsParams;
  result: IEndAllGroupMembershipsResult;
}

const endAllGroupMembershipsIR: any = {"usedParamSet":{"groupId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":175,"b":183}]}],"statement":"UPDATE\n    nths_group_members t\nSET\n    deactivated_at = g.closed_at,\n    updated_at = NOW()\nFROM\n    nths_groups g\nWHERE\n    g.id = t.nths_group_id\n    AND t.nths_group_id = :groupId!\n    AND t.deactivated_at IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     nths_group_members t
 * SET
 *     deactivated_at = g.closed_at,
 *     updated_at = NOW()
 * FROM
 *     nths_groups g
 * WHERE
 *     g.id = t.nths_group_id
 *     AND t.nths_group_id = :groupId!
 *     AND t.deactivated_at IS NULL
 * ```
 */
export const endAllGroupMemberships = new PreparedQuery<IEndAllGroupMembershipsParams,IEndAllGroupMembershipsResult>(endAllGroupMembershipsIR);


/** 'ReleaseGroupSchoolAffiliation' parameters type */
export interface IReleaseGroupSchoolAffiliationParams {
  groupId: string;
}

/** 'ReleaseGroupSchoolAffiliation' return type */
export type IReleaseGroupSchoolAffiliationResult = void;

/** 'ReleaseGroupSchoolAffiliation' query type */
export interface IReleaseGroupSchoolAffiliationQuery {
  params: IReleaseGroupSchoolAffiliationParams;
  result: IReleaseGroupSchoolAffiliationResult;
}

const releaseGroupSchoolAffiliationIR: any = {"usedParamSet":{"groupId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":183,"b":191}]}],"statement":"UPDATE\n    nths_group_school_affiliation t\nSET\n    released_at = g.closed_at,\n    updated_at = NOW()\nFROM\n    nths_groups g\nWHERE\n    g.id = t.nths_group_id\n    AND t.nths_group_id = :groupId!\n    AND t.released_at IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     nths_group_school_affiliation t
 * SET
 *     released_at = g.closed_at,
 *     updated_at = NOW()
 * FROM
 *     nths_groups g
 * WHERE
 *     g.id = t.nths_group_id
 *     AND t.nths_group_id = :groupId!
 *     AND t.released_at IS NULL
 * ```
 */
export const releaseGroupSchoolAffiliation = new PreparedQuery<IReleaseGroupSchoolAffiliationParams,IReleaseGroupSchoolAffiliationResult>(releaseGroupSchoolAffiliationIR);


/** 'GetChapterCloseReport' parameters type */
export interface IGetChapterCloseReportParams {
  groupIds: stringArray;
}

/** 'GetChapterCloseReport' return type */
export interface IGetChapterCloseReportResult {
  /** not_pii: When the chapter closed; null while open */
  closedAt: Date | null;
  /** not_pii */
  createdAt: Date;
  currentMemberCount: number | null;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Human-readable name */
  name: string;
  /** not_pii: Human-readable name */
  schoolName: string;
}

/** 'GetChapterCloseReport' query type */
export interface IGetChapterCloseReportQuery {
  params: IGetChapterCloseReportParams;
  result: IGetChapterCloseReportResult;
}

const getChapterCloseReportIR: any = {"usedParamSet":{"groupIds":true},"params":[{"name":"groupIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":587,"b":596}]}],"statement":"SELECT\n    g.id,\n    g.name,\n    g.created_at,\n    g.closed_at,\n    s.name AS school_name,\n    (\n        SELECT\n            count(*)::int\n        FROM\n            nths_group_members m\n            JOIN users u ON u.id = m.user_id\n        WHERE\n            m.nths_group_id = g.id\n            AND m.deactivated_at IS NULL\n            AND u.deleted IS NOT TRUE) AS current_member_count\nFROM\n    nths_groups g\n    LEFT JOIN nths_group_school_affiliation aff ON aff.nths_group_id = g.id\n        AND aff.released_at IS NULL\n    LEFT JOIN schools s ON s.id = aff.school_id\nWHERE\n    g.id = ANY (:groupIds!::uuid[])\nORDER BY\n    g.name"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     g.id,
 *     g.name,
 *     g.created_at,
 *     g.closed_at,
 *     s.name AS school_name,
 *     (
 *         SELECT
 *             count(*)::int
 *         FROM
 *             nths_group_members m
 *             JOIN users u ON u.id = m.user_id
 *         WHERE
 *             m.nths_group_id = g.id
 *             AND m.deactivated_at IS NULL
 *             AND u.deleted IS NOT TRUE) AS current_member_count
 * FROM
 *     nths_groups g
 *     LEFT JOIN nths_group_school_affiliation aff ON aff.nths_group_id = g.id
 *         AND aff.released_at IS NULL
 *     LEFT JOIN schools s ON s.id = aff.school_id
 * WHERE
 *     g.id = ANY (:groupIds!::uuid[])
 * ORDER BY
 *     g.name
 * ```
 */
export const getChapterCloseReport = new PreparedQuery<IGetChapterCloseReportParams,IGetChapterCloseReportResult>(getChapterCloseReportIR);


/** 'GetChapterPresidents' parameters type */
export interface IGetChapterPresidentsParams {
  groupIds: stringArray;
}

/** 'GetChapterPresidents' return type */
export interface IGetChapterPresidentsResult {
  /** pii: First name */
  firstName: string;
  /** pii: Last name */
  lastName: string;
  /** not_pii: Foreign key to upchieve.nths_groups */
  nthsGroupId: string;
}

/** 'GetChapterPresidents' query type */
export interface IGetChapterPresidentsQuery {
  params: IGetChapterPresidentsParams;
  result: IGetChapterPresidentsResult;
}

const getChapterPresidentsIR: any = {"usedParamSet":{"groupIds":true},"params":[{"name":"groupIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":162,"b":171}]}],"statement":"SELECT\n    m.nths_group_id,\n    u.first_name,\n    u.last_name\nFROM\n    nths_group_members m\n    JOIN users u ON u.id = m.user_id\nWHERE\n    m.nths_group_id = ANY (:groupIds!::uuid[])\n    AND m.title = 'President'\n    AND m.deactivated_at IS NULL\n    AND u.deleted IS NOT TRUE\nORDER BY\n    u.last_name,\n    u.first_name"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     m.nths_group_id,
 *     u.first_name,
 *     u.last_name
 * FROM
 *     nths_group_members m
 *     JOIN users u ON u.id = m.user_id
 * WHERE
 *     m.nths_group_id = ANY (:groupIds!::uuid[])
 *     AND m.title = 'President'
 *     AND m.deactivated_at IS NULL
 *     AND u.deleted IS NOT TRUE
 * ORDER BY
 *     u.last_name,
 *     u.first_name
 * ```
 */
export const getChapterPresidents = new PreparedQuery<IGetChapterPresidentsParams,IGetChapterPresidentsResult>(getChapterPresidentsIR);


/** 'GetNthsGroupMemberForStaff' parameters type */
export interface IGetNthsGroupMemberForStaffParams {
  groupId: string;
  userId: string;
}

/** 'GetNthsGroupMemberForStaff' return type */
export interface IGetNthsGroupMemberForStaffResult {
  /** not_pii: When the chapter closed; null while open */
  chapterClosedAt: Date | null;
  /** not_pii: Human-readable name */
  chapterName: string;
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** pii: Last name */
  lastName: string;
}

/** 'GetNthsGroupMemberForStaff' query type */
export interface IGetNthsGroupMemberForStaffQuery {
  params: IGetNthsGroupMemberForStaffParams;
  result: IGetNthsGroupMemberForStaffResult;
}

const getNthsGroupMemberForStaffIR: any = {"usedParamSet":{"groupId":true,"userId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":264,"b":272}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":294,"b":301}]}],"statement":"SELECT\n    u.first_name,\n    u.last_name,\n    u.email,\n    g.name AS chapter_name,\n    g.closed_at AS chapter_closed_at\nFROM\n    nths_group_members m\n    JOIN users u ON u.id = m.user_id\n    JOIN nths_groups g ON g.id = m.nths_group_id\nWHERE\n    m.nths_group_id = :groupId!\n    AND m.user_id = :userId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     u.first_name,
 *     u.last_name,
 *     u.email,
 *     g.name AS chapter_name,
 *     g.closed_at AS chapter_closed_at
 * FROM
 *     nths_group_members m
 *     JOIN users u ON u.id = m.user_id
 *     JOIN nths_groups g ON g.id = m.nths_group_id
 * WHERE
 *     m.nths_group_id = :groupId!
 *     AND m.user_id = :userId!
 * ```
 */
export const getNthsGroupMemberForStaff = new PreparedQuery<IGetNthsGroupMemberForStaffParams,IGetNthsGroupMemberForStaffResult>(getNthsGroupMemberForStaffIR);


/** 'HasNthsGroupMemberRow' parameters type */
export interface IHasNthsGroupMemberRowParams {
  groupId: string;
  userId: string;
}

/** 'HasNthsGroupMemberRow' return type */
export interface IHasNthsGroupMemberRowResult {
  exists: boolean;
}

/** 'HasNthsGroupMemberRow' query type */
export interface IHasNthsGroupMemberRowQuery {
  params: IHasNthsGroupMemberRowParams;
  result: IHasNthsGroupMemberRowResult;
}

const hasNthsGroupMemberRowIR: any = {"usedParamSet":{"groupId":true,"userId":true},"params":[{"name":"groupId","required":true,"transform":{"type":"scalar"},"locs":[{"a":135,"b":143}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":171,"b":178}]}],"statement":"SELECT\n    EXISTS (\n        SELECT\n            1\n        FROM\n            nths_group_members\n        WHERE\n            nths_group_id = :groupId!\n            AND user_id = :userId!) AS \"exists!\""};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             nths_group_members
 *         WHERE
 *             nths_group_id = :groupId!
 *             AND user_id = :userId!) AS "exists!"
 * ```
 */
export const hasNthsGroupMemberRow = new PreparedQuery<IHasNthsGroupMemberRowParams,IHasNthsGroupMemberRowResult>(hasNthsGroupMemberRowIR);


/** 'GetActiveMemberCounts' parameters type */
export interface IGetActiveMemberCountsParams {
  groupIds: stringArray;
}

/** 'GetActiveMemberCounts' return type */
export interface IGetActiveMemberCountsResult {
  /** not_pii: Foreign key to upchieve.nths_groups */
  groupId: string;
  membersCount: number | null;
}

/** 'GetActiveMemberCounts' query type */
export interface IGetActiveMemberCountsQuery {
  params: IGetActiveMemberCountsParams;
  result: IGetActiveMemberCountsResult;
}

const getActiveMemberCountsIR: any = {"usedParamSet":{"groupIds":true},"params":[{"name":"groupIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":132,"b":141}]}],"statement":"SELECT\n    nths_group_id AS group_id,\n    count(*)::int AS members_count\nFROM\n    nths_group_members\nWHERE\n    nths_group_id = ANY (:groupIds!::uuid[])\n    AND deactivated_at IS NULL\nGROUP BY\n    nths_group_id"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     nths_group_id AS group_id,
 *     count(*)::int AS members_count
 * FROM
 *     nths_group_members
 * WHERE
 *     nths_group_id = ANY (:groupIds!::uuid[])
 *     AND deactivated_at IS NULL
 * GROUP BY
 *     nths_group_id
 * ```
 */
export const getActiveMemberCounts = new PreparedQuery<IGetActiveMemberCountsParams,IGetActiveMemberCountsResult>(getActiveMemberCountsIR);


/** 'GetTutoringMemberCounts' parameters type */
export interface IGetTutoringMemberCountsParams {
  groupIds: stringArray;
  minSessionLength: number;
}

/** 'GetTutoringMemberCounts' return type */
export interface IGetTutoringMemberCountsResult {
  /** not_pii: Foreign key to upchieve.nths_groups */
  groupId: string;
  tutoringMembersCount: number | null;
}

/** 'GetTutoringMemberCounts' query type */
export interface IGetTutoringMemberCountsQuery {
  params: IGetTutoringMemberCountsParams;
  result: IGetTutoringMemberCountsResult;
}

const getTutoringMemberCountsIR: any = {"usedParamSet":{"groupIds":true,"minSessionLength":true},"params":[{"name":"groupIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":319,"b":328}]},{"name":"minSessionLength","required":true,"transform":{"type":"scalar"},"locs":[{"a":734,"b":751}]}],"statement":"SELECT\n    membership.nths_group_id AS group_id,\n    count(*)::int AS tutoring_members_count\nFROM\n    nths_group_members membership\n    JOIN users volunteer ON volunteer.id = membership.user_id\n        AND volunteer.test_user IS FALSE\n        AND volunteer.deleted IS NOT TRUE\nWHERE\n    membership.nths_group_id = ANY (:groupIds!::uuid[])\n    AND membership.deactivated_at IS NULL\n    AND EXISTS (\n        SELECT\n            1\n        FROM\n            sessions session\n            JOIN users student ON student.id = session.student_id\n                AND student.test_user IS FALSE\n        WHERE\n            session.volunteer_id = membership.user_id\n            AND session.ended_at IS NOT NULL\n            AND session.time_tutored > :minSessionLength!::int\n            AND session.volunteer_joined_at >= membership.joined_at)\nGROUP BY\n    membership.nths_group_id"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     membership.nths_group_id AS group_id,
 *     count(*)::int AS tutoring_members_count
 * FROM
 *     nths_group_members membership
 *     JOIN users volunteer ON volunteer.id = membership.user_id
 *         AND volunteer.test_user IS FALSE
 *         AND volunteer.deleted IS NOT TRUE
 * WHERE
 *     membership.nths_group_id = ANY (:groupIds!::uuid[])
 *     AND membership.deactivated_at IS NULL
 *     AND EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             sessions session
 *             JOIN users student ON student.id = session.student_id
 *                 AND student.test_user IS FALSE
 *         WHERE
 *             session.volunteer_id = membership.user_id
 *             AND session.ended_at IS NOT NULL
 *             AND session.time_tutored > :minSessionLength!::int
 *             AND session.volunteer_joined_at >= membership.joined_at)
 * GROUP BY
 *     membership.nths_group_id
 * ```
 */
export const getTutoringMemberCounts = new PreparedQuery<IGetTutoringMemberCountsParams,IGetTutoringMemberCountsResult>(getTutoringMemberCountsIR);


/** 'GetSchoolHasOpenChapter' parameters type */
export interface IGetSchoolHasOpenChapterParams {
  schoolId: string;
}

/** 'GetSchoolHasOpenChapter' return type */
export interface IGetSchoolHasOpenChapterResult {
  hasOpenChapter: boolean | null;
}

/** 'GetSchoolHasOpenChapter' query type */
export interface IGetSchoolHasOpenChapterQuery {
  params: IGetSchoolHasOpenChapterParams;
  result: IGetSchoolHasOpenChapterResult;
}

const getSchoolHasOpenChapterIR: any = {"usedParamSet":{"schoolId":true},"params":[{"name":"schoolId","required":true,"transform":{"type":"scalar"},"locs":[{"a":211,"b":220}]}],"statement":"SELECT\n    EXISTS (\n        SELECT\n            1\n        FROM\n            nths_group_school_affiliation aff\n            JOIN nths_groups ng ON ng.id = aff.nths_group_id\n        WHERE\n            aff.school_id = :schoolId!\n            AND aff.released_at IS NULL\n            AND ng.closed_at IS NULL) AS has_open_chapter"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             nths_group_school_affiliation aff
 *             JOIN nths_groups ng ON ng.id = aff.nths_group_id
 *         WHERE
 *             aff.school_id = :schoolId!
 *             AND aff.released_at IS NULL
 *             AND ng.closed_at IS NULL) AS has_open_chapter
 * ```
 */
export const getSchoolHasOpenChapter = new PreparedQuery<IGetSchoolHasOpenChapterParams,IGetSchoolHasOpenChapterResult>(getSchoolHasOpenChapterIR);


/** 'GetMemberDay3Recipients' parameters type */
export interface IGetMemberDay3RecipientsParams {
  emailTemplateId: string;
}

/** 'GetMemberDay3Recipients' return type */
export interface IGetMemberDay3RecipientsResult {
  /** not_pii: Human-readable name */
  chapterName: string;
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  groupId: string;
  onboarded: boolean;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetMemberDay3Recipients' query type */
export interface IGetMemberDay3RecipientsQuery {
  params: IGetMemberDay3RecipientsParams;
  result: IGetMemberDay3RecipientsResult;
}

const getMemberDay3RecipientsIR: any = {"usedParamSet":{"emailTemplateId":true},"params":[{"name":"emailTemplateId","required":true,"transform":{"type":"scalar"},"locs":[{"a":994,"b":1010}]}],"statement":"SELECT\n    m.user_id,\n    COALESCE(u.proxy_email, u.email) AS \"email!\",\n    g.name AS chapter_name,\n    g.id AS group_id,\n    u.first_name,\n    COALESCE(vp.onboarded, FALSE) AS \"onboarded!\"\nFROM\n    nths_group_members m\n    JOIN users u ON u.id = m.user_id\n    JOIN nths_groups g ON g.id = m.nths_group_id\n    LEFT JOIN volunteer_profiles vp ON vp.user_id = m.user_id\nWHERE\n    m.joined_at <= NOW() - INTERVAL '3 days'\n    AND m.deactivated_at IS NULL\n    AND g.closed_at IS NULL\n    AND u.deactivated IS NOT TRUE\n    AND u.deleted IS NOT TRUE\n    AND m.title IS DISTINCT FROM 'President'\n    AND NOT EXISTS (\n        SELECT\n            1\n        FROM\n            sessions s\n        WHERE\n            s.volunteer_id = m.user_id\n            AND s.volunteer_joined_at >= m.joined_at\n            AND s.time_tutored > 0)\n    AND NOT EXISTS (\n        SELECT\n            1\n        FROM\n            notifications n\n        WHERE\n            n.user_id = m.user_id\n            AND n.email_template_id = :emailTemplateId!\n            AND n.sent_at >= m.joined_at)"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     m.user_id,
 *     COALESCE(u.proxy_email, u.email) AS "email!",
 *     g.name AS chapter_name,
 *     g.id AS group_id,
 *     u.first_name,
 *     COALESCE(vp.onboarded, FALSE) AS "onboarded!"
 * FROM
 *     nths_group_members m
 *     JOIN users u ON u.id = m.user_id
 *     JOIN nths_groups g ON g.id = m.nths_group_id
 *     LEFT JOIN volunteer_profiles vp ON vp.user_id = m.user_id
 * WHERE
 *     m.joined_at <= NOW() - INTERVAL '3 days'
 *     AND m.deactivated_at IS NULL
 *     AND g.closed_at IS NULL
 *     AND u.deactivated IS NOT TRUE
 *     AND u.deleted IS NOT TRUE
 *     AND m.title IS DISTINCT FROM 'President'
 *     AND NOT EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             sessions s
 *         WHERE
 *             s.volunteer_id = m.user_id
 *             AND s.volunteer_joined_at >= m.joined_at
 *             AND s.time_tutored > 0)
 *     AND NOT EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             notifications n
 *         WHERE
 *             n.user_id = m.user_id
 *             AND n.email_template_id = :emailTemplateId!
 *             AND n.sent_at >= m.joined_at)
 * ```
 */
export const getMemberDay3Recipients = new PreparedQuery<IGetMemberDay3RecipientsParams,IGetMemberDay3RecipientsResult>(getMemberDay3RecipientsIR);


