import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { Resend } from 'npm:resend@4.0.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

interface OrderEmailData {
  projectId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  propertyAddress: string;
  propertyPhotosUrl?: string;
  aspectRatios: string;
  videoLength: string;
  voiceoverType: string;
  notes?: string;
  uploadedFilesCount: number;
  logoFilesCount: number;
  headshotFilesCount: number;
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
    const orderData: OrderEmailData = await req.json();

    // Get package name based on video length
    const getPackageName = (videoLength: string) => {
      const packageMap: Record<string, string> = {
        '5': 'Sample Package',
        '30': 'Essential Package',
        '60': 'Polished Package',
        '90': 'Professional Package',
      };
      return packageMap[videoLength] || 'Unknown Package';
    };

    // Get price based on video length
    const getPrice = (videoLength: string) => {
      const priceMap: Record<string, number> = {
        '5': 9,
        '30': 49,
        '60': 79,
        '90': 139,
      };
      return priceMap[videoLength] || 0;
    };

    const packageName = getPackageName(orderData.videoLength);
    const price = getPrice(orderData.videoLength);

    // Create email content
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h1 style="color: #333; text-align: center; margin-bottom: 30px; border-bottom: 3px solid #6366f1; padding-bottom: 15px;">
            🎬 New Video Order Received!
          </h1>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #6366f1; margin-top: 0;">📋 Order Details</h2>
            <p><strong>Project ID:</strong> ${orderData.projectId}</p>
            <p><strong>Package:</strong> ${packageName}</p>
            <p><strong>Price:</strong> $${price}</p>
            <p><strong>Video Length:</strong> ${orderData.videoLength} seconds</p>
            <p><strong>Aspect Ratio:</strong> ${orderData.aspectRatios}</p>
            <p><strong>Voiceover:</strong> ${orderData.voiceoverType === 'none' ? 'No Voiceover' : orderData.voiceoverType.charAt(0).toUpperCase() + orderData.voiceoverType.slice(1)}</p>
          </div>

          <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #0ea5e9; margin-top: 0;">👤 Customer Information</h2>
            <p><strong>Name:</strong> ${orderData.firstName} ${orderData.lastName}</p>
            <p><strong>Email:</strong> <a href="mailto:${orderData.email}" style="color: #0ea5e9;">${orderData.email}</a></p>
            <p><strong>Phone:</strong> <a href="tel:${orderData.phone}" style="color: #0ea5e9;">${orderData.phone}</a></p>
          </div>

          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #16a34a; margin-top: 0;">🏠 Property Information</h2>
            <p><strong>Address:</strong> ${orderData.propertyAddress}</p>
            ${orderData.propertyPhotosUrl ? `<p><strong>Photos URL:</strong> <a href="${orderData.propertyPhotosUrl}" style="color: #16a34a;" target="_blank">${orderData.propertyPhotosUrl}</a></p>` : ''}
          </div>

          <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #d97706; margin-top: 0;">📁 Uploaded Files</h2>
            <p><strong>Property Photos/Videos:</strong> ${orderData.uploadedFilesCount} files</p>
            <p><strong>Logo Files:</strong> ${orderData.logoFilesCount} files</p>
            <p><strong>Headshot Files:</strong> ${orderData.headshotFilesCount} files</p>
          </div>

          ${orderData.notes ? `
          <div style="background-color: #fdf4ff; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
            <h2 style="color: #a855f7; margin-top: 0;">📝 Additional Notes</h2>
            <p style="white-space: pre-wrap;">${orderData.notes}</p>
          </div>
          ` : ''}

          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 2px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 14px;">
              This order was submitted on ${new Date().toLocaleString('en-US', { 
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
New Video Order Received!

Order Details:
- Project ID: ${orderData.projectId}
- Package: ${packageName}
- Price: $${price}
- Video Length: ${orderData.videoLength} seconds
- Aspect Ratio: ${orderData.aspectRatios}
- Voiceover: ${orderData.voiceoverType === 'none' ? 'No Voiceover' : orderData.voiceoverType}

Customer Information:
- Name: ${orderData.firstName} ${orderData.lastName}
- Email: ${orderData.email}
- Phone: ${orderData.phone}

Property Information:
- Address: ${orderData.propertyAddress}
${orderData.propertyPhotosUrl ? `- Photos URL: ${orderData.propertyPhotosUrl}` : ''}

Uploaded Files:
- Property Photos/Videos: ${orderData.uploadedFilesCount} files
- Logo Files: ${orderData.logoFilesCount} files
- Headshot Files: ${orderData.headshotFilesCount} files

${orderData.notes ? `Additional Notes:\n${orderData.notes}` : ''}

Order submitted on: ${new Date().toLocaleString('en-US', { 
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
      to: [notificationEmail],
      subject: `🎬 New Video Order - ${packageName} - ${orderData.propertyAddress}`,
      html: emailHtml,
      text: emailText,
    });

    if (error) {
      console.error('Resend error:', error);
      throw new Error(`Failed to send email: ${error.message}`);
    }

    console.log('Email sent successfully:', data);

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
    console.error('Error sending order email:', error);
    
    return new Response(
      JSON.stringify({ 
        error: 'Failed to send order notification email',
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