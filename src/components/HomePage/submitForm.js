// pages/api/submitForm.js
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, mobile, email, message } = req.body;

    // Use environment variables for email credentials
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'rohitstories1@gmail.com',
        pass: 'DC9C78EBDE082A64F7CAEFF506D37BD67DDB',
      },
    });

    const mailOptions = {
      from: 'rohitstories1@gmail.com',
      to: 'rohitstories1@gmail.com', 
      subject: 'New Form Submission',
      text: `
        Name: ${name}
        Mobile: ${mobile}
        Email: ${email}
        Message: ${message}
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      res.status(200).json({ success: true, message: 'Email sent successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  } else {
    res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }
}
