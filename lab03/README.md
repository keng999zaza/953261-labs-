# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | Jakkaphong Ruammahasap |
| **Nickname** | Keng |
| **Student ID** | 692115007 |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot



![My Kad Café page](screenshot.png)

## What I learned today

I learned that fetch needs await twice because the first await waits for the server response, and the second await waits for the JSON data to be read. While waiting, my page shows "Loading menu…". If something goes wrong, it displays an error message, and if the weather cannot load, it shows "Weather is not available right now."

## AI-use statement

Yes, I used ChatGPT to help me understand JavaScript async/await, fix errors in my code, complete the API and render functions, and implement the menu and weather features.