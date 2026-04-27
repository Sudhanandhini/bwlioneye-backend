require('dotenv').config();

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

/* -------------------- MIDDLEWARE -------------------- */
// Allow both production and local development
const allowedOrigins = [
  'https://lionsinternationaleyebankbangalore.in',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:3000',
  'http://127.0.0.1:5173'
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(null, false);
    }
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true,
  allowedHeaders: ['Content-Type']
}));

// Additional CORS headers
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
    res.header('Access-Control-Allow-Origin', origin);
  }
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* -------------------- EMAIL TRANSPORTER -------------------- */
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

transporter.verify((error) => {
  if (error) {
    console.error('❌ Email configuration error:', error);
  } else {
    console.log('✅ Email server is ready');
  }
});

/* -------------------- HEALTH CHECK -------------------- */
app.get('/api/health', (req, res) => {
  return res.status(200).json({
    status: 'OK',
    message: 'Server is running',
  });
});

/* -------------------- CONTACT FORM -------------------- */
app.post('/api/contact', async (req, res) => {
  try {
    const { firstName, secondName, email, mobile, subject, message } = req.body;

    if (!firstName || !email || !mobile || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be filled',
      });
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: `Contact Form: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${firstName} ${secondName || ''}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr/>
        <p><em>From Lions Eye Bank Website</em></p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: 'Message sent successfully',
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to send message: ' + error.message,
    });
  }
});

/* -------------------- PLEDGE FORM -------------------- */
app.post('/api/pledge', async (req, res) => {
  try {
    const {
      name, email, mobile, gender, bloodGroup, dateOfBirth,
      doorNo, landmark, area, city, state, pincode,
      relativeName, relativeEmail, relativeMobile,
    } = req.body;

    if (!name || !email || !mobile || !gender || !dateOfBirth) {
      return res.status(400).json({
        success: false,
        message: 'Required fields missing',
      });
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: `Eye Pledge Form - ${name}`,
      html: `
        <h2>New Eye Pledge Submission</h2>
        <h3>Personal Details</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Gender:</strong> ${gender}</p>
        <p><strong>Blood Group:</strong> ${bloodGroup || 'N/A'}</p>
        <p><strong>DOB:</strong> ${dateOfBirth}</p>
        <h3>Address</h3>
        <p>${doorNo || ''}, ${landmark || ''}</p>
        <p>${area || ''}, ${city || ''}</p>
        <p>${state || ''} - ${pincode || ''}</p>
        <h3>Relative Details</h3>
        <p><strong>Name:</strong> ${relativeName || 'N/A'}</p>
        <p><strong>Email:</strong> ${relativeEmail || 'N/A'}</p>
        <p><strong>Mobile:</strong> ${relativeMobile || 'N/A'}</p>
        <hr/>
        <p><em>From Lions Eye Bank Website</em></p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: 'Pledge submitted successfully',
    });

  } catch (error) {
    console.error('Pledge form error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to submit pledge: ' + error.message,
    });
  }
});

/* -------------------- ERROR HANDLER -------------------- */
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  return res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
});

/* -------------------- START SERVER -------------------- */
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

// Export for Phusion Passenger
module.exports = app;