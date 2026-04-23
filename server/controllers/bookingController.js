const Booking = require('../models/Booking');
const Job = require('../models/Job');

// @desc    Book a job
// @route   POST /api/bookings
// @access  Private (Worker)
exports.bookJob = async (req, res, next) => {
    try {
        const { jobId } = req.body;

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        if (job.status !== 'open') {
            return res.status(400).json({ success: false, message: 'Job is no longer open' });
        }

        const booking = await Booking.create({
            jobId,
            workerId: req.user.id,
            employerId: job.employerId,
            status: 'pending'
        });

        res.status(201).json({ success: true, data: booking });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Get my bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
exports.getMyBookings = async (req, res, next) => {
    try {
        let bookings;
        if (req.user.role === 'worker') {
            bookings = await Booking.find({ workerId: req.user.id }).populate('jobId employerId');
        } else {
            bookings = await Booking.find({ employerId: req.user.id }).populate('jobId workerId');
        }

        res.status(200).json({ success: true, count: bookings.length, data: bookings });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Update booking status
// @route   PATCH /api/bookings/:id
// @access  Private
exports.updateBookingStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        let booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }

        // Logic check: only employer can accept/reject pending
        // only worker can complete? Or both?
        
        booking.status = status;
        await booking.save();

        // If accepted, update job status
        if (status === 'accepted') {
            await Job.findByIdAndUpdate(booking.jobId, { status: 'in-progress' });
        } else if (status === 'completed') {
            await Job.findByIdAndUpdate(booking.jobId, { status: 'completed' });
        }

        res.status(200).json({ success: true, data: booking });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
