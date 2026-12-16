# TaskFlow – Kanban Board

A responsive Kanban board built with HTML, CSS, and Vanilla JavaScript for the SkillMe Full Stack Engineer Internship – Week 4 assignment.

## Features

- Three task columns: To Do, In Progress, and Done.
- Add new tasks with priority selection.
- Move tasks between columns using drag-and-drop.
- Move tasks using keyboard-accessible action buttons.
- Delete tasks.
- Color-coded priorities: High, Medium, and Low.
- Save tasks using browser LocalStorage.
- Automatically load saved tasks when the application starts.
- Live search to filter tasks by title.
- Visual highlight on target columns during drag-and-drop.
- Keyboard navigation with visible focus indicators.
- Responsive layout for mobile screens.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- DOM Manipulation
- HTML Drag and Drop API
- LocalStorage API
- CSS Grid and Flexbox
- CSS Variables and Media Queries

## Sample Tasks

TaskFlow includes six predefined sample tasks written in English.

Users can import these sample tasks directly into the Kanban board.
The imported tasks are saved in browser LocalStorage.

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
No internet connection is required to import sample tasks.

## Data Persistence

Tasks are stored in the browser's LocalStorage, allowing task data to remain available after refreshing the page in the same browser.

## Drag and Drop

Task cards can be dragged between the three Kanban columns.

When a card is dragged over a target column, the column is visually highlighted. After dropping the card, its status is updated and saved in LocalStorage.

Keyboard-accessible move buttons are also available as an alternative to drag-and-drop.

## Responsive Design and Accessibility

- The Kanban board switches to a single-column layout on smaller screens.
- The layout has been tested at a viewport width of 375px.
- Interactive elements provide visible keyboard focus indicators.
- Tasks can be moved using keyboard-accessible buttons.

## Testing

The following features have been manually tested:

- Adding and deleting tasks.
- Moving tasks between columns.
- Drag-and-drop functionality.
- Visual target-column highlighting.
- Task persistence after page refresh.
- Keyboard navigation and focus indicators.
- Responsive layout at 375px viewport width.

## Deployment

TaskFlow is deployed using GitHub Pages.

Live Demo:
https://risukadigital.github.io/taskflow-kanban/

GitHub Repository:
https://github.com/risukadigital/taskflow-kanban

## Screenshots

![TaskFlow Kanban Board](screenshots/taskflow-board.png)

## Author

Fauzanal Putra

**SkillMe – Full Stack Engineer Internship | Week 4**
