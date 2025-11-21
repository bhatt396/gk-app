//here we create mongoose model for GK questions


import mongoose from "mongoose";


const gkSchema=new mongoose.Schema({
    question:{type:String, required:true},
    answer:{type:String, required:true},
    category:{type:String, required:true}
});

export default mongoose.model("GK", gkSchema); //this 
//name of model will be GK and gkSchemas is schema
