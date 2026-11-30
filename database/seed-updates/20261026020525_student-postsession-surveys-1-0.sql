-- migrate:up
-- These surveys were created by hand in prod on 2026-07-22. This recreates them as prod has them, and is a no-op there,
-- except that it leaves out three of the coach survey's low-rating choices prod shows students by mistake
-- (upchieve/issues#770).
INSERT INTO upchieve.surveys (name, role_id)
SELECT
    new_surveys.name,
    ur.id
FROM (
    VALUES ('Student Post-Session Survey Academics 1.0'),
        ('Student Post-Session Survey College Counseling 1.0')) AS new_surveys (name)
    JOIN upchieve.user_roles ur ON ur.name = 'student'
ON CONFLICT (name)
    DO NOTHING;

INSERT INTO upchieve.survey_questions (question_type_id, question_text, replacement_column_1)
SELECT
    qt.id,
    new_questions.question_text,
    new_questions.replacement_column_1
FROM (
    VALUES ('I feel like someone cares about how I''m doing academically', NULL),
        ('I feel like I belong to the %s community', 'topic_name'),
        ('I can get accepted to a 4-year college/university', NULL),
        ('I belong at a 4-year college/university', NULL),
        ('I can earn a 4-year degree', NULL)) AS new_questions (question_text, replacement_column_1)
    JOIN upchieve.question_types qt ON qt.name = 'multiple choice'
WHERE
    NOT EXISTS (
        SELECT
            1
        FROM
            upchieve.survey_questions sq
        WHERE
            sq.question_text = new_questions.question_text);

INSERT INTO upchieve.surveys_survey_questions (survey_id, survey_question_id, display_priority)
SELECT
    s.id,
    sq.id,
    steps.display_priority
FROM (
    VALUES ('Your goal for this session was to %s. Did UPchieve help you achieve your goal?', 10, 10),
        ('Sorry to hear that, what happened?', 20, 20),
        ('Would you like to favorite your coach %s?', 30, 30),
        ('How confident are you right now that you can solve problems like the one you worked on today - on your own?', 40, NULL),
        ('I feel like someone cares about how I''m doing academically', 50, 40),
        ('I feel like I belong to the %s community', 60, NULL),
        ('I can get accepted to a 4-year college/university', NULL, 50),
        ('I belong at a 4-year college/university', NULL, 60),
        ('I can earn a 4-year degree', NULL, 70),
        ('This can be about the web app, the Academic Coach who helped you, the services UPchieve offers, etc.', 70, 80)) AS questions (question_text, academics, college_counseling)
    CROSS JOIN LATERAL (
        VALUES ('Student Post-Session Survey Academics 1.0', questions.academics), ('Student Post-Session Survey College Counseling 1.0', questions.college_counseling)) AS steps (survey_name, display_priority)
    JOIN upchieve.surveys s ON s.name = steps.survey_name
    JOIN upchieve.survey_questions sq ON sq.question_text = questions.question_text
WHERE
    steps.display_priority IS NOT NULL
    AND NOT EXISTS (
        SELECT
            1
        FROM
            upchieve.surveys_survey_questions ssq
        WHERE
            ssq.survey_id = s.id
            AND ssq.survey_question_id = sq.id);

WITH choice_sets (
    choice_set,
    choice_texts
) AS (
    VALUES ('goal', ARRAY['Not at all', 'Sorta but not really', 'I guess so', 'I''m def closer to my goal', 'GOAL ACHIEVED']),
        ('low rating', ARRAY['Rude coach', 'Coach didn''t know topic', 'Coach slow to respond', 'Ran out of time', 'Tech issue', 'Other']),
        ('favorite', ARRAY['Yes', 'Maybe later']),
        ('confidence', ARRAY['Not at all', 'A little', 'Somewhat', 'Mostly', 'Extremely']),
        ('agreement', ARRAY['Not at all', 'Sorta but not really', 'Somewhat', 'Mostly', 'A lot']),
        ('free response', ARRAY['Your thoughts'])
),
question_choice_sets (
    question_text, choice_set
) AS (
    VALUES ('Your goal for this session was to %s. Did UPchieve help you achieve your goal?', 'goal'), ('Sorry to hear that, what happened?', 'low rating'), ('Would you like to favorite your coach %s?', 'favorite'), ('How confident are you right now that you can solve problems like the one you worked on today - on your own?', 'confidence'), ('I feel like someone cares about how I''m doing academically', 'agreement'), ('I feel like I belong to the %s community', 'agreement'), ('I can get accepted to a 4-year college/university', 'agreement'), ('I belong at a 4-year college/university', 'agreement'), ('I can earn a 4-year degree', 'agreement'), ('This can be about the web app, the Academic Coach who helped you, the services UPchieve offers, etc.', 'free response'))
INSERT INTO upchieve.survey_questions_response_choices (surveys_survey_question_id, response_choice_id, display_priority)
SELECT
    ssq.id,
    rc.id,
    choice.n * 10
FROM
    upchieve.surveys s
    JOIN upchieve.surveys_survey_questions ssq ON ssq.survey_id = s.id
    JOIN upchieve.survey_questions sq ON sq.id = ssq.survey_question_id
    JOIN question_choice_sets ON question_choice_sets.question_text = sq.question_text
    JOIN choice_sets ON choice_sets.choice_set = question_choice_sets.choice_set
    CROSS JOIN LATERAL unnest(choice_sets.choice_texts)
    WITH ORDINALITY AS choice (choice_text, n)
    JOIN upchieve.survey_response_choices rc ON rc.choice_text = choice.choice_text
WHERE
    s.name IN ('Student Post-Session Survey Academics 1.0', 'Student Post-Session Survey College Counseling 1.0')
ON CONFLICT (response_choice_id,
    surveys_survey_question_id)
    DO NOTHING;

INSERT INTO upchieve.surveys_context (survey_id, subject_id, survey_type_id)
SELECT
    s.id,
    sub.id,
    st.id
FROM (
    VALUES ('Student Post-Session Survey Academics 1.0', ARRAY['prealgebra', 'algebraOne', 'algebraTwo', 'geometry', 'trigonometry', 'precalculus', 'calculusAB', 'calculusBC', 'statistics', 'biology', 'chemistry', 'physicsOne', 'physicsTwo', 'environmentalScience', 'satMath', 'satReading', 'humanitiesEssays', 'integratedMathOne', 'integratedMathTwo', 'integratedMathThree', 'integratedMathFour', 'reading', 'usHistory', 'essayPlanning', 'essayFeedback', 'worldHistory', '8thGradeMath', '6thGradeMath', '7thGradeMath', 'actMath', 'apCompSciPrinciples', 'apCompSciA', 'middleSchoolScience', 'middleSchoolSocialStudies', 'apGeography', 'actEnglish', 'apStatistics', 'apPsychology', 'apChemistry', 'apEnvironmentalScience', 'apusHistory', 'apWorldHistory', 'apPhysics1', 'onboarding', 'apCalculusAB', 'apBiology', 'ap_geography']),
        ('Student Post-Session Survey College Counseling 1.0', ARRAY['essays', 'planning', 'applications', 'collegePrep', 'collegeList', 'collegeApps', 'applicationEssays', 'financialAid'])) AS contexts (survey_name, subject_names)
    CROSS JOIN LATERAL unnest(contexts.subject_names) AS subject_name
    JOIN upchieve.surveys s ON s.name = contexts.survey_name
    JOIN upchieve.subjects sub ON sub.name = subject_name
    JOIN upchieve.survey_types st ON st.name = 'postsession'
WHERE
    NOT EXISTS (
        SELECT
            1
        FROM
            upchieve.surveys_context sc
        WHERE
            sc.survey_id = s.id
            AND sc.subject_id = sub.id
            AND sc.survey_type_id = st.id);

-- migrate:down
