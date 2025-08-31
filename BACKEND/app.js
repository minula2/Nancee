

//.  password - 0EwrTNRCB0GXlm1d


const express = require("express");
const mongoose = require("mongoose");
const router = require("./Routes/ManagerRoutes");

const app = express();
const cors = require("cors");

//Middleare

app.use(express.json());
app.use(cors());
app.use("/managers",router);


mongoose.connect("mongodb+srv://manager:0EwrTNRCB0GXlm1d@cluster0.1gxctd0.mongodb.net/")
.then(() => console.log("Connected to MongoDB"))
.then(()=> {
    app.listen(5001);

})

.catch((err)=> console.log((err)));

