# KaryaLokal

A modern, full-stack web application for showcasing professional IT solutions and AI enablement services. Built with Vue 3, TypeScript, Express, and PostgreSQL.

## Features

- **Dynamic Content Management**: Admin dashboard for managing team members, clients, blogs, and careers
- **Responsive Design**: Beautiful, mobile-friendly UI built with Tailwind CSS
- **Blog System**: Publish and manage blog posts with categories and images
- **Careers Portal**: Post job openings with detailed descriptions and requirements
- **Team Showcase**: Display team members with photos, positions, and bios
- **Client Gallery**: Showcase client logos and partnerships
- **Admin Authentication**: Secure admin panel with authentication
- **PostgreSQL Database**: Robust data storage with Aiven cloud hosting

## Tech Stack

### Frontend
- **Vue 3** - Progressive JavaScript framework with Composition API
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool and dev server
- **Vue Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint & Prettier** - Code quality and formatting

### Backend
- **Express 5** - Web server framework
- **PostgreSQL** - Relational database
- **pg** - PostgreSQL client for Node.js
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### Development Tools
- **Vitest** - Unit testing framework
- **Vue Test Utils** - Vue component testing
- **Nodemon** - Auto-restart server on changes
- **Concurrently** - Run multiple npm scripts simultaneously

## Project Structure

```
karyalokal/
├── src/                    # Frontend Vue application
│   ├── components/         # Reusable Vue components
│   │   └── icons/         # Icon components
│   ├── views/             # Page components
│   │   ├── HomePage.vue
│   │   ├── AboutPage.vue
│   │   ├── BlogPage.vue
│   │   ├── CareersPage.vue
│   │   ├── ContactPage.vue
│   │   ├── AdminLogin.vue
│   │   └── AdminDashboard.vue
│   ├── App.vue            # Root component
│   ├── main.ts            # App entry point
│   └── router/            # Vue Router configuration
├── server/                # Backend Express application
│   ├── server.js          # Express server setup
│   └── db.js             # PostgreSQL database connection & queries
├── public/               # Static assets
└── dist/                 # Build output

```

## Getting Started

### Prerequisites

- Node.js 22+ (LTS recommended)
- npm or pnpm
- PostgreSQL database (or use configured Aiven cloud instance)

### Installation

1. Clone the repository:
```bash
git clone git@github.com:mozezekun/karyalokal.git
cd karyalokal
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
# Database Configuration - PostgreSQL
POSTGRES_HOST=your_postgres_host
POSTGRES_PORT=5432
POSTGRES_DB=karyalokal
POSTGRES_USER=your_username
POSTGRES_PASSWORD=your_password
DATABASE_URL=postgres://username:password@host:port/database?sslmode=require

# Admin Credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_secure_password

# Feature Flags
SHOW_CLIENT_ENABLED=true
VITE_SHOW_TEAM_ENABLED=true

# App Configuration
VITE_APP_NAME=KaryaLokal
VITE_APP_DESCRIPTION=Professional IT Solutions & AI Enablement Services
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`

## Available Scripts

### Development
- `npm run dev` - Start both client and server in development mode
- `npm run dev:client` - Start only the Vite dev server
- `npm run dev:server` - Start only the Express server with nodemon

### Production
- `npm run build` - Build for production (type-check + build)
- `npm run build-only` - Build without type checking
- `npm run preview` - Preview production build locally
- `npm run server` - Start production Express server

### Testing & Quality
- `npm run test:unit` - Run unit tests with Vitest
- `npm run type-check` - Run TypeScript type checking
- `npm run lint` - Lint and fix code with ESLint
- `npm run format` - Format code with Prettier

## API Endpoints

### Public Endpoints

#### Settings
- `GET /api/settings` - Get display settings (show_clients, show_team, etc.)

#### Team
- `GET /api/team-members` - Get all team members

#### Clients
- `GET /api/clients` - Get all clients

#### Blog
- `GET /api/blogs` - Get all blog posts

#### Careers
- `GET /api/careers` - Get all job openings

#### Health
- `GET /api/health` - Health check endpoint

### Protected Endpoints (Require Authentication)

#### Authentication
- `POST /api/admin/login` - Admin login
  - Body: `{ username, password }`

#### Settings Management
- `PUT /api/admin/settings` - Update display settings
  - Body: `{ show_clients?, show_team?, show_team_about? }`

#### Team Management
- `POST /api/admin/team-members` - Create team member
- `PUT /api/admin/team-members/:id` - Update team member
- `DELETE /api/admin/team-members/:id` - Delete team member

#### Client Management
- `POST /api/admin/clients` - Create client
- `PUT /api/admin/clients/:id` - Update client
- `DELETE /api/admin/clients/:id` - Delete client

#### Blog Management
- `POST /api/admin/blogs` - Create blog post
- `PUT /api/admin/blogs/:id` - Update blog post
- `DELETE /api/admin/blogs/:id` - Delete blog post

#### Career Management
- `POST /api/admin/careers` - Create job posting
- `PUT /api/admin/careers/:id` - Update job posting
- `DELETE /api/admin/careers/:id` - Delete job posting

## Database Schema

### Tables

#### team_members
```sql
- id (SERIAL PRIMARY KEY)
- name (VARCHAR)
- position (VARCHAR)
- bio (TEXT)
- photo (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### clients
```sql
- id (SERIAL PRIMARY KEY)
- name (VARCHAR)
- description (TEXT)
- logo (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### blogs
```sql
- id (SERIAL PRIMARY KEY)
- title (VARCHAR)
- excerpt (TEXT)
- content (TEXT)
- category (VARCHAR)
- image (TEXT)
- published (BOOLEAN)
- date (DATE)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### careers
```sql
- id (SERIAL PRIMARY KEY)
- title (VARCHAR)
- location (VARCHAR)
- type (VARCHAR)
- experience (VARCHAR)
- category (VARCHAR)
- category_color (VARCHAR)
- description (TEXT)
- skills (JSONB)
- active (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### settings
```sql
- id (SERIAL PRIMARY KEY)
- key (VARCHAR UNIQUE)
- value (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## Admin Dashboard

Access the admin dashboard at `/admin` to:
- Manage team members
- Add/edit/delete client logos
- Create and publish blog posts
- Post job openings
- Toggle feature visibility

Default credentials are set in your `.env` file.

## Deployment

### Production Build

1. Build the frontend:
```bash
npm run build
```

2. Set production environment variables

3. Start the production server:
```bash
npm run server
```

### Docker Deployment

A Dockerfile can be added for containerized deployment:
- Copy source files
- Install dependencies
- Build frontend
- Expose port 3001
- Start Express server serving static files

### Database Setup

The application automatically initializes database tables on first run. Ensure your PostgreSQL database is accessible and properly configured in `.env`.

## IDE Setup

### Recommended
- [VSCode](https://code.visualstudio.com/)
- [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (disable Vetur)

### VSCode Extensions
- Vue Language Features (Volar)
- TypeScript Vue Plugin (Volar)
- ESLint
- Prettier
- Tailwind CSS IntelliSense

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [Vue 3](https://vuejs.org/) for the excellent frontend framework
- [Vite](https://vitejs.dev/) for blazing-fast development experience
- [Tailwind CSS](https://tailwindcss.com/) for beautiful styling
- [Aiven](https://aiven.io/) for PostgreSQL cloud hosting

## Contact

For questions or support, please contact:
- Email: info@karyalokal.com
- Website: [karyalokal.com](https://karyalokal.com)

---

Made with ❤️ by the KaryaLokal team
