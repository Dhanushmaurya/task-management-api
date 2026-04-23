const express = require("express");
const mysql = require("mysql2");
const bodyparser = require("body-parser");


const app = express();
app.use(bodyparser.json());

//mysql connection 

const db = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "",
    database : "task_management"
});

db.connect(err => {
    if(err){
        console.error("db connection failed", err);
        return;
    }
    else{
        console.log("db connection successfully(task_management)");
    }
});


//create user

app.post("/task", (req, res) => {
    const{title, description, category, priority, deadline, status}= req.body;
    const sql = "INSERT INTO task(title, description, category, priority, deadline, status) VALUES(?,?,?,?,?,?)";
    db.query(sql, [title, description, category, priority, deadline, status], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        res.status(201).json ({id:result.insertId,title, description, category, priority, deadline, status});
    });
});


//read one one user

app.get("/task", (req, res) => {
    db.query("SELECT * FROM task", (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        res.json(result);
    });
});

//read all user

app.get("/task/:id", (req, res) => {
    db.query("SELECT * FROM task WHERE id=?", [req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.length === 0)return res.status(404).json ({error:"task not found"});
        res.json(result[0]);
    });
});

//crete update user

app.put("/task/:id", (req, res) => {
    const{title, description, category, priority, deadline, status}= req.body;
    const sql = "UPDATE task SET title=?, description=?, category=?, priority=?, deadline=?, status=? WHERE id=?";
    db.query(sql, [title, description, category, priority, deadline, status, req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.affectedRows === 0)return res.status(404).json ({error:"task not found"});
        res.json ({id:req.params.id,title, description, category, priority, deadline, status});
    });
});

//delete users

app.delete("/task/:id", (req, res) => {
    const sql = "DELETE FROM task WHERE id=?";
    db.query(sql, [req.params.id], (err, result) => {
        if(err)return res.status(500).json ({error:err.message});
        if(result.affectedRows === 0){
            return res.status(404).json ({error:"task not found"});
        }
        res.json({error:"task deleted successfully"});
    });
});

//server run

app.listen(3000, () => {
    console.log("server running on http://localhost:3000");
});


