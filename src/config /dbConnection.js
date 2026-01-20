const mongoose = require('mongoose');

const connectDB = async()=>{
    try{
       const connect =  await mongoose.connect(process.env.CONNECTION_STRING);
        console.log('DB connected successfully',connect.connection.host ,"and DB name is ", connect.connection.name );

    }
    catch(err){
        console.log('Error in DB connection', err);
        process.exit(1);
    }

}



module.exports = connectDB;