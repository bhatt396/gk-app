import express from 'express';

import { getAllGK,addGK,getRandomGK,addMultipleGK}  from '../controllers/gkController.js';
import { getAllGKAsPDF, getRandomGKAsPDF } from "../controllers/gkController.js";

const router=express.Router();


router.get("/all", getAllGKAsPDF); // now returns PDF instead of JSON


router.post('/add',addMultipleGK);
router.get("/random", getRandomGKAsPDF);

export default router;
