document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");

  const validUsers = [
    { username: "mark", password: "779777783261" },
    { username: "dev!546", password: "dev!546" },
  ];

  const bannedUsers = ["change"];  // Add banned usernames here

  // Check if already logged in
  const loggedInUser = localStorage.getItem("username");

  if (loggedInUser) {
    if (bannedUsers.includes(loggedInUser.toLowerCase())) {
      window.location.href = "banned.html";
      return;
    }
    window.location.href = "loading.html";
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    const userValid = validUsers.some(user =>
      user.username === username && user.password === password
    );

    if (userValid) {
      localStorage.setItem("username", username);

      if (bannedUsers.includes(username.toLowerCase())) {
        window.location.href = "banned.html";
      } else {
        window.location.href = "loading.html";
      }
    } else {
      alert("bro read the hold up page, email Demonproxy@outlook.com to get an account");
    }
  });
});
