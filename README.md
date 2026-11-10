# ProTrack

A personal project management and progress tracking app. Each person manages their own projects and tasks.

## Folder structure

```
protrack/
├── package.json                 Root scripts: setup, dev, build, start
├── client/                      React + Vite + Tailwind frontend
│   ├── index.html               Page shell and font loading
│   ├── vite.config.js           Vite setup, Tailwind plugin, /api proxy to the server
│   ├── public/
│   │   └── favicon.svg
│   └── src/
│       ├── main.jsx             Starts React and the router
│       ├── App.jsx              All page routes
│       ├── index.css            Tailwind import and color theme
│       ├── components/
│       │   ├── layout/          AppLayout (signed-in shell), Sidebar, AuthLayout
│       │   ├── ui/              Reusable pieces: Button, Card, Badge, ProgressBar,
│       │   │                    StatCard, EmptyState, PageHeader, TextField,
│       │   │                    SegmentedControl, MetaBadges
│       │   └── projects/        ProjectCard, TaskRow
│       ├── pages/               One file per screen (Dashboard, Projects, Tasks, ...)
│       ├── data/
│       │   └── sampleData.js    TEMPORARY sample projects and tasks (not saved)
│       ├── lib/
│       │   └── api.js           Axios client for the server
│       └── utils/
│           ├── dates.js         Date helpers
│           ├── constants.js     Status and priority labels and colors
│           └── stats.js         Dashboard statistics
└── server/                      Node.js + Express API
    ├── .env.example             Environment variable template
    └── src/
        ├── index.js             Starts the HTTP server
        ├── app.js               Express setup, middleware, error handling
        ├── config/
        │   ├── env.js           Reads environment variables
        │   └── database.js      MongoDB connection code (not called yet)
        └── routes/
            └── health.routes.js GET /api/health
```

## Run it locally

You need Node.js 20 or newer. All commands below are run from the project root.

1. Install everything (root, client, and server):
   ```
   npm run setup
   ```

2. Create the server settings file:
   ```
   copy server/.env.example server/.env
   ```
   (On macOS or Linux use `cp` instead of `copy`.)

3. Start the API and the app together:
   ```
   npm run dev
   ```
   - App: http://localhost:5173
   - API health check: http://localhost:5000/api/health

Other commands:
- `npm run build` creates a production build of the app in `client/dist`.
- `npm start` builds the app, then serves the build with the API.

## MongoDB

`MONGODB_URI` in `server/.env` is where the MongoDB Atlas connection string goes. The server does not connect to the database yet. That happens in the next step, along with authentication.

## Status

**Working now**
- Navigation between all pages, including the mobile menu
- Dashboard statistics, active projects, and upcoming deadlines (sample data)
- Project list with status filter, and project detail pages with task lists
- My Tasks with status and priority filters
- Calendar month view with project deadlines and task due dates
- Analytics charts (progress bars, completion ring, status and priority breakdowns)
- Settings: live server connection check, preference toggles (this session only)
- Login and registration screens with their input fields
- Health-check API endpoint

**Placeholders (not yet functional)**
- Sign-in and account creation (the forms show a notice)
- Creating, editing, and deleting projects and tasks
- Saving profile and preference changes
- All data is temporary sample data and is not saved anywhere
