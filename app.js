// 953261 Lab 5 — the Kad Café website: every page is built on the server with EJS.
import express from "express";
import { readFile } from "node:fs/promises";
import { logger } from "./logger.js";

const menu = JSON.parse(
  await readFile(new URL("./data/menu.json", import.meta.url), "utf8")
);

const shop = JSON.parse(
  await readFile(new URL("./data/shop.json", import.meta.url), "utf8")
);

export const app = express();

app.use(logger);
app.use(express.static("public"));


app.set("view engine", "ejs");


app.get("/", (req, res) => {
  res.render("home", { title: "Home", shop });
});

// Task 3
app.get("/menu", (req, res) => {
  const category = req.query.category;

  const items = category
    ? menu.filter(item => item.category === category)
    : menu;

  res.render("menu", { title: "Menu", items });
});

// Task 4
// Task 4
app.get("/menu/:id", (req, res) => {
  const item = menu.find(i => i.id === req.params.id);

  if (!item) {
    return res.status(404).render("404", {
      title: "Not found"
    });
  }

  res.status(200).render("item", {
    title: item.name,
    item
  });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About", shop });
});

// Task 5 — Keep LAST
app.use((req, res) => {
  res.status(404).render("404", {
    title: "Not found"
  });
});
