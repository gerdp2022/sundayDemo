// ~ Step one : import modules

const express = require("express");
const mysql = require("mysql2");

// ~  Step 2 : initiate express

let app = express();

// ~ Step four: Stepup db connection

let myDBconnection = mysql.createConnection({
  user: "crudpracticeuser",
  password: "crudpracticeuser@1234",
  host: "localhost",
  database: "crudpracticedb",
});

// pool options

// let mydbconnection = mysql.createPool({
// user: "crudpracticeuser",
// password: "crudpracticeuser@1234",
// host: "localhost",
// database: "crudpracticedb",
// connectionLimit: 10,
// waitForConnections: true, // Queue queries when all connections are busy
// queueLimit: 0            // 0 means no limit on how many queries can wait in line
// });

// ! Step five: setup db and user in phpMyAdmin
//Done
//! Step Six: Connect with db
// myDBconnection.connect((err) => {
//   if (err) {
// console.log(err);
//   } else {
// console.log(`db connected successfully`);
//   }
// });

// ~ step three : create server

// let PORT = 4678;
// app.listen(PORT, (err) => {
//   if (err) {
// console.log(err);
//   } else {
// console.log(`Server is listing to port ${PORT}`);
//   }
// });

// ! Better way of db and server connection (step six and three combined)

async function startServer() {
  try {
    myDBconnection.connect((err) => {
      if (err) {
        console.log(`database connection error : ${err}`);
        return;
      } else {
        console.log("Database connected successfully");
        let PORT = 4678;
        app.listen(PORT, () => {
          console.log(`Server is listening on localhost:${PORT}`);
        });
      }
    });
  } catch (err) {
    console.error("Failed to connect to database:", err);
  }
}

startServer();
