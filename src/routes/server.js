const express = require('express');

const app = express();
app.use(express.json());

// test route
app.get('/', (req, res) => {
  res.send("Server is working");
});

// user route
app.use('/api/users', require('./src/routes/userRoutes'));
app.use('/api/records', require('./src/routes/recordRoutes'));
app.use('/api/dashboard', require('./src/routes/dashboardRoutes'));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});