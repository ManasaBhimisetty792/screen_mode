function setTheme(color) {
  const body = document.body;
  const container = document.getElementById("container");

  // remove old classes
  body.classList.remove("light", "dark", "pink", "green", "dark-blue");
  container.classList.remove("light", "dark", "pink", "green", "dark-blue");

  // add new theme
  body.classList.add(color);
  container.classList.add(color);

  // save theme
  localStorage.setItem("theme", color);
}

// load saved theme
window.onload = () => {
  const savedTheme = localStorage.getItem("theme") || "light";
  setTheme(savedTheme);
};