# EL Koujina - Cooking Community Web App

EL Koujina is a student project for a cooking recipes community platform.
It currently includes:

- a fully working native frontend mode (HTML/CSS/vanilla JS + localStorage)
- an Express + SQLite backend API available in the repository

Important: the current frontend pages in client/ use localStorage directly and are not yet wired to the backend API.

## 1) Project Goals

- Let users register and log in
- Allow recipe publishing, editing, and deletion
- Enable social interactions (likes, comments, ratings)
- Provide a monthly competition flow with ranking and winner
- Keep the app simple enough for learning and demo purposes

## 2) Tech Stack

### Frontend

- HTML5 multi-page app
- CSS3 (single stylesheet)
- Vanilla JavaScript modules by page responsibility
- Browser localStorage persistence

### Backend (available in repo)

- Node.js + Express
- SQLite3
- JWT authentication
- bcrypt password hashing
- multer support for uploads

## 3) Repository Structure

.
|- client/
|  |- index.html
|  |- recettes.html
|  |- ajouter-recette.html
|  |- competitions.html
|  |- profil.html
|  |- login.html
|  |- register.html
|  |- assets/
|  |  |- default-recipes.json
|  |- css/
|  |  |- style.css
|  |- js/
|     |- storage.js
|     |- main.js
|     |- auth.js
|     |- feed.js
|     |- profile.js
|     |- recipe-form.js
|     |- competitions.js
|- server/
|  |- app.js
|  |- db.js
|  |- middleware/
|  |  |- auth.js
|  |- routes/
|  |  |- auth.routes.js
|  |  |- users.routes.js
|  |  |- recipes.routes.js
|  |  |- comments.routes.js
|  |  |- likes.routes.js
|  |  |- competitions.routes.js
|  |- uploads/
|- .env.example
|- package.json
|- README.md
|- client/features-tasks.json

## 4) Frontend Features (Current Active Mode)

### Authentication

- Register with unique email check
- Login with local session persistence
- Logout from dynamic navbar

### Navigation and Access Control

- Shared navbar rendered by main.js
- Active link highlight per page
- Protected pages via requireAuth (profile and add recipe)

### Recipes

- Create, edit, and delete own recipes
- Recipe filtering by category and difficulty
- Static default recipes section on home page

### Social Interactions

- Like toggle per user/recipe
- Comment creation per recipe
- Rating with 1..5 stars and average display

### Profile

- Read and update profile info (name, bio, photo URL)
- Display current user recipes with quick edit links

### Competition

- Single official competition model
- Monthly submission logic
- Monthly voting restrictions
- Ranking, monthly winner, and history

## 5) Frontend Data Model (localStorage)

Main keys:

- cookshare_data
- cookshare_current_user

Main entities in cookshare_data:

- nextIds
- users
- recipes
- comments
- likes
- ratings
- competitions
- entries
- votes

The storage layer auto-initializes and migrates missing fields if needed.

## 6) Seed Data and Demo Accounts

When localStorage is empty, initial data is generated from storage.js.

Example seeded users:

- demo@elkoujina.local / demo123
- nina@elkoujina.local / nina123
- amina@elkoujina.local / amina123
- youssef@elkoujina.local / youssef123
- sarra@elkoujina.local / sarra123
- nour@elkoujina.local / nour123

Note: these are development/demo credentials only.

## 7) Frontend Pages and Responsibilities

- index.html: home hero, recent community recipes, default recipes
- recettes.html: all community recipes + filters
- ajouter-recette.html: create/edit recipe form + image upload/preview
- competitions.html: competition participation, vote, ranking, winner
- profil.html: profile read/update + my recipes list
- login.html: sign-in form
- register.html: sign-up form

## 8) JavaScript Modules Overview

- js/storage.js: core data access, business rules, aggregation logic
- js/main.js: navbar rendering, auth guard, shared message helper
- js/auth.js: login/register page behavior
- js/feed.js: recipe cards, comments, likes, ratings, filters
- js/profile.js: profile page state and updates
- js/recipe-form.js: recipe add/edit and image handling
- js/competitions.js: competition UI behavior and voting flow

## 9) Backend API (Available in Repository)

Base URL (default): http://localhost:3000

Health:

- GET /api/health

Auth:

- POST /api/auth/register
- POST /api/auth/login

Users:

- GET /api/users/me (auth)
- PUT /api/users/me (auth)
- GET /api/users/:id/recipes

Recipes:

- GET /api/recipes
- GET /api/recipes/:id
- POST /api/recipes (auth)
- PUT /api/recipes/:id (auth)
- DELETE /api/recipes/:id (auth)

Comments and likes:

- POST /api/recipes/:id/comments (auth)
- DELETE /api/comments/:id (auth)
- POST /api/recipes/:id/like (auth)

Competitions:

- GET /api/competitions
- POST /api/competitions (auth)
- POST /api/competitions/:id/submit (auth)
- POST /api/competitions/:id/vote (auth)
- GET /api/competitions/:id/ranking

Authentication header format:

- Authorization: Bearer <token>

## 10) Database Schema (Backend)

SQLite tables defined in server/db.js:

- users
- recipes
- comments
- likes (unique recipe_id + user_id)
- competitions
- competition_entries (unique competition_id + recipe_id)
- votes (unique competition_id + user_id)

Foreign keys are enabled and cascade deletes are configured where relevant.

## 11) Setup and Run

### Option A - Frontend local mode (no server required)

1. Open client/index.html directly in a browser.
2. Register a user or use seeded credentials.
3. Test full local flow (recipes, interactions, competition).

### Option B - Full repository mode with backend server

1. Install dependencies:

	npm install

2. Create environment file:

	copy .env.example .env

3. Start server:

	npm start

4. Open app:

	http://localhost:3000

Optional dev mode:

- npm run dev

## 12) Environment Variables

From .env.example:

- PORT=3000
- JWT_SECRET=student_secret_key_change_me

## 13) Known Constraints and Current State

- Frontend currently uses localStorage, not API calls.
- Backend API exists and is testable, but client integration is pending.
- No automated test suite included yet.
- Passwords in local mode are plain in browser storage (acceptable only for learning/demo).

## 14) How to Reset Local Frontend Data

Use browser DevTools:

1. Open Application (or Storage) tab.
2. Clear localStorage keys:
	- cookshare_data
	- cookshare_current_user
3. Reload page to regenerate seeds.

## 15) Suggested Manual Test Flow

1. Register a new account.
2. Create two recipes.
3. Edit one recipe and delete the other.
4. Like/comment/rate recipes from another account.
5. Submit recipe to competition and vote from non-participant account.
6. Check ranking and winner behavior.

## 16) Roadmap Ideas

- Connect frontend modules to backend REST API
- Add token-based client session management
- Add automated tests (unit + API + E2E)
- Add role-based moderation
- Add search and pagination
- Add image upload endpoint usage from client

## 17) License

MIT
