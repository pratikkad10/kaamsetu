const Job = require('../models/Job');
const User = require('../models/User');

// @desc    Create new job
// @route   POST /api/jobs
// @access  Private (Employer)
exports.createJob = async (req, res, next) => {
    try {
        // Add employer to body
        req.body.employerId = req.user.id;

        const job = await Job.create(req.body);

        res.status(201).json({ success: true, data: job });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
exports.getJobs = async (req, res, next) => {
    try {
        let query = {};

        // Filter by category
        if (req.query.category) {
            query.category = req.query.category;
        }

        // Filter by skills
        if (req.query.skills) {
            const skillsArr = req.query.skills.split(',');
            query.category = { $in: skillsArr }; // Categories are like skills for MVP
        }

        const jobs = await Job.find(query).populate('employerId', 'name rating');
        res.status(200).json({ success: true, count: jobs.length, data: jobs });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
exports.getJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id).populate('employerId', 'name rating');

        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        res.status(200).json({ success: true, data: job });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Get jobs within radius (nearby)
// @route   GET /api/jobs/nearby/:zipcode/:distance
// @access  Private
exports.getJobsInRadius = async (req, res, next) => {
    try {
        const { lat, lng, distance } = req.query;

        // Radius of earth is 6378 km
        const radius = distance / 6378;

        const jobs = await Job.find({
            location: { $geoWithin: { $centerSphere: [[lng, lat], radius] } }
        });

        res.status(200).json({ success: true, count: jobs.length, data: jobs });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Get recommended jobs for worker
// @route   GET /api/jobs/recommended
// @access  Private (Worker)
exports.getRecommendedJobs = async (req, res, next) => {
    try {
        const worker = await User.findById(req.user.id);
        const skills = worker.skills || [];

        // Find jobs where category matches worker skills
        const jobs = await Job.find({
            category: { $in: skills },
            status: 'open'
        }).populate('employerId', 'name rating');

        res.status(200).json({ success: true, count: jobs.length, data: jobs });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
