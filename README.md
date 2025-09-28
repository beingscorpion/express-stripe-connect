# React Express Full-Stack Application

A modern full-stack web application built with React (frontend) and Express.js (backend).

## Features

- **Frontend**: React with Vite for fast development
- **Backend**: Express.js REST API
- **CORS**: Configured for cross-origin requests
- **Proxy**: Vite proxy setup for seamless API calls
- **Hot Reload**: Both frontend and backend support hot reloading

## Project Structure

```
react-express-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── App.css        # Component styles
│   │   ├── main.jsx      # React entry point
│   │   └── index.css     # Global styles
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
├── server.js              # Express server
├── package.json           # Backend dependencies
└── README.md              # This file
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install backend dependencies:**
   ```bash
   npm install
   ```

2. **Install frontend dependencies:**
   ```bash
   npm run install-client
   ```

### Running the Application

#### Development Mode (Recommended)

Run both frontend and backend concurrently:
```bash
npm run dev
```

This will start:
- Express server on `http://localhost:5000`
- React development server on `http://localhost:3000`

#### Running Separately

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

### Production Build

1. **Build the React app:**
   ```bash
   npm run build
   ```

2. **Start the production server:**
   ```bash
   npm start
   ```

## API Endpoints

- `GET /api/hello` - Returns a welcome message
- `GET /api/users` - Returns a list of users
- `POST /api/users` - Creates a new user

## Development

The application includes:

- **Hot reloading** for both frontend and backend
- **CORS** enabled for cross-origin requests
- **Proxy configuration** in Vite for API calls
- **Modern React** with hooks and functional components
- **Axios** for HTTP requests

## Technologies Used

### Frontend
- React 18
- Vite
- Axios
- CSS3

### Backend
- Express.js
- CORS
- Node.js

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License
