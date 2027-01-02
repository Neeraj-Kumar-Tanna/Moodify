const express = require("express");
const authCtrl = require("../controllers/auth.controller");
const AuthMiddleware = require("../middlewares/auth.middle");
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

/* 
    to logout user
    post /api/auth/logout
*/
AuthRouter.post("/logout" , authCtrl.logoutCtrl);

/* 
    get user data
    get /api/auth/get-me
*/
AuthRouter.get("/get-me" ,AuthMiddleware , authCtrl.getmeCtrl)

module.exports = AuthRouter;