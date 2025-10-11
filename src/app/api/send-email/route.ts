
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    const { emails, mangaTitle, chapterName, mangaUrl } = await request.json();

    if (!emails || !Array.isArray(emails) || emails.length === 0) {
        return NextResponse.json({ error: 'No recipient emails provided.' }, { status: 400 });
    }
    if (!mangaTitle || !chapterName || !mangaUrl) {
        return NextResponse.json({ error: 'Missing manga details for email.' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'clixforbusiness@gmail.com',
            pass: process.env.GMAIL_APP_PASSWORD,
        },
    });

    const mailOptions = {
        from: '"Beyond Manga" <clixforbusiness@gmail.com>',
        to: 'clixforbusiness@gmail.com',
        bcc: emails,
        subject: `New Chapter Alert: ${mangaTitle} - Chapter ${chapterName}`,
        html: `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>New Chapter Alert</title>
                <style>
                    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');
                    body {
                        margin: 0;
                        padding: 0;
                        font-family: 'Poppins', Arial, sans-serif;
                        background-color: #1a1a1a;
                    }
                    .container {
                        width: 100%;
                        max-width: 600px;
                        margin: 0 auto;
                        padding: 40px 20px;
                        background: radial-gradient(circle, #4a2d3c 0%, #1e1e1e 70%);
                    }
                    .card {
                        background-color: #ffffff;
                        color: #121212;
                        border-radius: 12px;
                        padding: 40px;
                        text-align: center;
                        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                    }
                    h1 {
                        font-size: 28px;
                        font-weight: 700;
                        margin: 0 0 10px;
                        color: #121212;
                    }
                    p {
                        font-size: 16px;
                        line-height: 1.6;
                        margin: 0 0 20px;
                        color: #4A5568;
                    }
                    .manga-title {
                        font-size: 20px;
                        font-weight: 600;
                        color: #D9534F; /* Red accent color */
                        margin-bottom: 30px;
                    }
                    .button {
                        display: inline-block;
                        padding: 14px 28px;
                        font-size: 16px;
                        font-weight: 600;
                        color: #ffffff;
                        background-color: #D9534F;
                        border-radius: 8px;
                        text-decoration: none;
                        transition: background-color 0.3s;
                    }
                    .button:hover {
                        background-color: #C9302C;
                    }
                    .footer {
                        margin-top: 30px;
                        font-size: 12px;
                        color: #A0AEC0;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="card">
                        <h1>New Chapter Released!</h1>
                        <p>A new chapter of your favorite manga is now available.</p>
                        <div class="manga-title">
                            ${mangaTitle} - Chapter ${chapterName}
                        </div>
                        <a href="${mangaUrl}" class="button">
                            Read Now
                        </a>
                        <div class="footer">
                            <p>Happy reading!<br>&copy; ${new Date().getFullYear()} Beyond Manga. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </body>
            </html>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        return NextResponse.json({ message: 'Emails sent successfully!' });
    } catch (error: any) {
        console.error('Error sending email:', error);
        return NextResponse.json({ error: 'Failed to send emails.', details: error.message }, { status: 500 });
    }
}
