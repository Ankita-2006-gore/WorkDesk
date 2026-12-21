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
