import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const db = new pg.Client({
  user: "postgres",
  host:"localhost",
  database:"World",
  password: "root",
  port: 5432,
});

db.connect();
let visited_countries = [];


const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));



app.get("/", async (req, res) => {
  try{
    const result = await db.query("SELECT * FROM visited_countries");
    result.rows.forEach(country=>{
      visited_countries.push(country.country_code);
    });
  }catch(err){
    console.error(err);
  }
  res.render("index.ejs",{total: visited_countries.length, countries: visited_countries});
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
