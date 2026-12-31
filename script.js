// MIS203 — Personal Website JavaScript
// The HTML file loads this script with: <script src="script.js" defer></script>
const output = document.querySelector('#js-output');
const button = document.querySelector('#action-button');
const studentName = 'Cemal'; // TODO 5: change to your own first name.

// TODO 6: create a function called makeGreeting(name)
// that RETURNS a string such as `Hello, Ada! Welcome to my page.`
function makeGreeting(name) {
  return `Hello, I'm ${name}! I am interested in data analytics, cybersecurity and business management.`;
}
// TODO 7: add a 'click' event listener to button.
// Inside the handler, set output.textContent to makeGreeting(studentName).
// Hint: button.addEventListener('click', function () { ... });
button.addEventListener('click', function () {
  output.textContent = makeGreeting(studentName);
});
console.log('script.js loaded successfully');

const themeButton = document.querySelector('#theme-button');

themeButton.addEventListener('click', function () {
  document.body.classList.toggle('light-mode');

  if (document.body.classList.contains('light-mode')) {
    themeButton.textContent = 'Dark Mode';
  } else {
    themeButton.textContent = 'Light Mode';
  }
});