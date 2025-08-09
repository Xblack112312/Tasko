import mongoose from 'mongoose';
import config from './config';

const ConenctToDatabase = async () => {
    try {
        await mongoose.connect(config.env.databaseUrl);
        console.log("Database Connected");
    } catch (error) {
        console.log(error);
    }
}

export default ConenctToDatabase