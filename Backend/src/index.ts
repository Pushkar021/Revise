import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import prisma from "./db.js";
import authRouter from "./routes/auth.js";
import taskRouter from "./routes/tasks.js"

const app = express();




app.use(express.json());
app.use(cors());
dotenv.config();



app.use("/auth", authRouter);
app.use("/tasks",taskRouter)

app.get("/", (req, res) => {
  res.send("heyy less gooo");
});

app.get("/user", async (req, res) => {
  const a = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  res.json({
    user: a,
  });
});

app.listen(3000, () => {
  console.log("server started");
});
