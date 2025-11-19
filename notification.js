// Load CSS dynamically
(function() {
  if (!document.querySelector('link[href="notification.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "notification.css";
    document.head.appendChild(link);
  }
})();

function alert1(message, title = "Alert") {
  // Create container if it doesn't exist
  let container = document.querySelector(".notification-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "notification-container";
    document.body.appendChild(container);
  }

  // Create notification element
  const note = document.createElement("div");
  note.className = "notification";
  note.innerHTML = `
    <div class="notification-header">
      <span>${title}</span>
      <span class="close-btn">&times;</span>
    </div>
    <p>${message}</p>
  `;
  container.appendChild(note);

  // Slide in
  setTimeout(() => note.classList.add("visible"), 10);

  // Close button
  note.querySelector(".close-btn").addEventListener("click", () => {
    note.classList.remove("visible");
    setTimeout(() => note.remove(), 500);
  });
}
