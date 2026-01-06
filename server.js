const express = require("express")
const UserRoute = require('./routes/userRoute')
const candidateRoute = require('./routes/candidateRoute');
const path = require('path')
const db = require('./db')
require('dotenv').config();
const bodyParser = require('body-parser'); // Import body-parser
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(bodyParser.json());


// Serve public folder
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/users', UserRoute)
app.use('/api/candidates', candidateRoute);

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

