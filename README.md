# Student Portfolio - React Practical 1, 2 & 3

This responsive student portfolio is built with React and Vite. It is structured using clean component separation, client-side routing, state management, and real-time API integrations.

## Technologies

React, Vite, JavaScript, JSX, CSS, and React Router DOM.

## Component Architecture

```text
src/
├── main.jsx (BrowserRouter)
├── App.jsx (Root state & Routes)
├── App.css
├── index.css
│
├── components/
│   ├── NavBar.jsx
│   ├── Header.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Footer.jsx
│   ├── LoadingSpinner.jsx
│   └── ErrorMessage.jsx
│
└── pages/
    ├── Home.jsx
    ├── ProjectsPage.jsx
    ├── Contact.jsx
    └── NotFound.jsx
```

---

## Practical 3 — API Integration

Practical 3 extends the portfolio by fetching live data from a public REST API on the **Projects** page:
* **GitHub REST API Integration**: Queries `https://api.github.com/users/ShreyaSakariya/repos` to retrieve public repositories dynamically.
* **Loading State**: Displays a custom CSS animated `<LoadingSpinner />` while data is loading.
* **Error & Retry Handling**: Displays a custom `<ErrorMessage />` when fetching fails (e.g. rate limits or offline state) and offers a `[Retry]` action button that makes a new fetch request without reloading the page.
* **Real-time Search Filter**: Filters retrieved repositories in real-time as the user types, using a case-insensitive search by repository name.
* **Responsive Cards**: Renders repository details such as Name, Description, Star Count, and Main Language dynamically using `.map()`, with a styled link opening the repo page on GitHub.

---

## Practical 2 Features

Practical 2 extends the portfolio with the following features:
* **React Router v6+**: Native SPA navigation without page refreshes.
* **BrowserRouter & Routes**: Wrap the application to manage URL states.
* **Link & NavLink**: Enable internal link clicks, custom active route highlighting, and smooth route changes.
* **State Management (useState)**:
  * `message`: Controlled textarea input in the Contact page that displays real-time input preview.
  * `showHelp`: Boolean toggle variable that controls the visibility of the Help/FAQ section.
  * `darkMode`: Boolean variable that toggles CSS classes (`light-mode` vs `dark-mode`) on the root wrapper.
* **Controlled Form Input**: Contact form with Name, Email, and Message inputs.
* **Live Display & Count**: Automatically tracks message text changes, rendering a live character counter and preview.
* **404 Not Found Page**: Fallback routing block with a react-router home link.

---

## Routes

* `/`           → `Home.jsx` (displays Header, About, Skills, and Connect/Experience grid)
* `/projects`   → `ProjectsPage.jsx` (renders repositories with loading spinner, error text, search, and retry)
* `/contact`    → `Contact.jsx` (contains the controlled contact form, live preview, and help toggle)
* `*`           → `NotFound.jsx` (shows a clean 404 page with a Link to return Home)

---

## API Used

* **GitHub REST API**: Public repository fetching endpoint:
  ```text
  https://api.github.com/users/<github-username>/repos
  ```
  *(In this project, `<github-username>` resolves to `ShreyaSakariya`)*

---

## State Variables

1. `darkMode` (boolean, `App.jsx`): Decides whether to toggle the `.light-mode` class on the root `.app` element to swap colors.
2. `message` (string, `Contact.jsx`): Binds directly to the textarea `value` and updates on `onChange` to count characters and preview inputs in real time.
3. `showHelp` (boolean, `Contact.jsx`): Toggles the visual rendering of the contact FAQs box dynamically.
4. `repos` (array, `ProjectsPage.jsx`): Stores the list of public repositories returned by the GitHub API.
5. `loading` (boolean, `ProjectsPage.jsx`): Tracks whether the repository fetch request is currently in progress.
6. `error` (string, `ProjectsPage.jsx`): Stores error message text if the repository request fails.
7. `searchTerm` (string, `ProjectsPage.jsx`): Tracks the repository filter keyword input by the user.

---

## API Asynchronous Flow

```text
Projects page mounts
        │
        ▼
   useEffect runs
        │
        ▼
fetch() sends API request
        │
        ▼
  loading state shown (LoadingSpinner)
        │
        ▼
   API response received
 ┌──────┴──────┐
 ▼             ▼
Success      Error
 │             │
 ▼             ▼
repos=data   error=message
 └──────┬──────┘
        │
        ▼
  loading = false
        │
        ▼
   Render UI
```

---

## Installation

Install all dependencies (including react-router-dom):

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

---

## Git Commit

Record Practical 3 integration:

```bash
git add .
git commit -m "Integrate GitHub API with loading and error states"
```
