# React Dudes

A small practice app I built while getting to know **React** and **TypeScript**.
It shows a list of characters: you can change each one's "coolness", remove characters and add new ones.

![App preview](./Apps_look.png)

## Features

- **Loading data** – the character list is fetched from a JSON API on startup (`fetch` inside `useEffect`).
- **Coolness** – the number on the right of each character can be edited, and the card's look changes with it:
  - below 10 → the card is faded
  - above 50 → the card turns gold
- **Removing** – click the `x` on the left to remove a character.
- **Adding a character** – type a name and a description into the two fields at the bottom and press Enter.
  A live preview shows below the form while you type.
- **Animations** – adding and removing characters is animated with Framer Motion.

## What I practiced

- components and JSX
- `useState`, `useEffect`, `useRef`
- TypeScript typing (the `Dude` type, event types)
- working with an array in state (`map`, `filter`, adding a new item)
- controlled form inputs
- conditional CSS classes
- animations with `framer-motion`
- styling with SCSS

## Tech stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Framer Motion](https://motion.dev/)
- [Sass](https://sass-lang.com/)

## Getting started

```bash
npm install
npm run dev
```

Other commands:

```bash
npm run build    # production build
npm run preview  # preview the build
npm run lint     # run ESLint
```
