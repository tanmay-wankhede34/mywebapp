# Hello Angular

A minimal Angular 22 "Hello World" project (standalone components, signals, zoneless).

## Run it

Requires Node.js 22+.

```bash
npm install
npm start
```

Open http://localhost:4200

## Structure

```
src/
  index.html          page shell with <app-root>
  main.ts             bootstraps the app
  styles.css          global styles
  app/
    app.config.ts     app-wide providers
    app.ts/.html/.css root component
    hello/
      hello.ts/.html/.css  Hello component (input, signal, event, @if)
```
