# Ledger — Subscription Manager

A subscription tracking app built with Angular. Log recurring services like
Netflix, Spotify, or Prime, see what renews soon, and keep a running tally
of monthly spending.

## Pages

- **Home** — running monthly total and renewals due in the next 14 days
- **My Subscriptions** — full list with search, and delete
- **Add Subscription** — form to log a new service (name, cost, renewal date, category)
- **Statistics** — total spend, average cost, category breakdown, renewal calendar
- **About** — project overview

## Tech

Angular 18 (standalone components, signals, reactive forms), TypeScript,
HTML, CSS. Data is stored in the browser's `localStorage`, so it persists
between sessions without a backend.

## Getting started

Requires [Node.js](https://nodejs.org) (LTS) and the Angular CLI.

```bash
npm install -g @angular/cli   # if you don't already have it
npm install                   # install project dependencies
npm start                     # runs `ng serve` at http://localhost:4200
```

## Project structure

```
src/app/
  models/subscription.ts          # Subscription data shape
  services/subscription.service.ts # state + localStorage persistence
  components/
    navbar/
    home/
    my-subscriptions/
    add-subscription/
    statistics/
    about/
```

## Publishing to GitHub

From inside the `subscription-manager` folder:

```bash
git init
git add .
git commit -m "Initial commit: Ledger subscription manager"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

Replace `<your-username>` and `<your-repo-name>` with your GitHub username
and the repository you create for this project (create an empty repo on
GitHub first, without a README, so there's no merge conflict on push).
