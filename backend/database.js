import mongoose from 'mongoose'

async function connectdb(){
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('MongoDB Connected')
    }catch(error){
        console.error(error)
    }
};

export default connectdb;