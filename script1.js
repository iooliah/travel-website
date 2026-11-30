window.onload = function () {
  const btn = document.getElementById("butongalerie");
  const galerie = document.querySelector("#galerie .container");

  if (btn && galerie) {
    const mesaj = document.createElement("div");
    mesaj.id = "mesajGalerie";
    mesaj.textContent = "📸Galeria este ascunsă. Apasă din nou pe buton pentru a vedea imaginile.";
    mesaj.style.display = "none";
    mesaj.style.fontStyle = "italic";
    mesaj.style.textAlign = "center";
    mesaj.style.margin = "10px auto";
    mesaj.style.padding = "15px 20px";
    mesaj.style.width = "70%";
    mesaj.style.backgroundColor = "rgba(253, 241, 208, 1)";
    mesaj.style.borderRadius = "10px";
    mesaj.style.color = "rgb(115, 2, 66)";

    galerie.parentNode.insertBefore(mesaj, galerie.nextSibling);

    btn.onclick = function () {
      if (galerie.style.display === "none") {
        galerie.style.display = "block";
        mesaj.style.display = "none";
        btn.textContent = "Ascunde galeria";
      } else {
        galerie.style.display = "none";
        mesaj.style.display = "block";
        btn.textContent = "Arată galeria";
      }
    };
  }

  const auth = document.getElementById("auth");
  if (auth) {
    const title = document.createElement("h2");
    title.textContent = "Autentificare";

    const form = document.createElement("form");

    const userInput = document.createElement("input");
    userInput.type = "text";
    userInput.placeholder = "Username";
    userInput.required = true;

    const passInput = document.createElement("input");
    passInput.type = "password";
    passInput.placeholder = "Parolă";
    passInput.required = true;

    const loginbtn = document.createElement("button");
    loginbtn.type = "submit";
    loginbtn.textContent = "Login";

    const logoutbtn = document.createElement("button");
    logoutbtn.type = "button";
    logoutbtn.textContent = "Logout";
    logoutbtn.style.display = "none";

    const msg = document.createElement("p");

    form.append(userInput, passInput, loginbtn);
    auth.append(title, form, logoutbtn, msg);

    const toggleBtn = document.createElement("button");
    toggleBtn.id = "login-toggle";
    toggleBtn.textContent = "Login";
    document.body.appendChild(toggleBtn);

    const overlay = document.createElement("div");
    overlay.id = "blur-overlay";
    document.body.appendChild(overlay);

    function openAuth() {
      auth.classList.add("open");
      overlay.classList.add("show");
    }
    function closeAuth() {
      auth.classList.remove("open");
      overlay.classList.remove("show");
    }

    toggleBtn.addEventListener("click", () => {
      if (auth.classList.contains("open")) closeAuth();
      else openAuth();
    });

    overlay.addEventListener("click", closeAuth);

    function setLoggedIn(username) {
      localStorage.setItem("loggedUser", username);
      msg.textContent = `Ești logat ca: ${username}`;
      form.style.display = "none";
      logoutbtn.style.display = "inline-block";
      toggleBtn.textContent = "Logat";
      closeAuth();
    }

    function setLoggedOut() {
      localStorage.removeItem("loggedUser");
      msg.textContent = "Nu ești logat.";
      form.style.display = "block";
      logoutbtn.style.display = "none";
      toggleBtn.textContent = "Login";
      form.reset();
    }

    const logatdeja = localStorage.getItem("loggedUser");
    if (logatdeja) setLoggedIn(logatdeja);
    else setLoggedOut();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const username = userInput.value.trim();
      const password = passInput.value;

      try {
        const res = await fetch("users.json");
        const users = await res.json();
        const ok = users.find(u => u.username === username && u.password === password);

        if (ok) setLoggedIn(ok.username);
        else msg.textContent = "Username sau parolă greșite!";
      } catch (err) {
        console.error("Eroare la autentificare:", err);
        msg.textContent = "Incearca mai tarziu";
      }
    });

    logoutbtn.addEventListener("click", setLoggedOut);
  }

  const menuItems = document.querySelectorAll("nav > ul.meniu > li > a");

  menuItems.forEach(link => {
    link.addEventListener("click", function (e) {
      const submenu = this.nextElementSibling;

      if (submenu && submenu.classList.contains("submeniu")) {
        e.preventDefault();
        document.querySelectorAll("nav ul.submeniu").forEach(ul => {
          if (ul !== submenu) ul.classList.remove("open");
        });

        submenu.classList.toggle("open");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("nav")) {
      document.querySelectorAll("nav ul.submeniu").forEach(ul => ul.classList.remove("open"));
    }
  });

document.querySelectorAll("section").forEach(sec => {
  sec.addEventListener("click", function () {
    const stil = getComputedStyle(this);

    if (stil.backgroundColor === "rgb(251, 230, 245)") {
      this.style.backgroundColor = "rgb(255, 210, 225)";
    } else {
      this.style.backgroundColor = "rgb(251, 230, 245)";
    }
  });

  document.addEventListener("keydown", function (e) {
    const stil = getComputedStyle(sec);
    const fontSize = parseFloat(stil.fontSize);
    if (e.key === "p") {
      sec.style.fontSize = (fontSize + 2) + "px";
    }
    if (e.key === "m" && fontSize > 12) {
      sec.style.fontSize = (fontSize - 2) + "px";
    }
  });

});


};

