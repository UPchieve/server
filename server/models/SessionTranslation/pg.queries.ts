/** Types generated for queries found in "server/models/SessionTranslation/session-translation.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type session_translation_outcome = 'failed' | 'translated';

export type stringArray = (string)[];

/** 'GetSessionTranslationLanguages' parameters type */
export interface IGetSessionTranslationLanguagesParams {
  sessionId: string;
}

/** 'GetSessionTranslationLanguages' return type */
export interface IGetSessionTranslationLanguagesResult {
  decided: boolean | null;
  /** not_pii: Foreign key to upchieve.users (the student) */
  studentId: string;
  /** not_pii: Amazon Translate code of the student's language; null when the session is not translated */
  studentLanguage: string | null;
  /** not_pii: Display name of the user preferred language */
  studentPreferredLanguage: string | null;
  /** not_pii: Foreign key to upchieve.users (the volunteer) */
  volunteerId: string | null;
  /** not_pii: Amazon Translate code of the coach's language; null when the session is not translated */
  volunteerLanguage: string | null;
  /** not_pii: Languages the volunteer speaks */
  volunteerSpokenLanguages: stringArray | null;
}

/** 'GetSessionTranslationLanguages' query type */
export interface IGetSessionTranslationLanguagesQuery {
  params: IGetSessionTranslationLanguagesParams;
  result: IGetSessionTranslationLanguagesResult;
}

