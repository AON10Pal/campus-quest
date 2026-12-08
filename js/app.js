"use strict";
let savedIds = [];

function saveEvent(id) {
  if (!savedIds.includes(id)) {   // this stops duplicates
    savedIds.push(id);
  }
  updatePage();
}

function removeEvent(id) {
  savedIds = savedIds.filter((savedId) => savedId !== id);
  updatePage();
}
// STARTER: This code connects data → JavaScript → HTML → CSS.
// Read it before adding features. README.md explains each project milestone.
const eventGrid = document.querySelector("#event-grid");
const resultCount = document.querySelector("#result-count");
const categoryFilter = document.querySelector("#category-filter");
const eventSearch = document.querySelector("#event-search");
function filterEvents() {
  const searchTerm = eventSearch.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredEvents = starterEvents.filter((event) => {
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

  const savedEvents = starterEvents.filter((event) =>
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
updatePage();
// YOUR MISSIONS (see README.md for hints and acceptance checks):
// 1. Search + category filtering, working together.
// 2. Save/remove event ids and render My Schedule + total quest points.
// 3. Persist the schedule with localStorage and handle invalid saved data.
// 4. Validate an event form and add a new event without reloading the page.
// Never insert user form values into innerHTML. Follow the textContent pattern.
