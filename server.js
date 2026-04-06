const http = require("http");

const products = [
  { id: 1, name: "T-shirt", price: 20 },
  { id: 2, name: "Jeans", price: 50 },
];

const server = http.createServer((req, res) => {
  if (req.url === "/products") {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(products));
  } else {
    res.end("Online Shop API is running");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});