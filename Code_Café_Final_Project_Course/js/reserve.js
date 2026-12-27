
// 1. Element references
const form = document.getElementById("reserve-form");
const dateInput = document.getElementById("date");
const timeSelect = document.getElementById("time");
const guestsSelect = document.getElementById("guests");
const seatingRadios = document.querySelectorAll('input[name="seating"]');
const formError = document.getElementById("form-error");

const sumDate = document.getElementById("sum-date");
const sumTime = document.getElementById("sum-time");
const sumGuests = document.getElementById("sum-guests");
const sumSeating = document.getElementById("sum-seating");

// 2. Labels
const guestLabels = {
  "1": "1 Person",
  "2": "2 People",
  "3": "3 People",
  "4+": "4 or more"
};

const seatingLabels = {
  quiet: "Quiet Zone",
  group: "Group Table"
};

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// 3. Format date 
function formatDate(value) {
  if (!value) return "";
  const parts = value.split("-");
  const year = parts[0];
  const month = monthNames[parseInt(parts[1], 10) - 1];
  const day = parseInt(parts[2], 10);
  return month + " " + day + ", " + year;
}

// 4. Update 
function setSummary(element, text, emptyText, isEmpty) {
  if (!isEmpty && text) {
    element.textContent = text;
    element.classList.remove("empty");
  } else {
    element.textContent = emptyText;
    element.classList.add("empty");
  }
}

// 5. Update live summary
function updateSummary() {
  const selectedSeating = document.querySelector('input[name="seating"]:checked');

  setSummary(sumDate, formatDate(dateInput.value), "Choose a date", !dateInput.value);
  setSummary(sumTime, timeSelect.value, "Choose a time", !timeSelect.value);
  setSummary(sumGuests, guestLabels[guestsSelect.value], "Choose guests", !guestsSelect.value);
  setSummary(
    sumSeating,
    selectedSeating ? seatingLabels[selectedSeating.value] : "",
    "Choose a seating area",
    !selectedSeating
  );
}

// 6. Today's date 
function getTodayString() {
  const today = new Date();
  const year = today.getFullYear();
  let month = today.getMonth() + 1;
  let day = today.getDate();

  if (month < 10) month = "0" + month;
  if (day < 10) day = "0" + day;

  return year + "-" + month + "-" + day;
}

// 7. Cookie helper
function writeCookie(name, value, hours) {
  let cookie = name + "=" + encodeURIComponent(value) + "; path=/";

  if (hours) {
    const date = new Date();
    date.setTime(date.getTime() + hours * 60 * 60 * 1000);
    cookie += "; expires=" + date.toUTCString();
  }

  document.cookie = cookie;
}

// 8. Error helpers
function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

function clearError() {
  formError.textContent = "";
  formError.hidden = true;
}

// 9. Listeners for live summary
dateInput.addEventListener("change", function () {
  clearError();
  updateSummary();
});
dateInput.addEventListener("input", updateSummary);
timeSelect.addEventListener("change", updateSummary);
guestsSelect.addEventListener("change", updateSummary);

seatingRadios.forEach(function (radio) {
  radio.addEventListener("change", updateSummary);
});

// 10. Reset restores summary to initial state
form.addEventListener("reset", function () {
  clearError();
  setTimeout(updateSummary, 0);
});

// 11. Submit validation & save to cookie
form.addEventListener("submit", function (event) {
  clearError();

  // email validation
  if (!form.checkValidity()) {
    form.reportValidity();
    event.preventDefault();
    return;
  }

  // Reject past dates
  if (dateInput.value < getTodayString()) {
    event.preventDefault();
    showError(" Choose today or a future date.");
    dateInput.focus();
    return;
  }

  // Check Live Server 
  if (window.location.protocol === "file:" || navigator.cookieEnabled === false) {
    event.preventDefault();
    showError("Open the project using Live Server and enable cookies.");
    return;
  }

  const reservation = {
    date: dateInput.value,
    time: timeSelect.value,
    guests: guestsSelect.value,
    seating: document.querySelector('input[name="seating"]:checked').value
  };

  writeCookie("codecafe_reservation", JSON.stringify(reservation), 24);

  // Verify 
  if (document.cookie.indexOf("codecafe_reservation=") === -1) {
    event.preventDefault();
    showError("Open the project using Live Server and enable cookies.");
    return;
  }

  event.preventDefault();
  window.location.href = "thanks.html";
});

updateSummary();