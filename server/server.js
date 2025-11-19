import express from 'express';
import cors from 'cors';
import { db, initDatabase } from './db.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database on startup
initDatabase().catch(console.error);

// Authentication middleware (simple check)
const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || authHeader !== 'Bearer admin_authenticated') {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

// Public API endpoints (no auth required)

// GET /api/settings
app.get('/api/settings', async (req, res) => {
  try {
    const showClients = await db.getSetting('show_clients');
    const showTeam = await db.getSetting('show_team');
    const showTeamAbout = await db.getSetting('show_team_about');
    
    res.json({
      show_clients: showClients === 'true',
      show_team: showTeam === 'true',
      show_team_about: showTeamAbout === 'true'
    });
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/team-members
app.get('/api/team-members', async (req, res) => {
  try {
    const teamMembers = await db.getTeamMembers();
    res.json(teamMembers);
  } catch (error) {
    console.error('Error fetching team members:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/clients
app.get('/api/clients', async (req, res) => {
  try {
    const clients = await db.getClients();
    res.json(clients);
  } catch (error) {
    console.error('Error fetching clients:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/blogs
app.get('/api/blogs', async (req, res) => {
  try {
    const blogs = await db.getBlogs();
    res.json(blogs);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/careers
app.get('/api/careers', async (req, res) => {
  try {
    const careers = await db.getCareers();
    // Parse skills JSON for each career
    const careersWithParsedSkills = careers.map(career => ({
      ...career,
      skills: typeof career.skills === 'string' ? JSON.parse(career.skills) : career.skills
    }));
    res.json(careersWithParsedSkills);
  } catch (error) {
    console.error('Error fetching careers:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Protected API endpoints (auth required)

// Settings endpoints
app.put('/api/admin/settings', requireAuth, async (req, res) => {
  try {
    const { show_clients, show_team, show_team_about } = req.body;
    
    if (show_clients !== undefined) {
      await db.setSetting('show_clients', show_clients.toString());
    }
    
    if (show_team !== undefined) {
      await db.setSetting('show_team', show_team.toString());
    }

    if (show_team_about !== undefined) {
      await db.setSetting('show_team_about', show_team_about.toString());
    }
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error updating settings:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Team member endpoints
app.post('/api/admin/team-members', requireAuth, async (req, res) => {
  try {
    const teamMember = await db.createTeamMember(req.body);
    res.status(201).json(teamMember);
  } catch (error) {
    console.error('Error creating team member:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.put('/api/admin/team-members/:id', requireAuth, async (req, res) => {
  try {
    const teamMember = await db.updateTeamMember(req.params.id, req.body);
    if (!teamMember) {
      return res.status(404).json({ error: 'Team member not found' });
    }
    res.json(teamMember);
  } catch (error) {
    console.error('Error updating team member:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.delete('/api/admin/team-members/:id', requireAuth, async (req, res) => {
  try {
    await db.deleteTeamMember(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting team member:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Client endpoints
app.post('/api/admin/clients', requireAuth, async (req, res) => {
  try {
    const client = await db.createClient(req.body);
    res.status(201).json(client);
  } catch (error) {
    console.error('Error creating client:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.put('/api/admin/clients/:id', requireAuth, async (req, res) => {
  try {
    const client = await db.updateClient(req.params.id, req.body);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }
    res.json(client);
  } catch (error) {
    console.error('Error updating client:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.delete('/api/admin/clients/:id', requireAuth, async (req, res) => {
  try {
    await db.deleteClient(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting client:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Blog endpoints
app.post('/api/admin/blogs', requireAuth, async (req, res) => {
  try {
    const blog = await db.createBlog(req.body);
    res.status(201).json(blog);
  } catch (error) {
    console.error('Error creating blog:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.put('/api/admin/blogs/:id', requireAuth, async (req, res) => {
  try {
    const blog = await db.updateBlog(req.params.id, req.body);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    res.json(blog);
  } catch (error) {
    console.error('Error updating blog:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.delete('/api/admin/blogs/:id', requireAuth, async (req, res) => {
  try {
    await db.deleteBlog(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting blog:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Career endpoints
app.post('/api/admin/careers', requireAuth, async (req, res) => {
  try {
    const career = await db.createCareer(req.body);
    res.status(201).json(career);
  } catch (error) {
    console.error('Error creating career:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.put('/api/admin/careers/:id', requireAuth, async (req, res) => {
  try {
    const career = await db.updateCareer(req.params.id, req.body);
    if (!career) {
      return res.status(404).json({ error: 'Career not found' });
    }
    res.json(career);
  } catch (error) {
    console.error('Error updating career:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.delete('/api/admin/careers/:id', requireAuth, async (req, res) => {
  try {
    await db.deleteCareer(req.params.id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting career:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Admin login endpoint
app.post('/api/admin/login', async (req, res) => {
  const { username, password } = req.body;
  
  // Simple credential check (in production, use proper authentication)
  if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
    res.json({ 
      success: true, 
      token: 'admin_authenticated',
      user: { username }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 API server running on port ${PORT}`);
  console.log(`📊 Using PostgreSQL database: ${process.env.POSTGRES_DB}`);
});

export default app;
