# 📚 Online Book Store

A full-stack responsive web application built with React, Node.js, Express, and MongoDB.

## Features

- **Home Page** - Welcome page with features overview
- **Login Page** - User authentication
- **Registration Page** - New user signup with validation
- **Catalogue Page** - Browse books with search and filter by category

---

## 🖥️ Prerequisites Installation (For New Computer)

### Step 1: Install Node.js

1. Go to [https://nodejs.org/](https://nodejs.org/)
2. Download the **LTS version** (Recommended)
3. Run the installer and follow the prompts
4. Verify installation by opening Terminal/Command Prompt:
   ```bash
   node --version
   npm --version
   ```
   You should see version numbers displayed.

### Step 2: Install MongoDB

#### Option A: Install MongoDB Locally

**For macOS:**
```bash
# Install Homebrew first (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

**For Windows:**
1. Go to [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Download MongoDB Community Server
3. Run the installer (choose "Complete" installation)
4. Check "Install MongoDB as a Service"
5. Complete the installation

**For Ubuntu/Linux:**
```bash
sudo apt update
sudo apt install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

#### Option B: Use MongoDB Atlas (Cloud - No Installation)

1. Go to [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free account
3. Create a free cluster
4. Get your connection string
5. Create a `.env` file in the server folder with:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   ```

### Step 3: Install Git (Optional but Recommended)

1. Go to [https://git-scm.com/downloads](https://git-scm.com/downloads)
2. Download and install for your OS

---

## 🚀 Project Setup Instructions

### Step 1: Download/Clone the Project

If you have the project folder, copy it to your Desktop.

Or if using Git:
```bash
cd ~/Desktop
git clone <repository-url> CNTASSM
```

### Step 2: Setup Backend Server

Open Terminal/Command Prompt and run:

```bash
# Navigate to server folder
cd ~/Desktop/CNTASSM/server

# Install all dependencies
npm install

# Start the server
npm run dev
```

You should see:
```
Server running on port 5002
MongoDB Connected
Books seeded with images!
```

**Keep this terminal window open!**

### Step 3: Setup Frontend Client

Open a **NEW** Terminal/Command Prompt window and run:

```bash
# Navigate to client folder
cd ~/Desktop/CNTASSM/client

# Install all dependencies
npm install

# Start the React app
npm start
```

You should see:
```
Compiled successfully!
Local: http://localhost:3000
```

The browser will automatically open to `http://localhost:3000`

---

## 📁 Project Structure

```
CNTASSM/
├── client/                 # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── Navbar.css
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Home.css
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Auth.css
│   │   │   ├── Catalogue.js
│   │   │   └── Catalogue.css
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
├── server/                 # Node.js Backend
│   ├── models/
│   │   ├── User.js
│   │   └── Book.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── books.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 🔧 Troubleshooting

### Problem: "npm not found"
**Solution:** Node.js is not installed properly. Reinstall Node.js and restart your terminal.

### Problem: "MongoDB connection error"
**Solution:** 
- Make sure MongoDB is running
- For macOS: `brew services start mongodb-community`
- For Windows: Check Services app, ensure MongoDB is running
- Or use MongoDB Atlas cloud option

### Problem: "Port 5002 already in use"
**Solution:** 
```bash
# Find and kill the process using port 5002
# macOS/Linux:
lsof -i :5002
kill -9 <PID>

# Windows:
netstat -ano | findstr :5002
taskkill /PID <PID> /F
```

### Problem: "Port 3000 already in use"
**Solution:** When prompted, press `Y` to run on a different port.

### Problem: Books not showing images
**Solution:** Restart the backend server to reseed books with images.

### Problem: Login/Register not working
**Solution:** 
1. Make sure MongoDB is running
2. Check backend server is running on port 5002
3. Check browser console for errors

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get single book |
| POST | `/api/books/seed` | Seed dummy books |

---

## 📝 Quick Start Summary

```bash
# Terminal 1 - Start Backend
cd ~/Desktop/CNTASSM/server
npm install
npm run dev

# Terminal 2 - Start Frontend
cd ~/Desktop/CNTASSM/client
npm install
npm start
```

Open browser: [http://localhost:3000](http://localhost:3000)

---

## 👤 Test User

After starting the app, you can register a new account or use:
- Register with any email and password (minimum 6 characters)

---

## 🛠️ Technologies Used

- **Frontend:** React.js, React Router, Axios, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (JSON Web Tokens), bcryptjs

---

## 📞 Support

If you face any issues:
1. Make sure all prerequisites are installed
2. Check if both servers are running
3. Check the terminal for error messages
4. Restart both servers

---

Made with ❤️ for CNT Assignment
