const express = require("express")
const app = express()
const path = require("path");
const cors = require("cors")
require("dotenv").config()
const connectDB = require("./config/db")
const PORT = process.env.PORT || 5000

// middlewares
app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(express.static("public"));

// connect to the mongodb database
connectDB()

app.use(cors());
app.use('/api/items', require("./routes/items"))
app.use('/api/payment', cors(), require("./routes/payment"))
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use('/api/register', require('./routes/register'));
app.use('/api/login', require('./routes/login'));
app.use('/api/account', require('./routes/account'));

app.listen(PORT, console.log("Server is running on port ", PORT))