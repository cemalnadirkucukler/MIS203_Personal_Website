# MIS203 Personal Website — Student Project Starter

**Your own existing personal website is the preferred starting point.** This folder is a backup scaffold if you do not have an organised project yet.

## In VS Code
1. Create one folder for your personal website; use a descriptive name (for example `mis203-personal-website`).
2. Create `index.html`, `style.css`, and `script.js` in the **same folder**. Optionally create an `images/` subfolder.
3. Use **File > Open Folder** in VS Code to open the whole folder.
4. In the HTML `<head>`, make sure there are exactly these references (once each):
   - `<link rel="stylesheet" href="style.css">`
   - `<script src="script.js" defer></script>`
5. Open `index.html` in the browser (or use a VS Code local preview). The CSS should appear immediately.
6. Open Developer Tools > Console. You should see `script.js loaded successfully`.
7. Complete the 7 TODOs in the three files. Click Show Message to confirm that JavaScript changes the visible output.
8. Save all three files with Ctrl+S (Cmd+S on Mac), refresh the browser and test again.

## By the end of the lab (checkpoint)
- One project folder, with **three separate files** named `index.html`, `style.css`, `script.js`.
- A semantic header, main content and at least two sections.
- One reusable CSS class, a Flexbox container, and a hover state.
- A JavaScript variable, a named function that returns text, and a button click that changes visible text.
- No errors in the browser Console.

## Important
The lab checkpoint is a practice milestone for the semester-long individual personal website project. It is **not** a newly announced project due date. Keep your work locally and back it up. Do not submit the provided scaffold unchanged.

### Troubleshooting
- Missing styles? Confirm the CSS filename and `href` match exactly.
- Button not working? Confirm the JS filename and `src`, `defer`, and the HTML element IDs match.
- Did you open one file instead of the folder in VS Code? Use File > Open Folder.
- Error `Cannot set properties of null`? The selector does not match an existing HTML element, or JS ran before HTML was available.
- In JSFiddle, use the three panels. In VS Code, use three linked physical files.
