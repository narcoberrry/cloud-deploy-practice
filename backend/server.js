const http = require("http");
const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  if (req.url === "/health") res.end(JSON.stringify({ status: "healthy", uptime: process.uptime() }));
  else res.end(JSON.stringify({ message: "Docker container running", health: "/health" }));
}).listen(PORT, "0.0.0.0", () => console.log("Listening on " + PORT));
