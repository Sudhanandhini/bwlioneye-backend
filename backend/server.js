import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Verify transporter configuration
transporter.verify((error, success) => {
  if (error) {
    console.log('Email configuration error:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { firstName, secondName, email, mobile, subject, message } = req.body;

    // Validation
    if (!firstName || !email || !mobile || !subject || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please fill all required fields' 
      });
    }

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO.split(',').map(email => email.trim()).join(','),
      subject: `Contact Form: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${firstName} ${secondName || ''}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr>
        <p><em>Sent from BWLion Eye Bank Contact Form</em></p>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ 
      success: true, 
      message: 'Your message has been sent successfully!' 
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send message. Please try again later.' 
    });
  }
});

// Pledge form endpoint
app.post('/api/pledge', async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      gender,
      bloodGroup,
      dateOfBirth,
      doorNo,
      landmark,
      area,
      city,
      state,
      pincode,
      relativeName,
      relativeEmail,
      relativeMobile,
    } = req.body;

    // Validation
    if (!name || !email || !mobile || !gender || !dateOfBirth) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please fill all required fields' 
      });
    }

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO.split(',').map(email => email.trim()).join(','),
      subject: `Eye Pledge Form: ${name}`,
      html: `
        <h2>New Eye Pledge Form Submission</h2>
        
        <h3>Personal Information</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Gender:</strong> ${gender}</p>
        <p><strong>Blood Group:</strong> ${bloodGroup || 'Not provided'}</p>
        <p><strong>Date of Birth:</strong> ${dateOfBirth}</p>
        
        <h3>Address Details</h3>
        <p><strong>Door No./Street No.:</strong> ${doorNo || 'Not provided'}</p>
        <p><strong>Landmark:</strong> ${landmark || 'Not provided'}</p>
        <p><strong>Area:</strong> ${area || 'Not provided'}</p>
        <p><strong>City:</strong> ${city || 'Not provided'}</p>
        <p><strong>State:</strong> ${state || 'Not provided'}</p>
        <p><strong>Pincode:</strong> ${pincode || 'Not provided'}</p>
        
        <h3>Relative Information</h3>
        <p><strong>Relative Name:</strong> ${relativeName || 'Not provided'}</p>
        <p><strong>Relative Email:</strong> ${relativeEmail || 'Not provided'}</p>
        <p><strong>Relative Mobile:</strong> ${relativeMobile || 'Not provided'}</p>
        
        <hr>
        <p><em>Sent from BWLion Eye Bank Pledge Form</em></p>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ 
      success: true, 
      message: 'Your pledge has been submitted successfully! Thank you for your commitment.' 
    });
  } catch (error) {
    console.error('Pledge form error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to submit pledge. Please try again later.' 
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!' 
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
