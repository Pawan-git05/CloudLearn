🔗 CloudLearn – API Contract Document

Framework: tRPC
Validation: Zod

1️⃣ Auth Procedures
auth.register

Input:

email

password

Output:

user object

auth.login

Input:

email

password

Output:

session

2️⃣ Course Procedures
course.create

Role: INSTRUCTOR
Input:

title

description

price

course.publish

Role: INSTRUCTOR
Input:

courseId

course.getById

Public

3️⃣ Enrollment Procedures
enrollment.enroll

Role: STUDENT
Requires:

Confirmed payment

4️⃣ Quiz Procedures
quiz.submit

Role: STUDENT
Input:

quizId

answers[]

Output:

score

5️⃣ Payment Procedures
payment.createCheckout

Role: STUDENT
Input:

courseId

Output:

checkoutUrl

payment.webhook

Stripe signature verification

Enrollment creation

Idempotent handling

6️⃣ Admin Procedures
admin.getUsers

Role: ADMIN

admin.deleteCourse

Role: ADMIN