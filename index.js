import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

// app.use(express.static("dist"));   this is for production build  how to serve static files in production build and how to serve static files in development build    

app.get("/", (req, res) => {
  res.send({ message: "i am backend" });
});

app.get("/api/users", (req, res) => {

  const user = [
    {
      id: 1,
      name: "Leanne Graham",
      username: "Bret",
      email: "Sincere@april.biz",
    },
    {
      id: 2,
      name: "Ervin Howell",
      username: "Antonette",
      email: "Shanna@melissa.tv",
    },
      {
      id: 3,
      name: "Ervin",
      username: "Antonette",
      email: "Shanna@melissa.tv",
    },
  ];

  // IMPORTANT
  res.send(user);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});