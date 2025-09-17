import cron from 'node-cron';
import User from '../models/User.js';
import { sendConsolidatedEmail } from './emailService.js';

const startCronJobs=()=>{
    cron.schedule('0 8 * * *', async()=>{
        console.log("Running Daily");
        try{
            const users = await User.find({});
            for(const user of users){
                await sendConsolidatedEmail(user._id);
            }
        }catch(error){
            console.error('Error in cron job:',error);
        }
    })
}


export { startCronJobs };

