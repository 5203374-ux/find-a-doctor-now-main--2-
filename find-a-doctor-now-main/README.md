# MediFind Frontend

This directory contains the React and TypeScript interface for the MediFind doctor search and booking project. The repository root README has the overall feature summary and local setup steps.

## Features

- Doctor directory with filter controls and doctor cards.
- Individual doctor profile pages.
- Booking form and account/profile pages.
- Contact and about pages.

## Run locally

Requires Node.js and npm. From this directory:

    npm install
    npm run dev

Other scripts include `npm run build`, `npm run preview`, and `npm run lint`.

## Structure

- `src/pages/` — home, doctor profile, authentication, profile, contact, and about.
- `src/components/` — doctor cards, filters, booking form, hero section, and navigation.
- `src/integrations/` — Supabase client integration.
- `server.js` — small Node.js server entry point.

Set local service configuration as needed before using connected features.
