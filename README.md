# TaskFlow – Kanban Board

A simple, responsive Kanban board built with HTML, CSS, and Vanilla JavaScript for the SkillMe Full Stack Engineer Internship – Week 3 assignment.

## Features

- Three columns: To Do, In Progress, and Done.
- Add new tasks with priority selection.
- Move tasks between columns.
- Delete tasks.
- Color-coded priorities: High, Medium, and Low.
- Save tasks using browser LocalStorage.
- Automatically load saved tasks when the application starts.
- Import sample tasks from an external API.
- Loading state and error handling during API requests.
- Live search to filter tasks by title.
- Responsive layout for smaller screens.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- DOM Manipulation
- LocalStorage API
- Fetch API
- Async/Await
- JSON
- CSS Grid and Flexbox
- CSS Variables and Media Queries

## API Integration

Sample tasks are imported from JSONPlaceholder:

https://jsonplaceholder.typicode.com/todos?_limit=5

The imported API data is converted into the TaskFlow task structure before being displayed and saved.

## Project Structure

```text
taskflow/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a web browser.

No additional installation is required.

An internet connection is required to import sample tasks from the external API.

## Data Persistence

Tasks are stored in the browser's LocalStorage, allowing task data to remain available after refreshing the page in the same browser.

## Author

Fauzanal Putra

**SkillMe – Full Stack Engineer Internship | Week 3**
