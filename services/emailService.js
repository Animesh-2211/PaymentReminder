import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import Bill from '../models/bill.js';
import User from '../models/User.js';

dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth:{
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    }
})

  const getDueBills = async(userId, { ignoreDateFilter = false } = {})=>{
 const today =  new Date();
  const reminderDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5);
  const nextDay = new Date(reminderDate.getFullYear(), reminderDate.getMonth(), reminderDate.getDate() + 1);

  const query = {
    user: userId,
    status: 'pending',
  };

  if(!ignoreDateFilter){
    query.dueDate = { $gte: reminderDate, $lt: nextDay };
  }

  const bills = await Bill.find(query);
  return bills;
  }


  const sendConsolidatedEmail = async(userId, { ignoreDateFilter = false } = {})=>{
    if(!process.env.EMAIL_USER || !process.env.EMAIL_PASS){
      return { sent: false, reason: 'Email credentials are not configured (EMAIL_USER/EMAIL_PASS)' };
    }

    const user =  await User.findById(userId);
    if(!user){
      return { sent: false, reason: 'User not found' };
    }

    const bills = await getDueBills(userId, { ignoreDateFilter });
    if(!bills || bills.length === 0){
      const reason = ignoreDateFilter ? 'No pending bills found' : 'No bills due in the next 5 days';
      return { sent: false, reason };
    }

    let emailText = ignoreDateFilter ? 'Your pending bills:\n\n' : 'Your  upcoming bills due in 5 days:\n\n';
    bills.forEach((bill)=>{
        emailText += `${bill.title} - Amount: $${bill.amount} - Due: ${bill.dueDate.toDateString()}\n`;
    });

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: 'Payment Reminder: Upcoming Bills',
        text: emailText,
    };

    try{
      const info = await transporter.sendMail(mailOptions);
      console.log('Email sent to', user.email, 'messageId:', info && (info.messageId || info.response));
      return { sent: true, id: info && (info.messageId || info.response) };
    }catch(error){
      console.error('Failed to send email to', user.email, 'reason:', error && error.message);
      return { sent: false, reason: error.message };
    }
  };

  export { sendConsolidatedEmail };
