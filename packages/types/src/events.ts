export type EduFlowEvent =
  | { type: 'LESSON_COMPLETED'; userId: string; lessonId: string; courseId: string }
  | { type: 'COURSE_ENROLLED'; userId: string; courseId: string }
  | { type: 'COURSE_COMPLETED'; userId: string; courseId: string }
  | { type: 'QUIZ_SUBMITTED'; userId: string; quizId: string; score: number }
  | { type: 'ASSIGNMENT_SUBMITTED'; userId: string; assignmentId: string }
  | { type: 'SESSION_STARTED'; sessionId: string; courseId: string }
  | { type: 'SESSION_ENDED'; sessionId: string; duration: number }
  | { type: 'PAYMENT_SUCCEEDED'; userId: string; courseId: string; amount: number }
