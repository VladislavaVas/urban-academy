const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendEmail = async (to, subject, html) => {
    try {
        let info = await transporter.sendMail({
            from: `"UrbanAcademy" <${process.env.EMAIL_USER}>`,
            to: to,
            subject: subject,
            html: html,
        });
        console.log("Письмо отправлено: ", info.messageId);
    } catch (error) {
        console.error("Ошибка отправки: ", error);
    }
};

module.exports = sendEmail;