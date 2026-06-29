import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data stores for the mock API
  const db = {
    users: [
      { id: 1, name: 'Student User', email: 'student@example.com', role: 'student' },
      { id: 2, name: 'Mentor User', email: 'mentor@example.com', role: 'mentor' },
      { id: 3, name: 'Admin User', email: 'admin@example.com', role: 'admin' },
      { id: 4, name: 'Course Owner', email: 'owner@example.com', role: 'owner' }
    ],
    courses: [
      { id: 1, course_name: 'Full Stack Development', description: 'Learn to build full-stack apps.', owner_id: 4, status: 'active', progress: 75 },
      { id: 2, course_name: 'UI/UX Design Principles', description: 'Create beautiful user interfaces.', owner_id: 4, status: 'active', progress: 40 },
      { id: 3, course_name: 'Database Architecture', description: 'Design scalable databases.', owner_id: 4, status: 'draft', progress: 0 }
    ],
    lessons: [
      { id: 1, course_id: 1, lesson_name: 'React Fundamentals', version: 'v1.2', updated_by: 2, status: 'published', updated_at: '2023-10-15' },
      { id: 2, course_id: 1, lesson_name: 'Express server setup', version: 'v2.0', updated_by: 2, status: 'published', updated_at: '2023-10-18' },
      { id: 3, course_id: 1, lesson_name: 'Database Integration', version: 'v1.0', updated_by: 2, status: 'draft', updated_at: '2023-10-20' }
    ],
    assignments: [
      { id: 1, course_id: 1, title: 'Build a Todo App', description: 'Create a full stack todo app.', difficulty: 'Medium', deadline: '2023-11-01', status: 'active' },
      { id: 2, course_id: 1, title: 'Design Database Schema', description: 'Design schema for ecommerce.', difficulty: 'Hard', deadline: '2023-11-15', status: 'active' }
    ],
    programs: [
      { id: 1, program_name: 'Summer Internship 2024', participants: 45, status: 'active', delivery_date: '2024-06-01' },
      { id: 2, program_name: 'Fall Bootcamp 2024', participants: 60, status: 'planning', delivery_date: '2024-09-01' }
    ],
    submissions: [
      { id: 1, assignment_id: 1, student_id: 1, status: 'graded', submitted_date: '2023-10-25' }
    ]
  };

  // API Routes
  const apiRouter = express.Router();

  apiRouter.get('/health', (req, res) => res.json({ status: 'ok' }));

  apiRouter.post('/contact', (req, res) => {
    console.log('Contact form submission:', req.body);
    res.json({ success: true, message: 'Message received.' });
  });

  apiRouter.get('/courses', (req, res) => res.json(db.courses));
  apiRouter.get('/lessons', (req, res) => res.json(db.lessons));
  apiRouter.get('/assignments', (req, res) => res.json(db.assignments));
  apiRouter.get('/programs', (req, res) => res.json(db.programs));
  apiRouter.get('/stats', (req, res) => {
    res.json({
      totalUsers: db.users.length * 40,
      totalCourses: db.courses.length * 15,
      totalAssignments: db.assignments.length * 250,
      activePrograms: db.programs.length * 12
    });
  });

  app.use('/api', apiRouter);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
