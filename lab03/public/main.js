// 953261 Lab 3 — the page. This file runs in the BROWSER only (open http://localhost:3000).
// type="module" in index.html means: it can import, and it runs after the HTML is ready.
// Open DevTools (F12): Console shows your errors, Network shows every fetch.
import { getPageData, getWeather } from "/src/api.js";
import { menuList, filterMenu } from "/src/render.js";

// Find the elements once. querySelector returns null if nothing matches: check the id in index.html.
const shopName = document.querySelector("#shop-name");
const shopInfo = document.querySelector("#shop-info");
const status = document.querySelector("#status");
const list = document.querySelector("#menu");
const buttons = document.querySelectorAll(".filters button");
const weather = document.querySelector("#weather");

let menu = []; // filled after the fetch, used again by every click


function showMenu(category) {
  list.innerHTML = menuList(filterMenu(menu, category));
}

async function start() {
  status.textContent = "Loading menu…";

  try {
    const { shop, menu: menuData } = await getPageData();

    shopName.textContent = shop.name;

    shopInfo.textContent =
      `Nimman, Chiang Mai · open 08:00–18:00 · ${shop.message}`;

    menu = menuData;
    showMenu("all");

    status.textContent = "";

    
    status.classList.remove("error");

  } catch (err) {
    status.textContent =
      "Sorry, the menu could not be loaded (HTTP 500). Please try again later.";

    status.classList.add("error");
  }
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    showMenu(button.dataset.category);

    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
  });
});


async function loadWeather() {
  try {
    const data = await getWeather();

    weather.textContent =
      `${data.temperature}°C · Humidity ${data.humidity}% · ${data.time}`;

  } catch (err) {
    weather.textContent = "Weather is not available right now.";
  }
}

start();
loadWeather();
