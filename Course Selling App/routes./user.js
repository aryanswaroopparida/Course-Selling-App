const { Router } = require("express");
const { userMiddleware } = require("../middleware/user");

const userRouter = Router();

userRouter.post("/signup", function(req, res) {
    
})

userRouter.post("/signin",function(req, res) {
    
})

userRouter.get("/purchases", userMiddleware, function(req, res) {
    
})

module.exports = {
    userRouter: userRouter
}