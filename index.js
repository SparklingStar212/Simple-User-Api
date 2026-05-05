const express = require('express');
const app = express();
const port = 4093;

const users = []

const addUser = (name, role) => {
  const user = { name, role };
  users.push(user);
  return user;
}

const getUsers = () => {
  return users;
}

app.use(express.json());

app.post('/users', (req, res) => {
  if (typeof (req.body.name) !== "string" || typeof (req.body.role) !== "string") {
    return res.status(400).json({ error: 'Name and role must be strings' });
  }
  if (req.body.name.trim() === '' || req.body.role.trim() === '') {
    return res.status(400).json({ error: 'Name and role cannot be empty' });
  }
  const { name, role } = req.body;
  const user = addUser(name, role);
  res.status(201).json(user);
});


app.get('/users', (req, res) => {
  res.json(getUsers());
});

app.listen(port, () => {  
  console.log(`Server is running on port ${port}`);
});