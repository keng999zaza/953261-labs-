# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | Jakkaphong Ruammahasap |
| **Nickname** | Keng |
| **Student ID** | 692115007 |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install      # once, after git clone: downloads Express into node_modules
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My API

| Request | Answer |
|GET /api/hello|200, hello message|
|GET /api/hello|200, hello message|
|DELETE /api/orders/1|204, deletes an order; 404 if not found|
|GET /api/pizza	|404, unknown API route|
| `GET /api/shop` | 200, the shop |


## Screenshot



![My Kad Café order page](screenshot.png)

## What I learned today

Today I learned that 400 means the request has invalid information, such as an order with a quantity of 0, while 404 means the requested item or route cannot be found. My orders are gone after restarting the server because they are stored in an in-memory array, not permanently saved in a database. When the server restarts, the array becomes empty again.

## AI-use statement

Yes. I used ChatGPT to help me understand Express.js, identify and fix bugs, understand API routes and middleware.
