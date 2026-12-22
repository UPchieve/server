-- migrate:up
ALTER TABLE upchieve.session_message_translations
    ALTER COLUMN session_message_id DROP NOT NULL,
    ADD COLUMN audio_transcript_message_id uuid UNIQUE REFERENCES upchieve.session_audio_transcript_messages (id),
    ADD CONSTRAINT session_message_translations_one_message CHECK (num_nonnulls (session_message_id, audio_transcript_message_id) = 1);

COMMENT ON TABLE upchieve.session_message_translations IS 'not_pii: The translation of a chat message or an audio transcript into the receiver''s language';

COMMENT ON COLUMN upchieve.session_message_translations.session_message_id IS 'not_pii: The chat message translated; null for an audio transcript';

COMMENT ON COLUMN upchieve.session_message_translations.audio_transcript_message_id IS 'not_pii: The audio transcript translated; null for a chat message';

-- migrate:down
DELETE FROM upchieve.session_message_translations
WHERE audio_transcript_message_id IS NOT NULL;

COMMENT ON TABLE upchieve.session_message_translations IS 'not_pii: The translation of a chat message into the receiver''s language';

COMMENT ON COLUMN upchieve.session_message_translations.session_message_id IS 'not_pii: The chat message translated';

ALTER TABLE upchieve.session_message_translations
    DROP CONSTRAINT session_message_translations_one_message,
    DROP COLUMN audio_transcript_message_id,
    ALTER COLUMN session_message_id SET NOT NULL;

