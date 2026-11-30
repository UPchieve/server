export const POST_SESSION_SURVEYS = {
  STUDENT_DEFAULT: 'Student Post-Session Survey',
  STUDENT_REFLECTION: 'Student Post-Session Reflection Survey',
  STUDENT_REFLECTION_AND_CORE:
    'Student Post-Session Reflection and Core Survey',
  // Each version of these adds its number to the name, like ' 1.1'. Students get the newest.
  STUDENT_ACADEMICS: 'Student Post-Session Survey Academics',
  STUDENT_COLLEGE_COUNSELING: 'Student Post-Session Survey College Counseling',
} as const
