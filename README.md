# CloudLearn ☁️

CloudLearn is a modern, scalable e-learning platform and competitive programming environment. It features a robust **Student Dashboard** with a LeetCode-style practice problem interface, supporting multiple languages and real-time code execution.

The platform is designed with a scalable client-server architecture, utilizing a powerful React frontend and a reliable Node.js backend.

## 🚀 Key Features

- **Interactive Practice Platform**: A split-screen, LeetCode-style coding environment for solving programming challenges.
- **Multi-Language Support**: Write and execute code in JavaScript, Python, C++, Java, and C.
- **AI-Powered Problem Generation**: Integrated with Google Gemini to dynamically generate customized problem descriptions, constraints, and test cases.
- **Instructor & Student Dashboards**: Comprehensive portals for both learning and course management.
- **Modern Tech Stack**: Built with Next.js, tRPC, Prisma (PostgreSQL), and TailwindCSS.
- **Secure Authentication**: Utilizing NextAuth for session management and secure access.

## 🏗️ Architecture

This repository is structured as a monorepo containing:

- `/client`: A powerful Next.js React frontend built with TailwindCSS. It utilizes NextAuth for authentication while consuming API routes from the separate Express backend.
- `/server`: A robust standalone Node.js and Express backend. It hosts a `tRPC` API server as well as custom REST endpoints for authentication and Stripe webhooks. It communicates directly with the PostgreSQL database using Prisma.
- `/Docs`: Documentation related to the Product Requirements Document (PRD).

## 🛠️ Tech Stack

- **Frontend**: Next.js (App Router), React, TailwindCSS, Monaco Editor (for code editing)
- **Backend**: Node.js, Express.js, tRPC
- **Database**: PostgreSQL with Prisma ORM
- **AI Integration**: Google Gemini API
- **Authentication**: NextAuth

## 💻 Running Locally

You must configure two sets of environment variables to run the project.

### 1. Environment Setup

**Client**
Navigate to the `/client` directory and create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
# Add your NextAuth secrets and Gemini API keys here
```

**Server**
Navigate to the `/server` directory and create a `.env` file:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/cloudlearn"
# Add your Stripe testing keys and other backend secrets
```

### 2. Start the Development Servers

To run the application, open two separate terminal windows.

**Backend (Server)**
```bash
cd server
npm install
npm run dev
# Note: Ensure you have pushed your Prisma schema before starting
# npx prisma db push
```

**Frontend (Client)**
```bash
cd client
npm install
npm run dev
```

The client will start at `http://localhost:3000` and the Express API server will listen on `http://localhost:4000`.

## 🤝 Contributing

Contributions are welcome! Please check out our contribution guidelines before submitting a pull request.

## 📄 License

This project is licensed under the MIT License.
