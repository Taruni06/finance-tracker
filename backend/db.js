const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Srtt@2004",
  database: "finance_tracker"
});

db.connect((err) => {
  if (err) {
    console.log("Database Error");
  } else {
    console.log("MySQL Connected");
  }
});

module.exports = db;