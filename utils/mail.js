const mailer = require('nodemailer');

const transporter = mailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_ID,
        pass: process.env.MAIL_PASSWD
    }
});

const mailCode = async (email, code) => {
    const mailOptions = {
        from: process.env.MAIL_ID,
        to: email,
        subject: 'Board Meet Verification',
        text: `Your Board Meet verification code is ${code}.`
    };

    try {
        await transporter.sendMail(mailOptions);
        return true;
    } catch (error) {
        console.error('Email sending failed:', error);
        return false;
    }
};

module.exports = { mailCode };