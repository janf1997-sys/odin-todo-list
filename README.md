# Todo List App

A responsive and interactive task management web application designed to organize daily tasks and multi-step projects. This project emphasizes modular JavaScript architecture, SOLID design principles, Webpack bundling, and persistent client-side storage via the Web Storage API.

Part of [The Odin Project](https://www.theodinproject.com/) (JavaScript Course).

## 📷 Preview

 <!-- ![Project Preview](src/assets/img/template.png) -->

| **Live Demo:** [View Live Site](https://janf1997-sys.github.io/odin-todo-list/) |

## 🛠️ Features & Learning Goals

- **Modular Architecture & SOLID Principles:**
  - Strict separation of concerns decoupling application logic (`todo.js`, `projectManager.js`) and persistence (`storage.js`) from DOM manipulation and rendering (`index.js`).

- Factory functions and ES6 classes for creating, updating, and managing tasks with priorities, due dates, and notes.

- **Client-Side Data Persistence (`localStorage`):**
  - Dedicated `storage.js` module handling automatic serialization and deserialization of project and task arrays to preserve user data across browser sessions.

- Graceful fallback handling and safe JSON parsing to prevent runtime errors when storage is empty or corrupted.

- **Dynamic DOM Manipulation & Project Routing:**
  - Single-page interface dynamically rendering views for default filters (Inbox, Today, Upcoming) and custom user-created projects.

- Event delegation and `data-attribute` binding to handle task completion toggles, priority indicators, inline editing, and deletion.

- **Modern Form Controls, Modals & Assets:**
  - Clean UI leveraging native `<dialog>` elements for adding and editing tasks or projects without page reloads.

- Self-hosted custom web fonts (`src/assets/fonts/`) and bundled local assets via Webpack for performant rendering.

## 📁 Project Structure

```
odin-todo-list/
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   └── img/
│   ├── styles/
│   │   └── main.css
│   ├── index.html
│   ├── index.js
│   ├── projectManager.js
│   ├── storage.js
│   └── todo.js
├── .gitignore
├── jsconfig.json
├── package-lock.json
├── package.json
├── README.md
├── webpack.common.js
├── webpack.dev.js
└── webpack.prod.js

```

## 🚀 Tech Stack

- **HTML5:** Semantic markup, form controls, native `<dialog>` elements.

- **CSS3:** Modern CSS Grid, Flexbox, custom properties (CSS variables), responsive design.

- **JavaScript (ES6+):** ES6 Modules, Classes/Factories, Web Storage API (`localStorage`), DOM event handling.

- **Tooling:** Webpack (Common, Dev & Prod configurations), npm, VS Code, Git/GitHub.

## ⚙️ Local Development

1. **Clone the repository:**

   ```
   git clone https://github.com/janf1997-sys/odin-todo-list.git
   cd odin-todo-list

   ```

2. **Install dependencies:**

   ```
   npm install

   ```

3. **Run locally:**

- Start the Webpack development server:

  ```
  npm run start

  ```

- Or build the production bundle:

  ```
  npm run build

  ```