const getSessionTranslationLanguagesIR: any = {"usedParamSet":{"sessionId":true},"params":[{"name":"sessionId","required":true,"transform":{"type":"scalar"},"locs":[{"a":605,"b":615}]}],"statement":"SELECT\n    sessions.student_id,\n    sessions.volunteer_id,\n    students.preferred_language AS student_preferred_language,\n    volunteer_profiles.languages AS volunteer_spoken_languages,\n    stl.session_id IS NOT NULL AS decided,\n    stl.student_language,\n    stl.volunteer_language\nFROM\n    sessions\n    JOIN users students ON students.id = sessions.student_id\n    LEFT JOIN volunteer_profiles ON volunteer_profiles.user_id = sessions.volunteer_id\n    LEFT JOIN session_translation_languages stl ON stl.session_id = sessions.id\n        AND stl.volunteer_id = sessions.volunteer_id\nWHERE\n    sessions.id = :sessionId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     sessions.student_id,
 *     sessions.volunteer_id,
 *     students.preferred_language AS student_preferred_language,
 *     volunteer_profiles.languages AS volunteer_spoken_languages,
 *     stl.session_id IS NOT NULL AS decided,
 *     stl.student_language,
 *     stl.volunteer_language
 * FROM
 *     sessions
 *     JOIN users students ON students.id = sessions.student_id
 *     LEFT JOIN volunteer_profiles ON volunteer_profiles.user_id = sessions.volunteer_id
 *     LEFT JOIN session_translation_languages stl ON stl.session_id = sessions.id
 *         AND stl.volunteer_id = sessions.volunteer_id
 * WHERE
 *     sessions.id = :sessionId!
 * ```
 */
export const getSessionTranslationLanguages = new PreparedQuery<IGetSessionTranslationLanguagesParams,IGetSessionTranslationLanguagesResult>(getSessionTranslationLanguagesIR);


/** 'InsertSessionMessageTranslation' parameters type */
export interface IInsertSessionMessageTranslationParams {
  audioTranscriptMessageId?: string | null | void;
  id: string;
  outcome: session_translation_outcome;
  sessionId: string;
  sessionMessageId?: string | null | void;
  sourceLanguage?: string | null | void;
  targetLanguage: string;
  translatedText?: string | null | void;
}

/** 'InsertSessionMessageTranslation' return type */
export type IInsertSessionMessageTranslationResult = void;

/** 'InsertSessionMessageTranslation' query type */
export interface IInsertSessionMessageTranslationQuery {
  params: IInsertSessionMessageTranslationParams;
  result: IInsertSessionMessageTranslationResult;
}

const insertSessionMessageTranslationIR: any = {"usedParamSet":{"id":true,"sessionId":true,"sessionMessageId":true,"audioTranscriptMessageId":true,"sourceLanguage":true,"targetLanguage":true,"translatedText":true,"outcome":true},"params":[{"name":"id","required":true,"transform":{"type":"scalar"},"locs":[{"a":179,"b":182}]},{"name":"sessionId","required":true,"transform":{"type":"scalar"},"locs":[{"a":185,"b":195}]},{"name":"sessionMessageId","required":false,"transform":{"type":"scalar"},"locs":[{"a":198,"b":214}]},{"name":"audioTranscriptMessageId","required":false,"transform":{"type":"scalar"},"locs":[{"a":217,"b":241}]},{"name":"sourceLanguage","required":false,"transform":{"type":"scalar"},"locs":[{"a":244,"b":258}]},{"name":"targetLanguage","required":true,"transform":{"type":"scalar"},"locs":[{"a":261,"b":276}]},{"name":"translatedText","required":false,"transform":{"type":"scalar"},"locs":[{"a":279,"b":293}]},{"name":"outcome","required":true,"transform":{"type":"scalar"},"locs":[{"a":296,"b":304}]}],"statement":"INSERT INTO session_message_translations (id, session_id, session_message_id, audio_transcript_message_id, source_language, target_language, translated_text, outcome)\n    VALUES (:id!, :sessionId!, :sessionMessageId, :audioTranscriptMessageId, :sourceLanguage, :targetLanguage!, :translatedText, :outcome!)\nON CONFLICT\n    DO NOTHING"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO session_message_translations (id, session_id, session_message_id, audio_transcript_message_id, source_language, target_language, translated_text, outcome)
 *     VALUES (:id!, :sessionId!, :sessionMessageId, :audioTranscriptMessageId, :sourceLanguage, :targetLanguage!, :translatedText, :outcome!)
 * ON CONFLICT
 *     DO NOTHING
 * ```
 */
export const insertSessionMessageTranslation = new PreparedQuery<IInsertSessionMessageTranslationParams,IInsertSessionMessageTranslationResult>(insertSessionMessageTranslationIR);


/** 'GetUntranslatedStudentMessages' parameters type */
export interface IGetUntranslatedStudentMessagesParams {
  sessionId: string;
}

/** 'GetUntranslatedStudentMessages' return type */
export interface IGetUntranslatedStudentMessagesResult {
  /** not_pii: Text content of the chat message */
  contents: string;
  /** not_pii: Primary key */
  id: string;
  /** not_pii: Foreign key to upchieve.users (the message sender) */
  senderId: string;
}

/** 'GetUntranslatedStudentMessages' query type */
export interface IGetUntranslatedStudentMessagesQuery {
  params: IGetUntranslatedStudentMessagesParams;
  result: IGetUntranslatedStudentMessagesResult;
}

const getUntranslatedStudentMessagesIR: any = {"usedParamSet":{"sessionId":true},"params":[{"name":"sessionId","required":true,"transform":{"type":"scalar"},"locs":[{"a":284,"b":294}]}],"statement":"SELECT\n    session_messages.id,\n    session_messages.sender_id,\n    session_messages.contents\nFROM\n    session_messages\n    JOIN sessions ON sessions.id = session_messages.session_id\n        AND sessions.student_id = session_messages.sender_id\nWHERE\n    session_messages.session_id = :sessionId!\n    AND NOT EXISTS (\n        SELECT\n            1\n        FROM\n            session_message_translations translations\n        WHERE\n            translations.session_message_id = session_messages.id)"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     session_messages.id,
 *     session_messages.sender_id,
 *     session_messages.contents
 * FROM
 *     session_messages
 *     JOIN sessions ON sessions.id = session_messages.session_id
 *         AND sessions.student_id = session_messages.sender_id
 * WHERE
 *     session_messages.session_id = :sessionId!
 *     AND NOT EXISTS (
 *         SELECT
 *             1
 *         FROM
 *             session_message_translations translations
 *         WHERE
 *             translations.session_message_id = session_messages.id)
 * ```
 */
export const getUntranslatedStudentMessages = new PreparedQuery<IGetUntranslatedStudentMessagesParams,IGetUntranslatedStudentMessagesResult>(getUntranslatedStudentMessagesIR);


/** 'GetSessionMessageTranslations' parameters type */
export interface IGetSessionMessageTranslationsParams {
  sessionId: string;
}

/** 'GetSessionMessageTranslations' return type */
export interface IGetSessionMessageTranslationsResult {
  contents: string | null;
  /** not_pii: translated, or failed when Amazon Translate errored */
  outcome: session_translation_outcome;
  /** not_pii: Text content of the translation; null when it failed */
  translation: string | null;
  user: string | null;
}

/** 'GetSessionMessageTranslations' query type */
export interface IGetSessionMessageTranslationsQuery {
  params: IGetSessionMessageTranslationsParams;
  result: IGetSessionMessageTranslationsResult;
}

const getSessionMessageTranslationsIR: any = {"usedParamSet":{"sessionId":true},"params":[{"name":"sessionId","required":true,"transform":{"type":"scalar"},"locs":[{"a":524,"b":534}]}],"statement":"SELECT\n    COALESCE(session_messages.sender_id, transcripts.user_id) AS \"user\",\n    COALESCE(session_messages.contents, transcripts.message) AS contents,\n    translations.translated_text AS translation,\n    translations.outcome\nFROM\n    session_message_translations translations\n    LEFT JOIN session_messages ON session_messages.id = translations.session_message_id\n    LEFT JOIN session_audio_transcript_messages transcripts ON transcripts.id = translations.audio_transcript_message_id\nWHERE\n    translations.session_id = :sessionId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     COALESCE(session_messages.sender_id, transcripts.user_id) AS "user",
 *     COALESCE(session_messages.contents, transcripts.message) AS contents,
 *     translations.translated_text AS translation,
 *     translations.outcome
 * FROM
 *     session_message_translations translations
 *     LEFT JOIN session_messages ON session_messages.id = translations.session_message_id
 *     LEFT JOIN session_audio_transcript_messages transcripts ON transcripts.id = translations.audio_transcript_message_id
 * WHERE
 *     translations.session_id = :sessionId!
 * ```
 */
export const getSessionMessageTranslations = new PreparedQuery<IGetSessionMessageTranslationsParams,IGetSessionMessageTranslationsResult>(getSessionMessageTranslationsIR);


/** 'InsertSessionTranslationLanguages' parameters type */
export interface IInsertSessionTranslationLanguagesParams {
  sessionId: string;
  studentLanguage?: string | null | void;
  volunteerId: string;
  volunteerLanguage?: string | null | void;
}

/** 'InsertSessionTranslationLanguages' return type */
export type IInsertSessionTranslationLanguagesResult = void;

/** 'InsertSessionTranslationLanguages' query type */
export interface IInsertSessionTranslationLanguagesQuery {
  params: IInsertSessionTranslationLanguagesParams;
  result: IInsertSessionTranslationLanguagesResult;
}

const insertSessionTranslationLanguagesIR: any = {"usedParamSet":{"sessionId":true,"volunteerId":true,"studentLanguage":true,"volunteerLanguage":true},"params":[{"name":"sessionId","required":true,"transform":{"type":"scalar"},"locs":[{"a":119,"b":129}]},{"name":"volunteerId","required":true,"transform":{"type":"scalar"},"locs":[{"a":132,"b":144}]},{"name":"studentLanguage","required":false,"transform":{"type":"scalar"},"locs":[{"a":147,"b":162}]},{"name":"volunteerLanguage","required":false,"transform":{"type":"scalar"},"locs":[{"a":165,"b":182}]}],"statement":"INSERT INTO session_translation_languages (session_id, volunteer_id, student_language, volunteer_language)\n    VALUES (:sessionId!, :volunteerId!, :studentLanguage, :volunteerLanguage)\nON CONFLICT (session_id, volunteer_id)\n    DO NOTHING"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO session_translation_languages (session_id, volunteer_id, student_language, volunteer_language)
 *     VALUES (:sessionId!, :volunteerId!, :studentLanguage, :volunteerLanguage)
 * ON CONFLICT (session_id, volunteer_id)
 *     DO NOTHING
 * ```
 */
export const insertSessionTranslationLanguages = new PreparedQuery<IInsertSessionTranslationLanguagesParams,IInsertSessionTranslationLanguagesResult>(insertSessionTranslationLanguagesIR);


