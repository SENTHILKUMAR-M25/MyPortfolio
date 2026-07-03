const nodemailer = require("nodemailer");

async function test() {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: "yourgmail@gmail.com",
      pass: "your_app_password"
    }
  });

  await transporter.sendMail({
    from: "yourgmail@gmail.com",
    to: "yourgmail@gmail.com",
    subject: "Test Mail",
    text: "Hello from backend"
  });

  console.log("Mail sent");
}

test();