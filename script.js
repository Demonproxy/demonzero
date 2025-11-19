document.addEventListener("DOMContentLoaded", () => {
  const accountBtn = document.getElementById("account-btn");
  const accountMenu = document.getElementById("account-menu");
  const saveNameBtn = document.getElementById("saveNameBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const usernameField = document.getElementById("usernameField");
  const disableCloakBtn = document.getElementById("disableCleverCloakBtn");
  if (disableCloakBtn) {
    disableCloakBtn.addEventListener("click", () => {
      localStorage.removeItem("cleverCloakHasRun");
      location.reload();
    });
  }

  // Theme switching
  const themeSelector = document.getElementById("styleSelector");
  const themeStylesheet = document.getElementById("theme-stylesheet");

  if (themeStylesheet) {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      themeStylesheet.setAttribute("href", savedTheme);
      if (themeSelector) themeSelector.value = savedTheme;
    }

    if (themeSelector) {
      themeSelector.addEventListener("change", () => {
        const selected = themeSelector.value;
        themeStylesheet.setAttribute("href", selected);
        localStorage.setItem("theme", selected);
      });
    }
  }

  if (accountBtn && accountMenu) {
    accountBtn.addEventListener("click", () => {
      accountMenu.style.display =
        accountMenu.style.display === "block" ? "none" : "block";
    });
  }

  if (saveNameBtn) {
    saveNameBtn.addEventListener("click", () => {
      const name = usernameField.value.trim();
      if (name) {
        localStorage.setItem("username", name);
        if (name === "demon") {
          alert("you are not me.");
        } else {
          alert("Password saved");
        }
      } else {
        alert("yeah, cuz that makes sense... try again.");
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("username");
      window.location.href = "index.html";
    });
  }

  const toggleCloakBtn = document.getElementById("toggleCloakBtn");
  if (toggleCloakBtn) {
    toggleCloakBtn.addEventListener("click", () => {
      alert("Press ` to cloak.");
    });
  }

  const logoUploader = document.getElementById("logoUploader");
  if (logoUploader) {
    logoUploader.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
          localStorage.setItem("cloakLogo", event.target.result);
          alert("Logo saved.");
        };
        reader.readAsDataURL(file);
      }
    });
  }

  const siteNameInput = document.getElementById("siteNameInput");
  if (siteNameInput) {
    siteNameInput.value = localStorage.getItem("cloakName") || "";
    siteNameInput.addEventListener("input", () => {
      localStorage.setItem("cloakName", siteNameInput.value.trim());
    });
  }

  const cloakUrlInput = document.getElementById("cloakUrlInput");
  if (cloakUrlInput) {
    cloakUrlInput.value = localStorage.getItem("cloakUrl") || "";
    cloakUrlInput.addEventListener("input", () => {
      localStorage.setItem("cloakUrl", cloakUrlInput.value.trim());
    });
  }

  const title = document.getElementById("site-title");
  const savedName = localStorage.getItem("siteName");
  if (title && savedName && title.textContent !== "Welcome to DEMON") {
    title.textContent = savedName;
  }

  //Clever Cloak
  const cleverCloakBtn = document.getElementById("cleverCloakBtn");
  if (cleverCloakBtn) {
    cleverCloakBtn.addEventListener("click", () => {
      applyCleverCloak();
      localStorage.setItem("cleverCloakHasRun", "true");
    });
  }

  if (localStorage.getItem("cleverCloakHasRun") === "true") {
    applyCleverCloak();
  }
});

// ⛓ Utility
function goToPage(url) {
  const loader = document.getElementById("page-loader");
  if (loader) {
    loader.style.display = "block";
    setTimeout(() => {
      window.location.href = url;
    }, 500);
  } else {
    window.location.href = url;
  }
}

function updateSiteName() {
  const input = document.getElementById("siteNameInput");
  if (input && input.value.trim()) {
    localStorage.setItem("", input.value.trim());
    alert("Personally, DEMON is better...");
  }
}

function openInBlank() {
  const html = `
    <html>
      <head><title>Demon</title></head>
      <body style="margin:0">
        <iframe src="index.html" style="border:none;width:100vw;height:100vh;"></iframe>
      </body>
    </html>
  `;
  const win = window.open("about:blank", "_blank");
  win.document.write(html);
  win.document.close();
}

// ✅ Clever Cloak function
function applyCleverCloak() {
  document.title = "Clever | Portal";

  let favicon = document.querySelector("link[rel='icon']");
  if (favicon) {
    favicon.href = "https://pbs.twimg.com/profile_images/1676663837423194112/yw0xwYoT_400x400.jpg";
  } else {
    const newFavicon = document.createElement("link");
    newFavicon.rel = "icon";
    newFavicon.href = "https://pbs.twimg.com/profile_images/1676663837423194112/yw0xwYoT_400x400.jpg";
    document.head.appendChild(newFavicon);
  }
}
