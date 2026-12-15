# Portofolio Saya — M. Zidhan Apriansyah

Personal developer portfolio website built with React and Vite, showcasing full-stack web applications, ERP systems, and GenAI projects.

## Overview

This repository contains the source code for the personal portfolio website of **M. Zidhan Apriansyah**. It presents profile information, technical skills, featured projects, and an integrated CV download (`public/CV M. Zidhan Apriansyah.pdf`).

## Live Demo

- **Production:** [https://portofolio-saya-livid.vercel.app/](https://portofolio-saya-livid.vercel.app/)

## Tech Stack

Based on `package.json`:

- **Framework & UI:** React (`^19.1.0`), React DOM (`^19.1.0`)
- **Build Tool:** Vite (`^6.3.5`), `@vitejs/plugin-react` (`^4.4.1`)
- **Styling:** Tailwind CSS (`^4.1.8`), `@tailwindcss/vite` (`^4.1.8`)
- **Animations & Icons:** `aos` (`^3.0.0-beta.6`), `animate.css` (`^4.1.1`), `remixicon` (`^4.6.0`)
- **Linting:** ESLint (`^9.25.0`), `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`

## Project Structure

```text
Portofolio-Saya/
├── public/
│   ├── assets/
│   ├── CV M. Zidhan Apriansyah.pdf
│   └── vite.svg
├── src/
│   ├── component/
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/ZDHAN-Maker/Portofolio-Saya
   cd Portofolio-Saya
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Build for production or preview:
   ```bash
   npm run build
   npm run preview
   ```

5. Run ESLint:
   ```bash
   npm run lint
   ```
