# 🏋️ Gym Planner AI

An intelligent, AI-powered training plan generator that creates personalized workout programs tailored to your fitness goals, experience level, and available equipment. Get a complete, customized training plan in seconds using advanced AI technology.

## 📋 Table of Contents
- [Features](#features)
- [Who Is This For?](#who-is-this-for)
- [Screenshots](#screenshots)
- [Technologies](#technologies)
- [Project Setup](#project-setup)
- [Architecture](#architecture)

---

## ✨ Features

- **AI-Powered Plan Generation**: Uses OpenRouter API with advanced LLMs to create intelligent, personalized workout plans
- **Personalized Questionnaire**: Tailored onboarding that collects information about your:
  - Primary fitness goal (weight loss, muscle gain, strength, endurance, etc.)
  - Current fitness experience level (beginner, intermediate, advanced)
  - Training frequency (3-5 days per week)
  - Available session length
  - Equipment access (home, basic, or full gym)
  - Preferred workout split
  - Any injuries or limitations

- **Comprehensive Training Plans**: Generate detailed plans including:
  - Weekly workout schedules
  - Exercise selection with sets, reps, and rest periods
  - RPE (Rate of Perceived Exertion) guidance
  - Progression strategies
  - Exercise alternatives

- **Regenerate Plans**: Easily create new versions of your training plan while maintaining version history
- **Secure Authentication**: Neon Auth integration for safe user account management
- **Data Persistence**: All plans and profiles saved in PostgreSQL via Neon DB

---

## 👥 Who Is This For?

- **Fitness Beginners**: People new to strength training who need structure and guidance
- **Busy Professionals**: Those who need efficient, time-based workout plans
- **Home Gym Enthusiasts**: Users training without access to full gym equipment
- **Fitness Enthusiasts Seeking Personalization**: Anyone wanting an AI-customized program tailored to their specific situation
- **People with Specific Limitations**: Those recovering from injuries or with specific training constraints

---

## 📸 Screenshots

### Homepage
![Homepage](./Images/HomePage.png)
The landing page showcasing Gym Planner AI's value proposition with quick access to get started or sign in.

### Onboarding Questionnaire
![Onboarding](./Images/OnBoarding.png)
The personalized questionnaire where users provide details about their fitness goals, experience, and constraints to generate an accurate training plan.

### Generated Training Plan
![Training Plan](./Images/TrainingPlan_GenAi.png)
The AI-generated training plan displaying your complete workout program with exercises, sets, reps, and progression strategy.

---

## 🛠️ Technologies

### **Frontend**
- **React 18+** - UI library for building interactive components
- **TypeScript** - Type-safe JavaScript for robust code quality
- **Vite** - Lightning-fast build tool and dev server
- **Lucide React** - Beautiful, consistent icon library
- **CSS-in-JS** - Custom styling system with CSS variables

### **Backend**
- **Node.js** - JavaScript runtime for server-side development
- **Express.js** - Minimal and flexible web framework
- **TypeScript** - Type safety for backend code

### **Database & ORM**
- **Neon DB** - Serverless PostgreSQL database on AWS
- **Prisma ORM** - Type-safe database client with auto-generated types
- **PostgreSQL** - Robust, reliable relational database

### **Authentication**
- **Neon Auth** - Built-in authentication service for Neon users
- **Secure Session Management** - Cookie-based authentication with CORS support

### **AI & Language Models**
- **OpenRouter API** - Unified API for accessing multiple AI models
- **Advanced LLMs** - State-of-the-art language models for intelligent plan generation
- **JSON Response Formatting** - Structured AI outputs for reliable parsing

### **Development Tools**
- **tsx** - TypeScript execution for Node.js
- **ESLint** - Code quality and style enforcement
- **Tailwind CSS** - Utility-first CSS framework for styling

---

## 🏗️ Architecture

### Data Flow

```
User Registration/Login (Neon Auth)
         ↓
Landing Page (React)
         ↓
User Onboarding Form (React)
         ↓
Questionnaire Submission → Backend (Express)
         ↓
Profile Saved (Prisma → Neon DB PostgreSQL)
         ↓
AI Plan Generation Request → OpenRouter API (LLM)
         ↓
AI Response Processing & Training Plan Created
         ↓
Training Plan Stored (Prisma → Neon DB)
         ↓
Plan Display (React Frontend)
         ↓
User Can View, Regenerate, or Manage Multiple Versions
```

### Folder Structure

```
├── src/                          # Frontend (React + TypeScript)
│   ├── pages/
│   │   ├── Home.tsx             # Landing page
│   │   ├── Onboarding.tsx       # User questionnaire
│   │   └── Profile.tsx          # Training plan display
│   ├── components/
│   │   ├── layout/              # Navbar and layout components
│   │   ├── ui/                  # Reusable UI components
│   │   └── plan/                # Plan-specific components
│   ├── context/
│   │   └── AuthContext.tsx      # Global auth state
│   ├── lib/
│   │   ├── api.ts              # API client
│   │   └── auth.ts             # Auth client setup
│   └── types/                   # TypeScript types
│
├── server/                        # Backend (Node.js + Express)
│   ├── src/
│   │   ├── routes/
│   │   │   ├── profile.ts       # User profile endpoints
│   │   │   └── plan.ts          # Plan generation & retrieval
│   │   ├── lib/
│   │   │   ├── ai.ts            # OpenRouter API integration
│   │   │   └── prisma.ts        # Prisma client config
│   │   ├── index.ts             # Express server setup
│   │   └── types/               # Shared TypeScript types
│   ├── prisma/
│   │   └── schema.prisma        # Database schema
│   └── package.json
│
└── Images/                        # Screenshots
    ├── HomePage.png
    ├── OnBoarding.png
    └── TrainingPlan_GenAi.png
```

### Key Components

**Frontend (React + TypeScript)**
- `HomePage.tsx` - Marketing landing page with CTAs
- `Onboarding.tsx` - Multi-field questionnaire form
- `Profile.tsx` - Training plan display and management
- `AuthContext.tsx` - Global state for user and plan data
- UI Components - Reusable Button, Card, Select, Input, TextArea

**Backend (Node.js + Express + TypeScript)**
- `routes/profile.ts` - POST/UPSERT user fitness profiles
- `routes/plan.ts` - POST generate plans, GET retrieve plans
- `lib/ai.ts` - OpenRouter API integration with prompt engineering
- `lib/prisma.ts` - Prisma client initialization

**Database (Prisma + PostgreSQL)**
- `user_profiles` - Stores fitness goals, experience, and constraints
- `training_plans` - Stores generated plans with version tracking

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Neon DB account (free tier available at neon.tech)
- OpenRouter API key (get it at openrouter.ai)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd "Full Stack/PERN Project (Gym Planer)"
```

2. **Install dependencies**

Frontend:
```bash
npm install
```

Backend:
```bash
cd server
npm install
cd ..
```

3. **Setup environment variables**

Create `.env` in root directory:
```env
VITE_API_URL=http://localhost:3001
VITE_NEON_AUTH_URL=https://your-neon-auth-url.neonauth.com/neondb/auth
```

Create `server/.env`:
```env
PORT=3001
DATABASE_URL=postgresql://user:password@ep-xxx.ap-southeast-1.aws.neon.tech/neondb
OPEN_ROUTER_KEY=sk-or-YOUR-KEY-HERE
BASE_URL=http://localhost:3001
```

4. **Setup Database**
```bash
cd server
npx prisma migrate dev --name init
cd ..
```

5. **Run the application**

**Terminal 1 - Frontend** (from root):
```bash
npm run dev
```

**Terminal 2 - Backend** (from server directory):
```bash
npm run dev:server
```

Visit `http://localhost:5173` to see the app running.

---

## 💾 How It Works

1. **User Signs Up** 
   - Neon Auth handles secure registration and email verification

2. **Onboarding Questionnaire** 
   - User provides fitness goals, experience level, schedule, equipment, and constraints

3. **Profile Creation** 
   - Data validated and saved to PostgreSQL via Prisma ORM

4. **AI Plan Generation** 
   - Backend sends user profile to OpenRouter API
   - Advanced LLM generates structured JSON training plan
   - Plan includes weekly schedule, exercises, sets/reps, and progression

5. **Plan Storage** 
   - Generated plan saved to database with version control

6. **Plan Display** 
   - React frontend renders interactive training plan
   - Shows goal, frequency, split, exercises with all details

7. **Regenerate** 
   - Users can create new plan versions anytime
   - Previous versions maintained in database

---

## 🔐 Security Features

- **Secure Authentication** via Neon Auth with email verification
- **Type Safety** with TypeScript across entire stack
- **Input Validation** on both frontend and backend
- **HTTPS Ready** for production deployment
- **PostgreSQL Security** with Neon's enterprise-grade infrastructure
- **Environment Variables** for all sensitive data
- **CORS Configuration** for safe cross-origin requests

---

## 📈 Performance

- **Fast Page Loads** with Vite's optimized bundling
- **Efficient Database Queries** through Prisma's optimized operations
- **AI Response Caching** potential for frequently requested templates
- **Lazy Loading** of plan components for better UX

---

## 🔮 Future Enhancements

- [ ] Progress tracking and workout logging
- [ ] Exercise video demonstrations and form guides
- [ ] Social sharing of training plans
- [ ] Community workout templates
- [ ] Mobile app with offline support
- [ ] Real-time progress analytics
- [ ] Integration with fitness wearables

---

## 📝 License

This project is provided as-is for educational and personal use.

---

## 🙌 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

---

## 📧 Support

For issues or questions, please open an issue in the repository.

---

**Built with ❤️ using TypeScript, React, Node.js, Prisma ORM, Neon DB, Neon Auth, and OpenRouter AI**
