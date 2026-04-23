const userModel = require("../apis/user/userModel");
const bcrypt = require("bcrypt")
const saltround = 10;
const adminReg = ()=>{
    userModel.findOne({email:"admin@gmail.com"})
    .then((userdata)=>{
            if(userdata == null){
                    //insert
                    let userObj =new userModel() 
                    userObj.username = "admin"
                    userObj.email = "admin@gmail.com"
                    userObj.password = bcrypt.hashSync("123",saltround)
                    userObj.userType = 1
                    userObj.save()
                    .then(()=>{
                        console.log("admin added successfully!!");
                        
                    })
                    .catch((err)=>{
                        console.log("internal server err ",err);
                        
                    })
            }
            else{
                console.log("admin already exists!!");
                
            }
    })
    .catch((err)=>{
        console.log("internal server err ",err);
        
    })
}

module.exports = { adminReg }