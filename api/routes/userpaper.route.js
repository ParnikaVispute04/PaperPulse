// routes/paperRoutes.js

import express from 'express';
import { getSubmittedPapers, getNewPapers, getRevisedPapers } from '../controllers/userpaper.controller.js';

const router = express.Router();

// Defining the routes
router.get('/user-papers/submitted', getSubmittedPapers);
router.get('/user-papers/new', getNewPapers);
router.get('/user-papers/revised', getRevisedPapers);

export default router;
