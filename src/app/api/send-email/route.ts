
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
        to: 'clixforbusiness@gmail.com', // This should be the admin or a monitor address
        bcc: emails,
        subject: `New Chapter Alert: ${mangaTitle} - Chapter ${chapterName}`,
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                <h2>New Chapter Released!</h2>
                <p>A new chapter of <strong>${mangaTitle}</strong> is now available.</p>
                <p>
                    <strong>Chapter ${chapterName}</strong> has just been uploaded.
                </p>
                <p>
                    <a href="${mangaUrl}" style="background-color: #f9a826; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
                        Read Now
                    </a>
                </p>
                <p>Happy reading!</p>
                <p><em>- The Beyond Manga Team</em></p>
            </div>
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
