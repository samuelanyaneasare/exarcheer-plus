# Exacheer - AI-Powered Exam Management Platform

Exacheer is a modern, AI-powered exam management platform designed for educators. It allows teachers to generate, manage, and deliver custom exams to students with ease, blending AI-generated questions with manual inputs for complete control over the assessment process.

## 🚀 Features

### For Educators
- **Dashboard**: Overview of total exams, questions, and recent activity
- **Profile Management**: Set up institution, programs, and courses
- **Question Bank**: View, filter, and manage all questions (AI and manual)
- **AI Question Generation**: Generate questions using Google Gemini AI
- **Exam Creation**: Create comprehensive exams with drag-and-drop interface
- **Online Exam Delivery**: Deliver exams with real-time monitoring

### For Students
- **Online Exam Interface**: Take exams with countdown timer and progress tracking
- **Instant Results**: View results immediately after submission
- **Responsive Design**: Works on all devices

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + ShadCN UI
- **Database**: PostgreSQL with Prisma ORM
- **AI Integration**: Google Gemini
- **Authentication**: JWT with bcrypt
- **Deployment**: Vercel-ready

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Google Gemini API key

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/samuelanyaneasare/exacheer.git
cd exacheer
```

**Note**: Replace `samuelanyaneasare` with the actual GitHub username or use the correct repository URL.

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/exacheer"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Google Gemini AI
GOOGLE_GEMINI_API_KEY="your-gemini-api-key-here"

# JWT
JWT_SECRET="your-jwt-secret-here"
```

### 4. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# (Optional) Open Prisma Studio
npm run db:studio
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
exacheer/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   ├── dashboard/         # Dashboard pages
│   │   ├── questions/         # Question management
│   │   ├── exams/            # Exam management
│   │   └── globals.css       # Global styles
│   ├── components/           # Reusable components
│   │   └── ui/              # ShadCN UI components
│   └── lib/                 # Utility functions
│       ├── ai.ts            # AI integration
│       ├── auth.ts          # Authentication
│       ├── db.ts            # Database client
│       └── utils.ts         # General utilities
├── prisma/                  # Database schema
├── public/                  # Static assets
└── package.json
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics

### Questions
- `GET /api/questions` - Get questions with filters
- `POST /api/questions` - Create new question
- `POST /api/questions/generate` - Generate AI question

### Exams
- `GET /api/exams` - Get user's exams
- `POST /api/exams` - Create new exam

## 🎨 UI Components

The project uses ShadCN UI components for a consistent and modern design:

- **Button**: Various button styles and sizes
- **Card**: Content containers with headers and footers
- **Input**: Form input fields
- **Label**: Form labels
- **And more...**

## 🔐 Authentication

The application uses JWT-based authentication:

1. Users register/login through the API
2. JWT tokens are stored in localStorage
3. Protected routes check for valid tokens
4. API routes verify tokens in headers

## 🤖 AI Integration

Google Gemini AI is used for question generation:

1. Users provide topic, difficulty, and course
2. AI generates questions with multiple choice options
3. Users can review and edit before saving
4. Questions are marked as AI-generated

## 📊 Database Schema

The application uses the following main entities:

- **User**: Teacher profiles with authentication
- **Profile**: Institution and program information
- **Program**: Academic programs
- **Course**: Courses within programs
- **Question**: Questions with options and correct answers
- **Exam**: Exam definitions
- **ExamQuestion**: Join table for exam-question relationships

## 🚀 Deployment

### Vercel Deployment

1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production

```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret"
GOOGLE_GEMINI_API_KEY="your-gemini-api-key"
JWT_SECRET="your-production-jwt-secret"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

1. Check the documentation
2. Open an issue on GitHub
3. Contact the development team

## 🔮 Roadmap

- [ ] Student registration and management
- [ ] Advanced exam analytics
- [ ] Question import/export
- [ ] Exam templates
- [ ] Real-time collaboration
- [ ] Mobile app
- [ ] Integration with LMS platforms

---

Built with ❤️ for educators worldwide 