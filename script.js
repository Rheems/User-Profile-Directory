document.body.style.backgroundColor = "pink";
// DOM Elements
const userContainer = document.getElementById("userContainer");
const loadingIndicator = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");
const darkModeToggle = document.getElementById("darkModeToggle");
const toggleIcon = document.getElementById("toggleIcon");
const toggleDetailsBtn = document.getElementById("toggleDetails");

// State Variables
let users = [];
let showDetails = false;
let darkMode = false;

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  fetchUsers();
  setupEventListeners();
});

// Initialize Dark Mode
function toggleDarkMode() {
  darkMode = !darkMode;
  document.documentElement.classList.toggle("dark");
  document.body.style.backgroundColor = darkMode ? "#1a202c" : "#f7fafc";
  localStorage.setItem("darkMode", darkMode);
  updateDarkModeIcon();
}

window.matchMedia("(prefers-color-scheme: dark)").matches;
function updateDarkModeIcon() {
  elements.darkModeIcon.innerHTML = state.darkMode
    ? '<path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd" />' // Sun icon
    : '<path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />'; // Moon icon
}

if (darkMode) {
  // document.documentElement.classList.toggle("dark");
  toggleIcon.textContent = "🌞";
} else {
  toggleIcon.textContent = "🌙";

  // Update the checkDarkModePreference function to call updateDarkModeIcon:
  function checkDarkModePreference() {
    state.darkMode =
      localStorage.getItem("darkMode") === "true" ||
      (!localStorage.getItem("darkMode") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    if (state.darkMode) {
      document.documentElement.classList.add("dark");
    }
    updateDarkModeIcon();
  }
}

// Fetch Users from API
async function fetchUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("Failed to fetch users");

    users = await response.json();
    renderUsers(users);
  } catch (error) {
    userContainer.innerHTML = `
            <div class="col-span-full text-center py-8 text-red-500">
                Error: ${error.message}
            </div>
        `;
  } finally {
    loadingIndicator.classList.add("hidden");
  }
}

// Render Users
function renderUsers(usersToRender) {
  userContainer.innerHTML = "";
  usersToRender.forEach((user) => {
    createUserCard(user);
  });
}

// Create User Card
function createUserCard(user) {
  const card = document.createElement("div");
  card.className =
    "user-card bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg";
  card.innerHTML = `
        <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-2">${
          user.name
        }</h2>
        <p class="text-blue-600 dark:text-blue-400 mb-1 truncate">${
          user.email
        }</p>
        <p class="text-gray-700 dark:text-gray-300 mb-1"><span class="font-semibold">Company:</span> ${
          user.company.name
        }</p>
        <p class="text-gray-700 dark:text-gray-300"><span class="font-semibold">City:</span> ${
          user.address.city
        }</p>
        
        <div class="details ${
          showDetails ? "" : "hidden"
        } mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
            <p class="text-sm text-gray-500 dark:text-gray-400 mb-1"><span class="font-medium">Phone:</span> ${
              user.phone
            }</p>
            <p class="text-sm text-gray-500 dark:text-gray-400 mb-1"><span class="font-medium">Website:</span> 
                <a href="https://${
                  user.website
                }" target="_blank" class="text-blue-500 dark:text-blue-300 hover:underline">${
    user.website
  }</a>
            </p>
            <p class="text-sm text-gray-500 dark:text-gray-400"><span class="font-medium">Address:</span> 
                ${user.address.street}, ${user.address.suite}, ${
    user.address.zipcode
  }
            </p>
        </div>
    `;
  userContainer.appendChild(card);
}

// Setup Event Listeners
function setupEventListeners() {
  // Dark Mode Toggle
  darkModeToggle.addEventListener("click", () => {
    darkMode = !darkMode;
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("darkMode", darkMode);
    toggleIcon.textContent = darkMode ? "🌞" : "🌙";
  });

  // Details Toggle
  toggleDetailsBtn.addEventListener("click", () => {
    showDetails = !showDetails;
    toggleDetailsBtn.textContent = showDetails
      ? "Hide Details"
      : "Show Details";

    const allDetails = document.querySelectorAll(".details");
    allDetails.forEach((detail) => {
      detail.classList.toggle("hidden", !showDetails);
    });
  });

  // Search Functionality
  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredUsers = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
    );
    renderUsers(filteredUsers);
  });
}
