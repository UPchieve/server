-- migrate:up
-- The new pre question outlives a down, so it's only added once.
INSERT INTO upchieve.survey_questions (question_type_id, question_text)
SELECT
    qt.id,
    'How confident are you right now that you can solve problems like the one you want to work on today - on your own?'
FROM
    upchieve.question_types qt
WHERE
    qt.name = 'multiple choice'
    AND NOT EXISTS (
        SELECT
            1
        FROM
            upchieve.survey_questions sq
        WHERE
            sq.question_text = 'How confident are you right now that you can solve problems like the one you want to work on today - on your own?');

UPDATE
    upchieve.survey_questions sq
SET
    display = 'scale',
    response_display_text = COALESCE(sq.response_display_text, construct_questions.heading),
    updated_at = NOW()
FROM (
    VALUES ('I feel like someone cares about how I''m doing academically', 'How much they feel someone cares about how they''re doing academically:'),
        ('I feel like I belong to the %s community', 'How much they feel they belong to this subject''s community:'),
        ('I belong at a 4-year college/university', 'How much they feel they belong at a 4-year college:'),
        ('How confident are you right now that you can solve problems like the one you want to work on today - on your own?', 'How confident they are they can solve problems like this on their own:'),
        ('How confident are you right now that you can solve problems like the one you worked on today - on your own?', NULL),
        ('I can get accepted to a 4-year college/university', 'How sure they are they can get accepted to a 4-year college:')) AS construct_questions (question_text, heading)
WHERE
    sq.question_text = construct_questions.question_text;

INSERT INTO upchieve.question_tags (name)
    VALUES ('mattering'), ('belonging'), ('confidence');

INSERT INTO upchieve.survey_questions_question_tags (survey_question_id, question_tag_id)
SELECT
    sq.id,
    qt.id
FROM (
    VALUES ('I feel like someone cares about how I''m doing academically', 'mattering'),
        ('I feel like I belong to the %s community', 'belonging'),
        ('I belong at a 4-year college/university', 'belonging'),
        ('How confident are you right now that you can solve problems like the one you worked on today - on your own?', 'confidence'),
        ('How confident are you right now that you can solve problems like the one you want to work on today - on your own?', 'confidence'),
        ('I can get accepted to a 4-year college/university', 'confidence')) AS question_constructs (question_text, construct)
    JOIN upchieve.survey_questions sq ON sq.question_text = question_constructs.question_text
    JOIN upchieve.question_tags qt ON qt.name = question_constructs.construct;

-- Each construct question can stand in for the question a pre survey asks at its second step.
CREATE TEMPORARY TABLE step_alternatives AS
SELECT
    *
FROM (
    VALUES ('How well do you understand the topic you want to talk about today?', 'I feel like someone cares about how I''m doing academically'),
        ('How well do you understand the topic you want to talk about today?', 'I feel like I belong to the %s community'),
        ('How well do you understand the topic you want to talk about today?', 'How confident are you right now that you can solve problems like the one you want to work on today - on your own?'),
        ('Where are you in the process of reaching your goal?', 'I feel like someone cares about how I''m doing academically'),
        ('Where are you in the process of reaching your goal?', 'I belong at a 4-year college/university'),
        ('Where are you in the process of reaching your goal?', 'I can get accepted to a 4-year college/university')) AS step_alternatives (replaced_question_text, question_text);

-- Saved answers point at the survey they were given in, so each survey whose questions change gets a new version
-- instead. Subway serves each subject its newest survey.
CREATE TEMPORARY TABLE survey_versions AS
SELECT
    s.id AS old_survey_id,
    regexp_replace(s.name, ' 1\.0$', '') || ' 1.1' AS name,
    s.role_id,
    s.reward_amount
FROM
    upchieve.surveys s
WHERE
    s.name = 'Student Post-Session Survey College Counseling 1.0'
    OR s.id IN (
        SELECT
            ssq.survey_id
        FROM
            upchieve.surveys_survey_questions ssq
            JOIN upchieve.survey_questions sq ON sq.id = ssq.survey_question_id
            JOIN step_alternatives ON step_alternatives.replaced_question_text = sq.question_text);

INSERT INTO upchieve.surveys (name, role_id, reward_amount)
SELECT
    name,
    role_id,
    reward_amount
FROM
    survey_versions;

ALTER TABLE survey_versions
    ADD COLUMN new_survey_id integer;

UPDATE
    survey_versions
SET
    new_survey_id = s.id
FROM
    upchieve.surveys s
WHERE
    s.name = survey_versions.name;

INSERT INTO upchieve.surveys_context (survey_id, subject_id, survey_type_id)
SELECT
    survey_versions.new_survey_id,
    sc.subject_id,
    sc.survey_type_id
FROM
    survey_versions
    JOIN upchieve.surveys_context sc ON sc.survey_id = survey_versions.old_survey_id;

-- College confidence is measured by "I can get accepted" alone, so its sibling stops being asked.
INSERT INTO upchieve.surveys_survey_questions (survey_id, survey_question_id, display_priority)
SELECT
    survey_versions.new_survey_id,
    ssq.survey_question_id,
    ssq.display_priority
