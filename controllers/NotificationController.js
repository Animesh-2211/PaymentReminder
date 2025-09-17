import { sendConsolidatedEmail } from '../services/emailService.js';


const sendManualNotification = async(req,res)=>{
    try{
        const result = await sendConsolidatedEmail(req.user.id, { ignoreDateFilter: true });
        if(result && result.sent){
            return res.json({ message: 'Email sent successfully', id: result.id });
        }
        // If service returned a structured reason, surface it with 400
        if(result && result.reason){
            return res.status(400).json({ message: result.reason });
        }
        // Fallback
        return res.status(500).json({ message: 'Unknown email send result' });
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

export { sendManualNotification };
