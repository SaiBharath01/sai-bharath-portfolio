# Sai Bharath Gollavilli — Developer Portfolio

A full-stack personal portfolio built with **React + Vite** (frontend) and **Java Spring Boot** (backend).

## Features
- Responsive portfolio with About, Skills, Projects, Education, Experience/Certifications and Contact sections
- Profile photo and resume download
- Projects based on the supplied resume
- Contact form posts to the Spring Boot API (demo endpoint logs the message)
- CORS configured for the local Vite development server

## Requirements
- Java 17+
- Maven 3.9+
- Node.js 18+
- npm

## Run locally

### 1. Start the Spring Boot backend
```bash
cd backend
mvn spring-boot:run
```
Backend: `http://localhost:8080`

### 2. Start the React frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend: `http://localhost:5173`

The React app reads `VITE_API_URL` from `frontend/.env` (defaults to `http://localhost:8080`).

## Personalize before publishing
1. Replace `frontend/public/profile.webp` with your preferred profile photo.
2. Add your PDF resume as `frontend/public/resume.pdf`.
3. Review the email and phone number in `frontend/src/data.js`. They are copied from the supplied resume; remove them if you prefer not to publish them.
4. Replace the GitHub and LinkedIn placeholder URLs in `frontend/src/data.js` with your real profile URLs.
5. Verify every project description and add repository/demo links only when those repositories/demos exist.

## Build frontend
```bash
cd frontend
npm run build
```
The production files are created in `frontend/dist`.

## Deploying
A common setup is to deploy the React build to GitHub Pages or Vercel and deploy the Spring Boot API separately (for example, Render or Railway). GitHub Pages serves static files only; it does **not** run the Spring Boot server. Configure `VITE_API_URL` to the deployed backend URL before building the frontend.
