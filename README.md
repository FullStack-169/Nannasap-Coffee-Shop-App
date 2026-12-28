# 6809610246

# Campus Coffee Queue

A full-stack web application for ordering drinks and managing pickup queues at a campus coffee shop.

## Project Description

Campus Coffee Queue is a full-stack web application developed as a learning project for the DTI201 course.

The application provides a simple drink ordering experience for customers. Users can browse available drinks, select their preferred options, place orders, and track existing orders using an order number.

The application also supports order management, allowing users to view order information, update order statuses, and delete orders.

## Project Objectives

- Practice frontend development using HTML, CSS, JavaScript, and React.
- Develop a backend application using Node.js and Express.
- Connect the frontend and backend through REST APIs.
- Integrate MongoDB for storing and managing order data.
- Practice data validation and application state management.
- Use Git and GitHub for version control and project collaboration.
- Prepare Docker configuration for future deployment.
- Document the software development process.

## Technologies

### Frontend
- HTML
- CSS
- JavaScript
- TypeScript
- React
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm
- Docker configuration

## Main Features

### 1. Drink Menu
- Display available drinks with images, descriptions, and prices.
- Filter drinks by category.
- Select drinks for ordering.

### 2. Drink Ordering
- Enter customer information.
- Select a drink and specify the quantity.
- Add additional order notes.
- Calculate the total price.
- Validate order information before submission.

### 3. Order Tracking
- Search for an existing order using its order number.
- Retrieve order information from the backend.
- Display the current order status and details.

### 4. Order Management
- Display saved orders.
- Filter orders by status.
- Update order statuses.
- Delete existing orders.

### 5. Database Integration
- Store order information in MongoDB.
- Retrieve saved orders from the database.
- Maintain order data after page reloads.

## Project Structure

```text
Campus-Coffee-Queue/
├── backend/              # Backend application
├── frontend/             # React frontend application
├── docs/                 # Project documentation
├── data/                 # Learning journey data
├── infra/                # Deployment and Docker configuration
├── scripts/              # Project scripts
├── legacy-frontend/      # Previous frontend files
├── .env.example          # Example environment variables
├── .gitignore
└── README.md
```

## Requirements

- Node.js and npm
- Git
- MongoDB Atlas account or an accessible MongoDB database

## How to Run

### 1. Clone the Repository

```bash
git clone https://github.com/FullStack-169/Nannasap-Coffee-Shop-App.git
cd Nannasap-Coffee-Shop-App
```

### 2. Run the Backend

Open a terminal and navigate to the backend directory.

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory and configure the required environment variables using the project's `.env.example` as a reference.

The backend requires:

- `PORT` — Backend server port (3001).
- `MONGODB_URI` — MongoDB connection string.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:3001
```

To check the backend health, open:

```text
http://localhost:3001/health
```

### 3. Run the Frontend

Open another terminal and navigate to the frontend directory.

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory with the backend API URL:

```env
VITE_API_BASE_URL=http://localhost:3001
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

**Note:** The frontend and backend must run simultaneously in separate terminals. MongoDB must also be accessible for database operations.

The actual commands depend on the scripts defined in each `package.json`.

## Team Responsibilities

### My Responsibilities

- Developed and improved the frontend user interface.
- Created and organized reusable React components.
- Implemented drink menu display and category filtering.
- Developed the drink ordering form and input validation.
- Implemented order list display and status filtering.
- Integrated frontend components with backend REST APIs.
- Implemented order creation, retrieval, and order tracking.
- Connected the application to MongoDB for persistent order storage.
- Implemented order status updates and order deletion.
- Improved responsive layout and visual consistency.
- Prepared project documentation and deployment configuration.

## Current Development Status

The project development covers Labs 01–16, including frontend development, backend development, database integration, API integration, testing, and documentation.

The application supports drink ordering, order tracking, order status management, and order deletion, with order data stored in MongoDB.

Docker configuration files have been prepared. However, Docker Image Build and Container Runtime have not been tested.

## Course Information

**Course:** DTI201 Full-Stack Software Development Skills

**University:** Thammasat University

**Campus:** Lampang Campus