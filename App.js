
function updateConnectionStatus() {
  const status = document.getElementById("status");

  if (!status) return;

  if (navigator.onLine) {
    status.textContent = "● Online";
    status.style.color = "#62d49a";
  } else {
    status.textContent = "● Offline";
    status.style.color = "#e9bd68";
  }
}

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

updateConnectionStatus();
