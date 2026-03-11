require('dotenv').config();

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer'); // 1. Import Nodemailer
const app = express();

app.use(cors()); 
app.use(express.json()); 

// 2. Configure your Gmail robot (Transporter)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'abhinavpandey1037@gmail.com', // Your receiving email
        pass: 'process.env.EMAIL_PASS' // Do not put spaces here
    }
});

app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;
    
    // 3. Draft the email
    const mailOptions = {
        from: 'abhinavpandey1037@gmail.com', // The server sends it to itself
        replyTo: email, // If you hit "Reply" in Gmail, it replies to the person who filled the form
        to: 'abhinavpandey1037@gmail.com', // Where you want to receive it
        subject: `PORTFOLIO: ${subject}`,
        text: `You have a new message from your portfolio website!\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    };

    try {
        // 4. Send the email!
        await transporter.sendMail(mailOptions);
        console.log(`✅ Email successfully sent from ${name}!`);
        res.status(200).json({ success: true, text: "Email sent successfully!" });
    } catch (error) {
        console.error("❌ Failed to send email:", error);
        res.status(500).json({ success: false, text: "Server failed to send email." });
    }
});

// This tells Express: "Use Render's assigned port, or use 3000 if I'm on my laptop"
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Backend server running on port ${PORT}`);
});