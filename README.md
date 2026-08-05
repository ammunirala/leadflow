# LeadFlow — Lead Management System

LeadFlow is a full-stack lead management application built as part of the Digital Heroes Full Stack Development assessment.

The application allows businesses to capture leads through a public form and provides authenticated team members with a dashboard to manage, assign, track, and update those leads.

## Features

### Public Lead Capture
- Public lead submission form
- No authentication required for lead submission
- Captures name, email, phone, company, and message
- Automatically creates leads with `NEW` status

### Authentication & Authorization
- JWT-based authentication
- Secure password hashing
- Role-based access control
- Protected frontend routes
- Admin and Member roles

### Lead Management
- View all leads
- View individual lead details
- Filter leads by status
- Paginated lead listing
- Update lead status
- Assign leads to team members
- Add notes to leads
- Track lead activity history

### Role-Based Permissions

**Admin**
- View all leads
- Assign leads to members
- Update lead status
- Add notes
- View lead activity

**Member**
- Access the authenticated dashboard
- Work with assigned leads
- Update lead information according to permitted actions
- Add notes and track activity

## Lead Status Workflow

```text
NEW → CONTACTED → QUALIFIED → CONVERTED
                    ↓
                   LOST
```

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- Axios
- CSS
- React Router

### Backend
- Java 17
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- Maven

### Database
- MySQL

## Project Structure

```text
leadflow/
│
├── leadflow/                 # Spring Boot backend
│   ├── src/
│   ├── pom.xml
│   └── ...
│
├── leadflow-frontend/        # React frontend
│   ├── src/
│   ├── package.json
│   └── ...
│
├── .env.example
├── .gitignore
└── README.md
```

## Environment Variables

The backend uses environment variables for sensitive configuration.

```env
DB_URL=jdbc:mysql://localhost:3306/leadflow_db
DB_USERNAME=root
DB_PASSWORD=your_database_password
JWT_SECRET=your_secure_jwt_secret
PORT=8080
```

Do not commit real database passwords or JWT secrets to the repository.

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/ammunirala/leadflow.git
cd leadflow
```

### 2. Create MySQL Database

```sql
CREATE DATABASE leadflow_db;
```

### 3. Configure Backend Environment

Set the required environment variables before starting the backend.

Example for PowerShell:

```powershell
$env:DB_PASSWORD="your_mysql_password"
$env:JWT_SECRET="your_secure_jwt_secret_at_least_32_characters_long"
```

### 4. Run Backend

```bash
cd leadflow
mvn spring-boot:run
```

Backend runs by default on:

```text
http://localhost:8080
```

### 5. Run Frontend

Open another terminal:

```bash
cd leadflow-frontend
npm install
npm run dev
```

The frontend development server will display its local URL in the terminal.

## Demo Accounts

The application automatically creates demo users for assessment and testing.

### Admin

```text
Email: admin@leadflow.com
Password: Admin@123
Role: ADMIN
```

### Member

```text
Email: member@leadflow.com
Password: Member@123
Role: MEMBER
```

These credentials are intended only for demonstration/testing of the assessment application.

## API Overview

Key API functionality includes:

```text
Authentication
POST   /api/auth/login

Public Lead Capture
POST   /api/public/leads

Lead Management
GET    /api/leads
GET    /api/leads/{id}
```

Additional protected endpoints handle lead assignment, status updates, notes, activities, and user/member retrieval.

## Security

- Passwords are stored using secure password hashing.
- Authentication is handled using JWT.
- Protected API endpoints require a valid Bearer token.
- Authorization rules distinguish between Admin and Member capabilities.
- Database credentials and JWT signing secrets are configured using environment variables.

## AI Usage Disclosure

AI tools were used during development to assist with debugging, code review, implementation guidance, UI refinement, and documentation. I reviewed, tested, and adapted the generated suggestions to fit the application's architecture and requirements. The final implementation decisions, integration, testing, and project submission were completed and verified by me.

## Assessment Credit

Built for Digital Heroes Training Task.

## Author

**Amresh Kumar Nirala**

GitHub: @ammunirala

## Repository
# LeadFlow — Lead Management System

![Java](https://img.shields.io/badge/Java-17-orange)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.x-green)
![React](https://img.shields.io/badge/React-Vite-blue)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue)
![JWT](https://img.shields.io/badge/Auth-JWT-red)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

https://github.com/ammunirala/leadflow