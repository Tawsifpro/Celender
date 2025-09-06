// Get the current date and time
const date = new Date();

// Array to map day and month numbers to their names
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Get the day, date, month, and year
const day = days[date.getDay()]; // Get the day name
const dateNum = date.getDate(); // Get the date (1-31)
const month = months[date.getMonth()]; // Get the month name
const year = date.getFullYear(); // Get the year

// Update the HTML elements
document.getElementById('day').textContent = day;
document.getElementById('date').textContent = dateNum;
document.getElementById('month-year').textContent = `${month} ${year}`;

// Function to display the calendar immediately
updateCalendar();