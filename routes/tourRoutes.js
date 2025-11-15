const express = require('express');

const router = express.Router();
const tourCOntrollers = require('../controllers/tourControllers');
const authCOntrollers = require('../controllers/authControllers');

router.use(authCOntrollers.protect);

router.route('/tour-stats').get(tourCOntrollers.getTourStats);
router.route('/monthly-plan/:year').get(tourCOntrollers.getMonthlyPlan);
router
  .route('/top5cheap')
  .get(tourCOntrollers.aliasTopTours, tourCOntrollers.getAllTours);
router
  .route('/')
  .get(tourCOntrollers.getAllTours)
  .post(tourCOntrollers.createTour);

router
  .route('/:id')
  .get(tourCOntrollers.getTourById)
  .patch(tourCOntrollers.updateTour)
  .delete(
    authCOntrollers.restrictTo('admin', 'lead-guide'),
    tourCOntrollers.deleteTour,
  );

module.exports = router;
