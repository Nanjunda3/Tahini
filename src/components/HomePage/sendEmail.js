// pages/homepage/sendEmail.js
console.log("inside the nodemail email");
import nodemailer from 'nodemailer';


export default async function handler(req, res) {
  console.log("inside default");
  if (req.method === 'POST') {
    try {
      const { name, mobile, email, message } = req.body;
      console.log('Received values:');
      console.log('Name:', name);
      console.log('Mobile:', mobile);
      console.log('Email:', email);
      console.log('Message:', message);
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'craftech360@gmail.com',
          pass: 'zfjdfqsspfoiqast',
        },
        logger: true, 
        debug: true,
      });

      const mailOptions = {
        from: 'craftech360@gmail.com',
        to: 'sanjay@craftech360.com',
        subject: 'New Inquiry',
        text: `
          Name: ${name}
          Mobile: ${mobile}
          Email: ${email}
          Message: ${message}
        `,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log('Email sent: ' + info.response);
      res.status(200).json({ message: 'Email Sent' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    res.status(405).json({ error: 'Method Not Allowed' });
  }
}
