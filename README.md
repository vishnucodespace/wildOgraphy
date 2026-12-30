# Wildography | Early Prototype

An earlier iteration of a wildlife-focused social-media application, built to explore full-stack development with React and Express.

For the newer implementation with expanded authentication and social features, see [Wildography](https://github.com/vishnucodespace/wildographyfinal).

## Scope

- Wildlife post browsing, search, and upload interfaces
- Profile and settings screens
- Express user and post routes connected to MongoDB

## Technologies

React, Vite, Material UI, React Router, Node.js, Express, and Mongoose.

## Local development

Install front-end and backend dependencies:

```bash
git clone https://github.com/vishnucodespace/wildOgraphy.git
cd wildOgraphy
npm install
cd backend
npm install
```

Provide your own private `backend/.env` with a MongoDB connection string (`MONGO_URI`) and `PORT=5173` (the client expects that local API port). Start `node server.js` from the backend folder first, then run `npm run dev` from the repository root in a separate terminal; Vite will select an available port. This is an early prototype; API addresses and local settings may need adjustment.

## Project structure

- `src/`: React UI and pages
- `backend/models/`: User and post models
- `backend/routes/`: Express API routes
- `backend/server.js`: API entry point
