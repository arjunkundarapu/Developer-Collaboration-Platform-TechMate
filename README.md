# Tech Mate
*Collab and Conquer*

A platform where students and developers can collaborate to build projects and find hackathon teams.

## Features

- **Developer Profiles**: Showcase skills, experience, and availability
- **Team Formation**: Find teammates for hackathons and projects
- **Hackathon Discovery**: Browse upcoming hackathons with details and application links
- **Messaging**: Connect and communicate with other developers
- **Project Showcase**: Display collaborative work and build reputation

## Tech Stack

- **Frontend**: React 18+ with JavaScript, Tailwind CSS, React Router
- **Backend**: FastAPI with Python, SQLAlchemy, Pydantic
- **Database**: Supabase PostgreSQL with Row Level Security
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime for messaging

## Project Structure

```
├── frontend/                 # React frontend application
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/          # Page components
│   │   ├── utils/          # Utility functions
│   │   └── ...
│   └── package.json
├── backend/                 # FastAPI backend application
│   ├── app/
│   │   ├── api/            # API routes
│   │   ├── core/           # Core utilities
│   │   ├── models/         # Database models
│   │   ├── schemas/        # Pydantic schemas
│   │   └── services/       # Business logic
│   ├── main.py             # FastAPI app entry point
│   └── requirements.txt
└── database/               # Database migrations and seeds
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Python 3.9+
- Supabase account

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tech-mate
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   cp frontend/.env.example frontend/.env
   # Edit the .env files with your Supabase credentials
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

4. **Install backend dependencies**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

5. **Run the applications**
   
   Frontend (in frontend/ directory):
   ```bash
   npm start
   ```
   
   Backend (in backend/ directory):
   ```bash
   python main.py
   ```

The frontend will be available at http://localhost:3000 and the backend at http://localhost:8000.

## Development

This project follows the spec-driven development approach. See the `.kiro/specs/developer-collaboration-platform/` directory for:

- `requirements.md` - Feature requirements and user stories
- `design.md` - Technical design and architecture
- `tasks.md` - Implementation plan and task list

## Contributing

1. Review the requirements and design documents
2. Pick a task from the implementation plan
3. Create a feature branch
4. Implement the task with tests
5. Submit a pull request

## License

MIT License