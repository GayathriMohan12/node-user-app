const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const dataPath = path.join(__dirname, "data", "users.json");

app.use(bodyParser.json());
app.use(express.static("public"));

const readUsers = () => {
  return JSON.parse(fs.readFileSync(dataPath, "utf8"));
};

const writeUsers = (data) => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

app.get("/users", (req, res) => {
  res.status(200).json(readUsers());
});

app.post("/users", (req, res) => {
  const users = readUsers();
  users.push(req.body);
  writeUsers(users);
  res.status(200).json({ message: "User added successfully" });
});


app.put("/users/:id", (req, res) => {
  const users = readUsers();
  const index = users.findIndex(u => u.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = { ...users[index], ...req.body };
  writeUsers(users);
  res.status(200).json({ message: "User updated successfully" });
});

app.delete("/users/:id", (req, res) => {
  let users = readUsers();
  users = users.filter(u => u.id != req.params.id);
  writeUsers(users);
  res.status(200).json({ message: "User deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
