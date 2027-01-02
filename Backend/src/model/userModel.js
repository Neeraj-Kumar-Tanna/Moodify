const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { select } = require("../config/cache");

const userSchema = mongoose.Schema({
    username : {
        type : String,
        required : [true , "UserName is required"],
        unique : [true , "username already exist"]
    } ,
    email : {
        type : String,
        required : [true , "email is required"],
        unique : [true , "email already exist"]
    },
    password : {
        type : String,
        required : [true , "password is required"],
        select : false,
    }
})

userSchema.pre("save" , async function(){
    if(!this.isModified("password")){
        return;
    }
    this.password = await bcrypt.hash(this.password , 10);
});

const userModel = mongoose.model("users" , userSchema);

module.exports = userModel;