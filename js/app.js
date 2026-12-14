"use strict";

const STORAGE_KEY = "campusQuest.schedule.v1";
let savedIds = [];
let allEvents = [...starterEvents];

function loadSchedule() {
  try {
    const storedIds = localStorage.getItem(STORAGE_KEY);
  if (storedIds === null) {
     return;
    }

    const parsedIds = JSON.parse(storedIds);

    if (!Array.isArray(parsedIds)) {
      return;
    }

    const validIds = parsedIds.filter((id, index) =>
     allEvents.some((event) => event.id === id) &&
      parsedIds.indexOf(id) === index
    );

    savedIds = validIds;

  } catch (error) {
    console.error("Could not load saved schedule:", error);
    savedIds = [];
  }
}

function saveSchedule() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
  } catch (error) {
    console.error("Could not save schedule:", error);
  }
}
function saveEvent(id) {
  if (!savedIds.includes(id)) {
    savedIds.push(id);
  }
  saveSchedule();
  updatePage();
}
function removeEvent(id) {
  savedIds = savedIds.filter((savedId) => savedId !== id);
  saveSchedule();
  updatePage();
}
// STARTER: This code connects data → JavaScript → HTML → CSS.
// Read it before adding features. README.md explains each project milestone.
const eventGrid = document.querySelector("#event-grid");
const resultCount = document.querySelector("#result-count");
const categoryFilter = document.querySelector("#category-filter");
const eventSearch = document.querySelector("#event-search");
const clearScheduleButton = document.querySelector("#clear-schedule");
const proposalForm = document.querySelector("#event-proposal-form");
const proposalFeedback = document.querySelector("#proposal-feedback");

proposalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.querySelector("#proposal-title").value.trim();
const description = document.querySelector("#proposal-description").value.trim();
const category = document.querySelector("#proposal-category").value;
const time = document.querySelector("#proposal-time").value;
const location = document.querySelector("#proposal-location").value.trim();
const validCategories = ["Tech", "Arts", "Sports", "Community"];

let errorMessage = "";

if (!title) {
  errorMessage = "Please enter an event title.";
} else if (title.length > 60) {
  errorMessage = "Your event title must be 60 characters or fewer.";
} else if (!description) {
  errorMessage = "Please enter a description.";
} else if (description.length > 200) {
  errorMessage = "Your description must be 200 characters or fewer.";
} else if (!validCategories.includes(category)) {
  errorMessage = "Please choose a category: Tech, Arts, Sports or Community.";
} else if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) {
  errorMessage = "Please choose a time for your event.";
} else if (!location) {
  errorMessage = "Please enter a location.";
} else if (location.length > 60) {
  errorMessage = "Your location must be 60 characters or fewer.";
}

if (errorMessage) {
  proposalFeedback.textContent = errorMessage;
  return;
}
const newEvent = {
  id: `proposal-${Date.now()}`,
  title: title,
  description: description,
  category: category,
  time: time,
  location: location,
  points: 10
};
allEvents.push(newEvent);
updatePage();

proposalFeedback.textContent = "Your event has been added successfully!";

proposalForm.reset();
});

clearScheduleButton.addEventListener("click", () => {
  savedIds = [];
  saveSchedule();
  updatePage();
});

function filterEvents() {
  const searchTerm = eventSearch.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

 const filteredEvents = allEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm) ||
      event.description.toLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "all" || event.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderEvents(filteredEvents);
}
eventSearch.addEventListener("input", filterEvents);
categoryFilter.addEventListener("change", filterEvents);
function createEventCard(event) {
  const card = document.createElement("article");
  card.className = "event-card";

  const category = document.createElement("span");
  category.className = "category";
  category.textContent = event.category;

  const title = document.createElement("h3");
  title.textContent = event.title;

  const description = document.createElement("p");
  description.textContent = event.description;

  const details = document.createElement("p");
  details.className = "event-details";
  details.textContent = `${event.time} · ${event.location} · ${event.points} quest points`;
  const isSaved = savedIds.includes(event.id);

const button = document.createElement("button");
button.type = "button";
button.textContent = isSaved ? "Remove from schedule" : "Save to schedule";
button.addEventListener("click", () => {
  if (savedIds.includes(event.id)) {
    removeEvent(event.id);
  } else {
    saveEvent(event.id);
  }
});
  card.append(category, title, description, details, button);
  return card;
}

function renderEvents(events) {
  eventGrid.replaceChildren();
  if (events.length === 0) {
  const message = document.createElement("p");
  message.textContent = "No events found. Try changing your search or category.";
  eventGrid.append(message);
}
  events.forEach((event) => eventGrid.append(createEventCard(event)));
  resultCount.textContent = `${events.length} events to explore`;
  // TASK: Provide a helpful empty state when events.length is zero.
}

function updatePage() {
  filterEvents();    // redraws the cards using his Day 4 filters
  renderSchedule();  // redraws My Schedule (Step 4)
}
function renderSchedule() {
  const scheduleList = document.querySelector("#schedule-list");
  const schedulePoints = document.querySelector("#schedule-points");

 const savedEvents = allEvents.filter((event) =>
    savedIds.includes(event.id)
  );
   scheduleList.replaceChildren();
  savedEvents.forEach((event) => {
  const item = document.createElement("p");
  item.textContent = event.title;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Remove";
  button.addEventListener("click", () => {
    removeEvent(event.id);
  });

  item.append(button);
  scheduleList.append(item);
});
const totalPoints = savedEvents.reduce(
  (total, event) => total + event.points,
  0
);
schedulePoints.textContent = `Total quest points: ${totalPoints}`;
}
loadSchedule();
updatePage();
// YOUR MISSIONS (see README.md for hints and acceptance checks):
// 1. Search + category filtering, working together.
// 2. Save/remove event ids and render My Schedule + total quest points.
// 3. Persist the schedule with localStorage and handle invalid saved data.
// 4. Validate an event form and add a new event without reloading the page.
// Never insert user form values into innerHTML. Follow the textContent pattern.
