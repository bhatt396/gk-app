//

import GK from "../models/gkModel.js";

import PDFDocument from "pdfkit";   

////LOGIV TO CREAETE A NEW GK QUESTION


export const addGK=async(req,res)=>{
    const {question, answer, category}=req.body;
    
    try{ 
        const newGK=new GK({
            question,
            answer,
            category
        });
        
        await newGK.save();
        res.status(201).json({message:"New GK question added successfully"});
        
    }catch(err){
        res.status(500).json({message:"Failed to add GK question", error:err.message});
    }
}








export const addMultipleGK = async (req, res) => {
    const questions = req.body; // expects an array of objects

    // Check if body is an array
    if (!Array.isArray(questions)) {
        return res.status(400).json({ message: "Expected an array of questions" });
    }

    try {
        await GK.insertMany(questions); // bulk insert
        res.status(201).json({ message: "All questions added successfully" });
    } catch (err) {
        res.status(500).json({ message: "Failed to add questions", error: err.message });
    }
}




export const getAllGKAsPDF = async (req, res) => {
  try {
    const questions = await GK.find();

    // Create a new PDF document
    const doc = new PDFDocument({ margin: 30, size: "A4" });

    // Set headers so browser opens PDF inline
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "inline; filename=gk-questions.pdf"); // inline shows PDF in browser

    // Pipe the PDF to response
    doc.pipe(res);

    // Add title
    doc.fontSize(20).text("General Knowledge Questions", { align: "center" });
    doc.moveDown();

    // Loop through questions
    questions.forEach((q, index) => {
      doc.fontSize(12).text(`${index + 1}. ${q.question}`);
      doc.font("Helvetica-Bold").text(`Answer: ${q.answer}`);
      doc.font("Helvetica").text(`Category: ${q.category}`);
      doc.moveDown();
    });

    // Finish PDF
    doc.end();
  } catch (err) {
    res.status(500).json({ message: "Failed to generate PDF", error: err.message });
  }
};






export const getRandomGKAsPDF = async (req, res) => {
  try {
    const questions = await GK.find();
    if (questions.length === 0) {
      return res.status(404).send("No questions found");
    }

    const randomIndex = Math.floor(Math.random() * questions.length);
    const q = questions[randomIndex];

    const doc = new PDFDocument({ margin: 30, size: "A4" });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "inline; filename=random-gk.pdf");

    doc.pipe(res);

    doc.fontSize(20).text("Random GK Question", { align: "center" });
    doc.moveDown();

    doc.fontSize(14).text(`Question: ${q.question}`);
    doc.font("Helvetica-Bold").text(`Answer: ${q.answer}`);
    doc.font("Helvetica").text(`Category: ${q.category}`);

    doc.end();
  } catch (err) {
    res.status(500).json({ message: "Failed to generate PDF", error: err.message });
  }
};









//get all GK questions

export const getAllGK=async(req,res)=>{
    try{

        const gkQuestions=await GK.find({}); //fetch all the gk from model
        res.status(200).json(gkQuestions);
        
    }catch(err){
        res.status(500).json({message:"Failed to fetch GK questions", error:err.message});
    }
}

//get random gk question

export const getRandomGK=async(req,res)=>{
    try{
        const count=await GK.countDocuments();
        const randomIndex=Math.floor(Math.random()*count);
        const randomGK=await GK.findOne().skip(randomIndex);
        res.status(200).json(randomGK);
        
    }catch(err){
        res.status(500).json({message:"Failed to fetch random GK question", error:err.message});
    }
}           