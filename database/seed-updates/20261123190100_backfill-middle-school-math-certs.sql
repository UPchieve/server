-- migrate:up
INSERT INTO upchieve.users_certifications (user_id, certification_id, created_at, updated_at)
SELECT
    uc.user_id,
    ms_cert.id,
    GREATEST (MIN(uc.updated_at), ms_cert.created_at),
    GREATEST (MIN(uc.updated_at), ms_cert.created_at)
FROM
    upchieve.users_certifications uc
    JOIN upchieve.certification_subject_unlocks csu ON csu.certification_id = uc.certification_id
    JOIN upchieve.subjects ON subjects.id = csu.subject_id
    JOIN upchieve.certifications ms_cert ON ms_cert.name = subjects.name
WHERE
    ms_cert.name IN ('6thGradeMath', '7thGradeMath', '8thGradeMath')
    AND uc.certification_id <> ms_cert.id
GROUP BY
    uc.user_id,
    ms_cert.id
ON CONFLICT (user_id,
    certification_id)
    DO NOTHING;

-- migrate:down
