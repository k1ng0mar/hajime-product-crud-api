# Product CRUD API

My Week 20 assignment for the TS Academy Hajime Software Development Program.

A product CRUD API built with Express.js. Products are stored in memory, so the list resets every time the server restarts.

## Project structure

```text
app.js                        entry point
Routes/ProductRoutes.js       product endpoints
Controller/ProductService.js  business logic
Model/Product.js              in-memory product storage
```

## Run it

```bash
npm install
npm start
```

The server runs on `http://localhost:3000`. Test the routes with Postman or a browser.

## Product shape

```json
{
  "id": 1,
  "name": "Wireless mouse",
  "price": 15000,
  "category": "Accessories",
  "inStock": true,
  "description": "2.4GHz wireless mouse",
  "brand": "Logitech",
  "quantity": 25,
  "countryOfOrigin": "China",
  "manufacturingDate": "2026-01-15",
  "expiryDate": ""
}
```

`name` and `price` are required. The other properties are optional, `inStock` defaults to `true`, and `quantity` defaults to `0`.

## Routes

| Method | Route           | What it does        |
| ------ | --------------- | ------------------- |
| POST   | `/products`     | Create a product    |
| GET    | `/products`     | Get all products    |
| GET    | `/products/:id` | Get a product by ID |
| PUT    | `/products/:id` | Update a product    |
| DELETE | `/products/:id` | Delete a product    |

## Try it

```bash
# Create
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Wireless mouse","price":15000,"category":"Accessories","description":"2.4GHz wireless mouse","brand":"Logitech","quantity":25,"countryOfOrigin":"China","manufacturingDate":"2026-01-15"}'

# Get all
curl http://localhost:3000/products

# Get one
curl http://localhost:3000/products/1

# Update
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Wireless mouse","price":13500,"category":"Accessories","inStock":false,"description":"2.4GHz wireless mouse","brand":"Logitech","quantity":0,"countryOfOrigin":"China","manufacturingDate":"2026-01-15","expiryDate":""}'

# Delete
curl -X DELETE http://localhost:3000/products/1
```

Missing fields return `400`, an unknown product ID returns `404`, and a successful create returns `201`.

## Tests

```bash
npm test
```
