# Job Board Platform

A modern, full-featured job board platform built with Next.js, TypeScript, MongoDB, and Tailwind CSS.

## Features

- **Public job listings** - Browse all available job postings
- **Search and filtering** - Search by keywords, location, and job type
- **Job detail pages** - Comprehensive information for each job
- **Admin job posting** - Internal admin interface to create new job listings
- **Responsive design** - Works on all device sizes
- **SEO optimized** - Proper metadata for each job page
- **Modern UI/UX** - Clean, professional design

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- MongoDB
- Mongoose
- Lucide React (icons)

## Prerequisites

- Node.js 18+ 
- MongoDB (local or cloud instance)

## Getting Started

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd job_board_platform
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory and add your MongoDB URI:
   ```env
   MONGODB_URI=your_mongodb_connection_string_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Environment Variables

Create a `.env.local` file with the following variable:

```
MONGODB_URI=your_mongodb_connection_string_here
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Folder Structure

```
├── app/                    # Next.js App Router pages
│   ├── (admin)/            # Admin section (job posting)
│   ├── (jobs)/             # Job listings and detail pages
│   ├── (public)/           # Public home page
│   ├── actions.ts          # Server actions
│   └── layout.tsx          # Root layout
├── components/             # Reusable React components
│   ├── jobs/               # Job-specific components
│   ├── layout/             # Layout components
│   └── ui/                 # Reusable UI components
├── lib/                    # Utility functions
├── models/                 # Mongoose models
└── public/                 # Static assets
```

## API Routes

- `GET /jobs` - Browse all jobs with search and filtering
- `GET /jobs/[id]` - Individual job detail page
- `GET /admin/create` - Job posting form
- `POST /api/jobs` - Create new job (via server action)

## Database Models

### Job Model
- `title` - Job title (required)
- `company` - Company name (required)
- `location` - Job location (required)
- `type` - Job type (Full-time, Part-time, Remote) (required)
- `salaryRange` - Salary range (required)
- `description` - Job description (required)
- `tags` - Array of tags for the job
- `createdAt` - Creation timestamp

## Deployment

The application is ready for deployment on platforms like Vercel, Netlify, or any Node.js hosting service. Make sure to set the `MONGODB_URI` environment variable in your deployment environment.

## Production Readiness

- ✅ Server-side rendering for SEO
- ✅ Responsive design
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states
- ✅ Database indexing
- ✅ TypeScript type safety
- ✅ Clean, maintainable code structure

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License.