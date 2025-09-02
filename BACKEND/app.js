

//xncFzNTd6McTMzMU


const express = require("express");
const mongoose = require("mongoose");
const router = require("./Routes/ManagerRoutes");
const expenseRoutes = require("./Routes/expenseRoutes");

const app = express();
const cors = require("cors");

//Middleare

app.use(express.json());
app.use(cors());
app.use("/managers",router);
app.use("/expenses", expenseRoutes);

mongoose.connect("mongodb+srv://Admin:xncFzNTd6McTMzMU@cluster0.p2myhpd.mongodb.net/")
.then(() => console.log("Connected to MongoDB"))
.then(()=> {
    app.listen(5001);

})

.catch((err)=> console.log((err)));



