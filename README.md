# 💬 ChatApp – Real-Time Messaging Application

ChatApp is a full-stack web-based messaging application designed to provide seamless and interactive communication between users. Built with modern web technologies, it offers real-time messaging, online user status, file sharing, and AI-powered message suggestions.

The application features a responsive chat interface that provides a smooth communication experience across desktop and mobile devices.

## 🚀 Features

### 🔐 User Authentication
- User authentication and account management.
- Protected application routes.
- Authentication context for managing user sessions.

### 💬 Real-Time Messaging
- Send and receive text messages instantly.
- Real-time message updates using Socket.IO.
- Display online and offline user status.
- Automatic scrolling to the latest message.
- Conversation management.

### 📎 File Sharing
- Share images, PDFs, documents, and other supported files.
- File size limit of 15 MB.
- Preview attachments before sending.
- Add captions to shared files.
- Display shared attachments within conversations.

### 🤖 AI-Powered Suggestions
- Generate AI-powered message suggestions.
- Get suggestions through the AI suggestions API.
- Improve message composition with intelligent recommendations.

### 📱 Responsive User Interface
- Responsive sidebar and conversation layout.
- Dedicated mobile chat navigation with a back button.
- Display receiver profile picture and name.
- Show online/offline availability.
- Independent scrolling for conversations and sidebar.
- Clean and user-friendly interface.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Zustand
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- RESTful APIs

### Real-Time Communication
- Socket.IO
- React Context API
- Custom React Hooks

### Development Tools
- Git & GitHub
- Postman
- Visual Studio Code
- MongoDB Atlas

## 📂 Project Structure

```text
ChatApp/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── hooks/
│       ├── zustand/
│       ├── services/
│       └── App.jsx
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── socket/
│   └── server.js
│
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd ChatApp
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add any additional environment variables required by your AI integration and file-storage service.

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔗 API Endpoints

| Endpoint | Description |
|---|---|
| `/api/auth` | User authentication |
| `/api/messages` | Messaging operations |
| `/api/ai/suggestions` | AI-powered message suggestions |

*The endpoints listed above are representative; update them to match your backend route configuration.*

## 🔄 Real-Time Communication

ChatApp uses Socket.IO to support real-time communication between connected users.

The application uses:
- `SocketContext` to manage socket connections.
- `useSocketContext` to access socket functionality.
- `useListenMessage` to listen for incoming messages.
- Zustand to manage active conversation state.

This enables users to receive messages and view online user status without manually refreshing the application.

## 🔐 Environment Variables

Make sure to configure the required environment variables before running the application.

Never commit `.env` files or expose sensitive credentials in the public repository.

## 🌐 Deployment

The application can be deployed using platforms such as Vercel for the frontend and a compatible Node.js hosting service for the backend.

Ensure that:
- Production API URLs are configured correctly.
- Backend CORS allows the deployed frontend.
- Socket.IO connections support the production environment.
- Required environment variables are configured.

## 👨‍💻 Author

**Amanjyot Singh**

- GitHub: [@amanjyotsingh2006](https://github.com/amanjyotsingh2006)

## ⭐ Support

If you find this project interesting, consider giving the repository a star!
