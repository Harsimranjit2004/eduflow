export type EnrollmentStatus = 'ACTIVE' | 'COMPLETED' | 'CANCELLED'

export type Enrollment = {
  id: string
  userId: string
  courseId: string
  status: EnrollmentStatus
  progress: number
  enrolledAt: Date
  completedAt?: Date
}

export type LessonProgress = {
  id: string
  userId: string
  lessonId: string
  completed: boolean
  completedAt?: Date
  timeSpent: number
}
