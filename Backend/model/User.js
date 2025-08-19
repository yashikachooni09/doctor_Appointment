const mongoose = require("mongoose");

const userSchema  = new mongoose.Schema({
    name : {type: String , required : true},
    email : {type : String , required: true, unique : true},
    password : { type : String , required : true },
   phone: String,
  address: String,
  gender: String,
 age: Number,
 status: { type: String, default: "Scheduled" } ,
 dob: {type : String , default : "Not selected"},
  role : {
    type : String , enum : ['doctor' , 'admin' , 'user'] , default : 'user'
  },
  profileImage : {type : String , default : "http://localhost:3005/uploads/default.png"}
})

const User = mongoose.model("User",userSchema);
module.exports = User;