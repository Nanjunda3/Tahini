// pages/homepage/sendEmail.js
console.log("inside the nodemail email");
import nodemailer from 'nodemailer';


export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const { name, mobile, email, message } = req.body;

      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'rohitstories1@gmail.com',
          pass: 'DC9C78EBDE082A64F7CAEFF506D37BD67DDB',
        },
      });

      const mailOptions = {
        from: 'rohitstories1@gmail.com',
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
