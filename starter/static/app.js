
// Common API function.
// It handles successful responses, server errors and network errors.
async function api(method, url, body) {
  const options = {
    method,
    headers: {}
  };

  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => null);

    return {
      ok: response.ok,
      status: response.status,
      data
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      data: {
        error: "Cannot reach the server. Please check your connection."
      }
    };
  }
}


// Reads a useful error message from the server response.
function errorText(data) {
  if (data && typeof data.error === "string") {
    return data.error;
  }

  if (data && data.errors && typeof data.errors === "object") {
    return Object.values(data.errors).join(" ");
  }

  return "Something went wrong. Please try again.";
}


// Page elements.
const grid = document.getElementById("members");
const message = document.getElementById("message");
const availableCount = document.getElementById("available-count");
const totalCount = document.getElementById("total-count");

let members = [];


// Display a message to the user.
function showMessage(text, type = "info") {
  message.textContent = text;
  message.className = "message";

  if (type === "error") {
    message.classList.add("error");
  } else if (type === "success") {
    message.classList.add("success-message");
  }
}


// Count members whose saved availability is true.
function updateCount() {
  const available = members.filter(
    member => member.available === true
  ).length;

  availableCount.textContent = available;
  totalCount.textContent = members.length;
}


// Create one member card.
function makeCard(member) {
  const card = document.createElement("article");

  card.className = "card " + (
    member.available ? "on" : "off"
  );

  card.dataset.memberId = member.id;

  const cardTop = document.createElement("div");
  cardTop.className = "card-top";

  const avatar = document.createElement("div");
  avatar.className = "avatar";

  avatar.textContent = member.name
    .split(" ")
    .map(part => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const details = document.createElement("div");
  details.className = "member-details";

  const name = document.createElement("h2");
  name.textContent = member.name;

  const role = document.createElement("p");
  role.textContent = member.role;

  details.append(name, role);
  cardTop.append(avatar, details);

  const cardBottom = document.createElement("div");
  cardBottom.className = "card-bottom";

  const status = document.createElement("span");
  status.className = "status-text";
  status.textContent = member.available
    ? "Available"
    : "Unavailable";

  const label = document.createElement("label");
  label.className = "switch";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("role", "switch");
  checkbox.setAttribute(
    "aria-label",
    "Availability for " + member.name
  );
  checkbox.checked = member.available;

  const slider = document.createElement("span");
  slider.className = "switch-slider";
  slider.setAttribute("aria-hidden", "true");

  label.append(checkbox, slider);
  cardBottom.append(status, label);

  checkbox.addEventListener("change", () => {
    toggle(member.id, checkbox, card, status);
  });

  card.append(cardTop, cardBottom);

  return card;
}


// Display all members.
function render() {
  grid.replaceChildren(...members.map(makeCard));
  updateCount();
}


// Save a member's availability.
async function toggle(id, checkbox, card, status) {
  const wanted = checkbox.checked;
  const previous = !wanted;

  // Restore the old visible state while saving.
  checkbox.checked = previous;

  checkbox.disabled = true;
  card.classList.add("pending");

  showMessage("Saving availability...", "info");

  const result = await api(
    "PATCH",
    `/members/${id}`,
    { available: wanted }
  );

  if (
    result.ok &&
    result.data &&
    typeof result.data.available === "boolean"
  ) {
    const savedMember = result.data;

    // Replace the member with the server-confirmed result.
    members = members.map(member =>
      member.id === id ? savedMember : member
    );

    checkbox.checked = savedMember.available;

    card.classList.toggle("on", savedMember.available);
    card.classList.toggle("off", !savedMember.available);

    status.textContent = savedMember.available
      ? "Available"
      : "Unavailable";

    updateCount();

    showMessage("Availability saved successfully.", "success");

  } else {
    // The old saved state remains visible.
    checkbox.checked = previous;

    showMessage(errorText(result.data), "error");
  }

  card.classList.remove("pending");
  checkbox.disabled = false;
}


// Load members when the page opens.
async function loadMembers() {
  grid.replaceChildren();

  const loading = document.createElement("p");
  loading.className = "loading-message";
  loading.textContent = "Loading team members...";

  grid.append(loading);

  const result = await api("GET", "/members");

  if (!result.ok || !Array.isArray(result.data)) {
    grid.replaceChildren();
    updateCount();
    showMessage(errorText(result.data), "error");
    return;
  }

  members = result.data;

  render();

  showMessage(
    "Team information loaded successfully.",
    "success"
  );
}


// Start the application.
loadMembers();
