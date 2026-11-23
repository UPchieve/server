-- migrate:up
INSERT INTO upchieve.quiz_certification_grants (quiz_id, certification_id, created_at, updated_at)
SELECT DISTINCT
    qcg.quiz_id,
    ms_cert.id,
    NOW(),
    NOW()
FROM
    upchieve.quiz_certification_grants qcg
    JOIN upchieve.certification_subject_unlocks csu ON csu.certification_id = qcg.certification_id
    JOIN upchieve.subjects ON subjects.id = csu.subject_id
    JOIN upchieve.certifications ms_cert ON ms_cert.name = subjects.name
WHERE
    ms_cert.name IN ('6thGradeMath', '7thGradeMath', '8thGradeMath')
ON CONFLICT (certification_id,
    quiz_id)
    DO NOTHING;

-- migrate:down
DELETE FROM upchieve.quiz_certification_grants qcg USING upchieve.certifications ms_cert, upchieve.quizzes
WHERE qcg.certification_id = ms_cert.id
    AND qcg.quiz_id = quizzes.id
    AND ms_cert.name IN ('6thGradeMath', '7thGradeMath', '8thGradeMath')
    AND quizzes.name <> ms_cert.name;

