// require('dotenv').config();
// const express = require('express');
// const connectDB = require('./config/db');
// const cors = require('cors');


// const app = express();
// connectDB();
// app.use(cors());
// app.use(express.json());

// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/lockers', require('./routes/locker'));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const connectDB = require('./config/db');
connectDB();

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../frontend/build')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.json());
app.use('/api/auth', require('./routes/auth'));
app.use('/api/lockers', require('./routes/locker'));
app.use('/api/attorneys', require('./routes/attorney')); // New route for attorneys
app.use('/api/beneficiaries', require('./routes/beneficiaries')); // New route for beneficiaries

// Handle any other routes and return the React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));