const express = require("express")
const app = express();
const port = 7000;
const db = require("./config/db");
const cors = require("cors")
app.use(cors())

app.use(express.urlencoded({extended:false}));
app.use(express.json());
app.use(express.static(__dirname+("/public")))
const routes = require("./Routes/apiRoutes");
app.use("/apis",routes);
const seeder = require("./config/seeder")
seeder.adminReg();

app.listen(port,()=>{
    console.log("server connected",7000)
})
