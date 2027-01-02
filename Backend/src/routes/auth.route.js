const express = require("express");
const authCtrl = require("../controllers/auth.controller");

const AuthRouter = express.Router();

/* 
 to create user
 post  /api/auth/register
*/
AuthRouter.post("/register" , authCtrl.registerCtrl);

/* 
    to login user
    post /api/auth/login
*/
AuthRouter.post("/login" , authCtrl.loginCtrl);


module.exports = AuthRouter;