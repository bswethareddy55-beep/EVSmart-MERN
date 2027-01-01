# EVSmart – EV Battery Swapping Management System

## 1. Project Description

EVSmart is a MERN stack-based EV Battery Swapping Management System designed to make electric vehicle battery swapping more convenient and efficient.

The application allows users to register, log in, view battery stations, monitor battery availability, reserve batteries, release batteries, and track reservation history.

## 2. Features and Functionality

- **User Registration and Login:** Users can create accounts and log in.
- **Dashboard:** Displays total batteries, available batteries, charging batteries, and batteries in use.
- **Battery Management:** View and monitor battery information and status.
- **Station Management:** View battery stations and their details.
- **Battery Reservation:** Reserve available batteries.
- **Battery Release:** Release reserved batteries and update their availability.
- **Reservation History:** Track previous reservations and releases.
- **Search and Filter:** Search batteries and filter them based on station and status.
- **Protected Routes:** Restrict access to application pages based on login status.

## 3. Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- React Icons

### Backend
- Node.js
- Express.js
- REST APIs
- bcryptjs

### Database
- MongoDB Atlas
- Mongoose

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub
- npm

## 4. Application Architecture

EVSmart follows a three-layer MERN architecture.

```text
                 EVSmart Application
                         |
                  React Frontend
                         |
                    Axios API
                         |
                 Node.js + Express
                         |
                    REST APIs
                         |
                    Mongoose
                         |
                    MongoDB
```

**Frontend:** Handles user interactions and displays application information.

**Backend:** Handles API requests, authentication, battery operations, and reservations.

**Database:** Stores user details, battery information, and reservation records.

## 5. Project Folder Structure

```text
EVSmart-MERN/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── component/
│   │   ├── pages/
│   │   └── Routing/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 6. Setup and Installation Instructions

### Prerequisites

Install the following before running the application:

- Node.js
- npm
- MongoDB Atlas account
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/bswethareddy55-beep/EVSmart-MERN.git
cd EVSmart-MERN
```

### Step 2: Install Frontend Dependencies

```bash
cd client
npm install
```

### Step 3: Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the server folder.

Add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the connection string with your own MongoDB Atlas connection string.

Never upload your `.env` file or database credentials to GitHub.

## 7. Instructions to Run the Application

### Start the Backend

From the server folder:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Start the Frontend

From the client folder, open another terminal:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

The frontend communicates with the backend through REST APIs.

## Application Screenshots

### 1. Home Page
![EVSmart Home Page](Screenshots/Home.png)

### 2. Login Page
![Login Page](Screenshots/Login.png)

### 3. Registration Page
![Registration Page](Screenshots/Register.png)

### 4. Dashboard
![Dashboard](Screenshots/Dashboard.png)

### 5. Battery Management
![Battery Management](Screenshots/Batteries.png)

### 6. Stations Page
![Stations Page](Screenshots/Stations.png)

### 7. Station Details
![Station Details](Screenshots/StationDetails.png)

### 8. Features Page
![Features](Screenshots/Features.png)

### 9. Reservation History
![Reservation History](Screenshots/History.png)

**Project Repository:**  
https://github.com/bswethareddy55-beep/EVSmart-MERN

## 9. AI Development Experience – Code0

AI-assisted development tools were used during the development of EVSmart to support implementation, debugging, and understanding of the MERN stack.

The AI development experience helped with:

1. **Project Architecture:** Understanding the separation of frontend, backend, API routes, controllers, models, and database.
2. **Backend Development:** Assistance with creating Express API endpoints for user registration, login, battery management, and reservations.
3. **Database Integration:** Understanding MongoDB and Mongoose models and connecting the backend to MongoDB Atlas.
4. **Debugging:** Identifying and resolving frontend routing issues, API errors, and backend integration problems.
5. **Frontend Integration:** Connecting React components to backend APIs using Axios and implementing battery reservation functionality.

AI tools were used as development assistance. The application logic was reviewed, tested, and integrated into the project.

*Note: Include these tasks as Code0 experience only where they accurately describe your actual use of Code0.*

---

## Author

**B Swetha**

Project: EVSmart – EV Battery Swapping Management System

Technology: MERN Stack

GitHub: https://github.com/bswethareddy55-beep/EVSmart-MERN
