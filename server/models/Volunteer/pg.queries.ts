/** Types generated for queries found in "server/models/Volunteer/volunteer.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type ban_types = 'complete' | 'live_media' | 'shadow';

export type volunteer_info_type = 'numSessionsTutored' | 'numStudentsHelped' | 'occupation' | 'onlineStatus' | 'totalVolunteerHours';

export type DateOrString = Date | string;

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

export type NumberOrString = number | string;

export type stringArray = (string)[];

export type volunteer_info_typeArray = (volunteer_info_type)[];

/** 'GetVolunteerContactInfoById' parameters type */
export interface IGetVolunteerContactInfoByIdParams {
  banned?: boolean | null | void;
  deactivated?: boolean | null | void;
  testUser?: boolean | null | void;
  userId: string;
}

/** 'GetVolunteerContactInfoById' return type */
export interface IGetVolunteerContactInfoByIdResult {
  /** not_pii: Whether the volunteer application has been approved */
  approved: boolean;
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Whether the user has consented to receive SMS messages */
  smsConsent: boolean;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteerContactInfoById' query type */
export interface IGetVolunteerContactInfoByIdQuery {
  params: IGetVolunteerContactInfoByIdParams;
  result: IGetVolunteerContactInfoByIdResult;
}

const getVolunteerContactInfoByIdIR: any = {"usedParamSet":{"userId":true,"banned":true,"deactivated":true,"testUser":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":402,"b":409}]},{"name":"banned","required":false,"transform":{"type":"scalar"},"locs":[{"a":420,"b":426},{"a":457,"b":463},{"a":539,"b":545}]},{"name":"deactivated","required":false,"transform":{"type":"scalar"},"locs":[{"a":635,"b":646},{"a":696,"b":707}]},{"name":"testUser","required":false,"transform":{"type":"scalar"},"locs":[{"a":753,"b":761},{"a":809,"b":817}]}],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    phone,\n    email,\n    volunteer_partner_orgs.key AS volunteer_partner_org,\n    volunteer_profiles.approved,\n    sms_consent\nFROM\n    users\n    LEFT JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\nWHERE\n    users.id = :userId!\n    AND (:banned::boolean IS NULL\n        OR (:banned::boolean IS TRUE\n            AND users.ban_type = 'complete')\n        OR (:banned::boolean IS FALSE\n            AND users.ban_type IS DISTINCT FROM 'complete'))\n    AND (:deactivated::boolean IS NULL\n        OR users.deactivated = :deactivated::boolean)\n    AND deleted IS FALSE\n    AND (:testUser::boolean IS NULL\n        OR users.test_user = :testUser::boolean)"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     phone,
 *     email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org,
 *     volunteer_profiles.approved,
 *     sms_consent
 * FROM
 *     users
 *     LEFT JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 * WHERE
 *     users.id = :userId!
 *     AND (:banned::boolean IS NULL
 *         OR (:banned::boolean IS TRUE
 *             AND users.ban_type = 'complete')
 *         OR (:banned::boolean IS FALSE
 *             AND users.ban_type IS DISTINCT FROM 'complete'))
 *     AND (:deactivated::boolean IS NULL
 *         OR users.deactivated = :deactivated::boolean)
 *     AND deleted IS FALSE
 *     AND (:testUser::boolean IS NULL
 *         OR users.test_user = :testUser::boolean)
 * ```
 */
export const getVolunteerContactInfoById = new PreparedQuery<IGetVolunteerContactInfoByIdParams,IGetVolunteerContactInfoByIdResult>(getVolunteerContactInfoByIdIR);


/** 'GetVolunteerContactInfoByIds' parameters type */
export interface IGetVolunteerContactInfoByIdsParams {
  userIds: stringArray;
}

/** 'GetVolunteerContactInfoByIds' return type */
export interface IGetVolunteerContactInfoByIdsResult {
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteerContactInfoByIds' query type */
export interface IGetVolunteerContactInfoByIdsQuery {
  params: IGetVolunteerContactInfoByIdsParams;
  result: IGetVolunteerContactInfoByIdsResult;
}

const getVolunteerContactInfoByIdsIR: any = {"usedParamSet":{"userIds":true},"params":[{"name":"userIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":357,"b":365}]}],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    phone,\n    email,\n    volunteer_partner_orgs.key AS volunteer_partner_org\nFROM\n    users\n    LEFT JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\nWHERE\n    users.id = ANY (:userIds!)\n    AND users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE                                                                                                                                                            "};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     phone,
 *     email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org
 * FROM
 *     users
 *     LEFT JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 * WHERE
 *     users.id = ANY (:userIds!)
 *     AND users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE                                                                                                                                                            
 * ```
 */
export const getVolunteerContactInfoByIds = new PreparedQuery<IGetVolunteerContactInfoByIdsParams,IGetVolunteerContactInfoByIdsResult>(getVolunteerContactInfoByIdsIR);


/** 'GetVolunteersForBlackoutOver' parameters type */
export interface IGetVolunteersForBlackoutOverParams {
  startDate: DateOrString;
}

/** 'GetVolunteersForBlackoutOver' return type */
export interface IGetVolunteersForBlackoutOverResult {
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteersForBlackoutOver' query type */
export interface IGetVolunteersForBlackoutOverQuery {
  params: IGetVolunteersForBlackoutOverParams;
  result: IGetVolunteersForBlackoutOverResult;
}

const getVolunteersForBlackoutOverIR: any = {"usedParamSet":{"startDate":true},"params":[{"name":"startDate","required":true,"transform":{"type":"scalar"},"locs":[{"a":361,"b":371}]}],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    phone,\n    email,\n    volunteer_partner_orgs.key AS volunteer_partner_org\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\nWHERE\n    users.last_activity_at < :startDate!\n    AND users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE\n    AND volunteer_profiles.onboarded IS TRUE\n    AND volunteer_profiles.volunteer_partner_org_id IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     phone,
 *     email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 * WHERE
 *     users.last_activity_at < :startDate!
 *     AND users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 *     AND volunteer_profiles.onboarded IS TRUE
 *     AND volunteer_profiles.volunteer_partner_org_id IS NULL
 * ```
 */
export const getVolunteersForBlackoutOver = new PreparedQuery<IGetVolunteersForBlackoutOverParams,IGetVolunteersForBlackoutOverResult>(getVolunteersForBlackoutOverIR);


/** 'GetVolunteerForQuickTips' parameters type */
export interface IGetVolunteerForQuickTipsParams {
  userId: string;
}

/** 'GetVolunteerForQuickTips' return type */
export interface IGetVolunteerForQuickTipsResult {
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteerForQuickTips' query type */
export interface IGetVolunteerForQuickTipsQuery {
  params: IGetVolunteerForQuickTipsParams;
  result: IGetVolunteerForQuickTipsResult;
}

const getVolunteerForQuickTipsIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":347,"b":354}]}],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    phone,\n    email,\n    volunteer_partner_orgs.key AS volunteer_partner_org\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\nWHERE\n    users.id = :userId!\n    AND volunteer_profiles.onboarded IS TRUE\n    AND users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     phone,
 *     email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 * WHERE
 *     users.id = :userId!
 *     AND volunteer_profiles.onboarded IS TRUE
 *     AND users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 * ```
 */
export const getVolunteerForQuickTips = new PreparedQuery<IGetVolunteerForQuickTipsParams,IGetVolunteerForQuickTipsResult>(getVolunteerForQuickTipsIR);


/** 'GetPartnerVolunteerForLowHours' parameters type */
export interface IGetPartnerVolunteerForLowHoursParams {
  userId: string;
}

/** 'GetPartnerVolunteerForLowHours' return type */
export interface IGetPartnerVolunteerForLowHoursResult {
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetPartnerVolunteerForLowHours' query type */
export interface IGetPartnerVolunteerForLowHoursQuery {
  params: IGetPartnerVolunteerForLowHoursParams;
  result: IGetPartnerVolunteerForLowHoursResult;
}

const getPartnerVolunteerForLowHoursIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":476,"b":482},{"a":532,"b":539}]}],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    phone,\n    email,\n    volunteer_partner_orgs.key AS volunteer_partner_org\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\n    LEFT JOIN (\n        SELECT\n            COUNT(*)::int AS total\n        FROM\n            sessions\n        WHERE\n            sessions.volunteer_id = :userId) AS total_sessions ON TRUE\nWHERE\n    users.id = :userId!\n    AND volunteer_profiles.onboarded IS TRUE\n    AND volunteer_profiles.volunteer_partner_org_id IS NOT NULL\n    AND users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND total_sessions.total > 0\n    AND users.test_user IS FALSE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     phone,
 *     email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 *     LEFT JOIN (
 *         SELECT
 *             COUNT(*)::int AS total
 *         FROM
 *             sessions
 *         WHERE
 *             sessions.volunteer_id = :userId) AS total_sessions ON TRUE
 * WHERE
 *     users.id = :userId!
 *     AND volunteer_profiles.onboarded IS TRUE
 *     AND volunteer_profiles.volunteer_partner_org_id IS NOT NULL
 *     AND users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND total_sessions.total > 0
 *     AND users.test_user IS FALSE
 * ```
 */
export const getPartnerVolunteerForLowHours = new PreparedQuery<IGetPartnerVolunteerForLowHoursParams,IGetPartnerVolunteerForLowHoursResult>(getPartnerVolunteerForLowHoursIR);


/** 'GetVolunteersForWeeklyHourSummary' parameters type */
export interface IGetVolunteersForWeeklyHourSummaryParams {
  startOfWeek?: DateOrString | null | void;
}

/** 'GetVolunteersForWeeklyHourSummary' return type */
export interface IGetVolunteersForWeeklyHourSummaryResult {
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** not_pii: Whether the hour summary intro email has been sent */
  sentHourSummaryIntroEmail: boolean;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteersForWeeklyHourSummary' query type */
export interface IGetVolunteersForWeeklyHourSummaryQuery {
  params: IGetVolunteersForWeeklyHourSummaryParams;
  result: IGetVolunteersForWeeklyHourSummaryResult;
}

const getVolunteersForWeeklyHourSummaryIR: any = {"usedParamSet":{"startOfWeek":true},"params":[{"name":"startOfWeek","required":false,"transform":{"type":"scalar"},"locs":[{"a":728,"b":739}]}],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    email,\n    volunteer_partner_orgs.key AS volunteer_partner_org,\n    sent_hour_summary_intro_email\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\n    LEFT JOIN user_product_flags ON users.id = user_product_flags.user_id\nWHERE (volunteer_partner_orgs.id IS NULL\n    OR volunteer_partner_orgs.receive_weekly_hour_summary_email IS TRUE)\nAND users.banned IS FALSE\nAND users.ban_type IS DISTINCT FROM 'complete'\nAND users.deactivated IS FALSE\nAND users.deleted IS FALSE\nAND users.test_user IS FALSE\nAND users.last_activity_at >= :startOfWeek\nAND EXISTS (\n    SELECT\n        1\n    FROM\n        users_certifications\n    WHERE\n        users_certifications.user_id = users.id)\nGROUP BY\n    users.id,\n    volunteer_partner_org,\n    sent_hour_summary_intro_email"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org,
 *     sent_hour_summary_intro_email
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 *     LEFT JOIN user_product_flags ON users.id = user_product_flags.user_id
 * WHERE (volunteer_partner_orgs.id IS NULL
 *     OR volunteer_partner_orgs.receive_weekly_hour_summary_email IS TRUE)
 * AND users.banned IS FALSE
 * AND users.ban_type IS DISTINCT FROM 'complete'
 * AND users.deactivated IS FALSE
 * AND users.deleted IS FALSE
 * AND users.test_user IS FALSE
 * AND users.last_activity_at >= :startOfWeek
 * AND EXISTS (
 *     SELECT
 *         1
 *     FROM
 *         users_certifications
 *     WHERE
 *         users_certifications.user_id = users.id)
 * GROUP BY
 *     users.id,
 *     volunteer_partner_org,
 *     sent_hour_summary_intro_email
 * ```
 */
export const getVolunteersForWeeklyHourSummary = new PreparedQuery<IGetVolunteersForWeeklyHourSummaryParams,IGetVolunteersForWeeklyHourSummaryResult>(getVolunteersForWeeklyHourSummaryIR);


/** 'UpdateVolunteerHourSummaryIntroById' parameters type */
export interface IUpdateVolunteerHourSummaryIntroByIdParams {
  userId: string;
}

/** 'UpdateVolunteerHourSummaryIntroById' return type */
export interface IUpdateVolunteerHourSummaryIntroByIdResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerHourSummaryIntroById' query type */
export interface IUpdateVolunteerHourSummaryIntroByIdQuery {
  params: IUpdateVolunteerHourSummaryIntroByIdParams;
  result: IUpdateVolunteerHourSummaryIntroByIdResult;
}

const updateVolunteerHourSummaryIntroByIdIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":119,"b":126}]}],"statement":"UPDATE\n    user_product_flags\nSET\n    sent_hour_summary_intro_email = TRUE,\n    updated_at = NOW()\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     user_product_flags
 * SET
 *     sent_hour_summary_intro_email = TRUE,
 *     updated_at = NOW()
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteerHourSummaryIntroById = new PreparedQuery<IUpdateVolunteerHourSummaryIntroByIdParams,IUpdateVolunteerHourSummaryIntroByIdResult>(updateVolunteerHourSummaryIntroByIdIR);


/** 'UpdateTimezoneByUserId' parameters type */
export interface IUpdateTimezoneByUserIdParams {
  timezone?: string | null | void;
  userId: string;
}

/** 'UpdateTimezoneByUserId' return type */
export interface IUpdateTimezoneByUserIdResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateTimezoneByUserId' query type */
export interface IUpdateTimezoneByUserIdQuery {
  params: IUpdateTimezoneByUserIdParams;
  result: IUpdateTimezoneByUserIdResult;
}

const updateTimezoneByUserIdIR: any = {"usedParamSet":{"timezone":true,"userId":true},"params":[{"name":"timezone","required":false,"transform":{"type":"scalar"},"locs":[{"a":58,"b":66}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":123,"b":130}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    timezone = COALESCE(:timezone, timezone),\n    updated_at = NOW()\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     timezone = COALESCE(:timezone, timezone),
 *     updated_at = NOW()
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateTimezoneByUserId = new PreparedQuery<IUpdateTimezoneByUserIdParams,IUpdateTimezoneByUserIdResult>(updateTimezoneByUserIdIR);


/** 'GetVolunteerIdsForElapsedAvailability' parameters type */
export type IGetVolunteerIdsForElapsedAvailabilityParams = void;

/** 'GetVolunteerIdsForElapsedAvailability' return type */
export interface IGetVolunteerIdsForElapsedAvailabilityResult {
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetVolunteerIdsForElapsedAvailability' query type */
export interface IGetVolunteerIdsForElapsedAvailabilityQuery {
  params: IGetVolunteerIdsForElapsedAvailabilityParams;
  result: IGetVolunteerIdsForElapsedAvailabilityResult;
}

const getVolunteerIdsForElapsedAvailabilityIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n    user_id\nFROM\n    volunteer_profiles\n    JOIN users ON volunteer_profiles.user_id = users.id\nWHERE\n    users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE\n    AND volunteer_profiles.onboarded IS TRUE\n    AND volunteer_profiles.approved IS TRUE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     user_id
 * FROM
 *     volunteer_profiles
 *     JOIN users ON volunteer_profiles.user_id = users.id
 * WHERE
 *     users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 *     AND volunteer_profiles.onboarded IS TRUE
 *     AND volunteer_profiles.approved IS TRUE
 * ```
 */
export const getVolunteerIdsForElapsedAvailability = new PreparedQuery<IGetVolunteerIdsForElapsedAvailabilityParams,IGetVolunteerIdsForElapsedAvailabilityResult>(getVolunteerIdsForElapsedAvailabilityIR);


/** 'GetVolunteersForTotalHours' parameters type */
export interface IGetVolunteersForTotalHoursParams {
  targetPartnerOrgs: stringArray;
}

/** 'GetVolunteersForTotalHours' return type */
export interface IGetVolunteersForTotalHoursResult {
  /** not_pii: Primary key */
  id: string;
}

/** 'GetVolunteersForTotalHours' query type */
export interface IGetVolunteersForTotalHoursQuery {
  params: IGetVolunteersForTotalHoursParams;
  result: IGetVolunteersForTotalHoursResult;
}

const getVolunteersForTotalHoursIR: any = {"usedParamSet":{"targetPartnerOrgs":true},"params":[{"name":"targetPartnerOrgs","required":true,"transform":{"type":"scalar"},"locs":[{"a":334,"b":352}]}],"statement":"SELECT\n    users.id\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\n    LEFT JOIN user_product_flags ON users.id = user_product_flags.user_id\nWHERE\n    volunteer_partner_orgs.key = ANY (:targetPartnerOrgs!)\n    AND volunteer_profiles.onboarded IS TRUE\n    AND volunteer_profiles.approved IS TRUE\n    AND users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE\nGROUP BY\n    users.id"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 *     LEFT JOIN user_product_flags ON users.id = user_product_flags.user_id
 * WHERE
 *     volunteer_partner_orgs.key = ANY (:targetPartnerOrgs!)
 *     AND volunteer_profiles.onboarded IS TRUE
 *     AND volunteer_profiles.approved IS TRUE
 *     AND users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 * GROUP BY
 *     users.id
 * ```
 */
export const getVolunteersForTotalHours = new PreparedQuery<IGetVolunteersForTotalHoursParams,IGetVolunteersForTotalHoursResult>(getVolunteersForTotalHoursIR);


/** 'GetVolunteerForOnboardingById' parameters type */
export interface IGetVolunteerForOnboardingByIdParams {
  deactivated?: boolean | null | void;
  userId?: string | null | void;
}

/** 'GetVolunteerForOnboardingById' return type */
export interface IGetVolunteerForOnboardingByIdResult {
  /** not_pii: Whether the volunteer application has been approved */
  approved: boolean;
  availabilityLastModifiedAt: Date | null;
  /** pii: Country of residence */
  country: string | null;
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Whether the volunteer has completed all onboarding steps */
  onboarded: boolean;
  subjects: stringArray | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrgKey: string;
}

/** 'GetVolunteerForOnboardingById' query type */
export interface IGetVolunteerForOnboardingByIdQuery {
  params: IGetVolunteerForOnboardingByIdParams;
  result: IGetVolunteerForOnboardingByIdResult;
}

const getVolunteerForOnboardingByIdIR: any = {"usedParamSet":{"userId":true,"deactivated":true},"params":[{"name":"userId","required":false,"transform":{"type":"scalar"},"locs":[{"a":1103,"b":1109},{"a":1747,"b":1753}]},{"name":"deactivated","required":false,"transform":{"type":"scalar"},"locs":[{"a":1534,"b":1545},{"a":1595,"b":1606}]}],"statement":"WITH CTE AS (\n    SELECT\n        subjects.name,\n        COUNT(*)::int AS total\n    FROM\n        certification_subject_unlocks\n        JOIN subjects ON subjects.id = certification_subject_unlocks.subject_id\n    GROUP BY\n        subjects.name\n)\nSELECT\n    users.id,\n    email,\n    first_name,\n    volunteer_profiles.onboarded,\n    volunteer_profiles.approved,\n    COALESCE(array_agg(subjects_unlocked.subject) FILTER (WHERE subjects_unlocked.subject IS NOT NULL), '{}') AS subjects,\n    country,\n    MAX(availabilities.updated_at) AS availability_last_modified_at,\n    volunteer_partner_orgs.key AS volunteer_partner_org_key\nFROM\n    users\n    LEFT JOIN (\n        SELECT\n            subjects.name AS subject,\n            COUNT(*)::int AS earned_certs\n        FROM\n            users_certifications\n            JOIN certification_subject_unlocks USING (certification_id)\n            JOIN subjects ON certification_subject_unlocks.subject_id = subjects.id\n            JOIN users ON users.id = users_certifications.user_id\n            JOIN CTE ON CTE.name = subjects.name\n        WHERE\n            users.id = :userId\n        GROUP BY\n            subjects.name, CTE.total) AS subjects_unlocked ON TRUE\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN availabilities ON availabilities.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\nWHERE\n    users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND (:deactivated::boolean IS NULL\n        OR users.deactivated = :deactivated::boolean)\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE\n    AND volunteer_profiles.onboarded IS FALSE\n    AND users.id = :userId\nGROUP BY\n    users.id,\n    onboarded,\n    approved,\n    country,\n    volunteer_partner_org_key"};

/**
 * Query generated from SQL:
 * ```
 * WITH CTE AS (
 *     SELECT
 *         subjects.name,
 *         COUNT(*)::int AS total
 *     FROM
 *         certification_subject_unlocks
 *         JOIN subjects ON subjects.id = certification_subject_unlocks.subject_id
 *     GROUP BY
 *         subjects.name
 * )
 * SELECT
 *     users.id,
 *     email,
 *     first_name,
 *     volunteer_profiles.onboarded,
 *     volunteer_profiles.approved,
 *     COALESCE(array_agg(subjects_unlocked.subject) FILTER (WHERE subjects_unlocked.subject IS NOT NULL), '{}') AS subjects,
 *     country,
 *     MAX(availabilities.updated_at) AS availability_last_modified_at,
 *     volunteer_partner_orgs.key AS volunteer_partner_org_key
 * FROM
 *     users
 *     LEFT JOIN (
 *         SELECT
 *             subjects.name AS subject,
 *             COUNT(*)::int AS earned_certs
 *         FROM
 *             users_certifications
 *             JOIN certification_subject_unlocks USING (certification_id)
 *             JOIN subjects ON certification_subject_unlocks.subject_id = subjects.id
 *             JOIN users ON users.id = users_certifications.user_id
 *             JOIN CTE ON CTE.name = subjects.name
 *         WHERE
 *             users.id = :userId
 *         GROUP BY
 *             subjects.name, CTE.total) AS subjects_unlocked ON TRUE
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN availabilities ON availabilities.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 * WHERE
 *     users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND (:deactivated::boolean IS NULL
 *         OR users.deactivated = :deactivated::boolean)
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 *     AND volunteer_profiles.onboarded IS FALSE
 *     AND users.id = :userId
 * GROUP BY
 *     users.id,
 *     onboarded,
 *     approved,
 *     country,
 *     volunteer_partner_org_key
 * ```
 */
export const getVolunteerForOnboardingById = new PreparedQuery<IGetVolunteerForOnboardingByIdParams,IGetVolunteerForOnboardingByIdResult>(getVolunteerForOnboardingByIdIR);


/** 'GetVolunteersForTelecomReport' parameters type */
export interface IGetVolunteersForTelecomReportParams {
  partnerOrg: string;
}

/** 'GetVolunteersForTelecomReport' return type */
export interface IGetVolunteersForTelecomReportResult {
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
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteersForTelecomReport' query type */
export interface IGetVolunteersForTelecomReportQuery {
  params: IGetVolunteersForTelecomReportParams;
  result: IGetVolunteersForTelecomReportResult;
}

const getVolunteersForTelecomReportIR: any = {"usedParamSet":{"partnerOrg":true},"params":[{"name":"partnerOrg","required":true,"transform":{"type":"scalar"},"locs":[{"a":376,"b":387}]}],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    email,\n    volunteer_partner_orgs.key AS volunteer_partner_org,\n    users.created_at\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\nWHERE\n    volunteer_partner_orgs.key = :partnerOrg!\n    AND users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE\n    AND volunteer_profiles.onboarded IS TRUE\n    AND volunteer_profiles.approved IS TRUE\nGROUP BY\n    users.id,\n    volunteer_partner_org"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org,
 *     users.created_at
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 * WHERE
 *     volunteer_partner_orgs.key = :partnerOrg!
 *     AND users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 *     AND volunteer_profiles.onboarded IS TRUE
 *     AND volunteer_profiles.approved IS TRUE
 * GROUP BY
 *     users.id,
 *     volunteer_partner_org
 * ```
 */
export const getVolunteersForTelecomReport = new PreparedQuery<IGetVolunteersForTelecomReportParams,IGetVolunteersForTelecomReportResult>(getVolunteersForTelecomReportIR);


/** 'GetVolunteersNotifiedBySessionId' parameters type */
export interface IGetVolunteersNotifiedBySessionIdParams {
  sessionId: string;
}

/** 'GetVolunteersNotifiedBySessionId' return type */
export interface IGetVolunteersNotifiedBySessionIdResult {
  /** not_pii: Foreign key to upchieve.users; who the notification was sent to */
  userId: string;
}

/** 'GetVolunteersNotifiedBySessionId' query type */
export interface IGetVolunteersNotifiedBySessionIdQuery {
  params: IGetVolunteersNotifiedBySessionIdParams;
  result: IGetVolunteersNotifiedBySessionIdResult;
}

const getVolunteersNotifiedBySessionIdIR: any = {"usedParamSet":{"sessionId":true},"params":[{"name":"sessionId","required":true,"transform":{"type":"scalar"},"locs":[{"a":93,"b":103}]}],"statement":"SELECT\n    notifications.user_id\nFROM\n    notifications\nWHERE\n    notifications.session_id = :sessionId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     notifications.user_id
 * FROM
 *     notifications
 * WHERE
 *     notifications.session_id = :sessionId!
 * ```
 */
export const getVolunteersNotifiedBySessionId = new PreparedQuery<IGetVolunteersNotifiedBySessionIdParams,IGetVolunteersNotifiedBySessionIdResult>(getVolunteersNotifiedBySessionIdIR);


/** 'GetVolunteerByReference' parameters type */
export interface IGetVolunteerByReferenceParams {
  referenceId: string;
}

/** 'GetVolunteerByReference' return type */
export interface IGetVolunteerByReferenceResult {
  /** pii: User email address of the reference */
  referenceEmail: string;
  /** not_pii: Foreign key to upchieve.users */
  volunteerId: string;
}

/** 'GetVolunteerByReference' query type */
export interface IGetVolunteerByReferenceQuery {
  params: IGetVolunteerByReferenceParams;
  result: IGetVolunteerByReferenceResult;
}

const getVolunteerByReferenceIR: any = {"usedParamSet":{"referenceId":true},"params":[{"name":"referenceId","required":true,"transform":{"type":"scalar"},"locs":[{"a":284,"b":296}]}],"statement":"SELECT\n    volunteer_references.user_id AS volunteer_id,\n    volunteer_references.email AS reference_email\nFROM\n    volunteer_references\n    LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id\nWHERE\n    volunteer_references.id = :referenceId!\n    AND volunteer_reference_statuses.name <> 'removed'\nLIMIT 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     volunteer_references.user_id AS volunteer_id,
 *     volunteer_references.email AS reference_email
 * FROM
 *     volunteer_references
 *     LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id
 * WHERE
 *     volunteer_references.id = :referenceId!
 *     AND volunteer_reference_statuses.name <> 'removed'
 * LIMIT 1
 * ```
 */
export const getVolunteerByReference = new PreparedQuery<IGetVolunteerByReferenceParams,IGetVolunteerByReferenceResult>(getVolunteerByReferenceIR);


/** 'AddVolunteerReferenceById' parameters type */
export interface IAddVolunteerReferenceByIdParams {
  email: string;
  firstName: string;
  id: string;
  lastName: string;
  userId: string;
}

/** 'AddVolunteerReferenceById' return type */
export interface IAddVolunteerReferenceByIdResult {
  /** not_pii: Primary key */
  ok: string;
}

/** 'AddVolunteerReferenceById' query type */
export interface IAddVolunteerReferenceByIdQuery {
  params: IAddVolunteerReferenceByIdParams;
  result: IAddVolunteerReferenceByIdResult;
}

const addVolunteerReferenceByIdIR: any = {"usedParamSet":{"id":true,"userId":true,"firstName":true,"lastName":true,"email":true},"params":[{"name":"id","required":true,"transform":{"type":"scalar"},"locs":[{"a":123,"b":126}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":133,"b":140}]},{"name":"firstName","required":true,"transform":{"type":"scalar"},"locs":[{"a":147,"b":157}]},{"name":"lastName","required":true,"transform":{"type":"scalar"},"locs":[{"a":164,"b":173}]},{"name":"email","required":true,"transform":{"type":"scalar"},"locs":[{"a":180,"b":186}]}],"statement":"INSERT INTO volunteer_references (id, user_id, first_name, last_name, email, status_id, created_at, updated_at)\nSELECT\n    :id!,\n    :userId!,\n    :firstName!,\n    :lastName!,\n    :email!,\n    volunteer_reference_statuses.id,\n    NOW(),\n    NOW()\nFROM\n    volunteer_reference_statuses\nWHERE\n    name = 'unsent'::text\nRETURNING\n    id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO volunteer_references (id, user_id, first_name, last_name, email, status_id, created_at, updated_at)
 * SELECT
 *     :id!,
 *     :userId!,
 *     :firstName!,
 *     :lastName!,
 *     :email!,
 *     volunteer_reference_statuses.id,
 *     NOW(),
 *     NOW()
 * FROM
 *     volunteer_reference_statuses
 * WHERE
 *     name = 'unsent'::text
 * RETURNING
 *     id AS ok
 * ```
 */
export const addVolunteerReferenceById = new PreparedQuery<IAddVolunteerReferenceByIdParams,IAddVolunteerReferenceByIdResult>(addVolunteerReferenceByIdIR);


/** 'UpdateVolunteerReferenceSubmission' parameters type */
export interface IUpdateVolunteerReferenceSubmissionParams {
  additionalInfo?: string | null | void;
  affiliation?: string | null | void;
  agreeableAndApproachable?: number | null | void;
  communicatesEffectively?: number | null | void;
  patient?: number | null | void;
  positiveRoleModel?: number | null | void;
  referenceId: string;
  rejectionReason?: string | null | void;
  relationshipLength?: string | null | void;
  trustworthyWithChildren?: number | null | void;
}

/** 'UpdateVolunteerReferenceSubmission' return type */
export interface IUpdateVolunteerReferenceSubmissionResult {
  /** not_pii: Primary key */
  ok: string;
}

/** 'UpdateVolunteerReferenceSubmission' query type */
export interface IUpdateVolunteerReferenceSubmissionQuery {
  params: IUpdateVolunteerReferenceSubmissionParams;
  result: IUpdateVolunteerReferenceSubmissionResult;
}

const updateVolunteerReferenceSubmissionIR: any = {"usedParamSet":{"affiliation":true,"relationshipLength":true,"rejectionReason":true,"additionalInfo":true,"patient":true,"positiveRoleModel":true,"agreeableAndApproachable":true,"communicatesEffectively":true,"trustworthyWithChildren":true,"referenceId":true},"params":[{"name":"affiliation","required":false,"transform":{"type":"scalar"},"locs":[{"a":92,"b":103}]},{"name":"relationshipLength","required":false,"transform":{"type":"scalar"},"locs":[{"a":155,"b":173}]},{"name":"rejectionReason","required":false,"transform":{"type":"scalar"},"locs":[{"a":230,"b":245}]},{"name":"additionalInfo","required":false,"transform":{"type":"scalar"},"locs":[{"a":298,"b":312}]},{"name":"patient","required":false,"transform":{"type":"scalar"},"locs":[{"a":356,"b":363}]},{"name":"positiveRoleModel","required":false,"transform":{"type":"scalar"},"locs":[{"a":411,"b":428}]},{"name":"agreeableAndApproachable","required":false,"transform":{"type":"scalar"},"locs":[{"a":495,"b":519}]},{"name":"communicatesEffectively","required":false,"transform":{"type":"scalar"},"locs":[{"a":591,"b":614}]},{"name":"trustworthyWithChildren","required":false,"transform":{"type":"scalar"},"locs":[{"a":685,"b":708}]},{"name":"referenceId","required":true,"transform":{"type":"scalar"},"locs":[{"a":923,"b":935}]}],"statement":"UPDATE\n    volunteer_references\nSET\n    status_id = subquery.id,\n    affiliation = COALESCE(:affiliation, affiliation),\n    relationship_length = COALESCE(:relationshipLength, relationship_length),\n    rejection_reason = COALESCE(:rejectionReason, rejection_reason),\n    additional_info = COALESCE(:additionalInfo, additional_info),\n    patient = COALESCE(:patient, patient),\n    positive_role_model = COALESCE(:positiveRoleModel, positive_role_model),\n    agreeable_and_approachable = COALESCE(:agreeableAndApproachable, agreeable_and_approachable),\n    communicates_effectively = COALESCE(:communicatesEffectively, communicates_effectively),\n    trustworthy_with_children = COALESCE(:trustworthyWithChildren, trustworthy_with_children),\n    updated_at = NOW()\nFROM (\n    SELECT\n        id\n    FROM\n        volunteer_reference_statuses\n    WHERE\n        name = 'submitted') AS subquery\nWHERE\n    volunteer_references.id = :referenceId!\n    AND EXISTS (\n        SELECT\n            1\n        FROM\n            users\n        WHERE\n            users.id = volunteer_references.user_id\n            AND users.deleted IS FALSE)\nRETURNING\n    volunteer_references.id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_references
 * SET
 *     status_id = subquery.id,
 *     affiliation = COALESCE(:affiliation, affiliation),
 *     relationship_length = COALESCE(:relationshipLength, relationship_length),
 *     rejection_reason = COALESCE(:rejectionReason, rejection_reason),
 *     additional_info = COALESCE(:additionalInfo, additional_info),
 *     patient = COALESCE(:patient, patient),
 *     positive_role_model = COALESCE(:positiveRoleModel, positive_role_model),
 *     agreeable_and_approachable = COALESCE(:agreeableAndApproachable, agreeable_and_approachable),
 *     communicates_effectively = COALESCE(:communicatesEffectively, communicates_effectively),
 *     trustworthy_with_children = COALESCE(:trustworthyWithChildren, trustworthy_with_children),
 *     updated_at = NOW()
 * FROM (
 *     SELECT
 *         id
 *     FROM
 *         volunteer_reference_statuses
 *     WHERE
 *         name = 'submitted') AS subquery
 * WHERE
 *     volunteer_references.id = :referenceId!
 *     AND EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             users
 *         WHERE
 *             users.id = volunteer_references.user_id
 *             AND users.deleted IS FALSE)
 * RETURNING
 *     volunteer_references.id AS ok
 * ```
 */
export const updateVolunteerReferenceSubmission = new PreparedQuery<IUpdateVolunteerReferenceSubmissionParams,IUpdateVolunteerReferenceSubmissionResult>(updateVolunteerReferenceSubmissionIR);


/** 'GetInactiveVolunteers' parameters type */
export interface IGetInactiveVolunteersParams {
  end: DateOrString;
  start: DateOrString;
}

/** 'GetInactiveVolunteers' return type */
export interface IGetInactiveVolunteersResult {
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetInactiveVolunteers' query type */
export interface IGetInactiveVolunteersQuery {
  params: IGetInactiveVolunteersParams;
  result: IGetInactiveVolunteersResult;
}

const getInactiveVolunteersIR: any = {"usedParamSet":{"start":true,"end":true},"params":[{"name":"start","required":true,"transform":{"type":"scalar"},"locs":[{"a":362,"b":368}]},{"name":"end","required":true,"transform":{"type":"scalar"},"locs":[{"a":403,"b":407}]}],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    phone,\n    email,\n    volunteer_partner_orgs.key AS volunteer_partner_org\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\nWHERE\n    users.last_activity_at >= :start!\n    AND users.last_activity_at < :end!\n    AND users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE\n    AND volunteer_profiles.onboarded IS TRUE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     phone,
 *     email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 * WHERE
 *     users.last_activity_at >= :start!
 *     AND users.last_activity_at < :end!
 *     AND users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 *     AND volunteer_profiles.onboarded IS TRUE
 * ```
 */
export const getInactiveVolunteers = new PreparedQuery<IGetInactiveVolunteersParams,IGetInactiveVolunteersResult>(getInactiveVolunteersIR);


/** 'UpdateVolunteerReferenceSentById' parameters type */
export interface IUpdateVolunteerReferenceSentByIdParams {
  referenceId: string;
}

/** 'UpdateVolunteerReferenceSentById' return type */
export interface IUpdateVolunteerReferenceSentByIdResult {
  /** not_pii: Primary key */
  ok: string;
}

/** 'UpdateVolunteerReferenceSentById' query type */
export interface IUpdateVolunteerReferenceSentByIdQuery {
  params: IUpdateVolunteerReferenceSentByIdParams;
  result: IUpdateVolunteerReferenceSentByIdResult;
}

const updateVolunteerReferenceSentByIdIR: any = {"usedParamSet":{"referenceId":true},"params":[{"name":"referenceId","required":true,"transform":{"type":"scalar"},"locs":[{"a":265,"b":277}]}],"statement":"UPDATE\n    volunteer_references\nSET\n    status_id = subquery.id,\n    sent_at = NOW(),\n    updated_at = NOW()\nFROM (\n    SELECT\n        id\n    FROM\n        volunteer_reference_statuses\n    WHERE\n        name = 'sent') AS subquery\nWHERE\n    volunteer_references.id = :referenceId!\nRETURNING\n    volunteer_references.id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_references
 * SET
 *     status_id = subquery.id,
 *     sent_at = NOW(),
 *     updated_at = NOW()
 * FROM (
 *     SELECT
 *         id
 *     FROM
 *         volunteer_reference_statuses
 *     WHERE
 *         name = 'sent') AS subquery
 * WHERE
 *     volunteer_references.id = :referenceId!
 * RETURNING
 *     volunteer_references.id AS ok
 * ```
 */
export const updateVolunteerReferenceSentById = new PreparedQuery<IUpdateVolunteerReferenceSentByIdParams,IUpdateVolunteerReferenceSentByIdResult>(updateVolunteerReferenceSentByIdIR);


/** 'UpdateVolunteersReadyToCoachByIds' parameters type */
export interface IUpdateVolunteersReadyToCoachByIdsParams {
  userIds: stringArray;
}

/** 'UpdateVolunteersReadyToCoachByIds' return type */
export interface IUpdateVolunteersReadyToCoachByIdsResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteersReadyToCoachByIds' query type */
export interface IUpdateVolunteersReadyToCoachByIdsQuery {
  params: IUpdateVolunteersReadyToCoachByIdsParams;
  result: IUpdateVolunteersReadyToCoachByIdsResult;
}

const updateVolunteersReadyToCoachByIdsIR: any = {"usedParamSet":{"userIds":true},"params":[{"name":"userIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":120,"b":128}]}],"statement":"UPDATE\n    user_product_flags\nSET\n    sent_ready_to_coach_email = TRUE,\n    updated_at = NOW()\nWHERE\n    user_id = ANY (:userIds!)\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     user_product_flags
 * SET
 *     sent_ready_to_coach_email = TRUE,
 *     updated_at = NOW()
 * WHERE
 *     user_id = ANY (:userIds!)
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteersReadyToCoachByIds = new PreparedQuery<IUpdateVolunteersReadyToCoachByIdsParams,IUpdateVolunteersReadyToCoachByIdsResult>(updateVolunteersReadyToCoachByIdsIR);


/** 'UpdateVolunteerElapsedAvailabilityById' parameters type */
export interface IUpdateVolunteerElapsedAvailabilityByIdParams {
  elapsedAvailability: number;
  userId: string;
}

/** 'UpdateVolunteerElapsedAvailabilityById' return type */
export interface IUpdateVolunteerElapsedAvailabilityByIdResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerElapsedAvailabilityById' query type */
export interface IUpdateVolunteerElapsedAvailabilityByIdQuery {
  params: IUpdateVolunteerElapsedAvailabilityByIdParams;
  result: IUpdateVolunteerElapsedAvailabilityByIdResult;
}

const updateVolunteerElapsedAvailabilityByIdIR: any = {"usedParamSet":{"elapsedAvailability":true,"userId":true},"params":[{"name":"elapsedAvailability","required":true,"transform":{"type":"scalar"},"locs":[{"a":139,"b":159}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":240,"b":247},{"a":282,"b":289}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    elapsed_availability = subquery.total\nFROM (\n    SELECT\n        COALESCE(elapsed_availability, 0) + (:elapsedAvailability!)::int AS total\n    FROM\n        volunteer_profiles\n    WHERE\n        user_id = :userId!) AS subquery\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     elapsed_availability = subquery.total
 * FROM (
 *     SELECT
 *         COALESCE(elapsed_availability, 0) + (:elapsedAvailability!)::int AS total
 *     FROM
 *         volunteer_profiles
 *     WHERE
 *         user_id = :userId!) AS subquery
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteerElapsedAvailabilityById = new PreparedQuery<IUpdateVolunteerElapsedAvailabilityByIdParams,IUpdateVolunteerElapsedAvailabilityByIdResult>(updateVolunteerElapsedAvailabilityByIdIR);


/** 'SetVolunteerElapsedAvailabilityById' parameters type */
export interface ISetVolunteerElapsedAvailabilityByIdParams {
  elapsedAvailability: number;
  userId: string;
}

/** 'SetVolunteerElapsedAvailabilityById' return type */
export interface ISetVolunteerElapsedAvailabilityByIdResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'SetVolunteerElapsedAvailabilityById' query type */
export interface ISetVolunteerElapsedAvailabilityByIdQuery {
  params: ISetVolunteerElapsedAvailabilityByIdParams;
  result: ISetVolunteerElapsedAvailabilityByIdResult;
}

const setVolunteerElapsedAvailabilityByIdIR: any = {"usedParamSet":{"elapsedAvailability":true,"userId":true},"params":[{"name":"elapsedAvailability","required":true,"transform":{"type":"scalar"},"locs":[{"a":61,"b":81}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":132,"b":139}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    elapsed_availability = :elapsedAvailability!::int,\n    updated_at = NOW()\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     elapsed_availability = :elapsedAvailability!::int,
 *     updated_at = NOW()
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const setVolunteerElapsedAvailabilityById = new PreparedQuery<ISetVolunteerElapsedAvailabilityByIdParams,ISetVolunteerElapsedAvailabilityByIdResult>(setVolunteerElapsedAvailabilityByIdIR);


/** 'UpdateVolunteerTotalHoursById' parameters type */
export interface IUpdateVolunteerTotalHoursByIdParams {
  totalHours: NumberOrString;
  userId: string;
}

/** 'UpdateVolunteerTotalHoursById' return type */
export interface IUpdateVolunteerTotalHoursByIdResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerTotalHoursById' query type */
export interface IUpdateVolunteerTotalHoursByIdQuery {
  params: IUpdateVolunteerTotalHoursByIdParams;
  result: IUpdateVolunteerTotalHoursByIdResult;
}

const updateVolunteerTotalHoursByIdIR: any = {"usedParamSet":{"totalHours":true,"userId":true},"params":[{"name":"totalHours","required":true,"transform":{"type":"scalar"},"locs":[{"a":141,"b":152}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":237,"b":244},{"a":279,"b":286}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    total_volunteer_hours = subquery.total\nFROM (\n    SELECT\n        COALESCE(total_volunteer_hours, 0) + (:totalHours!)::numeric AS total\n    FROM\n        volunteer_profiles\n    WHERE\n        user_id = :userId!) AS subquery\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     total_volunteer_hours = subquery.total
 * FROM (
 *     SELECT
 *         COALESCE(total_volunteer_hours, 0) + (:totalHours!)::numeric AS total
 *     FROM
 *         volunteer_profiles
 *     WHERE
 *         user_id = :userId!) AS subquery
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteerTotalHoursById = new PreparedQuery<IUpdateVolunteerTotalHoursByIdParams,IUpdateVolunteerTotalHoursByIdResult>(updateVolunteerTotalHoursByIdIR);


/** 'GetVolunteerTrainingCourses' parameters type */
export interface IGetVolunteerTrainingCoursesParams {
  userId: string;
}

/** 'GetVolunteerTrainingCourses' return type */
export interface IGetVolunteerTrainingCoursesResult {
  /** not_pii: Whether the training course has been completed */
  complete: boolean;
  /** not_pii: Array of completed training material identifiers */
  completedMaterials: stringArray | null;
  /** not_pii */
  createdAt: Date;
  /** not_pii: Completion percentage of the training course (0-100) */
  progress: number;
  /** not_pii: Human-readable name */
  trainingCourse: string;
  /** not_pii */
  updatedAt: Date;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetVolunteerTrainingCourses' query type */
export interface IGetVolunteerTrainingCoursesQuery {
  params: IGetVolunteerTrainingCoursesParams;
  result: IGetVolunteerTrainingCoursesResult;
}

const getVolunteerTrainingCoursesIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":369,"b":376}]}],"statement":"SELECT\n    user_id,\n    complete,\n    training_courses.name AS training_course,\n    progress,\n    completed_materials,\n    users_training_courses.created_at,\n    users_training_courses.updated_at\nFROM\n    users_training_courses\n    LEFT JOIN training_courses ON training_courses.id = users_training_courses.training_course_id\nWHERE\n    users_training_courses.user_id = :userId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     user_id,
 *     complete,
 *     training_courses.name AS training_course,
 *     progress,
 *     completed_materials,
 *     users_training_courses.created_at,
 *     users_training_courses.updated_at
 * FROM
 *     users_training_courses
 *     LEFT JOIN training_courses ON training_courses.id = users_training_courses.training_course_id
 * WHERE
 *     users_training_courses.user_id = :userId!
 * ```
 */
export const getVolunteerTrainingCourses = new PreparedQuery<IGetVolunteerTrainingCoursesParams,IGetVolunteerTrainingCoursesResult>(getVolunteerTrainingCoursesIR);


/** 'UpdateVolunteerTrainingById' parameters type */
export interface IUpdateVolunteerTrainingByIdParams {
  materialKey: string;
  requiredMaterialKeys: stringArray;
  trainingCourse: string;
  userId: string;
}

/** 'UpdateVolunteerTrainingById' return type */
export interface IUpdateVolunteerTrainingByIdResult {
  /** not_pii: Whether the training course has been completed */
  complete: boolean;
  /** not_pii: Array of completed training material identifiers */
  completedMaterials: stringArray | null;
  /** not_pii */
  createdAt: Date;
  /** not_pii: Completion percentage of the training course (0-100) */
  progress: number;
  /** not_pii: Foreign key to upchieve.training_courses */
  trainingCourseId: number;
  /** not_pii */
  updatedAt: Date;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'UpdateVolunteerTrainingById' query type */
export interface IUpdateVolunteerTrainingByIdQuery {
  params: IUpdateVolunteerTrainingByIdParams;
  result: IUpdateVolunteerTrainingByIdResult;
}

const updateVolunteerTrainingByIdIR: any = {"usedParamSet":{"userId":true,"materialKey":true,"requiredMaterialKeys":true,"trainingCourse":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":148,"b":155}]},{"name":"materialKey","required":true,"transform":{"type":"scalar"},"locs":[{"a":194,"b":206},{"a":335,"b":347},{"a":667,"b":679},{"a":1113,"b":1125},{"a":1302,"b":1314},{"a":1689,"b":1701},{"a":1958,"b":1970}]},{"name":"requiredMaterialKeys","required":true,"transform":{"type":"scalar"},"locs":[{"a":444,"b":465},{"a":496,"b":517},{"a":776,"b":797},{"a":828,"b":849},{"a":1417,"b":1438},{"a":1469,"b":1490},{"a":1804,"b":1825},{"a":1856,"b":1877}]},{"name":"trainingCourse","required":true,"transform":{"type":"scalar"},"locs":[{"a":956,"b":971}]}],"statement":"INSERT INTO users_training_courses AS ins (user_id, training_course_id, completed_materials, progress, complete, created_at, updated_at)\nSELECT\n    :userId!,\n    training_courses.id,\n    ARRAY[(:materialKey!)::text],\n    COALESCE(FLOOR(1.0 * array_length(ARRAY (\n                    SELECT\n                        REPLACE(unnest(ARRAY[:materialKey!::text]), '''', '')\n                INTERSECT\n                SELECT\n                    unnest(:requiredMaterialKeys!::text[])), 1) / array_length(:requiredMaterialKeys!::text[], 1) * 100), 0),\n    100 = COALESCE(FLOOR(1.0 * array_length(ARRAY (\n                    SELECT\n                        REPLACE(unnest(ARRAY[:materialKey!::text]), '''', '')\n                INTERSECT\n                SELECT\n                    unnest(:requiredMaterialKeys!::text[])), 1) / array_length(:requiredMaterialKeys!::text[], 1) * 100), 0),\n    NOW(),\n    NOW()\nFROM\n    training_courses\nWHERE\n    training_courses.name = :trainingCourse!\nLIMIT 1\nON CONFLICT (user_id,\n    training_course_id)\n    DO UPDATE SET\n        completed_materials = ARRAY_APPEND(ins.completed_materials, :materialKey!),\n        progress = COALESCE(FLOOR(1.0 * array_length(ARRAY (\n                        SELECT\n                            REPLACE(unnest(ARRAY_APPEND(ins.completed_materials, :materialKey!)), '''', '')\n                    INTERSECT\n                    SELECT\n                        unnest(:requiredMaterialKeys!::text[])), 1) / array_length(:requiredMaterialKeys!::text[], 1) * 100), 0),\n        complete = COALESCE(FLOOR(1.0 * array_length(ARRAY (\n                        SELECT\n                            REPLACE(unnest(ARRAY_APPEND(ins.completed_materials, :materialKey!)), '''', '')\n                    INTERSECT\n                    SELECT\n                        unnest(:requiredMaterialKeys!::text[])), 1) / array_length(:requiredMaterialKeys!::text[], 1) * 100), 0) = 100,\n        updated_at = NOW()\n    WHERE\n        NOT :materialKey! = ANY (ins.completed_materials)\n    RETURNING\n        *"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO users_training_courses AS ins (user_id, training_course_id, completed_materials, progress, complete, created_at, updated_at)
 * SELECT
 *     :userId!,
 *     training_courses.id,
 *     ARRAY[(:materialKey!)::text],
 *     COALESCE(FLOOR(1.0 * array_length(ARRAY (
 *                     SELECT
 *                         REPLACE(unnest(ARRAY[:materialKey!::text]), '''', '')
 *                 INTERSECT
 *                 SELECT
 *                     unnest(:requiredMaterialKeys!::text[])), 1) / array_length(:requiredMaterialKeys!::text[], 1) * 100), 0),
 *     100 = COALESCE(FLOOR(1.0 * array_length(ARRAY (
 *                     SELECT
 *                         REPLACE(unnest(ARRAY[:materialKey!::text]), '''', '')
 *                 INTERSECT
 *                 SELECT
 *                     unnest(:requiredMaterialKeys!::text[])), 1) / array_length(:requiredMaterialKeys!::text[], 1) * 100), 0),
 *     NOW(),
 *     NOW()
 * FROM
 *     training_courses
 * WHERE
 *     training_courses.name = :trainingCourse!
 * LIMIT 1
 * ON CONFLICT (user_id,
 *     training_course_id)
 *     DO UPDATE SET
 *         completed_materials = ARRAY_APPEND(ins.completed_materials, :materialKey!),
 *         progress = COALESCE(FLOOR(1.0 * array_length(ARRAY (
 *                         SELECT
 *                             REPLACE(unnest(ARRAY_APPEND(ins.completed_materials, :materialKey!)), '''', '')
 *                     INTERSECT
 *                     SELECT
 *                         unnest(:requiredMaterialKeys!::text[])), 1) / array_length(:requiredMaterialKeys!::text[], 1) * 100), 0),
 *         complete = COALESCE(FLOOR(1.0 * array_length(ARRAY (
 *                         SELECT
 *                             REPLACE(unnest(ARRAY_APPEND(ins.completed_materials, :materialKey!)), '''', '')
 *                     INTERSECT
 *                     SELECT
 *                         unnest(:requiredMaterialKeys!::text[])), 1) / array_length(:requiredMaterialKeys!::text[], 1) * 100), 0) = 100,
 *         updated_at = NOW()
 *     WHERE
 *         NOT :materialKey! = ANY (ins.completed_materials)
 *     RETURNING
 *         *
 * ```
 */
export const updateVolunteerTrainingById = new PreparedQuery<IUpdateVolunteerTrainingByIdParams,IUpdateVolunteerTrainingByIdResult>(updateVolunteerTrainingByIdIR);


/** 'UpdateVolunteerPhotoIdById' parameters type */
export interface IUpdateVolunteerPhotoIdByIdParams {
  key: string;
  status: string;
  userId: string;
}

/** 'UpdateVolunteerPhotoIdById' return type */
export interface IUpdateVolunteerPhotoIdByIdResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerPhotoIdById' query type */
export interface IUpdateVolunteerPhotoIdByIdQuery {
  params: IUpdateVolunteerPhotoIdByIdParams;
  result: IUpdateVolunteerPhotoIdByIdResult;
}

const updateVolunteerPhotoIdByIdIR: any = {"usedParamSet":{"key":true,"status":true,"userId":true},"params":[{"name":"key","required":true,"transform":{"type":"scalar"},"locs":[{"a":56,"b":60}]},{"name":"status","required":true,"transform":{"type":"scalar"},"locs":[{"a":186,"b":193}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":228,"b":235}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    photo_id_s3_key = :key!,\n    photo_id_status = subquery.id\nFROM (\n    SELECT\n        id\n    FROM\n        photo_id_statuses\n    WHERE\n        name = :status!) AS subquery\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     photo_id_s3_key = :key!,
 *     photo_id_status = subquery.id
 * FROM (
 *     SELECT
 *         id
 *     FROM
 *         photo_id_statuses
 *     WHERE
 *         name = :status!) AS subquery
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteerPhotoIdById = new PreparedQuery<IUpdateVolunteerPhotoIdByIdParams,IUpdateVolunteerPhotoIdByIdResult>(updateVolunteerPhotoIdByIdIR);


/** 'UpdateVolunteerSentInactive30DayEmail' parameters type */
export interface IUpdateVolunteerSentInactive30DayEmailParams {
  userId: string;
}

/** 'UpdateVolunteerSentInactive30DayEmail' return type */
export interface IUpdateVolunteerSentInactive30DayEmailResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerSentInactive30DayEmail' query type */
export interface IUpdateVolunteerSentInactive30DayEmailQuery {
  params: IUpdateVolunteerSentInactive30DayEmailParams;
  result: IUpdateVolunteerSentInactive30DayEmailResult;
}

const updateVolunteerSentInactive30DayEmailIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":120,"b":127}]}],"statement":"UPDATE\n    user_product_flags\nSET\n    sent_inactive_thirty_day_email = TRUE,\n    updated_at = NOW()\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     user_product_flags
 * SET
 *     sent_inactive_thirty_day_email = TRUE,
 *     updated_at = NOW()
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteerSentInactive30DayEmail = new PreparedQuery<IUpdateVolunteerSentInactive30DayEmailParams,IUpdateVolunteerSentInactive30DayEmailResult>(updateVolunteerSentInactive30DayEmailIR);


/** 'UpdateVolunteerSentInactive60DayEmail' parameters type */
export interface IUpdateVolunteerSentInactive60DayEmailParams {
  userId: string;
}

/** 'UpdateVolunteerSentInactive60DayEmail' return type */
export interface IUpdateVolunteerSentInactive60DayEmailResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerSentInactive60DayEmail' query type */
export interface IUpdateVolunteerSentInactive60DayEmailQuery {
  params: IUpdateVolunteerSentInactive60DayEmailParams;
  result: IUpdateVolunteerSentInactive60DayEmailResult;
}

const updateVolunteerSentInactive60DayEmailIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":162,"b":169}]}],"statement":"UPDATE\n    user_product_flags\nSET\n    sent_inactive_thirty_day_email = TRUE,\n    sent_inactive_sixty_day_email = TRUE,\n    updated_at = NOW()\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     user_product_flags
 * SET
 *     sent_inactive_thirty_day_email = TRUE,
 *     sent_inactive_sixty_day_email = TRUE,
 *     updated_at = NOW()
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteerSentInactive60DayEmail = new PreparedQuery<IUpdateVolunteerSentInactive60DayEmailParams,IUpdateVolunteerSentInactive60DayEmailResult>(updateVolunteerSentInactive60DayEmailIR);


/** 'UpdateVolunteerSentInactive90DayEmail' parameters type */
export interface IUpdateVolunteerSentInactive90DayEmailParams {
  userId: string;
}

/** 'UpdateVolunteerSentInactive90DayEmail' return type */
export interface IUpdateVolunteerSentInactive90DayEmailResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerSentInactive90DayEmail' query type */
export interface IUpdateVolunteerSentInactive90DayEmailQuery {
  params: IUpdateVolunteerSentInactive90DayEmailParams;
  result: IUpdateVolunteerSentInactive90DayEmailResult;
}

const updateVolunteerSentInactive90DayEmailIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":120,"b":127}]}],"statement":"UPDATE\n    user_product_flags\nSET\n    sent_inactive_ninety_day_email = TRUE,\n    updated_at = NOW()\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     user_product_flags
 * SET
 *     sent_inactive_ninety_day_email = TRUE,
 *     updated_at = NOW()
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteerSentInactive90DayEmail = new PreparedQuery<IUpdateVolunteerSentInactive90DayEmailParams,IUpdateVolunteerSentInactive90DayEmailResult>(updateVolunteerSentInactive90DayEmailIR);


/** 'GetVolunteerUnsentReferences' parameters type */
export type IGetVolunteerUnsentReferencesParams = void;

/** 'GetVolunteerUnsentReferences' return type */
export interface IGetVolunteerUnsentReferencesResult {
  /** pii: User email address of the reference */
  email: string;
  /** pii: First name of the reference */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name of the reference */
  lastName: string;
  /** not_pii: Human-readable name of the status of the reference */
  status: string;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetVolunteerUnsentReferences' query type */
export interface IGetVolunteerUnsentReferencesQuery {
  params: IGetVolunteerUnsentReferencesParams;
  result: IGetVolunteerUnsentReferencesResult;
}

const getVolunteerUnsentReferencesIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n    vr.id,\n    vr.user_id,\n    vr.first_name,\n    vr.last_name,\n    vr.email,\n    volunteer_reference_statuses.name AS status\nFROM\n    volunteer_references vr\n    LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = vr.status_id\n    JOIN users ON vr.user_id = users.id\nWHERE\n    volunteer_reference_statuses.name = 'unsent'\n    AND users.deleted IS FALSE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     vr.id,
 *     vr.user_id,
 *     vr.first_name,
 *     vr.last_name,
 *     vr.email,
 *     volunteer_reference_statuses.name AS status
 * FROM
 *     volunteer_references vr
 *     LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = vr.status_id
 *     JOIN users ON vr.user_id = users.id
 * WHERE
 *     volunteer_reference_statuses.name = 'unsent'
 *     AND users.deleted IS FALSE
 * ```
 */
export const getVolunteerUnsentReferences = new PreparedQuery<IGetVolunteerUnsentReferencesParams,IGetVolunteerUnsentReferencesResult>(getVolunteerUnsentReferencesIR);


/** 'GetReferencesByVolunteer' parameters type */
export interface IGetReferencesByVolunteerParams {
  userId: string;
}

/** 'GetReferencesByVolunteer' return type */
export interface IGetReferencesByVolunteerResult {
  /** pii: User email address of the reference */
  email: string;
  /** pii: First name of the reference */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name of the reference */
  lastName: string;
  /** not_pii: Human-readable name of the status of the reference */
  status: string;
}

/** 'GetReferencesByVolunteer' query type */
export interface IGetReferencesByVolunteerQuery {
  params: IGetReferencesByVolunteerParams;
  result: IGetReferencesByVolunteerResult;
}

const getReferencesByVolunteerIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":308,"b":315}]}],"statement":"SELECT\n    volunteer_references.id,\n    first_name,\n    last_name,\n    email,\n    volunteer_reference_statuses.name AS status\nFROM\n    volunteer_references\n    LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id\nWHERE\n    volunteer_references.user_id = :userId!\n    AND volunteer_reference_statuses.name != 'removed'"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     volunteer_references.id,
 *     first_name,
 *     last_name,
 *     email,
 *     volunteer_reference_statuses.name AS status
 * FROM
 *     volunteer_references
 *     LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id
 * WHERE
 *     volunteer_references.user_id = :userId!
 *     AND volunteer_reference_statuses.name != 'removed'
 * ```
 */
export const getReferencesByVolunteer = new PreparedQuery<IGetReferencesByVolunteerParams,IGetReferencesByVolunteerResult>(getReferencesByVolunteerIR);


/** 'CheckReferenceExistsBeforeAdding' parameters type */
export interface ICheckReferenceExistsBeforeAddingParams {
  email: string;
  userId: string;
}

/** 'CheckReferenceExistsBeforeAdding' return type */
export interface ICheckReferenceExistsBeforeAddingResult {
  actions: stringArray | null;
  /** pii: User email address of the reference */
  email: string;
  /** pii: First name of the reference */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name of the reference */
  lastName: string;
  /** not_pii: Human-readable name of the status of the reference */
  status: string;
}

/** 'CheckReferenceExistsBeforeAdding' query type */
export interface ICheckReferenceExistsBeforeAddingQuery {
  params: ICheckReferenceExistsBeforeAddingParams;
  result: ICheckReferenceExistsBeforeAddingResult;
}

const checkReferenceExistsBeforeAddingIR: any = {"usedParamSet":{"userId":true,"email":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":443,"b":450},{"a":561,"b":568}]},{"name":"email","required":true,"transform":{"type":"scalar"},"locs":[{"a":499,"b":505},{"a":607,"b":613}]}],"statement":"SELECT\n    volunteer_references.id,\n    first_name,\n    last_name,\n    email,\n    volunteer_reference_statuses.name AS status,\n    sub.actions\nFROM\n    volunteer_references\n    LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id\n    LEFT JOIN (\n        SELECT\n            array_agg(action) AS actions\n        FROM\n            user_actions\n        WHERE\n            user_actions.user_id = :userId!\n            AND user_actions.reference_email = :email!) sub ON TRUE\nWHERE\n    volunteer_references.user_id = :userId!\n    AND volunteer_references.email = :email!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     volunteer_references.id,
 *     first_name,
 *     last_name,
 *     email,
 *     volunteer_reference_statuses.name AS status,
 *     sub.actions
 * FROM
 *     volunteer_references
 *     LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id
 *     LEFT JOIN (
 *         SELECT
 *             array_agg(action) AS actions
 *         FROM
 *             user_actions
 *         WHERE
 *             user_actions.user_id = :userId!
 *             AND user_actions.reference_email = :email!) sub ON TRUE
 * WHERE
 *     volunteer_references.user_id = :userId!
 *     AND volunteer_references.email = :email!
 * ```
 */
export const checkReferenceExistsBeforeAdding = new PreparedQuery<ICheckReferenceExistsBeforeAddingParams,ICheckReferenceExistsBeforeAddingResult>(checkReferenceExistsBeforeAddingIR);


/** 'GetReferencesByVolunteerForAdminDetail' parameters type */
export interface IGetReferencesByVolunteerForAdminDetailParams {
  userId: string;
}

/** 'GetReferencesByVolunteerForAdminDetail' return type */
export interface IGetReferencesByVolunteerForAdminDetailResult {
  /** pii: Additional notes provided by the reference */
  additionalInfo: string | null;
  /** pii: Reference contact relationship to the volunteer (e.g. colleague, professor) */
  affiliation: string | null;
  /** not_pii: Reference rating for agreeableness and approachability (1-5) */
  agreeableAndApproachable: number | null;
  /** not_pii: Reference rating for communication effectiveness (1-5) */
  communicatesEffectively: number | null;
  /** pii: User email address of the reference */
  email: string;
  /** pii: First name of the reference */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name of the reference */
  lastName: string;
  /** not_pii: Reference rating for patience (1-5) */
  patient: number | null;
  /** not_pii: Reference rating for being a positive role model (1-5) */
  positiveRoleModel: number | null;
  /** pii: Reason the reference submission was rejected */
  rejectionReason: string | null;
  /** pii: How long the reference has known the volunteer */
  relationshipLength: string | null;
  /** not_pii: Human-readable name of the status of the reference */
  status: string;
  /** not_pii: Reference rating for trustworthiness with children (1-5) */
  trustworthyWithChildren: number | null;
}

/** 'GetReferencesByVolunteerForAdminDetail' query type */
export interface IGetReferencesByVolunteerForAdminDetailQuery {
  params: IGetReferencesByVolunteerForAdminDetailParams;
  result: IGetReferencesByVolunteerForAdminDetailResult;
}

const getReferencesByVolunteerForAdminDetailIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":524,"b":531}]}],"statement":"SELECT\n    volunteer_references.id,\n    first_name,\n    last_name,\n    email,\n    volunteer_reference_statuses.name AS status,\n    affiliation,\n    relationship_length,\n    patient,\n    positive_role_model,\n    agreeable_and_approachable,\n    communicates_effectively,\n    rejection_reason,\n    additional_info,\n    trustworthy_with_children\nFROM\n    volunteer_references\n    LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id\nWHERE\n    volunteer_references.user_id = :userId!\n    AND volunteer_reference_statuses.name != 'removed'"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     volunteer_references.id,
 *     first_name,
 *     last_name,
 *     email,
 *     volunteer_reference_statuses.name AS status,
 *     affiliation,
 *     relationship_length,
 *     patient,
 *     positive_role_model,
 *     agreeable_and_approachable,
 *     communicates_effectively,
 *     rejection_reason,
 *     additional_info,
 *     trustworthy_with_children
 * FROM
 *     volunteer_references
 *     LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id
 * WHERE
 *     volunteer_references.user_id = :userId!
 *     AND volunteer_reference_statuses.name != 'removed'
 * ```
 */
export const getReferencesByVolunteerForAdminDetail = new PreparedQuery<IGetReferencesByVolunteerForAdminDetailParams,IGetReferencesByVolunteerForAdminDetailResult>(getReferencesByVolunteerForAdminDetailIR);


/** 'GetVolunteerForPendingStatus' parameters type */
export interface IGetVolunteerForPendingStatusParams {
  userId: string;
}

/** 'GetVolunteerForPendingStatus' return type */
export interface IGetVolunteerForPendingStatusResult {
  /** not_pii: Whether the volunteer application has been approved */
  approved: boolean;
  /** pii: Country of residence */
  country: string | null;
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  occupations: stringArray | null;
  /** not_pii: Whether the volunteer has completed all onboarding steps */
  onboarded: boolean;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Human-readable name */
  photoIdStatus: string;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteerForPendingStatus' query type */
export interface IGetVolunteerForPendingStatusQuery {
  params: IGetVolunteerForPendingStatusParams;
  result: IGetVolunteerForPendingStatusResult;
}

const getVolunteerForPendingStatusIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":757,"b":764},{"a":811,"b":818}]}],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    phone,\n    email,\n    volunteer_profiles.approved,\n    volunteer_profiles.onboarded,\n    volunteer_profiles.country,\n    photo_id_statuses.name AS photo_id_status,\n    volunteer_partner_orgs.key AS volunteer_partner_org,\n    occupations.occupations\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\n    LEFT JOIN photo_id_statuses ON photo_id_statuses.id = volunteer_profiles.photo_id_status\n    LEFT JOIN (\n        SELECT\n            array_agg(occupation) AS occupations\n        FROM\n            volunteer_occupations\n        WHERE\n            user_id = :userId!) AS occupations ON TRUE\nWHERE\n    users.id = :userId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     phone,
 *     email,
 *     volunteer_profiles.approved,
 *     volunteer_profiles.onboarded,
 *     volunteer_profiles.country,
 *     photo_id_statuses.name AS photo_id_status,
 *     volunteer_partner_orgs.key AS volunteer_partner_org,
 *     occupations.occupations
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 *     LEFT JOIN photo_id_statuses ON photo_id_statuses.id = volunteer_profiles.photo_id_status
 *     LEFT JOIN (
 *         SELECT
 *             array_agg(occupation) AS occupations
 *         FROM
 *             volunteer_occupations
 *         WHERE
 *             user_id = :userId!) AS occupations ON TRUE
 * WHERE
 *     users.id = :userId!
 * ```
 */
export const getVolunteerForPendingStatus = new PreparedQuery<IGetVolunteerForPendingStatusParams,IGetVolunteerForPendingStatusResult>(getVolunteerForPendingStatusIR);


/** 'UpdateVolunteerReferenceStatus' parameters type */
export interface IUpdateVolunteerReferenceStatusParams {
  referenceId: string;
  status: string;
}

/** 'UpdateVolunteerReferenceStatus' return type */
export interface IUpdateVolunteerReferenceStatusResult {
  /** not_pii: Primary key */
  ok: string;
}

/** 'UpdateVolunteerReferenceStatus' query type */
export interface IUpdateVolunteerReferenceStatusQuery {
  params: IUpdateVolunteerReferenceStatusParams;
  result: IUpdateVolunteerReferenceStatusResult;
}

const updateVolunteerReferenceStatusIR: any = {"usedParamSet":{"status":true,"referenceId":true},"params":[{"name":"status","required":true,"transform":{"type":"scalar"},"locs":[{"a":188,"b":195}]},{"name":"referenceId","required":true,"transform":{"type":"scalar"},"locs":[{"a":246,"b":258}]}],"statement":"UPDATE\n    volunteer_references\nSET\n    status_id = subquery.id,\n    updated_at = NOW()\nFROM (\n    SELECT\n        id\n    FROM\n        volunteer_reference_statuses\n    WHERE\n        name = :status!) AS subquery\nWHERE\n    volunteer_references.id = :referenceId!\nRETURNING\n    volunteer_references.id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_references
 * SET
 *     status_id = subquery.id,
 *     updated_at = NOW()
 * FROM (
 *     SELECT
 *         id
 *     FROM
 *         volunteer_reference_statuses
 *     WHERE
 *         name = :status!) AS subquery
 * WHERE
 *     volunteer_references.id = :referenceId!
 * RETURNING
 *     volunteer_references.id AS ok
 * ```
 */
export const updateVolunteerReferenceStatus = new PreparedQuery<IUpdateVolunteerReferenceStatusParams,IUpdateVolunteerReferenceStatusResult>(updateVolunteerReferenceStatusIR);


/** 'UpdateVolunteerApproved' parameters type */
export interface IUpdateVolunteerApprovedParams {
  approved: boolean;
  userId: string;
}

/** 'UpdateVolunteerApproved' return type */
export interface IUpdateVolunteerApprovedResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerApproved' query type */
export interface IUpdateVolunteerApprovedQuery {
  params: IUpdateVolunteerApprovedParams;
  result: IUpdateVolunteerApprovedResult;
}

const updateVolunteerApprovedIR: any = {"usedParamSet":{"approved":true,"userId":true},"params":[{"name":"approved","required":true,"transform":{"type":"scalar"},"locs":[{"a":49,"b":58}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":123,"b":130}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    approved = :approved!,\n    updated_at = NOW()\nWHERE\n    volunteer_profiles.user_id = :userId!\nRETURNING\n    volunteer_profiles.user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     approved = :approved!,
 *     updated_at = NOW()
 * WHERE
 *     volunteer_profiles.user_id = :userId!
 * RETURNING
 *     volunteer_profiles.user_id AS ok
 * ```
 */
export const updateVolunteerApproved = new PreparedQuery<IUpdateVolunteerApprovedParams,IUpdateVolunteerApprovedResult>(updateVolunteerApprovedIR);


/** 'UpdateVolunteerPending' parameters type */
export interface IUpdateVolunteerPendingParams {
  approved: boolean;
  status: string;
  userId: string;
}

/** 'UpdateVolunteerPending' return type */
export interface IUpdateVolunteerPendingResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerPending' query type */
export interface IUpdateVolunteerPendingQuery {
  params: IUpdateVolunteerPendingParams;
  result: IUpdateVolunteerPendingResult;
}

const updateVolunteerPendingIR: any = {"usedParamSet":{"approved":true,"status":true,"userId":true},"params":[{"name":"approved","required":true,"transform":{"type":"scalar"},"locs":[{"a":49,"b":58}]},{"name":"status","required":true,"transform":{"type":"scalar"},"locs":[{"a":208,"b":215}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":269,"b":276}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    approved = :approved!,\n    photo_id_status = subquery.id,\n    updated_at = NOW()\nFROM (\n    SELECT\n        id\n    FROM\n        photo_id_statuses\n    WHERE\n        name = :status!) AS subquery\nWHERE\n    volunteer_profiles.user_id = :userId!\nRETURNING\n    volunteer_profiles.user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     approved = :approved!,
 *     photo_id_status = subquery.id,
 *     updated_at = NOW()
 * FROM (
 *     SELECT
 *         id
 *     FROM
 *         photo_id_statuses
 *     WHERE
 *         name = :status!) AS subquery
 * WHERE
 *     volunteer_profiles.user_id = :userId!
 * RETURNING
 *     volunteer_profiles.user_id AS ok
 * ```
 */
export const updateVolunteerPending = new PreparedQuery<IUpdateVolunteerPendingParams,IUpdateVolunteerPendingResult>(updateVolunteerPendingIR);


/** 'UpdateVolunteerOnboarded' parameters type */
export interface IUpdateVolunteerOnboardedParams {
  userId: string;
}

/** 'UpdateVolunteerOnboarded' return type */
export interface IUpdateVolunteerOnboardedResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerOnboarded' query type */
export interface IUpdateVolunteerOnboardedQuery {
  params: IUpdateVolunteerOnboardedParams;
  result: IUpdateVolunteerOnboardedResult;
}

const updateVolunteerOnboardedIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":118,"b":125}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    onboarded = TRUE,\n    updated_at = NOW()\nWHERE\n    volunteer_profiles.user_id = :userId!\nRETURNING\n    volunteer_profiles.user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     onboarded = TRUE,
 *     updated_at = NOW()
 * WHERE
 *     volunteer_profiles.user_id = :userId!
 * RETURNING
 *     volunteer_profiles.user_id AS ok
 * ```
 */
export const updateVolunteerOnboarded = new PreparedQuery<IUpdateVolunteerOnboardedParams,IUpdateVolunteerOnboardedResult>(updateVolunteerOnboardedIR);


/** 'GetVolunteersForNiceToMeetYou' parameters type */
export interface IGetVolunteersForNiceToMeetYouParams {
  end: DateOrString;
  start: DateOrString;
}

/** 'GetVolunteersForNiceToMeetYou' return type */
export interface IGetVolunteersForNiceToMeetYouResult {
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteersForNiceToMeetYou' query type */
export interface IGetVolunteersForNiceToMeetYouQuery {
  params: IGetVolunteersForNiceToMeetYouParams;
  result: IGetVolunteersForNiceToMeetYouResult;
}

const getVolunteersForNiceToMeetYouIR: any = {"usedParamSet":{"start":true,"end":true},"params":[{"name":"start","required":true,"transform":{"type":"scalar"},"locs":[{"a":536,"b":542}]},{"name":"end","required":true,"transform":{"type":"scalar"},"locs":[{"a":571,"b":575}]}],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    phone,\n    email,\n    volunteer_partner_orgs.key AS volunteer_partner_org\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\nWHERE\n    users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE\n    AND users.created_at >= :start!\n    AND users.created_at < :end!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     phone,
 *     email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 * WHERE
 *     users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 *     AND users.created_at >= :start!
 *     AND users.created_at < :end!
 * ```
 */
export const getVolunteersForNiceToMeetYou = new PreparedQuery<IGetVolunteersForNiceToMeetYouParams,IGetVolunteersForNiceToMeetYouResult>(getVolunteersForNiceToMeetYouIR);


/** 'GetVolunteersForReadyToCoach' parameters type */
export type IGetVolunteersForReadyToCoachParams = void;

/** 'GetVolunteersForReadyToCoach' return type */
export interface IGetVolunteersForReadyToCoachResult {
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteersForReadyToCoach' query type */
export interface IGetVolunteersForReadyToCoachQuery {
  params: IGetVolunteersForReadyToCoachParams;
  result: IGetVolunteersForReadyToCoachResult;
}

const getVolunteersForReadyToCoachIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n    users.id,\n    first_name,\n    last_name,\n    phone,\n    email,\n    volunteer_partner_orgs.key AS volunteer_partner_org\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\n    LEFT JOIN user_product_flags ON user_product_flags.user_id = users.id\nWHERE\n    users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE\n    AND volunteer_profiles.onboarded IS TRUE\n    AND volunteer_profiles.approved IS TRUE\n    AND user_product_flags.sent_ready_to_coach_email IS FALSE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     first_name,
 *     last_name,
 *     phone,
 *     email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 *     LEFT JOIN user_product_flags ON user_product_flags.user_id = users.id
 * WHERE
 *     users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 *     AND volunteer_profiles.onboarded IS TRUE
 *     AND volunteer_profiles.approved IS TRUE
 *     AND user_product_flags.sent_ready_to_coach_email IS FALSE
 * ```
 */
export const getVolunteersForReadyToCoach = new PreparedQuery<IGetVolunteersForReadyToCoachParams,IGetVolunteersForReadyToCoachResult>(getVolunteersForReadyToCoachIR);


/** 'GetVolunteersForWaitingReferences' parameters type */
export interface IGetVolunteersForWaitingReferencesParams {
  end: DateOrString;
  start: DateOrString;
}

/** 'GetVolunteersForWaitingReferences' return type */
export interface IGetVolunteersForWaitingReferencesResult {
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteersForWaitingReferences' query type */
export interface IGetVolunteersForWaitingReferencesQuery {
  params: IGetVolunteersForWaitingReferencesParams;
  result: IGetVolunteersForWaitingReferencesResult;
}

const getVolunteersForWaitingReferencesIR: any = {"usedParamSet":{"start":true,"end":true},"params":[{"name":"start","required":true,"transform":{"type":"scalar"},"locs":[{"a":811,"b":817}]},{"name":"end","required":true,"transform":{"type":"scalar"},"locs":[{"a":858,"b":862}]}],"statement":"SELECT\n    users.id,\n    users.first_name,\n    users.last_name,\n    users.phone,\n    users.email,\n    volunteer_partner_orgs.key AS volunteer_partner_org\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\n    LEFT JOIN volunteer_references ON volunteer_references.user_id = users.id\n    LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id\nWHERE\n    users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE\n    AND volunteer_reference_statuses.name = 'sent'\n    AND volunteer_references.sent_at > :start!\n    AND volunteer_references.sent_at < :end!\nGROUP BY\n    users.id,\n    volunteer_partner_orgs.key"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     users.first_name,
 *     users.last_name,
 *     users.phone,
 *     users.email,
 *     volunteer_partner_orgs.key AS volunteer_partner_org
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 *     LEFT JOIN volunteer_references ON volunteer_references.user_id = users.id
 *     LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id
 * WHERE
 *     users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 *     AND volunteer_reference_statuses.name = 'sent'
 *     AND volunteer_references.sent_at > :start!
 *     AND volunteer_references.sent_at < :end!
 * GROUP BY
 *     users.id,
 *     volunteer_partner_orgs.key
 * ```
 */
export const getVolunteersForWaitingReferences = new PreparedQuery<IGetVolunteersForWaitingReferencesParams,IGetVolunteersForWaitingReferencesResult>(getVolunteersForWaitingReferencesIR);


/** 'AddVolunteerCertification' parameters type */
export interface IAddVolunteerCertificationParams {
  subject: string;
  userId: string;
}

/** 'AddVolunteerCertification' return type */
export interface IAddVolunteerCertificationResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'AddVolunteerCertification' query type */
export interface IAddVolunteerCertificationQuery {
  params: IAddVolunteerCertificationParams;
  result: IAddVolunteerCertificationResult;
}

const addVolunteerCertificationIR: any = {"usedParamSet":{"userId":true,"subject":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":96,"b":103}]},{"name":"subject","required":true,"transform":{"type":"scalar"},"locs":[{"a":312,"b":320}]}],"statement":"INSERT INTO users_certifications (user_id, certification_id, created_at, updated_at)\nSELECT\n    :userId!,\n    subquery.id,\n    NOW(),\n    NOW()\nFROM (\n    SELECT\n        certifications.id\n    FROM\n        certifications\n        JOIN quizzes ON quizzes.name = certifications.name\n    WHERE\n        quizzes.name = :subject!) AS subquery\nON CONFLICT (user_id,\n    certification_id)\n    DO NOTHING\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO users_certifications (user_id, certification_id, created_at, updated_at)
 * SELECT
 *     :userId!,
 *     subquery.id,
 *     NOW(),
 *     NOW()
 * FROM (
 *     SELECT
 *         certifications.id
 *     FROM
 *         certifications
 *         JOIN quizzes ON quizzes.name = certifications.name
 *     WHERE
 *         quizzes.name = :subject!) AS subquery
 * ON CONFLICT (user_id,
 *     certification_id)
 *     DO NOTHING
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const addVolunteerCertification = new PreparedQuery<IAddVolunteerCertificationParams,IAddVolunteerCertificationResult>(addVolunteerCertificationIR);


/** 'UpdateVolunteerQuiz' parameters type */
export interface IUpdateVolunteerQuizParams {
  passed: boolean;
  quiz: string;
  userId: string;
}

/** 'UpdateVolunteerQuiz' return type */
export interface IUpdateVolunteerQuizResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerQuiz' query type */
export interface IUpdateVolunteerQuizQuery {
  params: IUpdateVolunteerQuizParams;
  result: IUpdateVolunteerQuizResult;
}

const updateVolunteerQuizIR: any = {"usedParamSet":{"userId":true,"passed":true,"quiz":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":105,"b":112}]},{"name":"passed","required":true,"transform":{"type":"scalar"},"locs":[{"a":143,"b":150},{"a":396,"b":403}]},{"name":"quiz","required":true,"transform":{"type":"scalar"},"locs":[{"a":269,"b":274}]}],"statement":"INSERT INTO users_quizzes AS ins (user_id, quiz_id, attempts, passed, created_at, updated_at)\nSELECT\n    :userId!,\n    subquery.id,\n    1,\n    :passed!,\n    NOW(),\n    NOW()\nFROM (\n    SELECT\n        quizzes.id\n    FROM\n        quizzes\n    WHERE\n        quizzes.name = :quiz!) AS subquery\nON CONFLICT (user_id,\n    quiz_id)\n    DO UPDATE SET\n        attempts = ins.attempts + 1,\n        passed = :passed!,\n        updated_at = NOW()\n    RETURNING\n        user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO users_quizzes AS ins (user_id, quiz_id, attempts, passed, created_at, updated_at)
 * SELECT
 *     :userId!,
 *     subquery.id,
 *     1,
 *     :passed!,
 *     NOW(),
 *     NOW()
 * FROM (
 *     SELECT
 *         quizzes.id
 *     FROM
 *         quizzes
 *     WHERE
 *         quizzes.name = :quiz!) AS subquery
 * ON CONFLICT (user_id,
 *     quiz_id)
 *     DO UPDATE SET
 *         attempts = ins.attempts + 1,
 *         passed = :passed!,
 *         updated_at = NOW()
 *     RETURNING
 *         user_id AS ok
 * ```
 */
export const updateVolunteerQuiz = new PreparedQuery<IUpdateVolunteerQuizParams,IUpdateVolunteerQuizResult>(updateVolunteerQuizIR);


/** 'GetVolunteersToReview' parameters type */
export interface IGetVolunteersToReviewParams {
  limit: number;
  offset: number;
}

/** 'GetVolunteersToReview' return type */
export interface IGetVolunteersToReviewResult {
  /** not_pii */
  createdAt: Date;
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstname: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastname: string;
  /** pii: Last name */
  lastName: string;
  readyForReviewAt: Date | null;
}

/** 'GetVolunteersToReview' query type */
export interface IGetVolunteersToReviewQuery {
  params: IGetVolunteersToReviewParams;
  result: IGetVolunteersToReviewResult;
}

const getVolunteersToReviewIR: any = {"usedParamSet":{"limit":true,"offset":true},"params":[{"name":"limit","required":true,"transform":{"type":"scalar"},"locs":[{"a":1298,"b":1304}]},{"name":"offset","required":true,"transform":{"type":"scalar"},"locs":[{"a":1320,"b":1327}]}],"statement":"SELECT\n    users.id,\n    users.first_name AS first_name,\n    users.last_name AS last_name,\n    users.first_name AS firstname,\n    users.last_name AS lastname,\n    users.email,\n    users.created_at,\n    MAX(user_actions.created_at) AS ready_for_review_at\nFROM\n    users\n    JOIN volunteer_profiles ON users.id = volunteer_profiles.user_id\n    JOIN photo_id_statuses ON photo_id_statuses.id = volunteer_profiles.photo_id_status\n    JOIN volunteer_occupations ON volunteer_occupations.user_id = users.id -- user is only ready for review if they submitted background info\n    JOIN user_actions ON user_actions.user_id = users.id\nWHERE\n    volunteer_profiles.approved IS FALSE\n    AND NOT volunteer_profiles.country IS NULL\n    AND NOT volunteer_profiles.photo_id_s3_key IS NULL\n    AND users.ban_type IS NULL\n    AND photo_id_statuses.name = ANY ('{ \"submitted\", \"approved\" }')\n    AND user_actions.action = ANY ('{ \"ADDED PHOTO ID\", \"COMPLETED BACKGROUND INFO\" }')\n    AND (\n        SELECT\n            MAX(user_actions.created_at)\n        FROM\n            user_actions\n        WHERE\n            action = ANY ('{ \"ADDED PHOTO ID\", \"COMPLETED BACKGROUND INFO\" }')\n            AND user_id = users.id) > CURRENT_DATE - INTERVAL '3 MONTHS'\nGROUP BY\n    users.id\nORDER BY\n    ready_for_review_at ASC\nLIMIT (:limit!)::int OFFSET (:offset!)::int"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     users.first_name AS first_name,
 *     users.last_name AS last_name,
 *     users.first_name AS firstname,
 *     users.last_name AS lastname,
 *     users.email,
 *     users.created_at,
 *     MAX(user_actions.created_at) AS ready_for_review_at
 * FROM
 *     users
 *     JOIN volunteer_profiles ON users.id = volunteer_profiles.user_id
 *     JOIN photo_id_statuses ON photo_id_statuses.id = volunteer_profiles.photo_id_status
 *     JOIN volunteer_occupations ON volunteer_occupations.user_id = users.id -- user is only ready for review if they submitted background info
 *     JOIN user_actions ON user_actions.user_id = users.id
 * WHERE
 *     volunteer_profiles.approved IS FALSE
 *     AND NOT volunteer_profiles.country IS NULL
 *     AND NOT volunteer_profiles.photo_id_s3_key IS NULL
 *     AND users.ban_type IS NULL
 *     AND photo_id_statuses.name = ANY ('{ "submitted", "approved" }')
 *     AND user_actions.action = ANY ('{ "ADDED PHOTO ID", "COMPLETED BACKGROUND INFO" }')
 *     AND (
 *         SELECT
 *             MAX(user_actions.created_at)
 *         FROM
 *             user_actions
 *         WHERE
 *             action = ANY ('{ "ADDED PHOTO ID", "COMPLETED BACKGROUND INFO" }')
 *             AND user_id = users.id) > CURRENT_DATE - INTERVAL '3 MONTHS'
 * GROUP BY
 *     users.id
 * ORDER BY
 *     ready_for_review_at ASC
 * LIMIT (:limit!)::int OFFSET (:offset!)::int
 * ```
 */
export const getVolunteersToReview = new PreparedQuery<IGetVolunteersToReviewParams,IGetVolunteersToReviewResult>(getVolunteersToReviewIR);


/** 'GetReferencesToFollowup' parameters type */
export interface IGetReferencesToFollowupParams {
  end: DateOrString;
  start: DateOrString;
}

/** 'GetReferencesToFollowup' return type */
export interface IGetReferencesToFollowupResult {
  /** pii: User email address of the reference */
  referenceEmail: string;
  /** pii: First name of the reference */
  referenceFirstName: string;
  /** not_pii: Primary key */
  referenceId: string;
  /** pii: Last name of the reference */
  referenceLastName: string;
  /** pii: First name */
  volunteerFirstName: string;
  /** not_pii: Primary key */
  volunteerId: string;
  /** pii: Last name */
  volunteerLastName: string;
}

/** 'GetReferencesToFollowup' query type */
export interface IGetReferencesToFollowupQuery {
  params: IGetReferencesToFollowupParams;
  result: IGetReferencesToFollowupResult;
}

const getReferencesToFollowupIR: any = {"usedParamSet":{"start":true,"end":true},"params":[{"name":"start","required":true,"transform":{"type":"scalar"},"locs":[{"a":882,"b":888}]},{"name":"end","required":true,"transform":{"type":"scalar"},"locs":[{"a":929,"b":933}]}],"statement":"SELECT\n    users.id AS volunteer_id,\n    users.first_name AS volunteer_first_name,\n    users.last_name AS volunteer_last_name,\n    volunteer_references.id AS reference_id,\n    volunteer_references.first_name AS reference_first_name,\n    volunteer_references.last_name AS reference_last_name,\n    volunteer_references.email AS reference_email\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    JOIN volunteer_references ON volunteer_references.user_id = users.id\n    LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id\nWHERE\n    users.banned IS FALSE\n    AND users.ban_type IS DISTINCT FROM 'complete'\n    AND users.deactivated IS FALSE\n    AND users.deleted IS FALSE\n    AND users.test_user IS FALSE\n    AND volunteer_reference_statuses.name = 'sent'\n    AND volunteer_references.sent_at > :start!\n    AND volunteer_references.sent_at < :end!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id AS volunteer_id,
 *     users.first_name AS volunteer_first_name,
 *     users.last_name AS volunteer_last_name,
 *     volunteer_references.id AS reference_id,
 *     volunteer_references.first_name AS reference_first_name,
 *     volunteer_references.last_name AS reference_last_name,
 *     volunteer_references.email AS reference_email
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     JOIN volunteer_references ON volunteer_references.user_id = users.id
 *     LEFT JOIN volunteer_reference_statuses ON volunteer_reference_statuses.id = volunteer_references.status_id
 * WHERE
 *     users.banned IS FALSE
 *     AND users.ban_type IS DISTINCT FROM 'complete'
 *     AND users.deactivated IS FALSE
 *     AND users.deleted IS FALSE
 *     AND users.test_user IS FALSE
 *     AND volunteer_reference_statuses.name = 'sent'
 *     AND volunteer_references.sent_at > :start!
 *     AND volunteer_references.sent_at < :end!
 * ```
 */
export const getReferencesToFollowup = new PreparedQuery<IGetReferencesToFollowupParams,IGetReferencesToFollowupResult>(getReferencesToFollowupIR);


/** 'DeleteVolunteerOccupations' parameters type */
export interface IDeleteVolunteerOccupationsParams {
  userId: string;
}

/** 'DeleteVolunteerOccupations' return type */
export type IDeleteVolunteerOccupationsResult = void;

/** 'DeleteVolunteerOccupations' query type */
export interface IDeleteVolunteerOccupationsQuery {
  params: IDeleteVolunteerOccupationsParams;
  result: IDeleteVolunteerOccupationsResult;
}

const deleteVolunteerOccupationsIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":50,"b":57}]}],"statement":"DELETE FROM volunteer_occupations\nWHERE user_id = :userId!"};

/**
 * Query generated from SQL:
 * ```
 * DELETE FROM volunteer_occupations
 * WHERE user_id = :userId!
 * ```
 */
export const deleteVolunteerOccupations = new PreparedQuery<IDeleteVolunteerOccupationsParams,IDeleteVolunteerOccupationsResult>(deleteVolunteerOccupationsIR);


/** 'InsertVolunteerOccupations' parameters type */
export interface IInsertVolunteerOccupationsParams {
  occupations: stringArray;
  userId: string;
}

/** 'InsertVolunteerOccupations' return type */
export type IInsertVolunteerOccupationsResult = void;

/** 'InsertVolunteerOccupations' query type */
export interface IInsertVolunteerOccupationsQuery {
  params: IInsertVolunteerOccupationsParams;
  result: IInsertVolunteerOccupationsResult;
}

const insertVolunteerOccupationsIR: any = {"usedParamSet":{"userId":true,"occupations":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":67,"b":74}]},{"name":"occupations","required":true,"transform":{"type":"scalar"},"locs":[{"a":88,"b":100}]}],"statement":"INSERT INTO volunteer_occupations (user_id, occupation)\nSELECT\n    :userId!,\n    UNNEST(:occupations!::text[])\nON CONFLICT (user_id,\n    occupation)\n    DO NOTHING"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO volunteer_occupations (user_id, occupation)
 * SELECT
 *     :userId!,
 *     UNNEST(:occupations!::text[])
 * ON CONFLICT (user_id,
 *     occupation)
 *     DO NOTHING
 * ```
 */
export const insertVolunteerOccupations = new PreparedQuery<IInsertVolunteerOccupationsParams,IInsertVolunteerOccupationsResult>(insertVolunteerOccupationsIR);


/** 'UpdateVolunteerProfile' parameters type */
export interface IUpdateVolunteerProfileParams {
  city?: string | null | void;
  college?: string | null | void;
  company?: string | null | void;
  country?: string | null | void;
  experience?: Json | null | void;
  languages?: stringArray | null | void;
  linkedInUrl?: string | null | void;
  state?: string | null | void;
  userId: string;
}

/** 'UpdateVolunteerProfile' return type */
export interface IUpdateVolunteerProfileResult {
  /** not_pii: Foreign key to upchieve.users */
  id: string;
}

/** 'UpdateVolunteerProfile' query type */
export interface IUpdateVolunteerProfileQuery {
  params: IUpdateVolunteerProfileParams;
  result: IUpdateVolunteerProfileResult;
}

const updateVolunteerProfileIR: any = {"usedParamSet":{"experience":true,"company":true,"college":true,"linkedInUrl":true,"country":true,"state":true,"city":true,"languages":true,"userId":true},"params":[{"name":"experience","required":false,"transform":{"type":"scalar"},"locs":[{"a":60,"b":70}]},{"name":"company","required":false,"transform":{"type":"scalar"},"locs":[{"a":109,"b":116}]},{"name":"college","required":false,"transform":{"type":"scalar"},"locs":[{"a":152,"b":159}]},{"name":"linkedInUrl","required":false,"transform":{"type":"scalar"},"locs":[{"a":200,"b":211}]},{"name":"country","required":false,"transform":{"type":"scalar"},"locs":[{"a":252,"b":259}]},{"name":"state","required":false,"transform":{"type":"scalar"},"locs":[{"a":293,"b":298}]},{"name":"city","required":false,"transform":{"type":"scalar"},"locs":[{"a":329,"b":333}]},{"name":"languages","required":false,"transform":{"type":"scalar"},"locs":[{"a":368,"b":377}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":435,"b":442}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    experience = COALESCE(:experience, experience),\n    company = COALESCE(:company, company),\n    college = COALESCE(:college, college),\n    linkedin_url = COALESCE(:linkedInUrl, linkedin_url),\n    country = COALESCE(:country, country),\n    state = COALESCE(:state, state),\n    city = COALESCE(:city, city),\n    languages = COALESCE(:languages, languages),\n    updated_at = NOW()\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS id"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     experience = COALESCE(:experience, experience),
 *     company = COALESCE(:company, company),
 *     college = COALESCE(:college, college),
 *     linkedin_url = COALESCE(:linkedInUrl, linkedin_url),
 *     country = COALESCE(:country, country),
 *     state = COALESCE(:state, state),
 *     city = COALESCE(:city, city),
 *     languages = COALESCE(:languages, languages),
 *     updated_at = NOW()
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS id
 * ```
 */
export const updateVolunteerProfile = new PreparedQuery<IUpdateVolunteerProfileParams,IUpdateVolunteerProfileResult>(updateVolunteerProfileIR);


/** 'UpdateSsoUserBackgroundInfo' parameters type */
export interface IUpdateSsoUserBackgroundInfoParams {
  otherSignupSource?: string | null | void;
  phoneNumber?: string | null | void;
  signupSourceId?: number | null | void;
  userId: string;
}

/** 'UpdateSsoUserBackgroundInfo' return type */
export interface IUpdateSsoUserBackgroundInfoResult {
  /** not_pii: Primary key */
  id: string;
}

/** 'UpdateSsoUserBackgroundInfo' query type */
export interface IUpdateSsoUserBackgroundInfoQuery {
  params: IUpdateSsoUserBackgroundInfoParams;
  result: IUpdateSsoUserBackgroundInfoResult;
}

const updateSsoUserBackgroundInfoIR: any = {"usedParamSet":{"phoneNumber":true,"signupSourceId":true,"otherSignupSource":true,"userId":true},"params":[{"name":"phoneNumber","required":false,"transform":{"type":"scalar"},"locs":[{"a":42,"b":53}]},{"name":"signupSourceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":96,"b":110}]},{"name":"otherSignupSource","required":false,"transform":{"type":"scalar"},"locs":[{"a":167,"b":184}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":223,"b":230}]}],"statement":"UPDATE\n    users\nSET\n    phone = COALESCE(:phoneNumber, phone),\n    signup_source_id = COALESCE(:signupSourceId, signup_source_id),\n    other_signup_source = COALESCE(:otherSignupSource, other_signup_source)\nWHERE\n    id = :userId!\nRETURNING\n    id"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     users
 * SET
 *     phone = COALESCE(:phoneNumber, phone),
 *     signup_source_id = COALESCE(:signupSourceId, signup_source_id),
 *     other_signup_source = COALESCE(:otherSignupSource, other_signup_source)
 * WHERE
 *     id = :userId!
 * RETURNING
 *     id
 * ```
 */
export const updateSsoUserBackgroundInfo = new PreparedQuery<IUpdateSsoUserBackgroundInfoParams,IUpdateSsoUserBackgroundInfoResult>(updateSsoUserBackgroundInfoIR);


/** 'GetQuizzesPassedForDateRange' parameters type */
export interface IGetQuizzesPassedForDateRangeParams {
  end: DateOrString;
  start: DateOrString;
  userId: string;
}

/** 'GetQuizzesPassedForDateRange' return type */
export interface IGetQuizzesPassedForDateRangeResult {
  total: number | null;
}

/** 'GetQuizzesPassedForDateRange' query type */
export interface IGetQuizzesPassedForDateRangeQuery {
  params: IGetQuizzesPassedForDateRangeParams;
  result: IGetQuizzesPassedForDateRangeResult;
}

const getQuizzesPassedForDateRangeIR: any = {"usedParamSet":{"userId":true,"start":true,"end":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":77,"b":84}]},{"name":"start","required":true,"transform":{"type":"scalar"},"locs":[{"a":108,"b":114}]},{"name":"end","required":true,"transform":{"type":"scalar"},"locs":[{"a":138,"b":142}]}],"statement":"SELECT\n    COUNT(*)::int AS total\nFROM\n    users_quizzes\nWHERE\n    user_id = :userId!\n    AND updated_at >= :start!\n    AND updated_at <= :end!\n    AND passed IS TRUE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     COUNT(*)::int AS total
 * FROM
 *     users_quizzes
 * WHERE
 *     user_id = :userId!
 *     AND updated_at >= :start!
 *     AND updated_at <= :end!
 *     AND passed IS TRUE
 * ```
 */
export const getQuizzesPassedForDateRange = new PreparedQuery<IGetQuizzesPassedForDateRangeParams,IGetQuizzesPassedForDateRangeResult>(getQuizzesPassedForDateRangeIR);


/** 'UpdateVolunteerUserForAdmin' parameters type */
export interface IUpdateVolunteerUserForAdminParams {
  banType?: ban_types | null | void;
  email: string;
  firstName?: string | null | void;
  isDeactivated: boolean;
  isVerified: boolean;
  lastName?: string | null | void;
  userId: string;
}

/** 'UpdateVolunteerUserForAdmin' return type */
export interface IUpdateVolunteerUserForAdminResult {
  /** not_pii: Primary key */
  ok: string;
}

/** 'UpdateVolunteerUserForAdmin' query type */
export interface IUpdateVolunteerUserForAdminQuery {
  params: IUpdateVolunteerUserForAdminParams;
  result: IUpdateVolunteerUserForAdminResult;
}

const updateVolunteerUserForAdminIR: any = {"usedParamSet":{"firstName":true,"lastName":true,"email":true,"isVerified":true,"banType":true,"isDeactivated":true,"userId":true},"params":[{"name":"firstName","required":false,"transform":{"type":"scalar"},"locs":[{"a":47,"b":56}]},{"name":"lastName","required":false,"transform":{"type":"scalar"},"locs":[{"a":97,"b":105}]},{"name":"email","required":true,"transform":{"type":"scalar"},"locs":[{"a":132,"b":138}]},{"name":"isVerified","required":true,"transform":{"type":"scalar"},"locs":[{"a":156,"b":167}]},{"name":"banType","required":false,"transform":{"type":"scalar"},"locs":[{"a":185,"b":192}]},{"name":"isDeactivated","required":true,"transform":{"type":"scalar"},"locs":[{"a":213,"b":227}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":250,"b":257}]}],"statement":"UPDATE\n    users\nSET\n    first_name = COALESCE(:firstName, first_name),\n    last_name = COALESCE(:lastName, last_name),\n    email = :email!,\n    verified = :isVerified!,\n    ban_type = :banType,\n    deactivated = :isDeactivated!\nWHERE\n    users.id = :userId!\nRETURNING\n    id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     users
 * SET
 *     first_name = COALESCE(:firstName, first_name),
 *     last_name = COALESCE(:lastName, last_name),
 *     email = :email!,
 *     verified = :isVerified!,
 *     ban_type = :banType,
 *     deactivated = :isDeactivated!
 * WHERE
 *     users.id = :userId!
 * RETURNING
 *     id AS ok
 * ```
 */
export const updateVolunteerUserForAdmin = new PreparedQuery<IUpdateVolunteerUserForAdminParams,IUpdateVolunteerUserForAdminResult>(updateVolunteerUserForAdminIR);


/** 'UpdateVolunteerProfilesForAdmin' parameters type */
export interface IUpdateVolunteerProfilesForAdminParams {
  approved?: boolean | null | void;
  partnerOrgId?: string | null | void;
  userId: string;
}

/** 'UpdateVolunteerProfilesForAdmin' return type */
export interface IUpdateVolunteerProfilesForAdminResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerProfilesForAdmin' query type */
export interface IUpdateVolunteerProfilesForAdminQuery {
  params: IUpdateVolunteerProfilesForAdminParams;
  result: IUpdateVolunteerProfilesForAdminResult;
}

const updateVolunteerProfilesForAdminIR: any = {"usedParamSet":{"partnerOrgId":true,"approved":true,"userId":true},"params":[{"name":"partnerOrgId","required":false,"transform":{"type":"scalar"},"locs":[{"a":65,"b":77}]},{"name":"approved","required":false,"transform":{"type":"scalar"},"locs":[{"a":104,"b":112}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":145,"b":152}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    volunteer_partner_org_id = :partnerOrgId,\n    approved = COALESCE(:approved, approved)\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     volunteer_partner_org_id = :partnerOrgId,
 *     approved = COALESCE(:approved, approved)
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteerProfilesForAdmin = new PreparedQuery<IUpdateVolunteerProfilesForAdminParams,IUpdateVolunteerProfilesForAdminResult>(updateVolunteerProfilesForAdminIR);


/** 'CreateVolunteerUser' parameters type */
export interface ICreateVolunteerUserParams {
  email: string;
  firstName: string;
  lastName: string;
  otherSignupSource?: string | null | void;
  password: string;
  phone: string;
  referralCode: string;
  signupSourceId?: number | null | void;
  smsConsent: boolean;
  userId: string;
}

/** 'CreateVolunteerUser' return type */
export interface ICreateVolunteerUserResult {
  /** not_pii: Whether the user has been banned */
  banned: boolean;
  /** not_pii: Type of ban (shadow, complete, live_media) */
  banType: ban_types | null;
  /** not_pii */
  createdAt: Date;
  /** not_pii: Whether the user account has been deactivated */
  deactivated: boolean;
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  /** pii: Last name */
  lastName: string;
  /** pii: Phone number */
  phone: string | null;
  /** not_pii: Whether the user has consented to receive SMS messages */
  smsConsent: boolean;
  /** not_pii: Whether the account is a test or internal account */
  testUser: boolean;
}

/** 'CreateVolunteerUser' query type */
export interface ICreateVolunteerUserQuery {
  params: ICreateVolunteerUserParams;
  result: ICreateVolunteerUserResult;
}

const createVolunteerUserIR: any = {"usedParamSet":{"userId":true,"email":true,"phone":true,"smsConsent":true,"firstName":true,"lastName":true,"password":true,"referralCode":true,"signupSourceId":true,"otherSignupSource":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":201,"b":208}]},{"name":"email","required":true,"transform":{"type":"scalar"},"locs":[{"a":211,"b":217}]},{"name":"phone","required":true,"transform":{"type":"scalar"},"locs":[{"a":220,"b":226}]},{"name":"smsConsent","required":true,"transform":{"type":"scalar"},"locs":[{"a":229,"b":240}]},{"name":"firstName","required":true,"transform":{"type":"scalar"},"locs":[{"a":243,"b":253}]},{"name":"lastName","required":true,"transform":{"type":"scalar"},"locs":[{"a":256,"b":265}]},{"name":"password","required":true,"transform":{"type":"scalar"},"locs":[{"a":268,"b":277}]},{"name":"referralCode","required":true,"transform":{"type":"scalar"},"locs":[{"a":287,"b":300}]},{"name":"signupSourceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":303,"b":317}]},{"name":"otherSignupSource","required":false,"transform":{"type":"scalar"},"locs":[{"a":320,"b":337}]}],"statement":"INSERT INTO users (id, email, phone, sms_consent, first_name, last_name, PASSWORD, verified, referral_code, signup_source_id, other_signup_source, last_activity_at, created_at, updated_at)\n    VALUES (:userId!, :email!, :phone!, :smsConsent!, :firstName!, :lastName!, :password!, FALSE, :referralCode!, :signupSourceId, :otherSignupSource, NOW(), NOW(), NOW())\nON CONFLICT (email)\n    DO NOTHING\nRETURNING\n    id, email, first_name, last_name, phone, sms_consent, banned, ban_type, test_user, deactivated, created_at"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO users (id, email, phone, sms_consent, first_name, last_name, PASSWORD, verified, referral_code, signup_source_id, other_signup_source, last_activity_at, created_at, updated_at)
 *     VALUES (:userId!, :email!, :phone!, :smsConsent!, :firstName!, :lastName!, :password!, FALSE, :referralCode!, :signupSourceId, :otherSignupSource, NOW(), NOW(), NOW())
 * ON CONFLICT (email)
 *     DO NOTHING
 * RETURNING
 *     id, email, first_name, last_name, phone, sms_consent, banned, ban_type, test_user, deactivated, created_at
 * ```
 */
export const createVolunteerUser = new PreparedQuery<ICreateVolunteerUserParams,ICreateVolunteerUserResult>(createVolunteerUserIR);


/** 'CreateUserVolunteerPartnerOrgInstance' parameters type */
export interface ICreateUserVolunteerPartnerOrgInstanceParams {
  userId: string;
  vpoName: string;
}

/** 'CreateUserVolunteerPartnerOrgInstance' return type */
export interface ICreateUserVolunteerPartnerOrgInstanceResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string | null;
}

/** 'CreateUserVolunteerPartnerOrgInstance' query type */
export interface ICreateUserVolunteerPartnerOrgInstanceQuery {
  params: ICreateUserVolunteerPartnerOrgInstanceParams;
  result: ICreateUserVolunteerPartnerOrgInstanceResult;
}

const createUserVolunteerPartnerOrgInstanceIR: any = {"usedParamSet":{"userId":true,"vpoName":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":122,"b":129}]},{"name":"vpoName","required":true,"transform":{"type":"scalar"},"locs":[{"a":222,"b":230}]}],"statement":"INSERT INTO users_volunteer_partner_orgs_instances (user_id, volunteer_partner_org_id, created_at, updated_at)\nSELECT\n    :userId!,\n    vpo.id,\n    NOW(),\n    NOW()\nFROM\n    volunteer_partner_orgs vpo\nWHERE\n    vpo.name = :vpoName!\nLIMIT 1\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO users_volunteer_partner_orgs_instances (user_id, volunteer_partner_org_id, created_at, updated_at)
 * SELECT
 *     :userId!,
 *     vpo.id,
 *     NOW(),
 *     NOW()
 * FROM
 *     volunteer_partner_orgs vpo
 * WHERE
 *     vpo.name = :vpoName!
 * LIMIT 1
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const createUserVolunteerPartnerOrgInstance = new PreparedQuery<ICreateUserVolunteerPartnerOrgInstanceParams,ICreateUserVolunteerPartnerOrgInstanceResult>(createUserVolunteerPartnerOrgInstanceIR);


/** 'CreateVolunteerProfile' parameters type */
export interface ICreateVolunteerProfileParams {
  partnerOrgId?: string | null | void;
  timezone?: string | null | void;
  userId: string;
}

/** 'CreateVolunteerProfile' return type */
export interface ICreateVolunteerProfileResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'CreateVolunteerProfile' query type */
export interface ICreateVolunteerProfileQuery {
  params: ICreateVolunteerProfileParams;
  result: ICreateVolunteerProfileResult;
}

const createVolunteerProfileIR: any = {"usedParamSet":{"userId":true,"partnerOrgId":true,"timezone":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":123,"b":130}]},{"name":"partnerOrgId","required":false,"transform":{"type":"scalar"},"locs":[{"a":140,"b":152}]},{"name":"timezone","required":false,"transform":{"type":"scalar"},"locs":[{"a":155,"b":163}]}],"statement":"INSERT INTO volunteer_profiles (user_id, approved, volunteer_partner_org_id, timezone, created_at, updated_at)\n    VALUES (:userId!, FALSE, :partnerOrgId, :timezone, NOW(), NOW())\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO volunteer_profiles (user_id, approved, volunteer_partner_org_id, timezone, created_at, updated_at)
 *     VALUES (:userId!, FALSE, :partnerOrgId, :timezone, NOW(), NOW())
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const createVolunteerProfile = new PreparedQuery<ICreateVolunteerProfileParams,ICreateVolunteerProfileResult>(createVolunteerProfileIR);


/** 'GetQuizzesForVolunteers' parameters type */
export interface IGetQuizzesForVolunteersParams {
  userIds: stringArray;
}

/** 'GetQuizzesForVolunteers' return type */
export interface IGetQuizzesForVolunteersResult {
  /** not_pii: Whether this quiz is currently available to volunteers */
  active: boolean;
  /** not_pii */
  lastAttemptedAt: Date;
  /** not_pii: Human-readable name */
  name: string;
  /** not_pii: Whether the user has passed the quiz */
  passed: boolean;
  /** not_pii: Number of quiz attempts by the user */
  tries: number;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetQuizzesForVolunteers' query type */
export interface IGetQuizzesForVolunteersQuery {
  params: IGetQuizzesForVolunteersParams;
  result: IGetQuizzesForVolunteersResult;
}

const getQuizzesForVolunteersIR: any = {"usedParamSet":{"userIds":true},"params":[{"name":"userIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":246,"b":254}]}],"statement":"SELECT\n    user_id,\n    attempts AS tries,\n    users_quizzes.updated_at AS last_attempted_at,\n    passed,\n    quizzes.name,\n    quizzes.active\nFROM\n    users_quizzes\n    JOIN quizzes ON users_quizzes.quiz_id = quizzes.id\nWHERE\n    user_id = ANY (:userIds!)"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     user_id,
 *     attempts AS tries,
 *     users_quizzes.updated_at AS last_attempted_at,
 *     passed,
 *     quizzes.name,
 *     quizzes.active
 * FROM
 *     users_quizzes
 *     JOIN quizzes ON users_quizzes.quiz_id = quizzes.id
 * WHERE
 *     user_id = ANY (:userIds!)
 * ```
 */
export const getQuizzesForVolunteers = new PreparedQuery<IGetQuizzesForVolunteersParams,IGetQuizzesForVolunteersResult>(getQuizzesForVolunteersIR);


/** 'GetCertificationsForVolunteer' parameters type */
export interface IGetCertificationsForVolunteerParams {
  userIds: stringArray;
}

/** 'GetCertificationsForVolunteer' return type */
export interface IGetCertificationsForVolunteerResult {
  /** not_pii: Whether this certification is currently offered */
  active: boolean;
  /** not_pii */
  lastAttemptedAt: Date;
  /** not_pii: Human-readable name of the certification */
  name: string;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetCertificationsForVolunteer' query type */
export interface IGetCertificationsForVolunteerQuery {
  params: IGetCertificationsForVolunteerParams;
  result: IGetCertificationsForVolunteerResult;
}

const getCertificationsForVolunteerIR: any = {"usedParamSet":{"userIds":true},"params":[{"name":"userIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":269,"b":277}]}],"statement":"SELECT\n    user_id,\n    users_certifications.updated_at AS last_attempted_at,\n    certifications.name,\n    certifications.active\nFROM\n    users_certifications\n    JOIN certifications ON users_certifications.certification_id = certifications.id\nWHERE\n    user_id = ANY (:userIds!)"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     user_id,
 *     users_certifications.updated_at AS last_attempted_at,
 *     certifications.name,
 *     certifications.active
 * FROM
 *     users_certifications
 *     JOIN certifications ON users_certifications.certification_id = certifications.id
 * WHERE
 *     user_id = ANY (:userIds!)
 * ```
 */
export const getCertificationsForVolunteer = new PreparedQuery<IGetCertificationsForVolunteerParams,IGetCertificationsForVolunteerResult>(getCertificationsForVolunteerIR);


/** 'GetActiveQuizzesForVolunteers' parameters type */
export interface IGetActiveQuizzesForVolunteersParams {
  userIds: stringArray;
}

/** 'GetActiveQuizzesForVolunteers' return type */
export interface IGetActiveQuizzesForVolunteersResult {
  /** not_pii */
  lastAttemptedAt: Date;
  /** not_pii: Human-readable name */
  name: string;
  /** not_pii: Whether the user has passed the quiz */
  passed: boolean;
  /** not_pii: Number of quiz attempts by the user */
  tries: number;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetActiveQuizzesForVolunteers' query type */
export interface IGetActiveQuizzesForVolunteersQuery {
  params: IGetActiveQuizzesForVolunteersParams;
  result: IGetActiveQuizzesForVolunteersResult;
}

const getActiveQuizzesForVolunteersIR: any = {"usedParamSet":{"userIds":true},"params":[{"name":"userIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":226,"b":234}]}],"statement":"SELECT\n    user_id,\n    attempts AS tries,\n    users_quizzes.updated_at AS last_attempted_at,\n    passed,\n    quizzes.name\nFROM\n    users_quizzes\n    JOIN quizzes ON users_quizzes.quiz_id = quizzes.id\nWHERE\n    user_id = ANY (:userIds!)\n    AND quizzes.active IS TRUE"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     user_id,
 *     attempts AS tries,
 *     users_quizzes.updated_at AS last_attempted_at,
 *     passed,
 *     quizzes.name
 * FROM
 *     users_quizzes
 *     JOIN quizzes ON users_quizzes.quiz_id = quizzes.id
 * WHERE
 *     user_id = ANY (:userIds!)
 *     AND quizzes.active IS TRUE
 * ```
 */
export const getActiveQuizzesForVolunteers = new PreparedQuery<IGetActiveQuizzesForVolunteersParams,IGetActiveQuizzesForVolunteersResult>(getActiveQuizzesForVolunteersIR);


/** 'GetSubjectsForVolunteer' parameters type */
export interface IGetSubjectsForVolunteerParams {
  userId: string;
}

/** 'GetSubjectsForVolunteer' return type */
export interface IGetSubjectsForVolunteerResult {
  /** not_pii: Human-readable name */
  subject: string;
}

/** 'GetSubjectsForVolunteer' query type */
export interface IGetSubjectsForVolunteerQuery {
  params: IGetSubjectsForVolunteerParams;
  result: IGetSubjectsForVolunteerResult;
}

const getSubjectsForVolunteerIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":708,"b":715}]}],"statement":"WITH subject_cert_total AS (\n    SELECT\n        subjects.name,\n        COUNT(*)::int AS total\n    FROM\n        certification_subject_unlocks\n        JOIN subjects ON subjects.id = certification_subject_unlocks.subject_id\n    GROUP BY\n        subjects.name\n)\nSELECT\n    subjects_unlocked.subject\nFROM (\n    SELECT\n        subjects.name AS subject,\n        COUNT(*)::int AS earned_certs,\n        subject_cert_total.total\n    FROM\n        users_certifications\n        JOIN certification_subject_unlocks USING (certification_id)\n        JOIN subjects ON certification_subject_unlocks.subject_id = subjects.id\n        JOIN subject_cert_total ON subject_cert_total.name = subjects.name\n    WHERE\n        user_id = :userId!\n    GROUP BY\n        subjects.name, subject_cert_total.total\n    HAVING\n        COUNT(*)::int >= subject_cert_total.total) AS subjects_unlocked"};

/**
 * Query generated from SQL:
 * ```
 * WITH subject_cert_total AS (
 *     SELECT
 *         subjects.name,
 *         COUNT(*)::int AS total
 *     FROM
 *         certification_subject_unlocks
 *         JOIN subjects ON subjects.id = certification_subject_unlocks.subject_id
 *     GROUP BY
 *         subjects.name
 * )
 * SELECT
 *     subjects_unlocked.subject
 * FROM (
 *     SELECT
 *         subjects.name AS subject,
 *         COUNT(*)::int AS earned_certs,
 *         subject_cert_total.total
 *     FROM
 *         users_certifications
 *         JOIN certification_subject_unlocks USING (certification_id)
 *         JOIN subjects ON certification_subject_unlocks.subject_id = subjects.id
 *         JOIN subject_cert_total ON subject_cert_total.name = subjects.name
 *     WHERE
 *         user_id = :userId!
 *     GROUP BY
 *         subjects.name, subject_cert_total.total
 *     HAVING
 *         COUNT(*)::int >= subject_cert_total.total) AS subjects_unlocked
 * ```
 */
export const getSubjectsForVolunteer = new PreparedQuery<IGetSubjectsForVolunteerParams,IGetSubjectsForVolunteerResult>(getSubjectsForVolunteerIR);


/** 'GetVolunteerForScheduleUpdate' parameters type */
export interface IGetVolunteerForScheduleUpdateParams {
  userId: string;
}

/** 'GetVolunteerForScheduleUpdate' return type */
export interface IGetVolunteerForScheduleUpdateResult {
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Whether the volunteer has completed all onboarding steps */
  onboarded: boolean;
  passedRequiredTraining: boolean | null;
  subjects: stringArray | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrg: string;
}

/** 'GetVolunteerForScheduleUpdate' query type */
export interface IGetVolunteerForScheduleUpdateQuery {
  params: IGetVolunteerForScheduleUpdateParams;
  result: IGetVolunteerForScheduleUpdateResult;
}

const getVolunteerForScheduleUpdateIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":1334,"b":1341}]}],"statement":"SELECT\n    users.id,\n    volunteer_partner_orgs.key AS volunteer_partner_org,\n    volunteer_profiles.onboarded,\n    subjects_unlocked.subjects,\n    COALESCE(training_quizzes.passed, FALSE) AS passed_required_training\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\n    LEFT JOIN LATERAL (\n        SELECT\n            array_agg(sub_unlocked.subject) AS subjects\n        FROM (\n            SELECT\n                user_id,\n                subjects.name AS subject\n            FROM\n                users_certifications\n                JOIN certification_subject_unlocks USING (certification_id)\n                JOIN subjects ON certification_subject_unlocks.subject_id = subjects.id\n            WHERE\n                users_certifications.user_id = users.id\n            GROUP BY\n                user_id, subjects.name) AS sub_unlocked) AS subjects_unlocked ON TRUE\n    LEFT JOIN (\n        SELECT\n            passed,\n            user_id\n        FROM\n            users_quizzes\n            JOIN quizzes ON users_quizzes.quiz_id = quizzes.id\n        WHERE\n            quizzes.name = 'upchieve101') AS training_quizzes ON training_quizzes.user_id = volunteer_profiles.user_id\nWHERE\n    users.id = :userId!\nLIMIT 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id,
 *     volunteer_partner_orgs.key AS volunteer_partner_org,
 *     volunteer_profiles.onboarded,
 *     subjects_unlocked.subjects,
 *     COALESCE(training_quizzes.passed, FALSE) AS passed_required_training
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 *     LEFT JOIN LATERAL (
 *         SELECT
 *             array_agg(sub_unlocked.subject) AS subjects
 *         FROM (
 *             SELECT
 *                 user_id,
 *                 subjects.name AS subject
 *             FROM
 *                 users_certifications
 *                 JOIN certification_subject_unlocks USING (certification_id)
 *                 JOIN subjects ON certification_subject_unlocks.subject_id = subjects.id
 *             WHERE
 *                 users_certifications.user_id = users.id
 *             GROUP BY
 *                 user_id, subjects.name) AS sub_unlocked) AS subjects_unlocked ON TRUE
 *     LEFT JOIN (
 *         SELECT
 *             passed,
 *             user_id
 *         FROM
 *             users_quizzes
 *             JOIN quizzes ON users_quizzes.quiz_id = quizzes.id
 *         WHERE
 *             quizzes.name = 'upchieve101') AS training_quizzes ON training_quizzes.user_id = volunteer_profiles.user_id
 * WHERE
 *     users.id = :userId!
 * LIMIT 1
 * ```
 */
export const getVolunteerForScheduleUpdate = new PreparedQuery<IGetVolunteerForScheduleUpdateParams,IGetVolunteerForScheduleUpdateResult>(getVolunteerForScheduleUpdateIR);


/** 'GetUniqueStudentsHelpedForAnalyticsReportSummary' parameters type */
export interface IGetUniqueStudentsHelpedForAnalyticsReportSummaryParams {
  end: DateOrString;
  start: DateOrString;
  studentPartnerOrgIds: stringArray;
  studentSchoolIds: stringArray;
  volunteerPartnerOrg: string;
}

/** 'GetUniqueStudentsHelpedForAnalyticsReportSummary' return type */
export interface IGetUniqueStudentsHelpedForAnalyticsReportSummaryResult {
  totalUniquePartnerStudentsHelped: number | null;
  totalUniquePartnerStudentsHelpedWithinRange: number | null;
  totalUniqueStudentsHelped: number | null;
  totalUniqueStudentsHelpedWithinRange: number | null;
}

/** 'GetUniqueStudentsHelpedForAnalyticsReportSummary' query type */
export interface IGetUniqueStudentsHelpedForAnalyticsReportSummaryQuery {
  params: IGetUniqueStudentsHelpedForAnalyticsReportSummaryParams;
  result: IGetUniqueStudentsHelpedForAnalyticsReportSummaryResult;
}

const getUniqueStudentsHelpedForAnalyticsReportSummaryIR: any = {"usedParamSet":{"start":true,"end":true,"studentPartnerOrgIds":true,"studentSchoolIds":true,"volunteerPartnerOrg":true},"params":[{"name":"start","required":true,"transform":{"type":"scalar"},"locs":[{"a":159,"b":165},{"a":756,"b":762}]},{"name":"end","required":true,"transform":{"type":"scalar"},"locs":[{"a":210,"b":214},{"a":807,"b":811}]},{"name":"studentPartnerOrgIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":452,"b":473},{"a":881,"b":902}]},{"name":"studentSchoolIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":529,"b":546},{"a":962,"b":979}]},{"name":"volunteerPartnerOrg","required":true,"transform":{"type":"scalar"},"locs":[{"a":1478,"b":1498}]}],"statement":"SELECT\n    COALESCE(COUNT(DISTINCT sessions.student_id), 0)::int AS total_unique_students_helped,\n    COALESCE(COUNT(DISTINCT CASE WHEN sessions.created_at >= :start!\n                AND sessions.created_at <= :end! THEN\n                sessions.student_id\n            ELSE\n                NULL\n            END), 0)::int AS total_unique_students_helped_within_range,\n    COALESCE(COUNT(DISTINCT CASE WHEN student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)\n                OR student_profiles.school_id = ANY (:studentSchoolIds!) THEN\n                sessions.student_id\n            ELSE\n                NULL\n            END), 0)::int AS total_unique_partner_students_helped,\n    COALESCE(COUNT(DISTINCT CASE WHEN sessions.created_at >= :start!\n                AND sessions.created_at <= :end!\n                AND (student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)\n                    OR student_profiles.school_id = ANY (:studentSchoolIds!)) THEN\n                sessions.student_id\n            ELSE\n                NULL\n            END), 0)::int AS total_unique_partner_students_helped_within_range\nFROM\n    volunteer_partner_orgs\n    LEFT JOIN volunteer_profiles ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id\n    LEFT JOIN sessions ON volunteer_profiles.user_id = sessions.volunteer_id\n    LEFT JOIN student_profiles ON sessions.student_id = student_profiles.user_id\nWHERE\n    volunteer_partner_orgs.key = :volunteerPartnerOrg!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     COALESCE(COUNT(DISTINCT sessions.student_id), 0)::int AS total_unique_students_helped,
 *     COALESCE(COUNT(DISTINCT CASE WHEN sessions.created_at >= :start!
 *                 AND sessions.created_at <= :end! THEN
 *                 sessions.student_id
 *             ELSE
 *                 NULL
 *             END), 0)::int AS total_unique_students_helped_within_range,
 *     COALESCE(COUNT(DISTINCT CASE WHEN student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)
 *                 OR student_profiles.school_id = ANY (:studentSchoolIds!) THEN
 *                 sessions.student_id
 *             ELSE
 *                 NULL
 *             END), 0)::int AS total_unique_partner_students_helped,
 *     COALESCE(COUNT(DISTINCT CASE WHEN sessions.created_at >= :start!
 *                 AND sessions.created_at <= :end!
 *                 AND (student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)
 *                     OR student_profiles.school_id = ANY (:studentSchoolIds!)) THEN
 *                 sessions.student_id
 *             ELSE
 *                 NULL
 *             END), 0)::int AS total_unique_partner_students_helped_within_range
 * FROM
 *     volunteer_partner_orgs
 *     LEFT JOIN volunteer_profiles ON volunteer_partner_orgs.id = volunteer_profiles.volunteer_partner_org_id
 *     LEFT JOIN sessions ON volunteer_profiles.user_id = sessions.volunteer_id
 *     LEFT JOIN student_profiles ON sessions.student_id = student_profiles.user_id
 * WHERE
 *     volunteer_partner_orgs.key = :volunteerPartnerOrg!
 * ```
 */
export const getUniqueStudentsHelpedForAnalyticsReportSummary = new PreparedQuery<IGetUniqueStudentsHelpedForAnalyticsReportSummaryParams,IGetUniqueStudentsHelpedForAnalyticsReportSummaryResult>(getUniqueStudentsHelpedForAnalyticsReportSummaryIR);


/** 'GetVolunteersForAnalyticsReport' parameters type */
export interface IGetVolunteersForAnalyticsReportParams {
  cursor?: string | null | void;
  end: DateOrString;
  pageSize: number;
  start: DateOrString;
  studentPartnerOrgIds: stringArray;
  studentSchoolIds: stringArray;
  volunteerPartnerOrg: string;
}

/** 'GetVolunteersForAnalyticsReport' return type */
export interface IGetVolunteersForAnalyticsReportResult {
  availabilityLastModifiedAt: Date | null;
  /** not_pii */
  createdAt: Date;
  /** not_pii */
  dateOnboarded: Date;
  /** pii: User email address */
  email: string;
  /** pii: First name */
  firstName: string;
  /** not_pii: Whether the volunteer has completed all onboarding steps */
  isOnboarded: boolean;
  /** pii: Last name */
  lastName: string;
  /** pii: US state abbreviation */
  state: string | null;
  totalNotifications: number | null;
  totalNotificationsWithinRange: number | null;
  totalPartnerSessions: number | null;
  totalPartnerSessionsWithinRange: number | null;
  totalPartnerTimeTutored: string | null;
  totalPartnerTimeTutoredWithinRange: string | null;
  totalQuizzesPassed: number | null;
  totalSessions: number | null;
  totalSessionsWithinRange: number | null;
  totalUniquePartnerStudentsHelped: number | null;
  totalUniquePartnerStudentsHelpedWithinRange: number | null;
  totalUniqueStudentsHelped: number | null;
  totalUniqueStudentsHelpedWithinRange: number | null;
  /** not_pii: Primary key */
  userId: string;
}

/** 'GetVolunteersForAnalyticsReport' query type */
export interface IGetVolunteersForAnalyticsReportQuery {
  params: IGetVolunteersForAnalyticsReportParams;
  result: IGetVolunteersForAnalyticsReportResult;
}

const getVolunteersForAnalyticsReportIR: any = {"usedParamSet":{"start":true,"end":true,"studentPartnerOrgIds":true,"studentSchoolIds":true,"volunteerPartnerOrg":true,"cursor":true,"pageSize":true},"params":[{"name":"start","required":true,"transform":{"type":"scalar"},"locs":[{"a":2748,"b":2754},{"a":3366,"b":3372},{"a":3842,"b":3848},{"a":4411,"b":4417},{"a":5193,"b":5199},{"a":5926,"b":5932}]},{"name":"end","required":true,"transform":{"type":"scalar"},"locs":[{"a":2803,"b":2807},{"a":3421,"b":3425},{"a":3897,"b":3901},{"a":4466,"b":4470},{"a":5248,"b":5252},{"a":5969,"b":5973}]},{"name":"studentPartnerOrgIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":3047,"b":3068},{"a":3499,"b":3520},{"a":4121,"b":4142},{"a":4544,"b":4565},{"a":4876,"b":4897},{"a":5326,"b":5347}]},{"name":"studentSchoolIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":3128,"b":3145},{"a":3584,"b":3601},{"a":4202,"b":4219},{"a":4629,"b":4646},{"a":4957,"b":4974},{"a":5411,"b":5428}]},{"name":"volunteerPartnerOrg","required":true,"transform":{"type":"scalar"},"locs":[{"a":6272,"b":6292}]},{"name":"cursor","required":false,"transform":{"type":"scalar"},"locs":[{"a":6303,"b":6309},{"a":6348,"b":6354}]},{"name":"pageSize","required":true,"transform":{"type":"scalar"},"locs":[{"a":6397,"b":6406}]}],"statement":"SELECT\n    users.id AS user_id,\n    users.first_name AS first_name,\n    users.last_name AS last_name,\n    users.email AS email,\n    users.created_at AS created_at,\n    volunteer_profiles.state AS state,\n    volunteer_profiles.onboarded AS is_onboarded,\n    user_actions.created_at AS date_onboarded,\n    COALESCE(users_quizzes.total, 0) AS total_quizzes_passed,\n    availabilities.updated_at AS availability_last_modified_at,\n    COALESCE(sessions_stats.total_unique_students_helped, 0) AS total_unique_students_helped,\n    COALESCE(sessions_stats.total_unique_students_helped_within_range, 0) AS total_unique_students_helped_within_range,\n    COALESCE(sessions_stats.total_unique_partner_students_helped, 0) AS total_unique_partner_students_helped,\n    COALESCE(sessions_stats.total_unique_partner_students_helped_within_range, 0) AS total_unique_partner_students_helped_within_range,\n    COALESCE(sessions_stats.total_sessions, 0) AS total_sessions,\n    COALESCE(sessions_stats.total_sessions_within_range, 0) AS total_sessions_within_range,\n    COALESCE(sessions_stats.total_partner_sessions, 0) AS total_partner_sessions,\n    COALESCE(sessions_stats.total_partner_sessions_within_range, 0) AS total_partner_sessions_within_range,\n    COALESCE(sessions_stats.total_partner_time_tutored, 0) AS total_partner_time_tutored,\n    COALESCE(sessions_stats.total_partner_time_tutored_within_range, 0) AS total_partner_time_tutored_within_range,\n    COALESCE(notifications_stats.total, 0) AS total_notifications,\n    COALESCE(notifications_stats.total_within_range, 0) AS total_notifications_within_range\nFROM\n    users\n    JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id\n    LEFT JOIN volunteer_partner_orgs ON volunteer_profiles.volunteer_partner_org_id = volunteer_partner_orgs.id\n    LEFT JOIN (\n        SELECT\n            COUNT(*)::int AS total,\n            user_id\n        FROM\n            users_quizzes\n        WHERE\n            passed = TRUE\n        GROUP BY\n            user_id) AS users_quizzes ON users_quizzes.user_id = volunteer_profiles.user_id\n    LEFT JOIN (\n        SELECT\n            MAX(updated_at) AS updated_at,\n            user_id\n        FROM\n            availabilities\n        GROUP BY\n            user_id) AS availabilities ON availabilities.user_id = users.id\n    LEFT JOIN (\n        SELECT\n            created_at,\n            user_id\n        FROM\n            user_actions\n        WHERE\n            action = 'ONBOARDED') AS user_actions ON user_actions.user_id = volunteer_profiles.user_id\n    LEFT JOIN LATERAL (\n        SELECT\n            COUNT(*)::int AS total_sessions,\n            COUNT(DISTINCT student_id)::int AS total_unique_students_helped,\n            COUNT(DISTINCT CASE WHEN sessions.created_at >= :start!\n                    AND sessions.created_at <= :end! THEN\n                    student_id\n                ELSE\n                    NULL\n                END)::int AS total_unique_students_helped_within_range,\n            COUNT(DISTINCT CASE WHEN student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)\n                    OR student_profiles.school_id = ANY (:studentSchoolIds!) THEN\n                    sessions.student_id\n                ELSE\n                    NULL\n                END)::int AS total_unique_partner_students_helped,\n            COUNT(DISTINCT CASE WHEN sessions.created_at >= :start!\n                    AND sessions.created_at <= :end!\n                    AND (student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)\n                        OR student_profiles.school_id = ANY (:studentSchoolIds!)) THEN\n                    sessions.student_id\n                ELSE\n                    NULL\n                END)::int AS total_unique_partner_students_helped_within_range,\n            SUM(\n                CASE WHEN sessions.created_at >= :start!\n                    AND sessions.created_at <= :end! THEN\n                    1\n                ELSE\n                    0\n                END)::int AS total_sessions_within_range,\n            SUM(\n                CASE WHEN student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)\n                    OR student_profiles.school_id = ANY (:studentSchoolIds!) THEN\n                    1\n                ELSE\n                    0\n                END)::int AS total_partner_sessions,\n            SUM(\n                CASE WHEN sessions.created_at >= :start!\n                    AND sessions.created_at <= :end!\n                    AND (student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)\n                        OR student_profiles.school_id = ANY (:studentSchoolIds!)) THEN\n                    1\n                ELSE\n                    0\n                END)::int AS total_partner_sessions_within_range,\n            SUM(\n                CASE WHEN student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)\n                    OR student_profiles.school_id = ANY (:studentSchoolIds!) THEN\n                    sessions.time_tutored\n                ELSE\n                    0\n                END)::bigint AS total_partner_time_tutored,\n            SUM(\n                CASE WHEN sessions.created_at >= :start!\n                    AND sessions.created_at <= :end!\n                    AND (student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)\n                        OR student_profiles.school_id = ANY (:studentSchoolIds!)) THEN\n                    sessions.time_tutored\n                ELSE\n                    0\n                END)::bigint AS total_partner_time_tutored_within_range\n        FROM\n            sessions\n    LEFT JOIN student_profiles ON sessions.student_id = student_profiles.user_id\nWHERE\n    volunteer_profiles.user_id = sessions.volunteer_id) AS sessions_stats ON TRUE\n    LEFT JOIN LATERAL (\n        SELECT\n            COUNT(*)::int AS total,\n            SUM(\n                CASE WHEN sent_at >= :start!\n                    AND sent_at <= :end! THEN\n                    1\n                ELSE\n                    0\n                END)::int AS total_within_range\n        FROM\n            notifications\n    WHERE\n        volunteer_profiles.user_id = notifications.user_id) AS notifications_stats ON TRUE\nWHERE\n    volunteer_partner_orgs.key = :volunteerPartnerOrg!\n    AND (:cursor::uuid IS NULL\n        OR users.id <= :cursor::uuid)\nORDER BY\n    users.id DESC\nLIMIT (:pageSize!::int)"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     users.id AS user_id,
 *     users.first_name AS first_name,
 *     users.last_name AS last_name,
 *     users.email AS email,
 *     users.created_at AS created_at,
 *     volunteer_profiles.state AS state,
 *     volunteer_profiles.onboarded AS is_onboarded,
 *     user_actions.created_at AS date_onboarded,
 *     COALESCE(users_quizzes.total, 0) AS total_quizzes_passed,
 *     availabilities.updated_at AS availability_last_modified_at,
 *     COALESCE(sessions_stats.total_unique_students_helped, 0) AS total_unique_students_helped,
 *     COALESCE(sessions_stats.total_unique_students_helped_within_range, 0) AS total_unique_students_helped_within_range,
 *     COALESCE(sessions_stats.total_unique_partner_students_helped, 0) AS total_unique_partner_students_helped,
 *     COALESCE(sessions_stats.total_unique_partner_students_helped_within_range, 0) AS total_unique_partner_students_helped_within_range,
 *     COALESCE(sessions_stats.total_sessions, 0) AS total_sessions,
 *     COALESCE(sessions_stats.total_sessions_within_range, 0) AS total_sessions_within_range,
 *     COALESCE(sessions_stats.total_partner_sessions, 0) AS total_partner_sessions,
 *     COALESCE(sessions_stats.total_partner_sessions_within_range, 0) AS total_partner_sessions_within_range,
 *     COALESCE(sessions_stats.total_partner_time_tutored, 0) AS total_partner_time_tutored,
 *     COALESCE(sessions_stats.total_partner_time_tutored_within_range, 0) AS total_partner_time_tutored_within_range,
 *     COALESCE(notifications_stats.total, 0) AS total_notifications,
 *     COALESCE(notifications_stats.total_within_range, 0) AS total_notifications_within_range
 * FROM
 *     users
 *     JOIN volunteer_profiles ON volunteer_profiles.user_id = users.id
 *     LEFT JOIN volunteer_partner_orgs ON volunteer_profiles.volunteer_partner_org_id = volunteer_partner_orgs.id
 *     LEFT JOIN (
 *         SELECT
 *             COUNT(*)::int AS total,
 *             user_id
 *         FROM
 *             users_quizzes
 *         WHERE
 *             passed = TRUE
 *         GROUP BY
 *             user_id) AS users_quizzes ON users_quizzes.user_id = volunteer_profiles.user_id
 *     LEFT JOIN (
 *         SELECT
 *             MAX(updated_at) AS updated_at,
 *             user_id
 *         FROM
 *             availabilities
 *         GROUP BY
 *             user_id) AS availabilities ON availabilities.user_id = users.id
 *     LEFT JOIN (
 *         SELECT
 *             created_at,
 *             user_id
 *         FROM
 *             user_actions
 *         WHERE
 *             action = 'ONBOARDED') AS user_actions ON user_actions.user_id = volunteer_profiles.user_id
 *     LEFT JOIN LATERAL (
 *         SELECT
 *             COUNT(*)::int AS total_sessions,
 *             COUNT(DISTINCT student_id)::int AS total_unique_students_helped,
 *             COUNT(DISTINCT CASE WHEN sessions.created_at >= :start!
 *                     AND sessions.created_at <= :end! THEN
 *                     student_id
 *                 ELSE
 *                     NULL
 *                 END)::int AS total_unique_students_helped_within_range,
 *             COUNT(DISTINCT CASE WHEN student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)
 *                     OR student_profiles.school_id = ANY (:studentSchoolIds!) THEN
 *                     sessions.student_id
 *                 ELSE
 *                     NULL
 *                 END)::int AS total_unique_partner_students_helped,
 *             COUNT(DISTINCT CASE WHEN sessions.created_at >= :start!
 *                     AND sessions.created_at <= :end!
 *                     AND (student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)
 *                         OR student_profiles.school_id = ANY (:studentSchoolIds!)) THEN
 *                     sessions.student_id
 *                 ELSE
 *                     NULL
 *                 END)::int AS total_unique_partner_students_helped_within_range,
 *             SUM(
 *                 CASE WHEN sessions.created_at >= :start!
 *                     AND sessions.created_at <= :end! THEN
 *                     1
 *                 ELSE
 *                     0
 *                 END)::int AS total_sessions_within_range,
 *             SUM(
 *                 CASE WHEN student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)
 *                     OR student_profiles.school_id = ANY (:studentSchoolIds!) THEN
 *                     1
 *                 ELSE
 *                     0
 *                 END)::int AS total_partner_sessions,
 *             SUM(
 *                 CASE WHEN sessions.created_at >= :start!
 *                     AND sessions.created_at <= :end!
 *                     AND (student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)
 *                         OR student_profiles.school_id = ANY (:studentSchoolIds!)) THEN
 *                     1
 *                 ELSE
 *                     0
 *                 END)::int AS total_partner_sessions_within_range,
 *             SUM(
 *                 CASE WHEN student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)
 *                     OR student_profiles.school_id = ANY (:studentSchoolIds!) THEN
 *                     sessions.time_tutored
 *                 ELSE
 *                     0
 *                 END)::bigint AS total_partner_time_tutored,
 *             SUM(
 *                 CASE WHEN sessions.created_at >= :start!
 *                     AND sessions.created_at <= :end!
 *                     AND (student_profiles.student_partner_org_id = ANY (:studentPartnerOrgIds!)
 *                         OR student_profiles.school_id = ANY (:studentSchoolIds!)) THEN
 *                     sessions.time_tutored
 *                 ELSE
 *                     0
 *                 END)::bigint AS total_partner_time_tutored_within_range
 *         FROM
 *             sessions
 *     LEFT JOIN student_profiles ON sessions.student_id = student_profiles.user_id
 * WHERE
 *     volunteer_profiles.user_id = sessions.volunteer_id) AS sessions_stats ON TRUE
 *     LEFT JOIN LATERAL (
 *         SELECT
 *             COUNT(*)::int AS total,
 *             SUM(
 *                 CASE WHEN sent_at >= :start!
 *                     AND sent_at <= :end! THEN
 *                     1
 *                 ELSE
 *                     0
 *                 END)::int AS total_within_range
 *         FROM
 *             notifications
 *     WHERE
 *         volunteer_profiles.user_id = notifications.user_id) AS notifications_stats ON TRUE
 * WHERE
 *     volunteer_partner_orgs.key = :volunteerPartnerOrg!
 *     AND (:cursor::uuid IS NULL
 *         OR users.id <= :cursor::uuid)
 * ORDER BY
 *     users.id DESC
 * LIMIT (:pageSize!::int)
 * ```
 */
export const getVolunteersForAnalyticsReport = new PreparedQuery<IGetVolunteersForAnalyticsReportParams,IGetVolunteersForAnalyticsReportResult>(getVolunteersForAnalyticsReportIR);


/** 'GetPartnerOrgsByVolunteer' parameters type */
export interface IGetPartnerOrgsByVolunteerParams {
  volunteerId: string;
}

/** 'GetPartnerOrgsByVolunteer' return type */
export interface IGetPartnerOrgsByVolunteerResult {
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Human-readable name of the volunteer partner organization */
  name: string;
}

/** 'GetPartnerOrgsByVolunteer' query type */
export interface IGetPartnerOrgsByVolunteerQuery {
  params: IGetPartnerOrgsByVolunteerParams;
  result: IGetPartnerOrgsByVolunteerResult;
}

const getPartnerOrgsByVolunteerIR: any = {"usedParamSet":{"volunteerId":true},"params":[{"name":"volunteerId","required":true,"transform":{"type":"scalar"},"locs":[{"a":191,"b":203}]}],"statement":"SELECT\n    vpo.name,\n    vpo.id\nFROM\n    users_volunteer_partner_orgs_instances uvpoi\n    JOIN volunteer_partner_orgs vpo ON vpo.id = uvpoi.volunteer_partner_org_id\nWHERE\n    uvpoi.user_id = :volunteerId!\n    AND deactivated_on IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     vpo.name,
 *     vpo.id
 * FROM
 *     users_volunteer_partner_orgs_instances uvpoi
 *     JOIN volunteer_partner_orgs vpo ON vpo.id = uvpoi.volunteer_partner_org_id
 * WHERE
 *     uvpoi.user_id = :volunteerId!
 *     AND deactivated_on IS NULL
 * ```
 */
export const getPartnerOrgsByVolunteer = new PreparedQuery<IGetPartnerOrgsByVolunteerParams,IGetPartnerOrgsByVolunteerResult>(getPartnerOrgsByVolunteerIR);


/** 'AdminDeactivateVolunteerPartnershipInstance' parameters type */
export interface IAdminDeactivateVolunteerPartnershipInstanceParams {
  userId: string;
  vpoId: string;
}

/** 'AdminDeactivateVolunteerPartnershipInstance' return type */
export interface IAdminDeactivateVolunteerPartnershipInstanceResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string | null;
}

/** 'AdminDeactivateVolunteerPartnershipInstance' query type */
export interface IAdminDeactivateVolunteerPartnershipInstanceQuery {
  params: IAdminDeactivateVolunteerPartnershipInstanceParams;
  result: IAdminDeactivateVolunteerPartnershipInstanceResult;
}

const adminDeactivateVolunteerPartnershipInstanceIR: any = {"usedParamSet":{"userId":true,"vpoId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":101,"b":108}]},{"name":"vpoId","required":true,"transform":{"type":"scalar"},"locs":[{"a":145,"b":151}]}],"statement":"UPDATE\n    users_volunteer_partner_orgs_instances\nSET\n    deactivated_on = NOW()\nWHERE\n    user_id = :userId!\n    AND volunteer_partner_org_id = :vpoId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     users_volunteer_partner_orgs_instances
 * SET
 *     deactivated_on = NOW()
 * WHERE
 *     user_id = :userId!
 *     AND volunteer_partner_org_id = :vpoId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const adminDeactivateVolunteerPartnershipInstance = new PreparedQuery<IAdminDeactivateVolunteerPartnershipInstanceParams,IAdminDeactivateVolunteerPartnershipInstanceResult>(adminDeactivateVolunteerPartnershipInstanceIR);


/** 'AdminInsertVolunteerPartnershipInstance' parameters type */
export interface IAdminInsertVolunteerPartnershipInstanceParams {
  partnerOrgId: string;
  userId: string;
}

/** 'AdminInsertVolunteerPartnershipInstance' return type */
export interface IAdminInsertVolunteerPartnershipInstanceResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string | null;
}

/** 'AdminInsertVolunteerPartnershipInstance' query type */
export interface IAdminInsertVolunteerPartnershipInstanceQuery {
  params: IAdminInsertVolunteerPartnershipInstanceParams;
  result: IAdminInsertVolunteerPartnershipInstanceResult;
}

const adminInsertVolunteerPartnershipInstanceIR: any = {"usedParamSet":{"userId":true,"partnerOrgId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":123,"b":130}]},{"name":"partnerOrgId","required":true,"transform":{"type":"scalar"},"locs":[{"a":133,"b":146}]}],"statement":"INSERT INTO users_volunteer_partner_orgs_instances (user_id, volunteer_partner_org_id, created_at, updated_at)\n    VALUES (:userId!, :partnerOrgId!, NOW(), NOW())\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO users_volunteer_partner_orgs_instances (user_id, volunteer_partner_org_id, created_at, updated_at)
 *     VALUES (:userId!, :partnerOrgId!, NOW(), NOW())
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const adminInsertVolunteerPartnershipInstance = new PreparedQuery<IAdminInsertVolunteerPartnershipInstanceParams,IAdminInsertVolunteerPartnershipInstanceResult>(adminInsertVolunteerPartnershipInstanceIR);


/** 'GetVolunteerPartnerOrgByKey' parameters type */
export interface IGetVolunteerPartnerOrgByKeyParams {
  partnerOrgKey?: string | null | void;
}

/** 'GetVolunteerPartnerOrgByKey' return type */
export interface IGetVolunteerPartnerOrgByKeyResult {
  /** not_pii: Primary key */
  partnerId: string;
  /** not_pii: Unique URL-safe slug */
  partnerKey: string;
  /** not_pii: Human-readable name of the volunteer partner organization */
  partnerName: string;
}

/** 'GetVolunteerPartnerOrgByKey' query type */
export interface IGetVolunteerPartnerOrgByKeyQuery {
  params: IGetVolunteerPartnerOrgByKeyParams;
  result: IGetVolunteerPartnerOrgByKeyResult;
}

const getVolunteerPartnerOrgByKeyIR: any = {"usedParamSet":{"partnerOrgKey":true},"params":[{"name":"partnerOrgKey","required":false,"transform":{"type":"scalar"},"locs":[{"a":218,"b":231}]}],"statement":"SELECT\n    volunteer_partner_orgs.id AS partner_id,\n    volunteer_partner_orgs.key AS partner_key,\n    volunteer_partner_orgs.name AS partner_name\nFROM\n    volunteer_partner_orgs\nWHERE\n    volunteer_partner_orgs.key = :partnerOrgKey\nLIMIT 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     volunteer_partner_orgs.id AS partner_id,
 *     volunteer_partner_orgs.key AS partner_key,
 *     volunteer_partner_orgs.name AS partner_name
 * FROM
 *     volunteer_partner_orgs
 * WHERE
 *     volunteer_partner_orgs.key = :partnerOrgKey
 * LIMIT 1
 * ```
 */
export const getVolunteerPartnerOrgByKey = new PreparedQuery<IGetVolunteerPartnerOrgByKeyParams,IGetVolunteerPartnerOrgByKeyResult>(getVolunteerPartnerOrgByKeyIR);


/** 'GetActiveSponsorshipsByUserId' parameters type */
export interface IGetActiveSponsorshipsByUserIdParams {
  userId: string;
}

/** 'GetActiveSponsorshipsByUserId' return type */
export interface IGetActiveSponsorshipsByUserIdResult {
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Unique URL-safe slug */
  key: string;
  /** not_pii: Human-readable name */
  name: string;
}

/** 'GetActiveSponsorshipsByUserId' query type */
export interface IGetActiveSponsorshipsByUserIdQuery {
  params: IGetActiveSponsorshipsByUserIdParams;
  result: IGetActiveSponsorshipsByUserIdResult;
}

const getActiveSponsorshipsByUserIdIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":587,"b":594}]}],"statement":"SELECT\n    sponsor_orgs.id,\n    sponsor_orgs.name,\n    sponsor_orgs.key\nFROM\n    users_volunteer_partner_orgs_instances\n    JOIN sponsor_orgs_volunteer_partner_orgs_instances ON users_volunteer_partner_orgs_instances.volunteer_partner_org_id = sponsor_orgs_volunteer_partner_orgs_instances.volunteer_partner_org_id\n    JOIN sponsor_orgs ON sponsor_orgs_volunteer_partner_orgs_instances.sponsor_org_id = sponsor_orgs.id\n    JOIN sponsor_orgs_upchieve_instances ON sponsor_orgs.id = sponsor_orgs_upchieve_instances.sponsor_org_id\nWHERE\n    users_volunteer_partner_orgs_instances.user_id = :userId!\n    AND users_volunteer_partner_orgs_instances.deactivated_on IS NULL\n    AND sponsor_orgs_volunteer_partner_orgs_instances.deactivated_on IS NULL\n    AND sponsor_orgs_upchieve_instances.deactivated_on IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     sponsor_orgs.id,
 *     sponsor_orgs.name,
 *     sponsor_orgs.key
 * FROM
 *     users_volunteer_partner_orgs_instances
 *     JOIN sponsor_orgs_volunteer_partner_orgs_instances ON users_volunteer_partner_orgs_instances.volunteer_partner_org_id = sponsor_orgs_volunteer_partner_orgs_instances.volunteer_partner_org_id
 *     JOIN sponsor_orgs ON sponsor_orgs_volunteer_partner_orgs_instances.sponsor_org_id = sponsor_orgs.id
 *     JOIN sponsor_orgs_upchieve_instances ON sponsor_orgs.id = sponsor_orgs_upchieve_instances.sponsor_org_id
 * WHERE
 *     users_volunteer_partner_orgs_instances.user_id = :userId!
 *     AND users_volunteer_partner_orgs_instances.deactivated_on IS NULL
 *     AND sponsor_orgs_volunteer_partner_orgs_instances.deactivated_on IS NULL
 *     AND sponsor_orgs_upchieve_instances.deactivated_on IS NULL
 * ```
 */
export const getActiveSponsorshipsByUserId = new PreparedQuery<IGetActiveSponsorshipsByUserIdParams,IGetActiveSponsorshipsByUserIdResult>(getActiveSponsorshipsByUserIdIR);


/** 'GetUserIdsWithActiveSponsorship' parameters type */
export interface IGetUserIdsWithActiveSponsorshipParams {
  sponsorOrgKey: string;
  userIds: stringArray;
}

/** 'GetUserIdsWithActiveSponsorship' return type */
export interface IGetUserIdsWithActiveSponsorshipResult {
  /** not_pii: Foreign key to upchieve.users */
  userId: string | null;
}

/** 'GetUserIdsWithActiveSponsorship' query type */
export interface IGetUserIdsWithActiveSponsorshipQuery {
  params: IGetUserIdsWithActiveSponsorshipParams;
  result: IGetUserIdsWithActiveSponsorshipResult;
}

const getUserIdsWithActiveSponsorshipIR: any = {"usedParamSet":{"userIds":true,"sponsorOrgKey":true},"params":[{"name":"userIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":587,"b":595}]},{"name":"sponsorOrgKey","required":true,"transform":{"type":"scalar"},"locs":[{"a":625,"b":639}]}],"statement":"SELECT DISTINCT\n    users_volunteer_partner_orgs_instances.user_id\nFROM\n    users_volunteer_partner_orgs_instances\n    JOIN sponsor_orgs_volunteer_partner_orgs_instances ON users_volunteer_partner_orgs_instances.volunteer_partner_org_id = sponsor_orgs_volunteer_partner_orgs_instances.volunteer_partner_org_id\n    JOIN sponsor_orgs ON sponsor_orgs_volunteer_partner_orgs_instances.sponsor_org_id = sponsor_orgs.id\n    JOIN sponsor_orgs_upchieve_instances ON sponsor_orgs.id = sponsor_orgs_upchieve_instances.sponsor_org_id\nWHERE\n    users_volunteer_partner_orgs_instances.user_id = ANY (:userIds!)\n    AND sponsor_orgs.key = :sponsorOrgKey!\n    AND users_volunteer_partner_orgs_instances.deactivated_on IS NULL\n    AND sponsor_orgs_volunteer_partner_orgs_instances.deactivated_on IS NULL\n    AND sponsor_orgs_upchieve_instances.deactivated_on IS NULL"};

/**
 * Query generated from SQL:
 * ```
 * SELECT DISTINCT
 *     users_volunteer_partner_orgs_instances.user_id
 * FROM
 *     users_volunteer_partner_orgs_instances
 *     JOIN sponsor_orgs_volunteer_partner_orgs_instances ON users_volunteer_partner_orgs_instances.volunteer_partner_org_id = sponsor_orgs_volunteer_partner_orgs_instances.volunteer_partner_org_id
 *     JOIN sponsor_orgs ON sponsor_orgs_volunteer_partner_orgs_instances.sponsor_org_id = sponsor_orgs.id
 *     JOIN sponsor_orgs_upchieve_instances ON sponsor_orgs.id = sponsor_orgs_upchieve_instances.sponsor_org_id
 * WHERE
 *     users_volunteer_partner_orgs_instances.user_id = ANY (:userIds!)
 *     AND sponsor_orgs.key = :sponsorOrgKey!
 *     AND users_volunteer_partner_orgs_instances.deactivated_on IS NULL
 *     AND sponsor_orgs_volunteer_partner_orgs_instances.deactivated_on IS NULL
 *     AND sponsor_orgs_upchieve_instances.deactivated_on IS NULL
 * ```
 */
export const getUserIdsWithActiveSponsorship = new PreparedQuery<IGetUserIdsWithActiveSponsorshipParams,IGetUserIdsWithActiveSponsorshipResult>(getUserIdsWithActiveSponsorshipIR);


/** 'GetVolunteerSubjects' parameters type */
export interface IGetVolunteerSubjectsParams {
  userId: string;
}

/** 'GetVolunteerSubjects' return type */
export interface IGetVolunteerSubjectsResult {
  /** not_pii: Whether the subject is currently active */
  active: boolean;
  /** not_pii: Human-readable name */
  name: string;
}

/** 'GetVolunteerSubjects' query type */
export interface IGetVolunteerSubjectsQuery {
  params: IGetVolunteerSubjectsParams;
  result: IGetVolunteerSubjectsResult;
}

const getVolunteerSubjectsIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":218,"b":225}]}],"statement":"SELECT\n    subjects.name,\n    subjects.active\nFROM\n    users_unlocked_subjects_view uusv\n    CROSS JOIN UNNEST(uusv.unlocked_subjects) AS unnested\n    JOIN subjects ON subjects.name = unnested\nWHERE\n    uusv.user_id = :userId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     subjects.name,
 *     subjects.active
 * FROM
 *     users_unlocked_subjects_view uusv
 *     CROSS JOIN UNNEST(uusv.unlocked_subjects) AS unnested
 *     JOIN subjects ON subjects.name = unnested
 * WHERE
 *     uusv.user_id = :userId!
 * ```
 */
export const getVolunteerSubjects = new PreparedQuery<IGetVolunteerSubjectsParams,IGetVolunteerSubjectsResult>(getVolunteerSubjectsIR);


/** 'GetVolunteerMutedSubjects' parameters type */
export interface IGetVolunteerMutedSubjectsParams {
  userId: string;
}

/** 'GetVolunteerMutedSubjects' return type */
export interface IGetVolunteerMutedSubjectsResult {
  /** not_pii: Whether the subject is currently active */
  active: boolean;
  /** not_pii: Human-readable name */
  name: string;
}

/** 'GetVolunteerMutedSubjects' query type */
export interface IGetVolunteerMutedSubjectsQuery {
  params: IGetVolunteerMutedSubjectsParams;
  result: IGetVolunteerMutedSubjectsResult;
}

const getVolunteerMutedSubjectsIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":202,"b":209}]}],"statement":"SELECT\n    subjects.name,\n    subjects.active\nFROM\n    muted_users_subject_alerts\n    JOIN subjects ON subjects.id = muted_users_subject_alerts.subject_id\nWHERE\n    muted_users_subject_alerts.user_id = :userId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     subjects.name,
 *     subjects.active
 * FROM
 *     muted_users_subject_alerts
 *     JOIN subjects ON subjects.id = muted_users_subject_alerts.subject_id
 * WHERE
 *     muted_users_subject_alerts.user_id = :userId!
 * ```
 */
export const getVolunteerMutedSubjects = new PreparedQuery<IGetVolunteerMutedSubjectsParams,IGetVolunteerMutedSubjectsResult>(getVolunteerMutedSubjectsIR);


/** 'GetVolunteersForTextNotificationsInTheCurrentHour' parameters type */
export type IGetVolunteersForTextNotificationsInTheCurrentHourParams = void;

/** 'GetVolunteersForTextNotificationsInTheCurrentHour' return type */
export interface IGetVolunteersForTextNotificationsInTheCurrentHourResult {
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  id: string;
  mutedSubjects: stringArray | null;
  occupations: stringArray | null;
  /** pii: Phone number */
  phone: string | null;
  unlockedSubjects: stringArray | null;
  /** not_pii: Unique URL-safe slug */
  volunteerPartnerOrgKey: string;
}

/** 'GetVolunteersForTextNotificationsInTheCurrentHour' query type */
export interface IGetVolunteersForTextNotificationsInTheCurrentHourQuery {
  params: IGetVolunteersForTextNotificationsInTheCurrentHourParams;
  result: IGetVolunteersForTextNotificationsInTheCurrentHourResult;
}

const getVolunteersForTextNotificationsInTheCurrentHourIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT DISTINCT ON (u.id)\n    u.id,\n    u.phone,\n    u.first_name,\n    vpo.key AS volunteer_partner_org_key,\n    muted_subject_alerts.muted_subject_names AS muted_subjects,\n    unlocked_subjects.unlocked_subjects,\n    COALESCE(occupations.occ, ARRAY[]::text[]) AS occupations\nFROM\n    users u\n    JOIN volunteer_profiles vp ON vp.user_id = u.id\n    LEFT JOIN LATERAL (\n        SELECT\n            array_agg(occupation) AS occ\n        FROM\n            volunteer_occupations\n        WHERE\n            user_id = u.id\n        GROUP BY\n            user_id) AS occupations ON TRUE\n    LEFT JOIN volunteer_partner_orgs vpo ON vpo.id = vp.volunteer_partner_org_id\n    JOIN availabilities a ON a.user_id = u.id\n    JOIN weekdays ON weekdays.id = a.weekday_id\n    LEFT JOIN LATERAL (\n        SELECT\n            COALESCE(array_agg(s.name), '{}') AS muted_subject_names\n        FROM\n            muted_users_subject_alerts muted_subjects\n            JOIN subjects s ON s.id = muted_subjects.subject_id\n        WHERE\n            muted_subjects.user_id = u.id) AS muted_subject_alerts ON TRUE\n    JOIN users_unlocked_subjects_view unlocked_subjects ON unlocked_subjects.user_id = u.id\nWHERE (u.ban_type IS NULL\n    OR (u.ban_type <> 'complete'::ban_types\n        AND u.ban_type <> 'shadow'::ban_types))\nAND u.deactivated IS FALSE\nAND u.deleted IS FALSE\nAND u.phone IS NOT NULL\nAND u.sms_consent IS TRUE\nAND u.test_user IS FALSE\nAND vp.onboarded IS TRUE\nAND vp.approved IS TRUE\nAND TRIM(BOTH FROM to_char(NOW() at time zone 'America/New_York', 'Day')) = weekdays.day\nAND extract(hour FROM (NOW() at time zone 'America/New_York')) >= a.available_start\nAND extract(hour FROM (NOW() at time zone 'America/New_York')) < a.available_end"};

/**
 * Query generated from SQL:
 * ```
 * SELECT DISTINCT ON (u.id)
 *     u.id,
 *     u.phone,
 *     u.first_name,
 *     vpo.key AS volunteer_partner_org_key,
 *     muted_subject_alerts.muted_subject_names AS muted_subjects,
 *     unlocked_subjects.unlocked_subjects,
 *     COALESCE(occupations.occ, ARRAY[]::text[]) AS occupations
 * FROM
 *     users u
 *     JOIN volunteer_profiles vp ON vp.user_id = u.id
 *     LEFT JOIN LATERAL (
 *         SELECT
 *             array_agg(occupation) AS occ
 *         FROM
 *             volunteer_occupations
 *         WHERE
 *             user_id = u.id
 *         GROUP BY
 *             user_id) AS occupations ON TRUE
 *     LEFT JOIN volunteer_partner_orgs vpo ON vpo.id = vp.volunteer_partner_org_id
 *     JOIN availabilities a ON a.user_id = u.id
 *     JOIN weekdays ON weekdays.id = a.weekday_id
 *     LEFT JOIN LATERAL (
 *         SELECT
 *             COALESCE(array_agg(s.name), '{}') AS muted_subject_names
 *         FROM
 *             muted_users_subject_alerts muted_subjects
 *             JOIN subjects s ON s.id = muted_subjects.subject_id
 *         WHERE
 *             muted_subjects.user_id = u.id) AS muted_subject_alerts ON TRUE
 *     JOIN users_unlocked_subjects_view unlocked_subjects ON unlocked_subjects.user_id = u.id
 * WHERE (u.ban_type IS NULL
 *     OR (u.ban_type <> 'complete'::ban_types
 *         AND u.ban_type <> 'shadow'::ban_types))
 * AND u.deactivated IS FALSE
 * AND u.deleted IS FALSE
 * AND u.phone IS NOT NULL
 * AND u.sms_consent IS TRUE
 * AND u.test_user IS FALSE
 * AND vp.onboarded IS TRUE
 * AND vp.approved IS TRUE
 * AND TRIM(BOTH FROM to_char(NOW() at time zone 'America/New_York', 'Day')) = weekdays.day
 * AND extract(hour FROM (NOW() at time zone 'America/New_York')) >= a.available_start
 * AND extract(hour FROM (NOW() at time zone 'America/New_York')) < a.available_end
 * ```
 */
export const getVolunteersForTextNotificationsInTheCurrentHour = new PreparedQuery<IGetVolunteersForTextNotificationsInTheCurrentHourParams,IGetVolunteersForTextNotificationsInTheCurrentHourResult>(getVolunteersForTextNotificationsInTheCurrentHourIR);


/** 'DoesVolunteerWithEmailExist' parameters type */
export interface IDoesVolunteerWithEmailExistParams {
  email: string;
}

/** 'DoesVolunteerWithEmailExist' return type */
export interface IDoesVolunteerWithEmailExistResult {
  exists: boolean | null;
}

/** 'DoesVolunteerWithEmailExist' query type */
export interface IDoesVolunteerWithEmailExistQuery {
  params: IDoesVolunteerWithEmailExistParams;
  result: IDoesVolunteerWithEmailExistResult;
}

const doesVolunteerWithEmailExistIR: any = {"usedParamSet":{"email":true},"params":[{"name":"email","required":true,"transform":{"type":"scalar"},"locs":[{"a":184,"b":190}]}],"statement":"SELECT\n    EXISTS (\n        SELECT\n            1\n        FROM\n            users u\n            INNER JOIN volunteer_profiles vp ON vp.user_id = u.id\n        WHERE\n            u.email = :email!\n        LIMIT 1)"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             users u
 *             INNER JOIN volunteer_profiles vp ON vp.user_id = u.id
 *         WHERE
 *             u.email = :email!
 *         LIMIT 1)
 * ```
 */
export const doesVolunteerWithEmailExist = new PreparedQuery<IDoesVolunteerWithEmailExistParams,IDoesVolunteerWithEmailExistResult>(doesVolunteerWithEmailExistIR);


/** 'GetVolunteersReadyToCoachStatus' parameters type */
export interface IGetVolunteersReadyToCoachStatusParams {
  volunteerIds: stringArray;
}

/** 'GetVolunteersReadyToCoachStatus' return type */
export interface IGetVolunteersReadyToCoachStatusResult {
  /** not_pii: Type of ban (shadow, complete, live_media) */
  banType: ban_types | null;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Whether the volunteer application has been approved */
  isApproved: boolean;
  /** not_pii: Whether the volunteer has completed all onboarding steps */
  isOnboarded: boolean;
}

/** 'GetVolunteersReadyToCoachStatus' query type */
export interface IGetVolunteersReadyToCoachStatusQuery {
  params: IGetVolunteersReadyToCoachStatusParams;
  result: IGetVolunteersReadyToCoachStatusResult;
}

const getVolunteersReadyToCoachStatusIR: any = {"usedParamSet":{"volunteerIds":true},"params":[{"name":"volunteerIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":189,"b":202}]}],"statement":"SELECT\n    u.id,\n    vp.onboarded AS is_onboarded,\n    vp.approved AS is_approved,\n    u.ban_type\nFROM\n    users u\n    JOIN volunteer_profiles vp ON vp.user_id = u.id\nWHERE\n    u.id = ANY (:volunteerIds!::uuid[])"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     u.id,
 *     vp.onboarded AS is_onboarded,
 *     vp.approved AS is_approved,
 *     u.ban_type
 * FROM
 *     users u
 *     JOIN volunteer_profiles vp ON vp.user_id = u.id
 * WHERE
 *     u.id = ANY (:volunteerIds!::uuid[])
 * ```
 */
export const getVolunteersReadyToCoachStatus = new PreparedQuery<IGetVolunteersReadyToCoachStatusParams,IGetVolunteersReadyToCoachStatusResult>(getVolunteersReadyToCoachStatusIR);


/** 'GetVolunteerOccupations' parameters type */
export interface IGetVolunteerOccupationsParams {
  userId: string;
}

/** 'GetVolunteerOccupations' return type */
export interface IGetVolunteerOccupationsResult {
  /** pii: Volunteer job title or occupation */
  occupation: string;
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetVolunteerOccupations' query type */
export interface IGetVolunteerOccupationsQuery {
  params: IGetVolunteerOccupationsParams;
  result: IGetVolunteerOccupationsResult;
}

const getVolunteerOccupationsIR: any = {"usedParamSet":{"userId":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":86,"b":93}]}],"statement":"SELECT\n    user_id,\n    occupation\nFROM\n    volunteer_occupations\nWHERE\n    user_id = :userId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     user_id,
 *     occupation
 * FROM
 *     volunteer_occupations
 * WHERE
 *     user_id = :userId!
 * ```
 */
export const getVolunteerOccupations = new PreparedQuery<IGetVolunteerOccupationsParams,IGetVolunteerOccupationsResult>(getVolunteerOccupationsIR);


/** 'UpdateVolunteerPublicProfileInfoShared' parameters type */
export interface IUpdateVolunteerPublicProfileInfoSharedParams {
  publicProfileKeys: volunteer_info_typeArray;
  userId: string;
}

/** 'UpdateVolunteerPublicProfileInfoShared' return type */
export interface IUpdateVolunteerPublicProfileInfoSharedResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerPublicProfileInfoShared' query type */
export interface IUpdateVolunteerPublicProfileInfoSharedQuery {
  params: IUpdateVolunteerPublicProfileInfoSharedParams;
  result: IUpdateVolunteerPublicProfileInfoSharedResult;
}

const updateVolunteerPublicProfileInfoSharedIR: any = {"usedParamSet":{"publicProfileKeys":true,"userId":true},"params":[{"name":"publicProfileKeys","required":true,"transform":{"type":"scalar"},"locs":[{"a":365,"b":383}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":405,"b":412}]}],"statement":"-- Intentionally a full replace, not COALESCE'd like updateVolunteerProfile's\n-- columns above: the caller always sends the volunteer's complete desired\n-- selection (an empty array is a valid, deliberate \"share nothing\"), so\n-- there's no \"leave this field alone\" case for this column to preserve.\nUPDATE\n    volunteer_profiles\nSET\n    info_shared_with_students = :publicProfileKeys!\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * -- Intentionally a full replace, not COALESCE'd like updateVolunteerProfile's
 * -- columns above: the caller always sends the volunteer's complete desired
 * -- selection (an empty array is a valid, deliberate "share nothing"), so
 * -- there's no "leave this field alone" case for this column to preserve.
 * UPDATE
 *     volunteer_profiles
 * SET
 *     info_shared_with_students = :publicProfileKeys!
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteerPublicProfileInfoShared = new PreparedQuery<IUpdateVolunteerPublicProfileInfoSharedParams,IUpdateVolunteerPublicProfileInfoSharedResult>(updateVolunteerPublicProfileInfoSharedIR);


/** 'UpdateVolunteerIsSharingOnlineStatus' parameters type */
export interface IUpdateVolunteerIsSharingOnlineStatusParams {
  isSharingOnlineStatus: boolean;
  userId: string;
}

/** 'UpdateVolunteerIsSharingOnlineStatus' return type */
export interface IUpdateVolunteerIsSharingOnlineStatusResult {
  /** not_pii: Foreign key to upchieve.users */
  ok: string;
}

/** 'UpdateVolunteerIsSharingOnlineStatus' query type */
export interface IUpdateVolunteerIsSharingOnlineStatusQuery {
  params: IUpdateVolunteerIsSharingOnlineStatusParams;
  result: IUpdateVolunteerIsSharingOnlineStatusResult;
}

const updateVolunteerIsSharingOnlineStatusIR: any = {"usedParamSet":{"isSharingOnlineStatus":true,"userId":true},"params":[{"name":"isSharingOnlineStatus","required":true,"transform":{"type":"scalar"},"locs":[{"a":65,"b":87}]},{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":109,"b":116}]}],"statement":"UPDATE\n    volunteer_profiles\nSET\n    is_sharing_online_status = :isSharingOnlineStatus!\nWHERE\n    user_id = :userId!\nRETURNING\n    user_id AS ok"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE
 *     volunteer_profiles
 * SET
 *     is_sharing_online_status = :isSharingOnlineStatus!
 * WHERE
 *     user_id = :userId!
 * RETURNING
 *     user_id AS ok
 * ```
 */
export const updateVolunteerIsSharingOnlineStatus = new PreparedQuery<IUpdateVolunteerIsSharingOnlineStatusParams,IUpdateVolunteerIsSharingOnlineStatusResult>(updateVolunteerIsSharingOnlineStatusIR);


/** 'GetVolunteerPublicProfileStats' parameters type */
export interface IGetVolunteerPublicProfileStatsParams {
  minSessionLength: number;
  userId: string;
}

/** 'GetVolunteerPublicProfileStats' return type */
export interface IGetVolunteerPublicProfileStatsResult {
  hoursTutored: number | null;
  numSessionsTutored: number | null;
  numStudentsHelped: number | null;
  occupation: stringArray | null;
  publicProfileKeys: stringArray | null;
}

/** 'GetVolunteerPublicProfileStats' query type */
export interface IGetVolunteerPublicProfileStatsQuery {
  params: IGetVolunteerPublicProfileStatsParams;
  result: IGetVolunteerPublicProfileStatsResult;
}

const getVolunteerPublicProfileStatsIR: any = {"usedParamSet":{"userId":true,"minSessionLength":true},"params":[{"name":"userId","required":true,"transform":{"type":"scalar"},"locs":[{"a":555,"b":562},{"a":1111,"b":1118},{"a":1185,"b":1192}]},{"name":"minSessionLength","required":true,"transform":{"type":"scalar"},"locs":[{"a":706,"b":723},{"a":879,"b":896}]}],"statement":"SELECT\n    volunteer_profiles.info_shared_with_students::text[] AS public_profile_keys,\n    occupations.occupation,\n    COALESCE(session_stats.num_sessions_tutored, 0) AS num_sessions_tutored,\n    COALESCE(session_stats.num_students_helped, 0) AS num_students_helped,\n    round(COALESCE(session_stats.time_tutored, 0) / 3600000::numeric, 2)::float AS hours_tutored\nFROM\n    volunteer_profiles\n    LEFT JOIN (\n        SELECT\n            array_agg(occupation) AS occupation\n        FROM\n            volunteer_occupations\n        WHERE\n            user_id = :userId!\n        GROUP BY\n            user_id) AS occupations ON TRUE\n    LEFT JOIN (\n        SELECT\n            COUNT(*) FILTER (WHERE time_tutored > :minSessionLength!::int\n                    AND ended_at IS NOT NULL)::int AS num_sessions_tutored,\n                COUNT(DISTINCT student_id) FILTER (WHERE time_tutored >= :minSessionLength!::int\n                    AND ended_at IS NOT NULL)::int AS num_students_helped,\n                SUM(time_tutored) AS time_tutored\n            FROM\n                sessions\n        WHERE\n            volunteer_id = :userId!) AS session_stats ON TRUE\nWHERE\n    volunteer_profiles.user_id = :userId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     volunteer_profiles.info_shared_with_students::text[] AS public_profile_keys,
 *     occupations.occupation,
 *     COALESCE(session_stats.num_sessions_tutored, 0) AS num_sessions_tutored,
 *     COALESCE(session_stats.num_students_helped, 0) AS num_students_helped,
 *     round(COALESCE(session_stats.time_tutored, 0) / 3600000::numeric, 2)::float AS hours_tutored
 * FROM
 *     volunteer_profiles
 *     LEFT JOIN (
 *         SELECT
 *             array_agg(occupation) AS occupation
 *         FROM
 *             volunteer_occupations
 *         WHERE
 *             user_id = :userId!
 *         GROUP BY
 *             user_id) AS occupations ON TRUE
 *     LEFT JOIN (
 *         SELECT
 *             COUNT(*) FILTER (WHERE time_tutored > :minSessionLength!::int
 *                     AND ended_at IS NOT NULL)::int AS num_sessions_tutored,
 *                 COUNT(DISTINCT student_id) FILTER (WHERE time_tutored >= :minSessionLength!::int
 *                     AND ended_at IS NOT NULL)::int AS num_students_helped,
 *                 SUM(time_tutored) AS time_tutored
 *             FROM
 *                 sessions
 *         WHERE
 *             volunteer_id = :userId!) AS session_stats ON TRUE
 * WHERE
 *     volunteer_profiles.user_id = :userId!
 * ```
 */
export const getVolunteerPublicProfileStats = new PreparedQuery<IGetVolunteerPublicProfileStatsParams,IGetVolunteerPublicProfileStatsResult>(getVolunteerPublicProfileStatsIR);


/** 'GetVolunteersSharingOnlineStatus' parameters type */
export interface IGetVolunteersSharingOnlineStatusParams {
  volunteerIds: stringArray;
}

/** 'GetVolunteersSharingOnlineStatus' return type */
export interface IGetVolunteersSharingOnlineStatusResult {
  /** not_pii: Foreign key to upchieve.users */
  userId: string;
}

/** 'GetVolunteersSharingOnlineStatus' query type */
export interface IGetVolunteersSharingOnlineStatusQuery {
  params: IGetVolunteersSharingOnlineStatusParams;
  result: IGetVolunteersSharingOnlineStatusResult;
}

const getVolunteersSharingOnlineStatusIR: any = {"usedParamSet":{"volunteerIds":true},"params":[{"name":"volunteerIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":72,"b":85}]}],"statement":"SELECT\n    user_id\nFROM\n    volunteer_profiles\nWHERE\n    user_id = ANY (:volunteerIds!::uuid[])\n    AND is_sharing_online_status"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     user_id
 * FROM
 *     volunteer_profiles
 * WHERE
 *     user_id = ANY (:volunteerIds!::uuid[])
 *     AND is_sharing_online_status
 * ```
 */
export const getVolunteersSharingOnlineStatus = new PreparedQuery<IGetVolunteersSharingOnlineStatusParams,IGetVolunteersSharingOnlineStatusResult>(getVolunteersSharingOnlineStatusIR);


/** 'GetSubjectAndReadyToCoachInfoByUserIds' parameters type */
export interface IGetSubjectAndReadyToCoachInfoByUserIdsParams {
  userIds: stringArray;
}

/** 'GetSubjectAndReadyToCoachInfoByUserIds' return type */
export interface IGetSubjectAndReadyToCoachInfoByUserIdsResult {
  /** not_pii: Whether the volunteer application has been approved */
  approved: boolean;
  /** not_pii: Type of ban (shadow, complete, live_media) */
  banType: ban_types | null;
  /** not_pii: Whether the user account has been deactivated */
  isDeactivated: boolean;
  mutedSubjects: stringArray | null;
  /** not_pii: Whether the volunteer has completed all onboarding steps */
  onboarded: boolean;
  unlockedSubjects: stringArray | null;
  /** not_pii: Primary key */
  userId: string;
}

/** 'GetSubjectAndReadyToCoachInfoByUserIds' query type */
export interface IGetSubjectAndReadyToCoachInfoByUserIdsQuery {
  params: IGetSubjectAndReadyToCoachInfoByUserIdsParams;
  result: IGetSubjectAndReadyToCoachInfoByUserIdsResult;
}

const getSubjectAndReadyToCoachInfoByUserIdsIR: any = {"usedParamSet":{"userIds":true},"params":[{"name":"userIds","required":true,"transform":{"type":"scalar"},"locs":[{"a":261,"b":269},{"a":514,"b":522},{"a":811,"b":819},{"a":2023,"b":2031}]}],"statement":"WITH muted_subjects AS (\n    SELECT\n        muted.user_id,\n        array_agg(subjects.name) AS muted_subjects\n    FROM\n        muted_users_subject_alerts muted\n        INNER JOIN subjects ON subjects.id = muted.subject_id\n    WHERE\n        muted.user_id = ANY (:userIds!::uuid[])\n    GROUP BY\n        muted.user_id\n),\ncerts_by_user AS (\n    SELECT\n        uc.user_id,\n        array_agg(DISTINCT uc.certification_id) AS certification_ids\n    FROM\n        users_certifications uc\n    WHERE\n        uc.user_id = ANY (:userIds!::uuid[])\n    GROUP BY\n        uc.user_id\n),\nunlocks AS (\n    SELECT\n        uc.user_id,\n        csu.subject_id\n    FROM\n        users_certifications uc\n        INNER JOIN certification_subject_unlocks csu ON csu.certification_id = uc.certification_id\n    WHERE\n        uc.user_id = ANY (:userIds!::uuid[])\n),\ncomp_subs AS (\n    SELECT\n        subject_id,\n        array_agg(DISTINCT certification_id) AS required_certs\n    FROM\n        computed_subject_unlocks\n    GROUP BY\n        subject_id\n),\ncomp_unlocks AS (\n    SELECT\n        cbu.user_id,\n        comp_subs.subject_id\n    FROM\n        certs_by_user cbu\n        INNER JOIN comp_subs ON cbu.certification_ids @> comp_subs.required_certs\n),\nall_unlocked AS (\n    SELECT\n        user_id,\n        subject_id\n    FROM\n        unlocks\nUNION\nSELECT\n    user_id,\n    subject_id\nFROM\n    comp_unlocks\n),\nunlocked_subjects AS (\n    SELECT\n        au.user_id,\n        array_agg(DISTINCT s.name) AS unlocked_subjects\n    FROM\n        all_unlocked au\n        INNER JOIN subjects s ON s.id = au.subject_id\n    GROUP BY\n        au.user_id\n)\nSELECT\n    u.id AS user_id,\n    u.ban_type,\n    u.deactivated AS is_deactivated,\n    vp.onboarded,\n    vp.approved,\n    unlocked_subjects.unlocked_subjects,\n    muted_subjects.muted_subjects\nFROM\n    users u\n    INNER JOIN volunteer_profiles vp ON vp.user_id = u.id\n    LEFT JOIN unlocked_subjects ON unlocked_subjects.user_id = u.id\n    LEFT JOIN muted_subjects ON muted_subjects.user_id = u.id\nWHERE\n    u.id = ANY (:userIds!::uuid[])"};

/**
 * Query generated from SQL:
 * ```
 * WITH muted_subjects AS (
 *     SELECT
 *         muted.user_id,
 *         array_agg(subjects.name) AS muted_subjects
 *     FROM
 *         muted_users_subject_alerts muted
 *         INNER JOIN subjects ON subjects.id = muted.subject_id
 *     WHERE
 *         muted.user_id = ANY (:userIds!::uuid[])
 *     GROUP BY
 *         muted.user_id
 * ),
 * certs_by_user AS (
 *     SELECT
 *         uc.user_id,
 *         array_agg(DISTINCT uc.certification_id) AS certification_ids
 *     FROM
 *         users_certifications uc
 *     WHERE
 *         uc.user_id = ANY (:userIds!::uuid[])
 *     GROUP BY
 *         uc.user_id
 * ),
 * unlocks AS (
 *     SELECT
 *         uc.user_id,
 *         csu.subject_id
 *     FROM
 *         users_certifications uc
 *         INNER JOIN certification_subject_unlocks csu ON csu.certification_id = uc.certification_id
 *     WHERE
 *         uc.user_id = ANY (:userIds!::uuid[])
 * ),
 * comp_subs AS (
 *     SELECT
 *         subject_id,
 *         array_agg(DISTINCT certification_id) AS required_certs
 *     FROM
 *         computed_subject_unlocks
 *     GROUP BY
 *         subject_id
 * ),
 * comp_unlocks AS (
 *     SELECT
 *         cbu.user_id,
 *         comp_subs.subject_id
 *     FROM
 *         certs_by_user cbu
 *         INNER JOIN comp_subs ON cbu.certification_ids @> comp_subs.required_certs
 * ),
 * all_unlocked AS (
 *     SELECT
 *         user_id,
 *         subject_id
 *     FROM
 *         unlocks
 * UNION
 * SELECT
 *     user_id,
 *     subject_id
 * FROM
 *     comp_unlocks
 * ),
 * unlocked_subjects AS (
 *     SELECT
 *         au.user_id,
 *         array_agg(DISTINCT s.name) AS unlocked_subjects
 *     FROM
 *         all_unlocked au
 *         INNER JOIN subjects s ON s.id = au.subject_id
 *     GROUP BY
 *         au.user_id
 * )
 * SELECT
 *     u.id AS user_id,
 *     u.ban_type,
 *     u.deactivated AS is_deactivated,
 *     vp.onboarded,
 *     vp.approved,
 *     unlocked_subjects.unlocked_subjects,
 *     muted_subjects.muted_subjects
 * FROM
 *     users u
 *     INNER JOIN volunteer_profiles vp ON vp.user_id = u.id
 *     LEFT JOIN unlocked_subjects ON unlocked_subjects.user_id = u.id
 *     LEFT JOIN muted_subjects ON muted_subjects.user_id = u.id
 * WHERE
 *     u.id = ANY (:userIds!::uuid[])
 * ```
 */
export const getSubjectAndReadyToCoachInfoByUserIds = new PreparedQuery<IGetSubjectAndReadyToCoachInfoByUserIdsParams,IGetSubjectAndReadyToCoachInfoByUserIdsResult>(getSubjectAndReadyToCoachInfoByUserIdsIR);


/** 'GetPastStudentsByVolunteerId' parameters type */
export interface IGetPastStudentsByVolunteerIdParams {
  minSessionLength: NumberOrString;
  volunteerId: string;
}

/** 'GetPastStudentsByVolunteerId' return type */
export interface IGetPastStudentsByVolunteerIdResult {
  /** not_pii */
  createdAt: Date;
  /** pii: First name */
  firstName: string;
  /** not_pii: Primary key */
  sessionId: string;
  /** not_pii: Type of ban (shadow, complete, live_media) */
  studentBanType: ban_types | null;
  /** not_pii: Foreign key to upchieve.users (the student) */
  studentId: string;
  /** not_pii: User-facing display name */
  subjectDisplayName: string;
  /** not_pii: Human-readable name */
  subjectName: string;
  /** not_pii: Duration of active tutoring in milliseconds */
  timeTutored: string;
}

/** 'GetPastStudentsByVolunteerId' query type */
export interface IGetPastStudentsByVolunteerIdQuery {
  params: IGetPastStudentsByVolunteerIdParams;
  result: IGetPastStudentsByVolunteerIdResult;
}

const getPastStudentsByVolunteerIdIR: any = {"usedParamSet":{"volunteerId":true,"minSessionLength":true},"params":[{"name":"volunteerId","required":true,"transform":{"type":"scalar"},"locs":[{"a":571,"b":583}]},{"name":"minSessionLength","required":true,"transform":{"type":"scalar"},"locs":[{"a":663,"b":680}]}],"statement":"SELECT\n    last_sessions.student_id,\n    users.first_name,\n    users.ban_type AS student_ban_type,\n    last_sessions.session_id,\n    subjects.name AS subject_name,\n    subjects.display_name AS subject_display_name,\n    last_sessions.created_at,\n    last_sessions.time_tutored\nFROM ( SELECT DISTINCT ON (sessions.student_id)\n        sessions.student_id,\n        sessions.id AS session_id,\n        sessions.subject_id,\n        sessions.created_at,\n        sessions.ended_at,\n        sessions.time_tutored\n    FROM\n        sessions\n    WHERE\n        sessions.volunteer_id = :volunteerId!\n        AND sessions.ended_at IS NOT NULL\n        AND sessions.time_tutored > :minSessionLength!\n    ORDER BY\n        sessions.student_id,\n        sessions.ended_at DESC) AS last_sessions\n    JOIN users ON users.id = last_sessions.student_id\n    JOIN subjects ON subjects.id = last_sessions.subject_id\nORDER BY\n    last_sessions.ended_at DESC"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     last_sessions.student_id,
 *     users.first_name,
 *     users.ban_type AS student_ban_type,
 *     last_sessions.session_id,
 *     subjects.name AS subject_name,
 *     subjects.display_name AS subject_display_name,
 *     last_sessions.created_at,
 *     last_sessions.time_tutored
 * FROM ( SELECT DISTINCT ON (sessions.student_id)
 *         sessions.student_id,
 *         sessions.id AS session_id,
 *         sessions.subject_id,
 *         sessions.created_at,
 *         sessions.ended_at,
 *         sessions.time_tutored
 *     FROM
 *         sessions
 *     WHERE
 *         sessions.volunteer_id = :volunteerId!
 *         AND sessions.ended_at IS NOT NULL
 *         AND sessions.time_tutored > :minSessionLength!
 *     ORDER BY
 *         sessions.student_id,
 *         sessions.ended_at DESC) AS last_sessions
 *     JOIN users ON users.id = last_sessions.student_id
 *     JOIN subjects ON subjects.id = last_sessions.subject_id
 * ORDER BY
 *     last_sessions.ended_at DESC
 * ```
 */
export const getPastStudentsByVolunteerId = new PreparedQuery<IGetPastStudentsByVolunteerIdParams,IGetPastStudentsByVolunteerIdResult>(getPastStudentsByVolunteerIdIR);


