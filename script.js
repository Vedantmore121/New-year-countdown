function calculate() {
  let input = document.getElementById("userDate").value;

  if (!input) {
    document.getElementById("result").innerText = "⚠️ Please select a date.";
    return;
  }

  let givenDate = new Date(input);

  // Find next New Year
  let year = givenDate.getFullYear() + 1;
  let newYear = new Date(year, 0, 1);

  // Difference in days
  let diff = newYear - givenDate;
  let daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));

  document.getElementById("result").innerText =
    `✨ From ${givenDate.toDateString()} → ${daysLeft} days left for New Year ${year}! 🎉`;
}
