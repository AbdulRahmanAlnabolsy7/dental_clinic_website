async function includeHTML(id, file) {
  const placeholder = document.getElementById(id);
  if (!placeholder) return null;

  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error(`Could not load ${file}: ${response.status}`);
    placeholder.innerHTML = await response.text();
    return placeholder;
  } catch (error) {
    console.error(error);
    if (id === "nav-placeholder") {
      const home = document.createElement("a");
      home.href = "index.html";
      home.textContent = "Home";
      placeholder.replaceChildren(home);
    }
    return null;
  }
}

includeHTML("nav-placeholder", "nav.html").then((header) => {
  if (!header) return;

  const menu = header.querySelector(".nav");
  const burger = header.querySelector(".burger");
  const page = location.pathname.split("/").pop() || "index.html";

  for (const link of menu.querySelectorAll("a")) {
    if (link.getAttribute("href") === page) link.setAttribute("aria-current", "page");
  }

  function setMenu(open) {
    menu.classList.toggle("active", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    burger.textContent = open ? "✕" : "☰";
  }

  burger.addEventListener("click", () => setMenu(!menu.classList.contains("active")));
  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("active")) {
      setMenu(false);
      burger.focus();
    }
  });

  const mobile = window.matchMedia("(max-width: 850px)");
  mobile.addEventListener("change", () => setMenu(false));
});

includeHTML("footer-placeholder", "footer.html");
