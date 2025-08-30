// Step 1 import
const express = require("express");
const app = express();
const morgan = require('morgan');
const { readdirSync } = require('fs'); // ใช้สําหรับอ่านไฟล์ทั้งหมดในโฟลเดอร์
const cors = require('cors'); // ให้ server และ client คุยกันได้


// middleware
app.use(morgan('dev'));
app.use(express.json({limit:'20mb'})); // ให้อ่านไฟล์ json ที่ส่งมา
app.use(cors());


// router
readdirSync('./routes')
    .map((c) => app.use('/api',require('./routes/'+c)))


// Step 2 Start server
app.listen(5001, () => {
    console.log("Server is running on port 5001");
});