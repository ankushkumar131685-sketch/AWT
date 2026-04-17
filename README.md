# BookSwap Project

## Project info

This repository contains a Vite + React project for a book exchange application.

## How can I edit this code?

There are several ways to edit your application.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Set up the database (see Database Setup section below)

# Step 5: Start the development server with auto-reloading and an instant preview.
npm run dev
```

## Database Setup

This application uses Supabase as its database. To connect the app to a database:

### 1. Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Wait for the project to be set up (this may take a few minutes)

### 2. Get Your Project Credentials
1. In your Supabase dashboard, go to Settings → API
2. Copy your Project URL and anon/public key

### 3. Configure Environment Variables
1. Copy `.env.local` file (if it doesn't exist, create it)
2. Replace the placeholder values:
```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Set Up Database Schema
1. In your Supabase dashboard, go to SQL Editor
2. Copy and run the SQL from `database-schema.sql`
3. This will create all necessary tables, policies, and triggers

### 5. Test the Connection
1. Start the development server: `npm run dev`
2. Try signing up for a new account
3. Check the browser console for connection status messages

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.


## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Use your preferred hosting provider to deploy the built static assets.

## Can I connect a custom domain to my project?

Yes, you can connect a custom domain through your hosting provider.
