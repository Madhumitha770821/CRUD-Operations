//Load pakages
const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
//create Express app
const app=express();
app.use(express.json());
app.use(cors());
//database connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
.then(() => console.log("bit Mongodb connected"))
.catch(err => console.log("connection Error: ",err));

//Model + Schema
const Person = mongoose.model("Person",new mongoose.Schema({name:String,age:Number,email:String,department:String,phone:Number,address:String,year:Number}),"students");
//Read route
app.get("/",async(_req,res) =>{
    try{
        const people=await Person.find().sort({name:1});
        res.json(people);
    }catch(e){ res.status(500).json({error:e.error});}
});

//create router
app.post("/",async(req,res) =>{
    try{
        const people=await Person.create({
            name:req.body.name,
            age:Number(req.body.age),
            email:req.body.email,
            department:req.body.department,
            phone:Number(req.body.phone),
            address:req.body.address,
            year:Number(req.body.year)
        });
        res.status(201).json(people);
    }catch(e){res.status(400),json({error:e.message})}
});
//update route
app.put("/:id",async(req,res)=>{
    try{
        const updated=await Person.findByIdAndUpdate(
            req.params.id,
            {name:req.body.name,age:Number(req.body.age),email:req.body.email,
            department:req.body.department,
            phone:Number(req.body.phone),
            address:req.body.address,
            yaer:Number(req.body.year)},
            {new:true}//its return new updated value
        );
        if(!updated) 
            return res.status(400).json({error:"not found"})
        res.json(updated);    
    }catch(e){
        res.status(400).json({error:e.message})
    }
});

//Delete CRUD
app.delete("/:id",async(req,res) =>{
    try{
        const deleted=await Person.findByIdAndDelete(req.params.id);
        if(!deleted) return res.status(404).json({error:"Not found"});
        res.json({ok:true});
    }catch(e){
        res.status(400).json({error:e.message});
    }
});
//start server
app.listen(4000, () => console.log("Server is running in 4000 port"));