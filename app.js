// ~ Step one : import modules

const express = require("express");
const mysql = require("mysql2");

// ~  Step 2 : initiate express

let app = express();

//!~ Step ten : //! Middleware ()

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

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

//! Step Seven : Test API Creation

app.get("/test", (req, res) => {
  res.send("backend is working!");
});

//! Step Eight : create table

app.get("/createTable", (req, res) => {
  let tableSchema = `CREATE TABLE if not exists userInfo(
    user_id int auto_increment,
    user_first_name varchar(255) null,
    user_last_name varchar(255) null,
    user_email varchar(255) not null,
    user_batch varchar(255) not null,
    user_group varchar(255) not null,
    user_course varchar(255) not null,
    PRIMARY KEY(user_id)
)`;

  myDBconnection.query(tableSchema, (err, data, filed) => {
    // ! err: if there is any error while excuting .. display
    // ! data :  if ther is incoming data form db
    //!  filed: any addational data about the incoming data
    if (err) {
      console.log(err);
    } else {
      res.send("Table Created successfully");
    }
  });
});

//! ~ Step nine: data insertion

app.post("/createuser", (req, res) => {
  const { firstName, lastName, email, batch, group, course } = req.body;

  let insertQuery = `
INSERT INTO userInfo(
    user_first_name,
    user_last_name,
    user_email,
    user_batch,
    user_group,
    user_course
)
VALUES (?, ?, ?, ?, ?, ?)   
`;

  myDBconnection.query(
    insertQuery,
    [firstName, lastName, email, batch, group, course],
    (err, data, filed) => {
      if (err) {
        console.log(err);
      } else {
        console.log("data inserted successfully");
      }
    },
  );
});

//!~ Step  Eleven

app.get("/getUserData", (req, res) => {
  let getAllUsersQuery = `
Select * FROM userinfo
`;
  myDBconnection.query(getAllUsersQuery, (err, data, filed) => {
    if (err) {
      console(err);
    } else {
      res.send(data);
    }
  });
});

// & if you want to select in ASC DES : SELECT * FROM userinfo ORDER BY id ASC/DESC, SELECT * FROM userinfo WHERE user_id =?

// !~ Step Tweleve: Update single data

app.patch("/user/:user_id", (req, res) => {
  const { user_id } = req.params;
  const { user_group } = req.body;

  let updateQuery = `
  UPDATE userinfo
  SET user_group = ?
  WHERE user_id = ?
`;

  myDBconnection.query(
    updateQuery,
    [user_group, user_id],
    (err, data, filed) => {
      if (err) {
        console.log(err);
      } else {
        res.send("User Info Updated!");
      }
    },
  );
});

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
