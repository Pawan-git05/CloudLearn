md
🗄 CloudLearn – Database Design Document

Version: 1.0
Database: PostgreSQL (Neon)
ORM: Prisma

1️⃣ Core Entities
User
Field	Type	Notes
id	UUID	Primary key
email	String	Unique
role	Enum	STUDENT / INSTRUCTOR / ADMIN
createdAt	DateTime	

Indexes:

Unique(email)

Course
Field	Type	Notes
id	UUID	
title	String	
description	Text	
price	Decimal	
instructorId	FK → User	
published	Boolean	

Indexes:

instructorId

Lesson
Field	Type
id	UUID
courseId	FK
title	String
videoUrl	String
order	Int

Indexes:

courseId

Enrollment
Field	Type
id	UUID
userId	FK
courseId	FK
createdAt	DateTime

Constraints:

Unique(userId, courseId)

Quiz
Field	Type
id	UUID
lessonId	FK
QuizAttempt
Field	Type
id	UUID
userId	FK
quizId	FK
score	Float
createdAt	DateTime
Payment
Field	Type
id	UUID
userId	FK
courseId	FK
stripePaymentId	String
status	String

Unique:

stripePaymentId

Review
Field	Type
id	UUID
userId	FK
courseId	FK
rating	Int
comment	String

Constraint:

Unique(userId, courseId)

2️⃣ Relationships

One Instructor → Many Courses

One Course → Many Lessons

Many Students ↔ Many Courses (via Enrollment)

One Lesson → One Quiz

One Quiz → Many Attempts

3️⃣ Data Integrity Rules

Email must be unique

One enrollment per user per course

Payment must exist before enrollment

Cascade deletes handled carefully

4️⃣ Indexing Strategy

Index:

userId

courseId

instructorId

quizId

stripePaymentId