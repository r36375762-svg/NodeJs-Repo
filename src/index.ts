import express from "express";
import type { Application, Request, Response } from "express";
import "dotenv/config";
import cors from "cors";
const app: Application = express();
const PORT = process.env.PORT || 7000;

// * Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req: Request, res: Response) => {
  return res.send("<h1>It's working 🙌</h1><h2>India Is my country</h2><h4>Welcome to the Node.js Backend</h4>");
 
});




app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));


