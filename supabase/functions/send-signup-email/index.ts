import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { Resend } from 'npm:resend@4.0.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

interface SignupEmailData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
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
    const notificationEmail = Deno.env.get('ORDER_NOTIFICATION_EMAIL') || 'walter@pixelpolishmedia.com';

    if (!resendApiKey) {
      throw new Error('RESEND_API_KEY environment variable is not set');
    }

    const resend = new Resend(resendApiKey);
    const signupData: SignupEmailData = await req.json();

    // Create email content
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h1 style="color: #333; text-align: center; margin-bottom: 30px; border-bottom: 3px solid #16a34a; padding-bottom: 15px;">
            🎉 New User Signup!
          </h1>
          
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #16a34a; margin-top: 0;">👤 New User Information</h2>
            <p><strong>Name:</strong> ${signupData.firstName} ${signupData.lastName}</p>
            <p><strong>Email:</strong> <a href="mailto:${signupData.email}" style="color: #16a34a;">${signupData.email}</a></p>
            ${signupData.phone ? `<p><strong>Phone:</strong> <a href="tel:${signupData.phone}" style="color: #16a34a;">${signupData.phone}</a></p>` : ''}
            ${signupData.company ? `<p><strong>Company:</strong> ${signupData.company}</p>` : ''}
          </div>

          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 2px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 14px;">
              User signed up on ${new Date().toLocaleString('en-US', { 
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
New User Signup!

User Information:
- Name: ${signupData.firstName} ${signupData.lastName}
- Email: ${signupData.email}
${signupData.phone ? `- Phone: ${signupData.phone}` : ''}
${signupData.company ? `- Company: ${signupData.company}` : ''}

User signed up on: ${new Date().toLocaleString('en-US', { 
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
      from: 'Pixel Polish <signup@pixelpolishmedia.com>',
      to: [notificationEmail],
      subject: `🎉 New User Signup - ${signupData.firstName} ${signupData.lastName}`,
      html: emailHtml,
      text: emailText,
    });

    if (error) {
      console.error('Resend error:', error);
      throw new Error(`Failed to send email: ${error.message}`);
    }

    console.log('Signup email sent successfully:', data);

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
    console.error('Error sending signup email:', error);
    
    return new Response(
      JSON.stringify({ 
        error: 'Failed to send signup notification email',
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