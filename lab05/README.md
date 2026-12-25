# 953261 Lab 5 — Kad Café Website (EJS)

| | |
|---|---|
| **Name** | Jakkaphong Ruammahasap |
| **Nickname** | keng |
| **Student ID** | 692115007 |
| **Section** | 701 |

## How to run

```bash
cd lab05
npm install      # once, after git clone: downloads Express and EJS into node_modules
npm test         # Tasks 1–6
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My pages

| Address | Template | Data it gets |
|/|home.ejs|title, shop|
|/menu|menu.ejs|title, items|
|/menu?category=dessert|menu.ejs|title, items (filtered desserts)|
|/menu/:id|item.ejs|title, item|
|/about|about.ejs|title, shop|
|Any unknown address|404.ejs|title|

## Screenshot


![My Kad Café menu page](screenshot.png)

## What I learned today

<% %> is used to write JavaScript code in an EJS file without displaying the result. <%= %> displays a value as escaped HTML, while <%- %> displays unescaped HTML. We use partials to reuse common parts of a webpage, such as headers and footers, so we don't have to write the same code repeatedly.

## AI-use statement
Yes, I used ChatGPT to help understand EJS syntax, explain the differences between <% %>, <%= %>, and <%- %>, and assist with including partials and displaying dynamic item values.