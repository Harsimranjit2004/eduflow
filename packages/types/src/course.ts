export type SubjectType =
  | 'LANGUAGE'
  | 'CODING'
  | 'MACHINE_LEARNING'
  | 'MATH'
  | 'DESIGN'
  | 'GENERAL'

export type CourseLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'

export type CourseStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'

export type LessonType =
  | 'VIDEO'
  | 'TEXT'
  | 'QUIZ'
  | 'ASSIGNMENT'
  | 'CODE_CHALLENGE'
  | 'AUDIO'
  | 'LIVE_SESSION'

export type Course = {
  id: string
  title: string
  description: string
  subjectType: SubjectType
  level: CourseLevel
  status: CourseStatus
  instructorId: string
  thumbnailUrl?: string
  price: number
  language?: string
  targetLanguage?: string
  createdAt: Date
  updatedAt: Date
}

export type Module = {
  id: string
  courseId: string
  title: string
  order: number
  createdAt: Date
}

export type Lesson = {
  id: string
  moduleId: string
  title: string
  type: LessonType
  order: number
  content?: string
  videoUrl?: string
  duration?: number
  createdAt: Date
}
