
# Ahmed Kasabreh | Software Engineering Portfolio

[![Portfolio CI](https://github.com/ahmed-kasabreh/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ahmed-kasabreh/portfolio/actions/workflows/ci.yml)

A personal software engineering portfolio showcasing academic
projects, practical applications and technical development.

## Live Website

https://ahmed-kasabreh.vercel.app

## Overview

I am a final-year Software Engineering student at Al Ain
University, based in Abu Dhabi, United Arab Emirates.

This repository serves as a central platform for my software
engineering projects, technical documentation and professional CV.

## Screenshot

![Portfolio homepage](docs/portfolio.png)

## Features

- Responsive desktop and mobile layouts
- Personal branding and professional navigation
- Academic and personal project showcases
- Printable single-page CV
- Open Graph social media previews
- Vercel Web Analytics integration
- Automated browser testing
- GitHub Actions continuous integration configuration

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Next.js | Web application framework |
| React | User interface components |
| TypeScript | Type-safe development |
| Tailwind CSS | Responsive styling |
| Node.js | JavaScript runtime |
| Playwright | Automated browser testing |
| ESLint | Static code analysis |
| GitHub Actions | Continuous integration |
| Vercel | Hosting and deployment |

## Automated Testing

The local production build passed all eight Playwright tests
on December 31, 2026.

| Test | Local Result |
| --- | --- |
| Homepage loading | Passed |
| Navigation links | Passed |
| CV integration | Passed |
| Project cards | Passed |
| Mobile responsiveness | Passed |
| Social media metadata and image | Passed |
| Contact and GitHub links | Passed |
| Uncaught JavaScript error check | Passed |

### Verified Local Results

- Automated tests: 8 out of 8 passed
- Test suite pass rate: 100%
- Test execution time: 4.8 seconds
- Mobile viewport widths: 320, 363, 390 and 430 pixels
- Production build: Successful

These results represent the recorded local test run.
Execution times may vary across environments.

## Run Locally

Requirements:

- Node.js
- npm
- Git

```bash
git clone https://github.com/ahmed-kasabreh/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

## Run Automated Tests

```bash
npx playwright install chromium
npm run build
npx playwright test
```

## Code Quality Checks

```bash
npx eslint .
npx tsc --noEmit
```

## Continuous Integration

The GitHub Actions workflow is configured to run:

1. Dependency installation
2. ESLint analysis
3. Production build
4. TypeScript verification
5. Playwright browser tests

The workflow badge displays the actual GitHub Actions status.

## Project Roadmap

- [x] Development environment and initial deployment
- [x] Professional portfolio interface
- [x] Printable CV integration
- [x] Local automated browser testing
- [ ] Cloud CI verification
- [ ] Updated production deployment
- [ ] QueueLab - Simulation and Optimization Engine
- [ ] ExpiryGuard - Full-Stack Application
- [ ] CodeLens AI - Code Review Assistant
- [ ] UAE Insights - Data Analytics Dashboard
- [ ] API Sentinel - Developer Testing Tool

## Development Notes

This portfolio is being developed with AI-assisted engineering
guidance, local testing and iterative verification.

The CV is a working draft. Planned projects are not represented
as completed applications.

## Author

Ahmed Adnan Al Kasabreh

- University: Al Ain University
- Major: Software Engineering
- Location: Abu Dhabi, UAE
- GitHub: https://github.com/ahmed-kasabreh
- Email: ahmedkasabreh20@gmail.com
