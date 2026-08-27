import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend client with API key from environment
const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, city, propertyType, monthlyBill } = body;

    const primaryRecipient = process.env.AUDIT_NOTIFICATION_EMAIL || 'arbab.dev76@gmail.com';
    const fallbackAccountEmail = 'arbab.dev76@gmail.com';

    console.log('--- NEW AMAN SOLAR AUDIT REQUEST ---');
    console.log({
      timestamp: new Date().toISOString(),
      recipientWhatsapp: '7011709118',
      name,
      phone,
      city,
      propertyType,
      monthlyBill,
      primaryRecipient,
    });

    let resendResult = null;
    let resendError = null;

    if (resend && resendApiKey) {
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0b0f19; color: #f8fafc; padding: 28px; border-radius: 16px; border: 1px solid #f59e0b;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #fbbf24; font-size: 22px; margin: 0;">AMAN SOLAR ENERGY</h1>
            <p style="color: #94a3b8; font-size: 12px; margin: 4px 0 0 0;">Integrated Solar Roofing & Power Solutions (+91 7011709118)</p>
          </div>

          <div style="background-color: #1e293b; padding: 20px; border-radius: 12px; border-left: 4px solid #f59e0b; margin-bottom: 20px;">
            <h3 style="color: #ffffff; font-size: 16px; margin-top: 0; margin-bottom: 12px;">📋 Customer Solar Audit Details:</h3>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #e2e8f0;">
              <tr>
                <td style="padding: 6px 0; color: #94a3b8; width: 40%;"><strong>Full Name:</strong></td>
                <td style="padding: 6px 0; color: #ffffff; font-weight: bold;">${name || 'Not provided'}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #94a3b8;"><strong>Phone Number:</strong></td>
                <td style="padding: 6px 0;"><a href="tel:${phone}" style="color: #fbbf24; text-decoration: none; font-weight: bold;">${phone || 'Not provided'}</a></td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #94a3b8;"><strong>City / Location:</strong></td>
                <td style="padding: 6px 0; color: #ffffff; font-weight: bold;">${city || 'Not provided'}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #94a3b8;"><strong>Property Type:</strong></td>
                <td style="padding: 6px 0; color: #ffffff; font-weight: bold;">${propertyType || 'Not provided'}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #94a3b8;"><strong>Monthly Electric Bill:</strong></td>
                <td style="padding: 6px 0; color: #fbbf24; font-weight: bold;">${monthlyBill || 'Not provided'}</td>
              </tr>
            </table>
          </div>

          <div style="text-align: center; font-size: 11px; color: #64748b; margin-top: 20px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 15px;">
            ⚡ Automated Audit Lead generated via Aman Solar Energy website • Resend Email Service
          </div>
        </div>
      `;

      // Try sending to primaryRecipient
      const sendResponse = await resend.emails.send({
        from: 'Aman Solar Audits <onboarding@resend.dev>',
        to: [primaryRecipient],
        subject: `☀️ New Solar Audit Request: ${name || 'Customer'} - ${city || 'India'}`,
        html: emailHtml,
      });

      if (sendResponse.error) {
        console.warn('Primary Resend dispatch warning:', sendResponse.error);
        resendError = sendResponse.error;

        // If error is due to Resend testing restriction (can only send to account owner email), fallback to account email
        if (
          sendResponse.error.name === 'validation_error' &&
          primaryRecipient !== fallbackAccountEmail
        ) {
          console.log(`Retrying Resend send to verified account email: ${fallbackAccountEmail}...`);
          const fallbackResponse = await resend.emails.send({
            from: 'Aman Solar Audits <onboarding@resend.dev>',
            to: [fallbackAccountEmail],
            subject: `☀️ [Fallback Audit] New Solar Audit: ${name || 'Customer'} - ${city || 'India'}`,
            html: emailHtml,
          });

          if (!fallbackResponse.error) {
            resendResult = fallbackResponse.data;
            resendError = null;
            console.log('Fallback Resend email dispatched successfully!');
          }
        }
      } else {
        resendResult = sendResponse.data;
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Audit request processed successfully!',
      resendEnabled: Boolean(resendApiKey),
      resendResult,
      resendError,
    });
  } catch (error) {
    console.error('Resend service error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Error executing Resend service for audit data',
        error: String(error),
      },
      { status: 500 }
    );
  }
}
