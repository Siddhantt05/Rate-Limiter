const express = require("express");

const app = express();

const apiRoutes = require("./routes/api");
app.use(express.static('./public'));
app.use(express.json());

app.use("/api", apiRoutes);

app.listen(5000, () => {
    console.log("Server Started");
});