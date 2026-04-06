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

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));



app.get("/", async (req, res) => {
  try{
    let visited_countries = [];
    const result = await db.query("SELECT * FROM visited_countries");
    result.rows.forEach(country=>{
      visited_countries.push(country.country_code);
    });
    res.render("index.ejs",{total: visited_countries.length, countries: visited_countries});
  }catch(err){
    console.error(err);
  }
  
});

app.post("/add",async (req,res)=>{
  const country_code = req.body.country;
  try{
    await db.query(`INSERT INTO VISITED_COUNTRIES (COUNTRY_CODE) VALUES ('${country_code}')`);
    res.redirect("/");
  }catch(err){
    console.error(err);
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
