const express = require("express");
const app = express();
const usersRouter = require("./routes/users");
const communitiesRouter = require("./routes/communities");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Server is running successfully" });
});

app.use("/users", usersRouter);
app.use("/communities", communitiesRouter);


app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
