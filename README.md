# CookMate — Recipe Sharing and Meal Planning

An individual HCI website project using HTML, CSS and vanilla JavaScript. No dependencies, API keys or build step.

## Run
1. Extract the ZIP and open the CookMate folder in VS Code.
2. Use the Live Server extension: right-click `index.html` and choose Open with Live Server. Alternatively, run `python -m http.server 8000` in the folder and open http://localhost:8000.
3. Keep using the same localhost origin so localStorage data remains available. Opening files directly is not recommended.

## Pages
Home (index.html), Sign Up, Login, Browse Recipes, Recipe Details, Share Recipe, Meal Planner, Shopping List, Saved Recipes, Profile, Help/About. Each is a separate HTML file connected by navigation.

## Demonstration flows
- Browse recipes → search/filter → recipe details → save → saved recipes.
- Recipe details → select day and meal → add to plan → weekly planner → shopping list → tick purchased ingredients.
- Share Recipe → fill required fields → publish → recipe details → profile → delete with confirmation.
- Sign up with a demo password → profile → log out → login.

## HCI features
Responsive layout, keyboard focus, labelled fields, native form validation, explicit error/success feedback, clear active navigation, confirmation dialogs, large action targets, and persistent light/dark themes with a consistent CookMate palette. Original local SVG illustrations are included; no remote images or fonts are required.

## Limitations
This is a local student prototype. All recipes, saved items, meal plans, checks and demo accounts are stored in the same browser's localStorage. Account login is a local demonstration with SHA-256 password digest, not production authentication; never use a real password. Data is shared across local demo accounts, not isolated or synchronized across devices. Recipe sharing publishes to the local collection only. Shopping list groups identical ingredient lines and counts repeated portions; it does not convert units or combine different quantities. The mobile-responsive website is not a separate native mobile app. Browser storage may be cleared by the user.

## Files
`css/style.css` — shared responsive styles and theme colors; `js/theme.js` — early theme initialization and theme switching; `js/data.js` — 12 sample recipes; `js/app.js` — page rendering and interactions; `assets/` — original SVG illustrations.
