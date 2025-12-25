const mongoose=require('mongoose')

const mongoURL="mongodb://127.0.0.1:27017/flowers";
const  ConnectToMongo= async()=>{
   
    try {
        await mongoose.connect(mongoURL)
        console.log("connected to mongodb sucessfully")
    } catch (err) {
        console.log(err)
    }
}
 module.exports=ConnectToMongo;


 