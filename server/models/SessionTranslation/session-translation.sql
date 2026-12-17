/* @name getSessionTranslationLanguages */
SELECT
    sessions.student_id,
    sessions.volunteer_id,
    students.preferred_language AS student_preferred_language,
    volunteer_profiles.languages AS volunteer_spoken_languages,
    stl.session_id IS NOT NULL AS decided,
    stl.student_language,
    stl.volunteer_language
FROM
    sessions
    JOIN users students ON students.id = sessions.student_id
    LEFT JOIN volunteer_profiles ON volunteer_profiles.user_id = sessions.volunteer_id
    LEFT JOIN session_translation_languages stl ON stl.session_id = sessions.id
        AND stl.volunteer_id = sessions.volunteer_id
WHERE
    sessions.id = :sessionId!;


/* @name insertSessionMessageTranslation */
INSERT INTO session_message_translations (id, session_id, session_message_id, audio_transcript_message_id, source_language, target_language, translated_text, outcome)
    VALUES (:id!, :sessionId!, :sessionMessageId, :audioTranscriptMessageId, :sourceLanguage, :targetLanguage!, :translatedText, :outcome!)
ON CONFLICT
    DO NOTHING;


/* @name getUntranslatedStudentMessages */
SELECT
    session_messages.id,
    session_messages.sender_id,
    session_messages.contents
FROM
    session_messages
    JOIN sessions ON sessions.id = session_messages.session_id
        AND sessions.student_id = session_messages.sender_id
WHERE
    session_messages.session_id = :sessionId!
    AND NOT EXISTS (
        SELECT
            1
        FROM
            session_message_translations translations
        WHERE
            translations.session_message_id = session_messages.id);


/* @name getSessionMessageTranslations */
SELECT
    COALESCE(session_messages.sender_id, transcripts.user_id) AS "user",
    COALESCE(session_messages.contents, transcripts.message) AS contents,
    translations.translated_text AS translation,
    translations.outcome
FROM
    session_message_translations translations
    LEFT JOIN session_messages ON session_messages.id = translations.session_message_id
    LEFT JOIN session_audio_transcript_messages transcripts ON transcripts.id = translations.audio_transcript_message_id
WHERE
    translations.session_id = :sessionId!;


/* @name insertSessionTranslationLanguages */
INSERT INTO session_translation_languages (session_id, volunteer_id, student_language, volunteer_language)
    VALUES (:sessionId!, :volunteerId!, :studentLanguage, :volunteerLanguage)
ON CONFLICT (session_id, volunteer_id)
    DO NOTHING;

