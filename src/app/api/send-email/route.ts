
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
                        background-color: #121212;
                        color: #ffffff;
                    }
                    .email-container {
                        max-width: 600px;
                        margin: 0 auto;
                        background: #1a1a1a;
                        padding: 20px;
                    }
                    .header {
                        padding: 20px;
                        text-align: center;
                        border-bottom: 1px solid #333;
                    }
                    .header h1 {
                        margin: 0;
                        font-size: 24px;
                        font-weight: 700;
                        color: hsl(38, 92%, 50%); /* Primary color */
                    }
                    .content {
                        padding: 30px 20px;
                        text-align: center;
                    }
                    .content h2 {
                        font-size: 28px;
                        font-weight: 600;
                        margin-top: 0;
                        margin-bottom: 15px;
                    }
                    .content p {
                        font-size: 16px;
                        line-height: 1.6;
                        color: #b3b3b3;
                        margin-bottom: 25px;
                    }
                    .manga-info {
                        background-color: #242424;
                        border-radius: 8px;
                        padding: 20px;
                        margin-bottom: 30px;
                    }
                    .manga-info .title {
                        font-size: 20px;
                        font-weight: 600;
                        color: #ffffff;
                        margin: 0;
                    }
                    .manga-info .chapter {
                        font-size: 16px;
                        color: #b3b3b3;
                        margin: 5px 0 0;
                    }
                    .button-wrapper {
                        margin-top: 30px;
                    }
                    .button {
                        display: inline-block;
                        padding: 14px 32px;
                        font-size: 16px;
                        font-weight: 600;
                        color: #000000;
                        background-color: hsl(38, 92%, 50%); /* Primary color */
                        border-radius: 8px;
                        text-decoration: none;
                        transition: background-color 0.3s;
                    }
                    .button:hover {
                        background-color: hsl(38, 92%, 60%);
                    }
                    .footer {
                        text-align: center;
                        padding: 20px;
                        font-size: 12px;
                        color: #666;
                        border-top: 1px solid #333;
                    }
                    .footer a {
                        color: hsl(38, 92%, 50%);
                        text-decoration: none;
                    }
                </style>
            </head>
            <body>
                <div class="email-container">
                    <div class="header">
                        <h1>Beyond Manga</h1>
                    </div>
                    <div class="content">
                        <h2>New Chapter Released!</h2>
                        <p>A new chapter of a manga you're subscribed to is now available to read.</p>
                        
                        <div class="manga-info">
                            <h3 class="title">${mangaTitle}</h3>
                            <p class="chapter">Chapter ${chapterName}</p>
                        </div>

                        <div class="button-wrapper">
                            <a href="${mangaUrl}" class="button">
                                Read Now
                            </a>
                        </div>
                    </div>
                    <div class="footer">
                        <p>&copy; ${new Date().getFullYear()} Beyond Manga. All Rights Reserved.</p>
                        <p>You are receiving this email because you subscribed to this manga.</p>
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
