# Conference Ticket Generator - Frontend Client

This is the frontend application for the Conference Ticket Generator, built with React and Vite. It allows users to generating personalized conference tickets, upload avatars, and retrieve their tickets later.

## Tech Stack
- **Framework:** React + Vite
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Routing:** React Router DOM
- **State Management:** Context API (`TicketContext`)

## Features
- **Ticket Generation:** Upload avatar and enter details to get a personalized ticket.
- **Instant Preview:** See your ticket immediately after creation.
- **Persistence:** Tickets are saved to local storage and reachable via unique URLs (`/ticket/:id`).
- **Retrieval System:** Search for your ticket by email or ticket number.
- **Optimized Assets:** Assets are served statically for fast loading.

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configuration**
   The application connects to the backend at `http://localhost:9392/api` by default.
   Modify `src/api.ts` if your backend runs on a different port.

## Running the Application

- **Development Mode**:
  ```bash
  npm run dev
  ```
  Open [http://localhost:5173](http://localhost:5173) in your browser.

- **Build for Production**:
  ```bash
  npm run build
  ```
  The output will be in the `dist` folder.

- **Preview Production Build**:
  ```bash
  npm run preview
  ```

## Project Structure
- `src/components`: UI Components (`Form`, `Ticket`, `RetrieveForm`).
- `src/context`: Global State Management (`TicketContext`).
- `src/api.ts`: API service layer.
- `public/assets`: Static images and icons.
