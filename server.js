const express = require("express")
const UserRoute = require('./routes/userRoute')
const candidateRoute = require('./routes/candidateRoute');
const resultRoutes = require('./routes/result');
const adminRoutes = require('./routes/admin');
const voteRoutes = require('./routes/vote');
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
app.use('/admin', adminRoutes);
app.use('/vote', voteRoutes);
app.use('/results', resultRoutes);


// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

