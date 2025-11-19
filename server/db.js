import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
dotenv.config();

// Create PostgreSQL connection pool
const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  port: parseInt(process.env.POSTGRES_PORT || '5432'),
  database: process.env.POSTGRES_DB,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  ssl: {
    rejectUnauthorized: false
  }
});

// Initialize database tables
async function initDatabase() {
  const client = await pool.connect();
  
  try {
    // Create blogs table
    await client.query(`
      CREATE TABLE IF NOT EXISTS blogs (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        excerpt TEXT,
        content TEXT,
        category VARCHAR(100),
        image TEXT,
        published BOOLEAN DEFAULT false,
        date DATE DEFAULT CURRENT_DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create clients table
    await client.query(`
      CREATE TABLE IF NOT EXISTS clients (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        logo TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create team_members table
    await client.query(`
      CREATE TABLE IF NOT EXISTS team_members (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        position VARCHAR(255),
        bio TEXT,
        photo TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create careers table
    await client.query(`
      CREATE TABLE IF NOT EXISTS careers (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        location VARCHAR(255),
        type VARCHAR(100),
        experience VARCHAR(100),
        category VARCHAR(100),
        category_color VARCHAR(50),
        description TEXT,
        skills JSONB,
        active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create settings table
    await client.query(`
      CREATE TABLE IF NOT EXISTS settings (
        id SERIAL PRIMARY KEY,
        key VARCHAR(255) UNIQUE NOT NULL,
        value TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Insert default settings if they don't exist
    await client.query(`
      INSERT INTO settings (key, value) 
      VALUES 
        ('show_clients', 'true'),
        ('show_team', 'true'),
        ('show_team_about', 'true')
      ON CONFLICT (key) DO NOTHING;
    `);

    // Insert default team members if table is empty
    const teamCount = await client.query('SELECT COUNT(*) FROM team_members');
    if (parseInt(teamCount.rows[0].count) === 0) {
      await client.query(`
        INSERT INTO team_members (name, position, bio, photo) VALUES 
        ($1, $2, $3, $4),
        ($5, $6, $7, $8),
        ($9, $10, $11, $12),
        ($13, $14, $15, $16),
        ($17, $18, $19, $20),
        ($21, $22, $23, $24)
      `, [
        'Andi Sutrisno', 'CEO & Founder', 'Visionary leader with 10+ years in tech entrepreneurship. Former senior engineer at major tech companies.', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        'Sari Dewi', 'CTO', 'Technology expert specializing in AI and cloud architecture. PhD in Computer Science from ITB.', 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        'Budi Prakoso', 'Head of Product', 'Product strategist with expertise in enterprise software. Former product manager at leading SaaS companies.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        'Maya Indira', 'Head of AI Research', 'AI researcher with publications in top-tier conferences. Specializes in machine learning and natural language processing.', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        'Riko Saputra', 'Head of Engineering', 'Full-stack engineer and team leader. Expert in building scalable systems and mentoring junior developers.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        'Lisa Hartono', 'Head of Business Development', 'Business strategist with deep understanding of Indonesian market. Builds partnerships that drive growth.', 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
      ]);
    }

    // Insert default clients if table is empty
    const clientCount = await client.query('SELECT COUNT(*) FROM clients');
    if (parseInt(clientCount.rows[0].count) === 0) {
      await client.query(`
        INSERT INTO clients (name, description, logo) VALUES 
        ($1, $2, $3),
        ($4, $5, $6),
        ($7, $8, $9),
        ($10, $11, $12),
        ($13, $14, $15),
        ($16, $17, $18)
      `, [
        'TechCorp Indonesia', 'Leading technology company in Southeast Asia', 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=TechCorp',
        'DataFlow Solutions', 'Innovative data analytics platform provider', 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=DataFlow',
        'InnovateLab', 'Research and development in emerging technologies', 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=InnovateLab',
        'CloudFirst Enterprise', 'Cloud-first digital transformation specialists', 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=CloudFirst',
        'AITech Systems', 'Artificial intelligence solutions provider', 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=AITech',
        'SmartBiz Digital', 'Digital business solutions and consulting', 'https://via.placeholder.com/140x70/f1f5f9/64748b?text=SmartBiz'
      ]);
    }

    // Insert default blog posts if table is empty
    const blogCount = await client.query('SELECT COUNT(*) FROM blogs');
    if (parseInt(blogCount.rows[0].count) === 0) {
      await client.query(`
        INSERT INTO blogs (title, excerpt, content, category, image, published, date) VALUES 
        ($1, $2, $3, $4, $5, $6, $7),
        ($8, $9, $10, $11, $12, $13, $14),
        ($15, $16, $17, $18, $19, $20, $21)
      `, [
        'The Future of AI in Indonesian Business', 'Explore how artificial intelligence is reshaping the business landscape in Indonesia and across Southeast Asia.', 'Artificial Intelligence is transforming the way Indonesian businesses operate...', 'AI', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', true, '2024-12-15',
        'Cloud Migration Best Practices', 'Essential strategies for successful cloud transformation and digital infrastructure modernization.', 'Cloud migration has become a critical initiative for businesses...', 'Cloud', 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', true, '2024-12-10',
        'Data Analytics Trends 2024', 'Latest trends in data analytics and business intelligence for Indonesian enterprises.', 'Data analytics continues to evolve with new technologies...', 'Data', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', false, '2024-12-05'
      ]);
    }

    console.log('✅ Database tables initialized successfully');
  } catch (error) {
    console.error('❌ Database initialization error:', error);
    throw error;
  } finally {
    client.release();
  }
}

// Database query functions
const db = {
  // Settings
  async getSetting(key) {
    const result = await pool.query('SELECT value FROM settings WHERE key = $1', [key]);
    return result.rows[0]?.value || null;
  },

  async setSetting(key, value) {
    await pool.query(`
      INSERT INTO settings (key, value) 
      VALUES ($1, $2) 
      ON CONFLICT (key) 
      DO UPDATE SET value = $2, updated_at = CURRENT_TIMESTAMP
    `, [key, value]);
  },

  // Team Members
  async getTeamMembers() {
    const result = await pool.query('SELECT * FROM team_members ORDER BY id');
    return result.rows;
  },

  async createTeamMember(data) {
    const result = await pool.query(`
      INSERT INTO team_members (name, position, bio, photo) 
      VALUES ($1, $2, $3, $4) 
      RETURNING *
    `, [data.name, data.position, data.bio, data.photo]);
    return result.rows[0];
  },

  async updateTeamMember(id, data) {
    const result = await pool.query(`
      UPDATE team_members 
      SET name = $1, position = $2, bio = $3, photo = $4, updated_at = CURRENT_TIMESTAMP 
      WHERE id = $5 
      RETURNING *
    `, [data.name, data.position, data.bio, data.photo, id]);
    return result.rows[0];
  },

  async deleteTeamMember(id) {
    await pool.query('DELETE FROM team_members WHERE id = $1', [id]);
  },

  // Clients
  async getClients() {
    const result = await pool.query('SELECT * FROM clients ORDER BY id');
    return result.rows;
  },

  async createClient(data) {
    const result = await pool.query(`
      INSERT INTO clients (name, description, logo) 
      VALUES ($1, $2, $3) 
      RETURNING *
    `, [data.name, data.description, data.logo]);
    return result.rows[0];
  },

  async updateClient(id, data) {
    const result = await pool.query(`
      UPDATE clients 
      SET name = $1, description = $2, logo = $3, updated_at = CURRENT_TIMESTAMP 
      WHERE id = $4 
      RETURNING *
    `, [data.name, data.description, data.logo, id]);
    return result.rows[0];
  },

  async deleteClient(id) {
    await pool.query('DELETE FROM clients WHERE id = $1', [id]);
  },

  // Blogs
  async getBlogs() {
    const result = await pool.query('SELECT * FROM blogs ORDER BY date DESC');
    return result.rows;
  },

  async createBlog(data) {
    const result = await pool.query(`
      INSERT INTO blogs (title, excerpt, content, category, image, published) 
      VALUES ($1, $2, $3, $4, $5, $6) 
      RETURNING *
    `, [data.title, data.excerpt, data.content, data.category, data.image, data.published]);
    return result.rows[0];
  },

  async updateBlog(id, data) {
    const result = await pool.query(`
      UPDATE blogs 
      SET title = $1, excerpt = $2, content = $3, category = $4, image = $5, published = $6, updated_at = CURRENT_TIMESTAMP 
      WHERE id = $7 
      RETURNING *
    `, [data.title, data.excerpt, data.content, data.category, data.image, data.published, id]);
    return result.rows[0];
  },

  async deleteBlog(id) {
    await pool.query('DELETE FROM blogs WHERE id = $1', [id]);
  },

  // Careers
  async getCareers() {
    const result = await pool.query('SELECT * FROM careers ORDER BY id DESC');
    return result.rows;
  },

  async createCareer(data) {
    const result = await pool.query(`
      INSERT INTO careers (title, location, type, experience, category, category_color, description, skills, active) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
      RETURNING *
    `, [data.title, data.location, data.type, data.experience, data.category, data.categoryColor, data.description, JSON.stringify(data.skills), data.active]);
    return result.rows[0];
  },

  async updateCareer(id, data) {
    const result = await pool.query(`
      UPDATE careers 
      SET title = $1, location = $2, type = $3, experience = $4, category = $5, category_color = $6, description = $7, skills = $8, active = $9, updated_at = CURRENT_TIMESTAMP 
      WHERE id = $10 
      RETURNING *
    `, [data.title, data.location, data.type, data.experience, data.category, data.categoryColor, data.description, JSON.stringify(data.skills), data.active, id]);
    return result.rows[0];
  },

  async deleteCareer(id) {
    await pool.query('DELETE FROM careers WHERE id = $1', [id]);
  }
};

export { pool, db, initDatabase };
