
const bookingEmpty = document.getElementById("booking-empty");
const bookingDetails = document.getElementById("booking-details");

const detailDate = document.getElementById("detail-date");
const detailTime = document.getElementById("detail-time");
const detailGuests = document.getElementById("detail-guests");
const detailSeating = document.getElementById("detail-seating");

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

// Format date like
function formatDate(value) {
  if (!value) return "";

  const parts = value.split("-");
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);

  const dateObj = new Date(year, month, day);
  return dateObj.toDateString();
}

function readCookie(name) {
  const nameEQ = name + "=";
  const parts = document.cookie.split(";");

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i].trim();
    if (part.indexOf(nameEQ) === 0) {
      return decodeURIComponent(part.substring(nameEQ.length));
    }
  }
  return null;
}

function loadReservation() {
  if (!bookingEmpty || !bookingDetails) return;

  const raw = readCookie("codecafe_reservation");
  let reservation = null;

  if (raw) {
    try {
      reservation = JSON.parse(raw);
    } catch (error) {
      reservation = null;
    }
  }

  const valid = reservation &&
    reservation.date &&
    reservation.time &&
    reservation.guests &&
    reservation.seating;

  if (!valid) {
    bookingEmpty.hidden = false;
    bookingDetails.hidden = true;
    return;
  }

  detailDate.textContent = formatDate(reservation.date);
  detailTime.textContent = reservation.time;
  detailGuests.textContent = guestLabels[reservation.guests] || reservation.guests;
  detailSeating.textContent = seatingLabels[reservation.seating] || reservation.seating;

  bookingEmpty.hidden = true;
  bookingDetails.hidden = false;
}

loadReservation();