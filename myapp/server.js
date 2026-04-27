const express = require('express')
    const mongoose = require('mongoose')
    const app = express();
 
    app.use(express.static('Public'));
    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());
 
 
    mongoose.connect('mongodb://localhost:27017/Employeedb1');
 
    mongoose.connection.on('connected' , () =>
    {
        console.log("mongodb connected successfully");
    })
 
    const empschema = mongoose.Schema({
        eid : Number,
        name :String,
        department : String,
        salary : Number,
        city : String,
        email :String
    });
 
 
    const employeemodel = mongoose.model('employeemodel' , empschema , 'employee2');
 
 
    app.get ('/' , (req,res)=>
    {
        res.sendFile(__dirname + '/Public/view.html')
    })
 
 
 
 
 
    // get data
 
    app.get('/api/readdata' , (req , res) =>
    {
        employeemodel.find()
        .then(data => res.send(data))
        .catch(err => res.send(err))
    })
 
 
    // add  the data
 
    app.post('/api/adddata' , (req, res)=>
    {
        employeemodel.create(req.body)
        .then(() =>
        res.json({message : " student added succesfully"}))
        .catch((err) =>
        res.json({message: err.message}))
    });
 
    app.delete('/api/deletedata/:id' , (req, res) =>
    {
        employeemodel.deleteOne({eid: req.params.id})
        .then(()=>
        res.json({message : " delete succesfully"}))
        .catch((err) =>
        res.json({message: err.message}))
    })
 
    app.put('/api/updatedata/:id' , (req,res) =>
    {
        employeemodel.updateOne({
            eid: req.params.id
        }, {$set : req.body})
        .then(() => res.json({message : " student update succesfully"}))
        .catch((err) => res.json ({message : err.message}))
    })
 
    app.listen(3000 , () =>
    {
        console.log("3000 port is running");
    })