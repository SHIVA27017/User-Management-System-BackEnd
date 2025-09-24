import express from "express";
import dotenv from "dotenv";
import ConnectToDB from "./config/database.config.js";
import morgan from "morgan";
import path from "path";
import userRouter from "./routes/users.routes.js";
import Users from "./model/usersSchema.model.js";

const app = express();
dotenv.config();
app.use(express.json());
app.use(morgan("dev"));

// serve static file
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src", "views"));
// basic route
app.get("/", async (_, response) => {
  const users = await Users.find({});
  response.render("index", { users });
});

// Users Routes:
app.use("/api/users", userRouter);

// 404 Handler (Unknown Routes)
app.use((req, res, next) => {
  res.status(404).render("pageNotFound");
});

// Central Error Handling
app.use((err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({ success: false, message: err.message });
  }

  if (err.code === 11000) {
    return res
      .status(409)
      .json({ success: false, message: "Duplicate value error!" });
  }

  res.status(500).json({ success: false, message: "Internal Server Error!" });
});

ConnectToDB(() => {
  app.listen(process.env.PORT || 3000, () =>
    console.log(
      `Server listening on URL: http://localhost:${process.env.PORT || 3000}`
    )
  );
});
