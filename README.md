# EmergeEd LMS

EmergeEd is a modern Learning Management System (LMS) built for educational institutes. It provides a comprehensive platform for managing courses, students, teachers, assignments, and more.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Supabase account ([Sign up free](https://supabase.com))

### Setup in 3 Steps

1. **Install dependencies**
   ```sh
   npm install
   ```

2. **Configure Supabase**
   - Follow the [Setup Checklist](./SETUP_CHECKLIST.md) or [Quick Start Guide](./QUICK_START.md)
   - Create `.env.local` with your Supabase credentials:
     ```env
     VITE_SUPABASE_URL=your_supabase_url
     VITE_SUPABASE_ANON_KEY=your_anon_key
     ```

3. **Start development**
   ```sh
   npm run dev
   ```

Visit http://localhost:8080 🎉

## 📚 Documentation

- **[Setup Checklist](./SETUP_CHECKLIST.md)** - Step-by-step setup guide
- **[Quick Start](./QUICK_START.md)** - Get started in 5 minutes
- **[Supabase Setup](./SUPABASE_SETUP.md)** - Complete Supabase configuration
- **[Implementation Notes](./IMPLEMENTATION_NOTES.md)** - Technical details
- **[Integration Summary](./SUPABASE_INTEGRATION_SUMMARY.md)** - What's implemented

## 🏗️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Navigation
- **React Query** - Data fetching & caching
- **Framer Motion** - Animations

### Backend
- **Supabase** - Backend as a Service
  - PostgreSQL database
  - Real-time subscriptions
  - Authentication
  - Storage
  - Row Level Security

## ✨ Features

### Implemented ✅
- 📚 Course catalog with filtering
- 🔍 Course detail pages
- 👨‍🏫 Teacher profiles
- 📊 Dashboard layouts
- 🎨 Responsive design
- ⚡ Fast data loading with caching
- 🔄 Loading & error states

### Coming Soon 🚧
- 🔐 User authentication
- 📝 Assignment submission
- 💬 Announcements system
- 📹 Video lecture player
- 💳 Payment integration
- 📈 Progress tracking
- 🔔 Notifications

## 🗂️ Project Structure

```
emergeed/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components
│   ├── lib/            # Supabase client & utilities
│   ├── services/       # API service functions
│   ├── hooks/          # Custom React hooks
│   ├── types/          # TypeScript type definitions
│   └── data/           # Mock data (being phased out)
├── supabase_migration.sql    # Database schema
├── supabase_seed_data.sql    # Sample data
└── docs/               # Documentation files
```

## 🛠️ Development

### Available Commands

```sh
# Development
npm run dev              # Start dev server

# Building
npm run build           # Production build
npm run build:dev       # Development build

# Testing
npm run test            # Run tests once
npm run test:watch      # Watch mode

# Code Quality
npm run lint            # Lint code
npm run preview         # Preview production build
```

### Environment Variables

Create `.env.local` in the project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

See `.env.example` for reference.

## 🗄️ Database

### Schema
The database includes 10 core tables:
- `users` - User accounts
- `teachers` - Teacher profiles
- `students` - Student profiles
- `courses` - Course catalog
- `lectures` - Video lectures
- `enrollments` - Course enrollments
- `assignments` - Course assignments
- `assignment_submissions` - Student submissions
- `announcements` - Platform announcements
- `payments` - Payment transactions

### Setup Database
1. Run `supabase_migration.sql` in Supabase SQL Editor
2. Run `supabase_seed_data.sql` for sample data

## 🎨 UI Components

Built with [shadcn/ui](https://ui.shadcn.com/) components:
- Buttons, Cards, Badges
- Forms, Inputs, Selects
- Dialogs, Dropdowns, Tooltips
- Tables, Tabs, Progress bars
- And 40+ more components

## 🔒 Security

- Environment variables for sensitive data
- Supabase Row Level Security (RLS) ready
- Type-safe API calls
- Input validation
- HTTPS only in production

## 📱 Responsive Design

Fully responsive across all devices:
- 📱 Mobile (375px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1920px+)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

- 📖 Check the [documentation](./SUPABASE_SETUP.md)
- 🐛 Report issues on GitHub
- 💬 Join our community discussions

## 🙏 Acknowledgments

- [Supabase](https://supabase.com) - Backend infrastructure
- [shadcn/ui](https://ui.shadcn.com) - UI components
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [React Query](https://tanstack.com/query) - Data fetching

---

**Built with ❤️ for education**
