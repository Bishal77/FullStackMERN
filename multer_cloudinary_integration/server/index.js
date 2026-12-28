require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit:'50mb' }));

app.use((error, req, res, next) => {
    const message = error.message || 'Internal Server Error';
    const status = error.statusCode || 500;
    res.status(status).json({ message });
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
