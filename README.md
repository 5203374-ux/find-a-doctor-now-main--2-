# MediFind — Doctor Search and Booking

A React application for exploring doctor profiles and appointment options. The project includes a searchable doctor directory, profile pages, booking flow, and account pages.

## Features

- Browse and filter doctor listings.
- View individual doctor profiles.
- Navigate account, profile, contact, and about pages.
- Start an appointment booking flow from the doctor listings.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, and Supabase client integration.

## Run locally

Requires Node.js and npm. The application is in the `find-a-doctor-now-main/` directory.

    cd find-a-doctor-now-main
    npm install
    npm run dev

Other scripts: `npm run build`, `npm run preview`, and `npm run lint`.

## Project layout

- `find-a-doctor-now-main/src/pages/` — home, doctor profile, account, contact, and about pages.
- `find-a-doctor-now-main/src/components/` — doctor cards, filters, booking form, and navigation.
- `find-a-doctor-now-main/src/integrations/` — service integration code.

Configure any required service credentials locally before using connected features.