FROM
    survey_versions
    JOIN upchieve.surveys_survey_questions ssq ON ssq.survey_id = survey_versions.old_survey_id
    JOIN upchieve.survey_questions sq ON sq.id = ssq.survey_question_id
WHERE
    sq.question_text <> 'I can earn a 4-year degree';

-- Prod's 1.0 post surveys show students three of the coach survey's low-rating choices by mistake
-- (upchieve/issues#770), so the copy leaves them out.
INSERT INTO upchieve.survey_questions_response_choices (surveys_survey_question_id, response_choice_id, display_priority)
SELECT
    new_ssq.id,
    sqrc.response_choice_id,
    sqrc.display_priority
FROM
    survey_versions
    JOIN upchieve.surveys_survey_questions new_ssq ON new_ssq.survey_id = survey_versions.new_survey_id
    JOIN upchieve.surveys_survey_questions old_ssq ON old_ssq.survey_id = survey_versions.old_survey_id
        AND old_ssq.survey_question_id = new_ssq.survey_question_id
    JOIN upchieve.survey_questions_response_choices sqrc ON sqrc.surveys_survey_question_id = old_ssq.id
    JOIN upchieve.survey_questions sq ON sq.id = new_ssq.survey_question_id
    JOIN upchieve.survey_response_choices rc ON rc.id = sqrc.response_choice_id
WHERE
    NOT (sq.question_text = 'Sorry to hear that, what happened?'
        AND rc.choice_text IN ('I didn''t know topic', 'Wrong subject', 'Student participation'));

INSERT INTO upchieve.surveys_survey_questions (survey_id, survey_question_id, display_priority)
SELECT
    replaced_ssq.survey_id,
    sq.id,
    replaced_ssq.display_priority
FROM
    survey_versions
    JOIN upchieve.surveys_survey_questions replaced_ssq ON replaced_ssq.survey_id = survey_versions.new_survey_id
    JOIN upchieve.survey_questions replaced_sq ON replaced_sq.id = replaced_ssq.survey_question_id
    JOIN step_alternatives ON step_alternatives.replaced_question_text = replaced_sq.question_text
    JOIN upchieve.survey_questions sq ON sq.question_text = step_alternatives.question_text;

WITH choice_sets (
    choice_set,
    choice_texts
) AS (
    VALUES ('confidence', ARRAY['Not at all', 'A little', 'Somewhat', 'Mostly', 'Extremely']),
        ('agreement', ARRAY['Not at all', 'Sorta but not really', 'Somewhat', 'Mostly', 'A lot'])
),
question_choice_sets (
    question_text, choice_set
) AS (
    VALUES ('How confident are you right now that you can solve problems like the one you want to work on today - on your own?', 'confidence'), ('I feel like someone cares about how I''m doing academically', 'agreement'), ('I feel like I belong to the %s community', 'agreement'), ('I belong at a 4-year college/university', 'agreement'), ('I can get accepted to a 4-year college/university', 'agreement'))
INSERT INTO upchieve.survey_questions_response_choices (surveys_survey_question_id, response_choice_id, display_priority)
SELECT
    ssq.id,
    rc.id,
    choice.n * 10
FROM
    survey_versions
    JOIN upchieve.surveys_survey_questions ssq ON ssq.survey_id = survey_versions.new_survey_id
    JOIN upchieve.survey_questions sq ON sq.id = ssq.survey_question_id
    JOIN question_choice_sets ON question_choice_sets.question_text = sq.question_text
    JOIN choice_sets ON choice_sets.choice_set = question_choice_sets.choice_set
    CROSS JOIN LATERAL unnest(choice_sets.choice_texts)
    WITH ORDINALITY AS choice (choice_text, n)
    JOIN upchieve.survey_response_choices rc ON rc.choice_text = choice.choice_text
ON CONFLICT
    DO NOTHING;

DROP TABLE step_alternatives, survey_versions;

-- migrate:down
-- Subway serves the old versions again. The new ones stay, so answers saved under them still read back, and so do the new
-- pre question, the headings and the display.
DELETE FROM upchieve.surveys_context sc USING upchieve.surveys old_survey, upchieve.surveys new_survey
WHERE sc.survey_id = new_survey.id
    AND new_survey.name = regexp_replace(old_survey.name, ' 1\.0$', '') || ' 1.1'
    AND (old_survey.name = 'Student Post-Session Survey College Counseling 1.0'
        OR old_survey.id IN (
            SELECT
                ssq.survey_id
            FROM
                upchieve.surveys_survey_questions ssq
                JOIN upchieve.survey_questions sq ON sq.id = ssq.survey_question_id
            WHERE
                sq.question_text IN ('How well do you understand the topic you want to talk about today?', 'Where are you in the process of reaching your goal?')));

DELETE FROM upchieve.survey_questions_question_tags sqqt USING upchieve.question_tags qt
WHERE qt.id = sqqt.question_tag_id
    AND qt.name IN ('mattering', 'belonging', 'confidence');

DELETE FROM upchieve.question_tags
WHERE name IN ('mattering', 'belonging', 'confidence');

