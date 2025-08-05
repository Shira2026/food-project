const express = require('express');
const router = express.Router();
const userController = require('../Controllers/userController');
//   /auth
router.post("/register",userController.addUser)
router.post("/login",userController.loginUser);
router.get('/getUsers', userController.getUsers);

module.exports = router;
