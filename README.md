# UCMS AI — University Edition

A university complaint management platform with four portals: University Admin, HOD, Staff and Student.

## Main capabilities

- One login page with four role-selected portals; the backend verifies the selected role.
- Separate dashboards for University Admin, HOD, Staff and Student.
- Department-scoped HOD and staff access; students can only view their own complaints.
- University Admin manages departments through user accounts, HODs, staff, students and university-wide complaint activity.
- HOD manages users and complaints within their own department.
- Staff work on complaints within their department and assigned queue.
- Student registration, complaint submission, attachments, follow-ups and status tracking.
- Complaint history, internal notes, notifications, categories, reports and optional AI assistant.
- Passwords are hashed; sessions use HTTP-only JWT cookies.
- Login screen does not display demo emails or passwords.

## Technology

- Frontend: React 18, Vite, React Router
- Backend: Node.js, Express
- Database: MongoDB, Mongoose
- Authentication: JWT HTTP-only cookies and bcrypt
- AI: optional OpenAI-compatible chat configuration

## Ubuntu setup — first time

Use Node.js 20 LTS or newer, npm and MongoDB Community Server.

```bash
cd UCMS-AI
npm run setup
sudo systemctl start mongod
cp server/.env.example server/.env
```

Open `server/.env` and set private values:

```env
JWT_SECRET=your_unique_random_secret_at_least_32_characters
INITIAL_ADMIN_NAME=University Administrator
INITIAL_ADMIN_EMAIL=admin@your-university.edu
INITIAL_ADMIN_PASSWORD=your_private_password_at_least_12_characters
MONGODB_URI=mongodb://127.0.0.1:27017/ucms_ai
```

The initial admin password and email are kept in the private server environment file. They are not printed on the public login page or included as demo credentials in the documentation.

Create the initial admin and complaint categories:

```bash
npm run seed
```

Then start the frontend and backend together:

```bash
npm run dev
```

Open `http://localhost:5173`.

## Account creation

- **University Admin:** created during initial setup using `INITIAL_ADMIN_EMAIL` and `INITIAL_ADMIN_PASSWORD`.
- **HOD:** created by the University Admin from User Management.
- **Staff:** created by the University Admin or the HOD of that same department.
- **Student:** self-registers from the Student portal.

HODs can only manage users and complaints in their own department. Staff access is limited to their department and assignment scope. Students can only access their own complaint records. University Admin has university-wide access.

## Next time

```bash
sudo systemctl start mongod
cd UCMS-AI
npm run dev
```

Stop the development servers with `Ctrl + C`.

## AI configuration (optional)

Set the provider key only in `server/.env`. Never add it to frontend code or share it in screenshots. AI responses require a valid provider key and may incur usage charges.

## Project structure

```text
UCMS-AI/
├── client/                 # React + Vite frontend
├── server/
│   ├── .env.example        # Safe private configuration template
│   └── src/
│       ├── config/
│       ├── middleware/
│       ├── models/
│       └── routes/
├── docs/
├── LOGIN-DETAILS-URDU.txt
└── SETUP-URDU.md
```

## Production checklist

Use HTTPS, strong unique secrets, secure MongoDB network settings, backups, email verification, account recovery and managed file storage before public university deployment.
