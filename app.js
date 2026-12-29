
async function updateConnectionStatus() {
  const status = document.getElementById("status");

  if (!status) return;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const response = await fetch(
      "./index.html?check=" + Date.now(),
      {
        method: "HEAD",
        cache: "no-store",
        signal: controller.signal
      }
    );

    clearTimeout(timeout);

    if (response.ok) {
      status.textContent = "● ONLINE";
      status.style.color = "#62d49a";
    } else {
      throw new Error("Internet tidak tersedia");
    }
  } catch (error) {
    status.textContent = "● OFFLINE";
    status.style.color = "#e9bd68";
  }
}

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

document.addEventListener("DOMContentLoaded", updateConnectionStatus);

updateConnectionStatus();

setInterval(updateConnectionStatus, 10000);
