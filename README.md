<div align="center">

# CampusPulse

### One platform for every club, event, and campus moment.

A centralized campus event management and student engagement platform that brings clubs, students, and events into a single digital ecosystem.

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Google OAuth](https://img.shields.io/badge/Google_Sign--In-4285F4?style=for-the-badge&logo=google&logoColor=white)

</div>

---

## Table of Contents

1. [Overview](#overview)
2. [Implementation Status](#implementation-status)
3. [Core Features](#core-features)
4. [Atticus Assistant](#atticus-assistant)
5. [Technology Stack](#technology-stack)
6. [System Architecture](#system-architecture)
7. [Backend Architecture](#backend-architecture)
8. [Application Workflows](#application-workflows)
9. [API Documentation](#api-documentation)
10. [Project Structure](#project-structure)
11. [Installation and Setup](#installation-and-setup)
12. [Environment Variables](#environment-variables)
13. [Security Architecture](#security-architecture)
14. [Screenshots](#screenshots)
15. [Future Enhancements](#future-enhancements)
16. [Closing Note](#closing-note)
17. [Database Architecture](#database-architecture)

---

## Overview

Campus engagement is fragmented. Students find events through scattered WhatsApp groups, social media posts, notice boards, and word of mouth. There is no single place to explore clubs, discover upcoming events, manage registrations, and stay informed.

**CampusPulse** solves this by providing one unified platform where:

- Students explore campus clubs and discover upcoming events.
- Students view detailed event information and register for events.
- Club administrators manage their clubs and create events.
- Campus administrators access a centralized administrative dashboard.
- Students get quick campus information from **Atticus**, the built-in assistant.
- The platform lays the groundwork for personalized recommendations and intelligent campus assistance.

The vision is a connected, accessible, and intelligent campus ecosystem.

---

## Implementation Status

CampusPulse is under active development. This table states plainly what is wired to the backend and what is still a prototype.

| Area | Status | Notes |
|---|---|---|
| Email/password registration and login | Implemented | bcrypt hashing, JWT issued on login |
| Google Sign-In | Implemented | Google ID token verified on the backend |
| JWT authentication middleware | Implemented | Protects selected backend routes |
| Protected frontend routes | Implemented | Driven by `AuthContext` |
| Clubs: list, detail, create | Implemented | MongoDB via Mongoose; creation is role-restricted |
| Events: list, detail, create | Implemented | Role and club-admin checks, date validation |
| Registration backend logic | Implemented, not mounted | `registrationRoutes` is not yet mounted in `server.js` |
| Registration frontend | Mock data | Frontend registration API module is not yet connected to a live endpoint |
| Student dashboard | Partial | Review which sections use live data versus mock data |
| Club Admin dashboard | Partial | Backend enforces permissions on event creation; verify which UI actions call live APIs |
| Campus Admin dashboard | Prototype | Uses mock data and illustrative statistics, not live analytics |
| Issues and notifications | Mock data | No persistent backend models or endpoints |
| Atticus assistant | Implemented (rule-based) | Predefined questions, live events and clubs APIs; no LLM, RAG, or voice |
| Voice, RAG, LLM assistant | Planned | See [Future Enhancements](#future-enhancements) |
| Personalized recommendations | Planned | Data model includes interests and skills as a foundation |
| Production deployment | Not available | Development setup only |

---

## Core Features

### Student Authentication

- Email and password registration and login
- Google Sign-In using Google's OAuth client library
- JWT-based sessions with a one-day expiration
- Password hashing with bcrypt
- Protected frontend routes and backend authentication middleware
- Role-based accounts: `STUDENT`, `CLUB_ADMIN`, `CAMPUS_ADMIN`

### Student Dashboard

A central place for students to access campus information, with sections for registered events and campus activity. Some dashboard data currently comes from mock data.

### Club Discovery and Management

- Browse available campus clubs and open individual club detail pages
- View descriptions, categories, logos, and social links
- Club creation through the backend, restricted to `CLUB_ADMIN` and `CAMPUS_ADMIN`

### Event Discovery and Management

- Browse events and open event detail pages
- View descriptions, categories, venues, dates, registration deadlines, banners, and statuses
- Club administrators create events for clubs they administer; campus administrators can create events for any club

| Event Categories | Event Statuses |
|---|---|
| `TECHNICAL` | `DRAFT` |
| `CULTURAL` | `PUBLISHED` |
| `SPORTS` | `ONGOING` |
| `ACADEMIC` | `COMPLETED` |
| `WORKSHOP` | `CANCELLED` |
| `HACKATHON` | |
| `OTHER` | |

The backend validates required fields, club existence, administrator authorization, date validity, that the end date is after the start date, and that the registration deadline is before the event starts.

### Event Registration System

The backend registration logic:

- Checks that the event exists and is `PUBLISHED`
- Checks that the registration deadline has not passed
- Prevents duplicate registrations
- Checks capacity and automatically waitlists students when capacity is reached
- Allows cancelled registrations to be reactivated
- Retrieves a student's registrations and supports cancellation

A unique compound index on `eventId` and `userId` prevents duplicates at the database level.

> **Integration note:** The backend registration controllers and routes exist, but `registrationRoutes` is not currently mounted in `server.js`, and the frontend registration module uses mock data. The flow is therefore not yet integrated end to end.

### Club Admin Dashboard

A dedicated page for club administrators to view their clubs, manage events, and create new events. The backend enforces club-admin permissions on event creation. Other dashboard actions should be verified against live APIs.

### Campus Admin Dashboard

A frontend dashboard prototype showing platform overview statistics, student, club, event, and registration counts, events per month, registration trends, event category breakdown, recent events, and recent reported issues.

> **Note:** This dashboard is powered by mock data and illustrative statistics. It is not a live analytics system.

---

## Atticus Assistant

Atticus is the campus assistant integrated into the frontend. It helps students quickly find information about CampusPulse, events, and clubs.

**Current behavior**

- Floating assistant button that opens a chat interface
- Welcome message and categorized predefined questions
- Retrieves upcoming events through the events API
- Retrieves active clubs through the clubs API
- Displays event and club information inside the chat
- Provides predefined answers to common questions
- Handles retrieval errors gracefully

**Supported questions**

- What is CampusPulse?
- What events are coming up?
- How do I register for an event?
- Can I cancel my registration?
- Where can I see my registrations?
- Which clubs are available?
- How can I explore a club?

> Atticus is currently a **rule-based, predefined-question assistant**. It does not use an LLM, a RAG pipeline, a vector database, or voice input or output. A voice-enabled RAG version is a [future enhancement](#future-enhancements).

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 18 | UI library (single-page application) |
| TypeScript | Static typing |
| Vite | Build tool and dev server |
| Tailwind CSS | Styling |
| React Router DOM | Client-side routing |
| Lucide React | Icons |
| Motion | UI animations |
| GSAP | Advanced animations |
| React Google OAuth | Google Sign-In integration |

The frontend is organized into reusable components, page-level components, API modules, an authentication context, and TypeScript types.

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | Web framework |
| MongoDB + Mongoose | Database and object modeling |
| JSON Web Tokens | Authentication |
| bcryptjs | Password hashing |
| Google Auth Library | Google ID token verification |
| dotenv | Environment configuration |
| CORS | Cross-origin requests |

### Database

**MongoDB Atlas** is the cloud database, accessed through **Mongoose** for schemas, validation, and ObjectId references.

> The frontend package includes the Supabase SDK, but the backend's actual database connection is MongoDB through Mongoose. Supabase is not the primary database.

---

## System Architecture

A logical view of the application. Public requests go straight to controllers; protected requests pass through JWT middleware first.

```mermaid
flowchart TB
    U[Students]
    CA[Club Admin]
    ADM[Campus Admin]

    subgraph Frontend["Frontend - React + TypeScript + Vite"]
        UI[User Interface]
        ROUTER[React Router]
        AUTH[Auth Context]
        API[Frontend API Layer]
        ATT[Atticus Assistant]
    end

    subgraph Backend["Backend - Node.js + Express"]
        SERVER[Express Server]
        ROUTES[API Routes]
        MW[JWT Authentication Middleware]
        CTRL[Controllers]
        MODELS[Mongoose Models]
    end

    DB[(MongoDB Atlas)]

    U --> UI
    CA --> UI
    ADM --> UI

    UI --> ROUTER
    ROUTER --> AUTH
    UI --> API
    ATT --> API

    API -->|HTTP| SERVER
    SERVER --> ROUTES
    ROUTES -->|Protected routes| MW
    ROUTES -->|Public routes| CTRL
    MW --> CTRL
    CTRL --> MODELS
    MODELS --> DB
```

> This is a logical diagram. Not every frontend module currently has a live backend endpoint (for example, registrations, issues, and notifications use mock data in the frontend).

---

## Backend Architecture

The backend follows a layered, modular structure.

| Layer | Files | Responsibility |
|---|---|---|
| Routes | `userRoutes.js`, `clubRoutes.js`, `eventRoutes.js`, `registrationRoutes.js` | Define endpoints and connect them to controllers |
| Middleware | `authMiddleware.js` | Read the `Authorization` header, extract the Bearer token, verify it with `JWT_SECRET`, attach the decoded user to `req.user`, reject missing, invalid, or expired tokens |
| Controllers | `userController.js`, `clubController.js`, `eventController.js`, `registrationController.js` | Business logic and interaction with models |
| Models | `User.js`, `Club.js`, `Event.js`, `Registration.js` | Mongoose schemas and validation |
| Database | `db.js` | Connects to MongoDB using `MONGODB_URI` |

### Request Lifecycle

```mermaid
flowchart TD
    A[Frontend API Request] --> B[Express Server]
    B --> C[Route]
    C --> D{Protected Endpoint?}
    D -->|Yes| E[JWT Middleware]
    D -->|No| F[Controller]
    E --> G{Valid Token?}
    G -->|No| H[401 Unauthorized]
    G -->|Yes| F
    F --> I[Business Logic]
    I --> J[Mongoose Model]
    J --> K[(MongoDB Atlas)]
    K --> L[Controller Response]
    L --> M[JSON Response to Frontend]
```

---

## Application Workflows

### A. User Registration

```mermaid
flowchart TD
    A[User enters name, email, password] --> B[Frontend sends POST /api/users/register]
    B --> C{Required fields present?}
    C -->|No| D[400 Bad Request]
    C -->|Yes| E{Email already exists?}
    E -->|Yes| F[400 Email already registered]
    E -->|No| G[bcrypt hashes the password]
    G --> H[Create User document]
    H --> I[Success response]
```

### B. Email and Password Login

```mermaid
flowchart TD
    A[User enters email and password] --> B[Frontend sends POST /api/users/login]
    B --> C{User found?}
    C -->|No| D[Invalid credentials]
    C -->|Yes| E[bcrypt compares password with stored hash]
    E --> F{Password matches?}
    F -->|No| D
    F -->|Yes| G[Generate JWT - 1 day expiry]
    G --> H[Return JWT and user details]
    H --> I[AuthContext stores session]
    I --> J[Protected routes unlocked]
```

### C. Google Authentication

```mermaid
flowchart TD
    A[User clicks Google Sign-In] --> B[Frontend receives Google credential]
    B --> C[POST /api/users/google]
    C --> D[Google Auth Library verifies ID token]
    D --> E{Token valid?}
    E -->|No| F[Authentication error]
    E -->|Yes| G[Extract Google identity: id, email, name]
    G --> H{Account found by Google ID or email?}
    H -->|Found by Google ID| K
    H -->|Found by email| I[Link Google ID to existing account]
    H -->|Not found| J[Create new user with STUDENT role]
    I --> K[Generate CampusPulse JWT]
    J --> K
    K --> L[Return JWT and user details]
    L --> M[AuthContext stores session]
```

### D. Event Creation

```mermaid
flowchart TD
    A[Club Admin or Campus Admin opens event creation] --> B[Frontend sends event data with JWT]
    B --> C[JWT middleware authenticates user]
    C --> D{Valid token?}
    D -->|No| E[401 Unauthorized]
    D -->|Yes| F{Role allowed?}
    F -->|No| G[403 Forbidden]
    F -->|Yes| H{Selected club exists?}
    H -->|No| I[404 Club not found]
    H -->|Yes| J{Campus Admin?}
    J -->|Yes| L
    J -->|No| K{User in club admins list?}
    K -->|No| G
    K -->|Yes| L[Validate required fields and dates]
    L --> M{Dates valid?}
    M -->|No| N[400 Validation error]
    M -->|Yes| O[Save Event in MongoDB]
    O --> P[Return created event]
```

Date rules: valid dates, end date after start date, registration deadline before the event starts.

### E. Event Registration (Backend Logic)

```mermaid
flowchart TD
    A[Student submits event ID] --> B[JWT authentication]
    B --> C[Retrieve event]
    C --> D{Event exists?}
    D -->|No| E[404 Event not found]
    D -->|Yes| F{Status is PUBLISHED?}
    F -->|No| G[Registration not allowed]
    F -->|Yes| H{Deadline passed?}
    H -->|Yes| I[Registration closed]
    H -->|No| J{Existing registration?}
    J -->|Active| K[Reject duplicate]
    J -->|Cancelled| L[Reactivate registration]
    J -->|None| M[Count CONFIRMED registrations]
    L --> M
    M --> N{Capacity available?}
    N -->|Yes| O[Status = CONFIRMED]
    N -->|No| P[Status = WAITLISTED]
    O --> Q[Save registration]
    P --> Q
```

> **Integration status:** This backend workflow exists, but the frontend registration module currently uses mock data and `registrationRoutes` is not yet mounted in `server.js`.

### F. Atticus Assistant (Current Architecture)

```mermaid
flowchart TD
    A[Student opens Atticus] --> B[Welcome message and categorized questions]
    B --> C[Student selects a predefined question]
    C --> D{Which question?}
    D -->|Upcoming events| E[Call events API]
    D -->|Clubs available| F[Call clubs API]
    D -->|Common questions| G[Return predefined answer]
    E --> H[Filter upcoming events]
    F --> I[Filter active clubs]
    H --> J[Display in chat]
    I --> J
    G --> J
    E -.->|Request fails| K[Graceful error message]
    F -.->|Request fails| K
```

### G. Atticus Future Architecture (Planned, Not Implemented)

```mermaid
flowchart TD
    A[Student speaks a question] --> B[Speech-to-Text]
    B --> C[Query understanding - LLM]
    C --> D[Retrieve from campus knowledge base]
    D --> E[(Vector Database)]
    E --> F[Relevant context]
    F --> G[LLM generates grounded answer - RAG]
    G --> H[Text-to-Speech]
    H --> I[Spoken response to student]

    subgraph KB["Campus Knowledge Base"]
        K1[Clubs]
        K2[Events]
        K3[Registrations]
        K4[Campus facilities]
        K5[University information]
    end

    KB --> E
```

---

## API Documentation

**Base URL (development):** `http://localhost:5000`

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Returns a simple API status message |

### User Routes: `/api/users`

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| POST | `/register` | Register a user | No |
| POST | `/login` | Email/password login | No |
| POST | `/google` | Google login | No |
| GET | `/profile` | Protected profile test route | Yes |

### Club Routes: `/api/clubs`

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/` | Get all clubs | No |
| GET | `/:id` | Get a club by ID | No |
| POST | `/` | Create a club (`CLUB_ADMIN`, `CAMPUS_ADMIN` only) | Yes |

### Event Routes: `/api/events`

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/` | Get all events | No |
| GET | `/:id` | Get an event by ID | No |
| POST | `/` | Create an event (role and club-admin checks) | Yes |

### Registration Routes (defined, not yet mounted)

Defined in `registrationRoutes.js`. **These routes are currently not mounted in `server.js`**, so they are not reachable until they are registered. All use authentication middleware.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/` | Register for an event |
| GET | `/me` | Get my registrations |
| GET | `/me/:eventId` | Get my registration for an event |
| PATCH | `/:id/cancel` | Cancel a registration |

### Authentication Header

```http
Authorization: Bearer <your_jwt_token>
```

---

## Project Structure

```text
CampusPulse/
│
├── Frontend/
│   ├── src/
│   │   ├── api/            # API modules communicating with the backend
│   │   ├── components/     # Atticus, ClubCard, EventCard, NotificationItem, Logo, UI/layout components
│   │   ├── context/        # AuthContext
│   │   ├── data/           # Mock data
│   │   ├── pages/          # Landing, Login, Register, Dashboard, Events, EventDetails,
│   │   │                   # Clubs, ClubDetails, ClubAdmin, Admin, Notifications, Issues, Profile
│   │   ├── types/          # TypeScript types
│   │   ├── utils/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── backend/
│   ├── controllers/        # userController, clubController, eventController, registrationController
│   ├── middleware/         # authMiddleware
│   ├── models/             # User, Club, Event, Registration
│   ├── routes/             # userRoutes, clubRoutes, eventRoutes, registrationRoutes
│   ├── db.js
│   ├── server.js
│   ├── seedData.js
│   └── package.json
│
└── README.md
```

---

## Installation and Setup

### Prerequisites

- Node.js and npm
- A MongoDB Atlas account (or any MongoDB connection string)
- Google OAuth client credentials (only if using Google Sign-In)

### 1. Clone the repository

```bash
git clone https://github.com/vyomsagar001/CampusPulse.git
cd CampusPulse
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (see [Environment Variables](#environment-variables)), then start the server:

```bash
node server.js
```

> The backend `package.json` does not currently define `start` or `dev` scripts, so `npm start` is not available.

### 3. Frontend setup

In a separate terminal:

```bash
cd Frontend
npm install
npm run dev
```

The frontend API modules currently point to `http://localhost:5000`. This is a **development** API URL; no production deployment is documented here.

---

## Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

| Variable | Description |
|---|---|
| `PORT` | Port the Express server listens on |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID used to verify Google ID tokens |

> Never commit your `.env` file or expose real credentials.

---

## Security Architecture

| Mechanism | Details |
|---|---|
| Password hashing | bcryptjs for email/password accounts |
| JWT authentication | Tokens signed with `JWT_SECRET`, one-day expiry |
| Backend middleware | `authMiddleware.js` verifies Bearer tokens on protected routes |
| Protected frontend routes | Route guards driven by `AuthContext` |
| Role-based authorization | Club and event creation restricted by role; club admins limited to their own clubs |
| Google token verification | ID tokens verified server-side with Google Auth Library |
| Secrets management | Sensitive configuration kept in environment variables |
| Data integrity | Unique email constraint; unique `eventId` + `userId` registration index |

> This list reflects implemented mechanisms only. Rate limiting and formal production security auditing are not currently implemented.

---

## Screenshots

Screenshots will be added as the UI stabilizes.

| Landing Page | Student Dashboard |
|:---:|:---:|
| *Screenshot placeholder* | *Screenshot placeholder* |

| Events | Event Details |
|:---:|:---:|
| *Screenshot placeholder* | *Screenshot placeholder* |

| Clubs | Club Admin Dashboard |
|:---:|:---:|
| *Screenshot placeholder* | *Screenshot placeholder* |

| Campus Admin Dashboard (mock data) | Atticus Assistant |
|:---:|:---:|
| *Screenshot placeholder* | *Screenshot placeholder* |

---

## Future Enhancements

The following are **planned** and not yet implemented:

1. Voice-enabled Atticus campus assistant
2. RAG-based campus knowledge retrieval
3. LLM-powered conversational interaction
4. Personalized event recommendations based on interests, skills, and activity
5. Full integration of registration functionality with the backend (mount `registrationRoutes`, replace frontend mock data)
6. Persistent issues and notification management
7. Live administrative analytics driven by MongoDB data
8. Improved event management and registration dashboards
9. Real-time campus notifications
10. Deployment and production infrastructure

---

## Closing Note

CampusPulse is built around a simple idea: campus life is richer when students can find what is happening around them in one place. The current codebase establishes the foundations, which are authentication, role-based access, a clean layered backend, a well-defined data model, and a rule-based assistant. The roadmap focuses on connecting the remaining frontend prototypes to live data and evolving Atticus into an intelligent campus companion.

Contributions, feedback, and ideas are welcome. Feel free to open an issue or submit a pull request.

**Author:** [vyomsagar001](https://github.com/vyomsagar001)

---

## Database Architecture

CampusPulse uses **MongoDB Atlas** with **Mongoose**. There are **four persistent collections**: `users`, `clubs`, `events`, and `registrations`.

> Relationships are MongoDB references stored as Mongoose `ObjectId` fields and resolved with `populate()`. They are **not** SQL foreign keys, and referential integrity is enforced by application logic rather than the database engine.
>
> Issues and notifications that appear in the frontend are **mock-data structures** and are not persisted models.

### Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ CLUB : creates
    USER }o--o{ CLUB : administers
    CLUB ||--o{ EVENT : organizes
    USER ||--o{ EVENT : creates
    USER ||--o{ REGISTRATION : makes
    EVENT ||--o{ REGISTRATION : receives

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string googleId UK
        string role
        string studentId
        string academic_department
        string academic_year
        array interests
        array skills
        string profile_profilePicture
        string profile_bio
        string profile_phone
        date createdAt
        date updatedAt
    }

    CLUB {
        ObjectId _id PK
        string name
        string description
        string category
        string logo
        ObjectId createdBy FK
        array admins
        string contactEmail
        string socialLinks_instagram
        string socialLinks_linkedin
        string socialLinks_website
        string status
        date createdAt
        date updatedAt
    }

    EVENT {
        ObjectId _id PK
        string title
        string description
        ObjectId club FK
        string category
        string venue
        date startDate
        date endDate
        date registrationDeadline
        number capacity
        string banner
        string status
        ObjectId createdBy FK
        date createdAt
        date updatedAt
    }

    REGISTRATION {
        ObjectId _id PK
        ObjectId eventId FK
        ObjectId userId FK
        string status
        date registeredAt
        date createdAt
        date updatedAt
    }
```

### Collections

#### `users` (model `User`)

| Field | Description |
|---|---|
| `_id` | MongoDB document identifier |
| `name` | User's full name |
| `email` | Unique email address |
| `password` | Hashed password (optional for Google-authenticated users) |
| `googleId` | Optional Google account identifier (sparse unique index) |
| `role` | `STUDENT` (default), `CLUB_ADMIN`, or `CAMPUS_ADMIN` |
| `studentId` | Student identifier |
| `academic.department` | Department |
| `academic.year` | Academic year |
| `interests` | Array of student interests |
| `skills` | Array of skills |
| `profile.profilePicture` | Profile picture URL |
| `profile.bio` | User biography |
| `profile.phone` | Phone number |
| `createdAt`, `updatedAt` | Timestamps |

#### `clubs` (model `Club`)

| Field | Description |
|---|---|
| `_id` | Club identifier |
| `name` | Club name |
| `description` | Club description |
| `category` | Club category |
| `logo` | Club logo URL |
| `createdBy` | Reference to `User` |
| `admins` | Array of `User` references |
| `contactEmail` | Contact email |
| `socialLinks.instagram`, `.linkedin`, `.website` | Social links |
| `status` | `ACTIVE` or `INACTIVE` |
| `createdAt`, `updatedAt` | Timestamps |

#### `events` (model `Event`)

| Field | Description |
|---|---|
| `_id` | Event identifier |
| `title` | Event title |
| `description` | Event description |
| `club` | Reference to `Club` |
| `category` | `TECHNICAL`, `CULTURAL`, `SPORTS`, `ACADEMIC`, `WORKSHOP`, `HACKATHON`, `OTHER` |
| `venue` | Event venue |
| `startDate`, `endDate` | Event start and end |
| `registrationDeadline` | Registration cut-off |
| `capacity` | Maximum capacity |
| `banner` | Event banner URL |
| `status` | `DRAFT`, `PUBLISHED`, `ONGOING`, `COMPLETED`, `CANCELLED` |
| `createdBy` | Reference to `User` |
| `createdAt`, `updatedAt` | Timestamps |

#### `registrations` (model `Registration`)

| Field | Description |
|---|---|
| `_id` | Registration identifier |
| `eventId` | Reference to `Event` |
| `userId` | Reference to `User` |
| `status` | `CONFIRMED`, `WAITLISTED`, `CANCELLED`, `PENDING` |
| `registeredAt` | Registration timestamp |
| `createdAt`, `updatedAt` | Timestamps |

### Relationships

| # | Relationship | Implementation |
|---|---|---|
| 1 | One User creates many Clubs | `Club.createdBy` references `User` |
| 2 | A Club has many administrators | `Club.admins[]` references `User` |
| 3 | One Club organizes many Events | `Event.club` references `Club` |
| 4 | One User creates many Events | `Event.createdBy` references `User` |
| 5 | One User has many Registrations | `Registration.userId` references `User` |
| 6 | One Event has many Registrations | `Registration.eventId` references `Event` |
| 7 | Each Registration links one User to one Event | Both references required |

### Indexes and Constraints

| Collection | Constraint | Purpose |
|---|---|---|
| `users` | Unique index on `email` | One account per email |
| `users` | Sparse unique index on `googleId` | Unique Google link; allows users without Google |
| `registrations` | Unique compound index on `{ eventId: 1, userId: 1 }` | Prevents duplicate registrations per event |

### Data Flow Through the Persistence Layer

```mermaid
flowchart LR
    subgraph Controllers
        UC[userController]
        CC[clubController]
        EC[eventController]
        RC[registrationController]
    end

    subgraph Models["Mongoose Models"]
        UM[User]
        CM[Club]
        EM[Event]
        RM[Registration]
    end

    subgraph Atlas["MongoDB Atlas"]
        U[(users)]
        C[(clubs)]
        E[(events)]
        R[(registrations)]
    end

    UC --> UM --> U
    CC --> CM --> C
    EC --> EM --> E
    RC --> RM --> R
```