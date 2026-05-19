import express from 'express';
import { 
  createComplaint, 
  getComplaints, 
  searchComplaints, 
  updateComplaint, 
  deleteComplaint 
} from '../controllers/complaintController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createComplaint)
  .get(protect, getComplaints);

router.get('/search', protect, searchComplaints);

router.route('/:id')
  .put(protect, updateComplaint)
  .delete(protect, deleteComplaint);

export default router;
