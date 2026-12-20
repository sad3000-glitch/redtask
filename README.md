# Task Tracker

A beginner-friendly project for Git and VS Code practice. Add, complete and delete tasks. Task counts update automatically and tasks are saved in the browser.

## Run the app
1. Extract the ZIP and open the task-tracker folder in VS Code (File > Open Folder).
2. Install the Live Server extension (by Ritwick Dey).
3. Right-click index.html and choose Open with Live Server.
Alternatively, double-click index.html to open directly in a browser. Browser storage behavior for local files can vary; Live Server is recommended.

No npm install or backend required.

## Files
- index.html: page structure
- style.css: visual styling
- script.js: logic and browser storage
- README.md: project documentation

## Git practice
Open Terminal > New Terminal in VS Code, then:
```bash
git init -b main
git add .
git commit -m "Initial task tracker"
git switch -c feature/change-title
```
Change the heading in index.html, then:
```bash
git status
git diff
git add index.html
git commit -m "Update app heading"
git switch main
git merge feature/change-title
```

Try these independent feature branches next:
- feature/theme: adjust the colors in style.css
- feature/clear-completed: add a button to remove completed tasks
- feature/priority: add a priority to each task

Tasks are local to each browser, not synchronized between users.
