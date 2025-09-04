//Load Packages
const express =require('express');
const mongoose=require('mongoose');
const cors=require('cors');

//Create Express App
const app=express();
app.use(express.json());//understand the data or request as json format
app.use(cors()); //the json format is used as cors to share b/w fend and bend

//Database Connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
//.then -promise after mongoose is connected successfully
.then(()=> console.log("BIT MongoDB Connected"))
//.catch -any issues in connecting MongoDB then error prints
.catch(err => console.log("Connection error",err))

//Model+Schema
//model - is a table structure like mysql tables and person is a variable to store
const Person=mongoose.model("Person",new mongoose.Schema({name:String,age:Number}),"students");

//Read Route
app.get("/",async(_req,res)=>{
    //try and catch is like if else for server
    try{
        const people= await Person.find().sort({name:1});
        res.json(people);
    }
    catch(e){
        res.status(500).json({error:e.error})
    }
});


//create Route
app.post("/",async(req,res)=>{
    try{
       //create - is a predefined method like post find,500 for getting issue 400 for post issue
        const people=await Person.create({
            name:req.body.name,
            age:Number(req.body.age)
        });
        res.status(201).json(people);
    }
    catch{
        res.status(400).json({error:e.message})
    }
});

//update Route
//to print the value in the id give :id .without give the : it will statically print the id
app.put("/:id",async(req,res)=>{
    try{
        //findByIdAndUpdate predefined function in mongoose
        const updated = await Person.findByIdAndUpdate(
            //id is get by parameter because it is given in the URL
            req.params.id,
            {
                name:req.body.name,
                age:Number(req.body.age)
            },
            //new: - true value
            {new :true} //it returns the new updated value
        );
        if(!updated)
            return res.status(400).json({error:"Not found"});
        res.json(updated);
    }
    catch(e){
        res.status(400).json({error:e.message});
    }});

    //delete CRUD
    app.delete("/:id",async(req,res)=>{
        try{
            const deleted =await Person.findByIdAndDelete(req.params.id);
            if(!deleted) return res.status(404).json({error:"Not Found"});
            res.json({ok:true}); //{ok:true}- is a predefined function for delete
        }
        catch(e){
            res.status(400).json({error:e.message});
        }
    })
    


//start the server
app.listen(4000,()=> console.log("Server is running in http://localhost:4000"));
