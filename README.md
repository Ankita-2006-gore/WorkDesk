# WorkDesk – Employee Helpdesk & Issue Tracking System

## About the Project
WorkDesk is a MERN stack-based employee helpdesk application. It allows employees to report workplace issues and support staff to manage and resolve tickets.

## Technologies Used
- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend
- Node.js – Runtime environment
- JWT – Authentication
- CSS – User interface styling

## User Roles

### Employee
- Register and log in.
- Create support tickets.
- View personal tickets.
- Add comments to tickets.
- Track ticket status.

### Support Staff
- Log in to the support dashboard.
- View all employee tickets.
- Assign tickets.
- Add comments.
- Update ticket status.
- Resolve tickets.

## Main Features
- User authentication
- Role-based access
- Ticket management
- Ticket assignment
- Priority management
- Status tracking
- Comments and communication

## Project Structure
```text
WorkDesk/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── server.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository
```bash
git clone YOUR_REPOSITORY_URL
cd WorkDesk
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend setup
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/tickets | Get tickets |
| POST | /api/tickets | Create ticket |
| GET | /api/tickets/:id | Get ticket details |
| PATCH | /api/tickets/:id | Update ticket |
| POST | /api/tickets/:id/comments | Add comment |

## Testing
The authentication, ticket creation, ticket viewing, comments, assignment, and status update workflows were tested.

## Author
Ankita Gore

## AI Development Experience – CodeZero

CodeZero VS Code Extension was used during the development of WorkDesk to assist with project planning, understanding the application structure, and reviewing development tasks.

### Development Activities

**1. Project Planning**
- Used CodeZero's feature-planning capability to prepare a two-day development plan.
- Reviewed the recommended frontend and backend folder structure, npm packages, MongoDB database design, REST API endpoints, React components, and development sequence.
- The generated plan was used as a reference while developing WorkDesk.

**2. Backend Server Setup Assistance**
- Asked CodeZero to help implement an Express.js backend server with CORS, dotenv, a health-check API, and unknown-route handling.
- CodeZero could not access the existing project repository in its build environment, so no files were modified through this activity.
- The backend server was subsequently developed and tested separately.

**3. Workspace Inspection**
- Used CodeZero to inspect the WorkDesk workspace at `D:\WorkDesk`.
- Verified the presence of `backend/src/server.js`, `backend/src/config/db.js`, `.env`, and the models, controllers, and routes folders.
- CodeZero reported that all requested paths existed. No files were modified during this inspection.

**4. Authentication Implementation Planning**
- Used CodeZero to prepare an implementation plan for employee registration and login.
- The plan covered the User model, password hashing with bcryptjs, JWT authentication, validation, duplicate email prevention, and authentication routes.
- The plan was approved, but implementation could not proceed because the repository was unavailable in CodeZero's build environment.

**5. User Model Development Assistance**
- Asked CodeZero to create a Mongoose User model with name, email, password, role, and timestamps.
- CodeZero could not access the project repository, so the model was not created through this activity.

### Independent Verification

The application was developed and tested separately. Backend API workflows, authentication, ticket creation, comments, assignment, and status updates were verified. The React frontend was also tested, and the production build completed successfully.

## Application Screenshots

### 1. Login Page
![WorkDesk Login](screenshots/01-login.png)

### 2. Employee Dashboard
![Employee Dashboard](screenshots/02-employee-dashboard.png)

### 3. Support Dashboard
![Support Dashboard](screenshots/03-support-dashboard.png)

### 4. Resolved Ticket
![Resolved Ticket](screenshots/04-ticket-resolved.png)