const jwt = require("jsonwebtoken");
const userModel = require("../model/userModel");
const bcrypt = require("bcrypt");

const registerCtrl = async (req , res)=>{
    const {username , email , password} = req.body;

    const doesUserExist = await userModel.findOne({
        $or : [ { username }, { email } ]
    });

    if(doesUserExist){
        return res.status(409).json({ message : "user already exist" })
    }

    const user = await userModel.create({
        username,
        email,
        password,
    });

    const token = jwt.sign({
            "username" : username,
            "email" : email
        }, 
        process.env.JWT_KEY,
        {
            expiresIn : "2d",
        }
    )

    res.cookie("token" , token);

    res.status(201).json({
        message : "user created",
        user
    })
}

const loginCtrl = async (req ,res)=>{
    const {username , email, password} = req.body;

    if(!username && !email){
        return res.status(400).json({
            message : "enter username or email"
        })
    }

    if(!password){
        return res.status(400).json({
            message : "enter passwrod"
        })
    }

    const doesUserExist = await userModel.findOne({
        $or : [
            {username},
            {email}
        ]
    });

    if(!doesUserExist){
        return res.status(400).json({
            message : "invalid creditials"
        })
    }

    const isCorrectPassword = await bcrypt.compare(
        password , 
        doesUserExist.password
    );

    if(!isCorrectPassword){
        return res.status(401).json({
            message : "wrong password"
        })
    }

    const token = jwt.sign({
            "username" : doesUserExist.username , 
            "email" : doesUserExist.email,
        },
        process.env.JWT_KEY,
        {
            expiresIn : "2d"
        }
    );

    res.cookie("token" , token);

    res.status(200).json({
        message : "user login successful",
        doesUserExist
    })
}

module.exports = {
    registerCtrl,
    loginCtrl
}