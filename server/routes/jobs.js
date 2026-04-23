const express = require('express');
const { createJob, getJobs, getJob, getJobsInRadius, getRecommendedJobs } = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
    .get(getJobs)
    .post(protect, authorize('employer'), createJob);

router.get('/recommended', protect, getRecommendedJobs);
router.get('/nearby', protect, getJobsInRadius);

router.route('/:id')
    .get(getJob);

module.exports = router;
