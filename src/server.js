const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth"));
app.use("/clients", require("./routes/clients"));
app.use("/schedules", require("./routes/schedules"));

app.listen(3001, () => console.log("API rodando na porta 3001"));
