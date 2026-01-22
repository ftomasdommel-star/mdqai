# MdqAi - AI Software & Services Company Website

A full-stack web application for MdqAi, an AI software and services company. Built with React.js, Tailwind CSS, Node.js, and Express.

## Features

- **Modern, Minimalist Design**: Professional and trustworthy appearance with green color palette
- **Dark Mode by Default**: Full dark/light mode support with toggle button
- **AI Chat Integration**: Interactive chatbot for answering questions about services (with persistent focus)
- **Contact Form**: User-authenticated contact form for inquiries
- **User Authentication**: Simple login/register system with email and password
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Docker Support**: Full Dockerfile for containerized deployment

## Tech Stack

### Frontend
- React.js with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls

### Backend
- Node.js with Express
- JWT for authentication
- bcryptjs for password hashing
- In-memory data storage (for demo purposes)

## Project Structure

```
mdqai-app/
├── frontend/           # React frontend application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Page components
│   │   ├── context/    # React context providers
│   │   └── services/   # API service functions
│   └── public/
├── backend/            # Express backend server
│   ├── server.js       # Main server file
│   └── .env            # Environment variables
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd /home/dommd/mdqai-app
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   ```
   The server will start on http://localhost:5000

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   The application will open in your browser at http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires authentication)

### Chat
- `POST /api/chat` - Send a message to the AI chatbot

### Contact
- `POST /api/contact` - Submit a contact form (requires authentication)

### Services
- `GET /api/services` - Get list of services
- `GET /api/company` - Get company information

## Pages

- **Home** (`/`) - Landing page with hero section, features, and CTA
- **Services** (`/services`) - Detailed list of AI services offered
- **About** (`/about`) - Company information, values, and team
- **Contact** (`/contact`) - Contact form (requires login)
- **Login** (`/login`) - User login page
- **Register** (`/register`) - User registration page

## Features Overview

### AI Chat Widget
- Floating chat button in the bottom-right corner
- Provides information about services, company, and contact details
- Responds to various queries about AI consulting, development, and more

### User Authentication
- Simple email/password registration and login
- JWT-based authentication
- Protected routes for contact form submission

### Contact Form
- Company name, phone (optional)
- Subject selection
- Message textarea
- Requires user to be logged in

## Environment Variables

### Backend (.env)
```
PORT=5000
JWT_SECRET=your_secret_key
NODE_ENV=development
```

## Docker Deployment

### Build the Docker Image
```bash
cd /home/dommd/mdqai-app
docker build -t mdqai-app .
```

### Run the Container
```bash
docker run -d -p 5000:5000 --name mdqai mdqai-app
```

The application will be available at http://localhost:5000

### Docker Compose (optional)
Create a `docker-compose.yml`:
```yaml
version: '3.8'
services:
  mdqai:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - JWT_SECRET=your_secure_secret_here
    restart: unless-stopped
```

Run with:
```bash
docker-compose up -d
```

## Theme Toggle

The application supports dark and light modes:
- **Default**: Dark mode
- **Toggle**: Click the sun/moon icon in the navbar to switch themes
- **Persistence**: Theme preference is saved in localStorage

## Color Palette

The application uses a modern green color scheme:
- Primary (Green): Trust, growth, and innovation
- Accent (Cyan): Technology and modernity
- Dark shades: Professional dark mode experience

## License

MIT License

## Contact

For questions about this project, please contact contact@mdqai.com
# mdqai
