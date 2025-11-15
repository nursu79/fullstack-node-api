const express = require('express');
const userCOntrollers = require('../controllers/userControllers');
const authCOntrollers = require('../controllers/authControllers');

const router = express.Router();

router.post('/signup', authCOntrollers.signup);
router.post('/login', authCOntrollers.login);

router.post('/forgotPassword', authCOntrollers.forgotPassword);

router.post('/resetPassword', authCOntrollers.resetPassword);

router
  .route('/')
  .get(userCOntrollers.getAllUsers)
  .post(userCOntrollers.createUser);

router
  .route('/:id')
  .get(userCOntrollers.getUserById)
  .patch(userCOntrollers.updateUser)
  .delete(userCOntrollers.deleteUser);

module.exports = router;
