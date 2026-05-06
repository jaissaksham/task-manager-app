# Taskflow — Premium Task Manager

Taskflow is a modern, full-stack task management application featuring a premium dark-theme UI and a robust Express/MongoDB backend. It's designed to be fast, responsive, and visually stunning.

![Taskflow Preview](https://via.placeholder.com/1200x600.png?text=Taskflow+Task+Manager+Premium+UI)

## ✨ Features

- **Premium Dark UI**: Glassmorphism design with sleek gradients and micro-animations.
- **Real-time Stats**: Dynamic dashboard showing total tasks, completed counts, and a visual progress ring.
- **Smart Task Management**: Create, edit, and delete tasks with ease.
- **Status Cycling**: Click the status icon to quickly cycle through *Pending*, *In Progress*, and *Completed*.
- **Advanced Filtering**: Filter tasks by priority (Low, Medium, High) or status.
- **Staggered Animations**: Smooth entrance animations for a premium feel.
- **Responsive Design**: Fully optimized for mobile and desktop viewing.
- **macOS Optimized**: Uses port 5001 by default to avoid conflicts with macOS AirPlay (port 5000).

## 🚀 Tech Stack

- **Frontend**: React 19, Vite, Vanilla CSS
- **Backend**: Express.js, Node.js
- **Database**: MongoDB (via Mongoose)
- **Design**: Glassmorphism, CSS Variables, Inter Font

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB installed and running locally

### 1. Clone the repository
```bash
git clone https://github.com/jaissaksham/task-manager-app.git
cd task-manager-app
```

### 2. Setup Backend
```bash
# Install root dependencies
npm install

# Start the server
npm run server
```
*The server will run on [http://localhost:5001](http://localhost:5001)*

### 3. Setup Frontend
```bash
cd my-react-app

# Install frontend dependencies
npm install

# Start the dev server
npm run dev
```
*The app will be available at [http://localhost:5173](http://localhost:5173)*

## 📂 Project Structure

```text
├── server/             # Express backend
│   ├── models/        # Mongoose schemas
│   └── routes/        # API endpoints
├── my-react-app/      # Vite + React frontend
│   ├── src/api/       # API client
│   └── src/components/# UI Components
└── package.json       # Root scripts
```

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Fetch all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update task details |
| DELETE | `/api/tasks/:id`| Delete a task |

## 🤝 Contributing
Feel free to fork this project and submit pull requests for any features or bug fixes!

---
Built with ❤️ by Antigravity
