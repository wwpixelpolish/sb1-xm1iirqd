import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { Resend } from 'npm:resend@4.0.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

interface CustomerOrderData {
  firstName: string;
  lastName: string;
  email: string;
  projectId: string;
  packageName: string;
  videoLength: string;
  propertyAddress: string;
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      {
        status: 405,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }

  try {
    const resendApiKey = Deno.env.get('RESEND_API_KEY');

    if (!resendApiKey) {
      throw new Error('RESEND_API_KEY environment variable is not set');
    }

    const resend = new Resend(resendApiKey);
    const orderData: CustomerOrderData = await req.json();

    // Create email content
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #6366f1; margin-bottom: 10px;">🎬 Your Video Order is Confirmed!</h1>
            <p style="color: #666; font-size: 16px;">Thank you for choosing Pixel Polish</p>
          </div>
          
          <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #0ea5e9; margin-top: 0;">📋 Order Summary</h2>
            <p><strong>Project ID:</strong> ${orderData.projectId}</p>
            <p><strong>Package:</strong> ${orderData.packageName}</p>
            <p><strong>Video Length:</strong> ${orderData.videoLength} seconds</p>
            <p><strong>Property:</strong> ${orderData.propertyAddress}</p>
          </div>

          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #16a34a; margin-top: 0;">✅ What Happens Next?</h2>
            <ul style="color: #374151; line-height: 1.6;">
              <li>Our AI will begin processing your property photos</li>
              <li>We'll create your professional video within 24 hours</li>
              <li>You'll receive an email with your completed video</li>
              <li>We'll be in touch if we need any additional information</li>
            </ul>
          </div>

          <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #d97706; margin-top: 0;">📞 Need Help?</h2>
            <p style="color: #374151; margin-bottom: 10px;">If you have any questions or need to make changes to your order, please contact us:</p>
            <p style="color: #374151; margin: 0;">
              <strong>Email:</strong> <a href="mailto:info@pixelpolishmedia.com" style="color: #d97706;">info@pixelpolishmedia.com</a>
            </p>
          </div>

          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 2px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 14px; margin-bottom: 15px;">
              Thank you for choosing Pixel Polish for your real estate video needs!
            </p>
            <p style="color: #6b7280; font-size: 12px;">
              Order confirmed on ${new Date().toLocaleString('en-US', { 
                timeZone: 'America/Chicago',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                timeZoneName: 'short'
              })}
            </p>
          </div>
        </div>
      </div>
    `;

    const emailText = `
Your Video Order is Confirmed!

Thank you for choosing Pixel Polish, ${orderData.firstName}!

Order Summary:
- Project ID: ${orderData.projectId}
- Package: ${orderData.packageName}
- Video Length: ${orderData.videoLength} seconds
- Property: ${orderData.propertyAddress}

What Happens Next?
- Our AI will begin processing your property photos
- We'll create your professional video within 24 hours
- You'll receive an email with your completed video
- We'll be in touch if we need any additional information

Need Help?
If you have any questions or need to make changes to your order, please contact us:
Email: info@pixelpolishmedia.com

Thank you for choosing Pixel Polish for your real estate video needs!

Order confirmed on: ${new Date().toLocaleString('en-US', { 
  timeZone: 'America/Chicago',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZoneName: 'short'
})}
    `;

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'Pixel Polish <orders@pixelpolishmedia.com>',
      to: [orderData.email],
      subject: `🎬 Your ${orderData.packageName} Video Order is Confirmed - Project #${orderData.projectId}`,
      html: emailHtml,
      text: emailText,
    });

    if (error) {
      console.error('Resend error:', error);
      throw new Error(`Failed to send email: ${error.message}`);
    }

    console.log('Customer confirmation email sent successfully:', data);

    return new Response(
      JSON.stringify({ success: true, emailId: data?.id }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );

  } catch (error: any) {
    console.error('Error sending customer confirmation email:', error);
    
    return new Response(
      JSON.stringify({ 
        error: 'Failed to send customer confirmation email',
        details: error.message 
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});