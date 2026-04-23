const express = require('express');
const { bookJob, getMyBookings, updateBookingStatus } = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
    .post(bookJob)
    .get(getMyBookings);

router.patch('/:id', updateBookingStatus);

module.exports = router;
