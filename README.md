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
|/menu/:id|item.ejs|title,item|
|/about|about.ejs|title, shop|
|Any unkonwn Address|404.ejs|title|


## Screenshot

![My Kad Café menu page](screenshot.png)

## What I learned today

<% %> is used to run JavaScript code without displaying its result, <%= %> outputs a value as escaped HTML, and <%- %> outputs unescaped HTML. We use partials to reuse smaller pieces of code or HTML across different pages, making the application easier to organize, maintain, and update.

## AI-use statement

Yes, I used ChatGPT to help explain the differences between EJS tags and understand why partials are used.
