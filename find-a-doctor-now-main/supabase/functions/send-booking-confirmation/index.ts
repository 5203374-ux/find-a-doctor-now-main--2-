import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface BookingRequest {
  email: string;
  name: string;
  doctorName: string;
  date: string;
  reason: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, name, doctorName, date, reason }: BookingRequest = await req.json();

    if (!resend || !RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      return new Response(
        JSON.stringify({ 
          error: "Email service is not configured. Please contact the administrator." 
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const emailResponse = await resend.emails.send({
      from: "Find Doctor <onboarding@resend.dev>",
      to: [email],
      subject: "Appointment Confirmation - Find Doctor",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">Find Doctor</h1>
          </div>
          <div style="padding: 30px; background: #f9fafb;">
            <h2 style="color: #333; margin-top: 0;">Appointment Confirmation</h2>
            <p style="color: #666; font-size: 16px;">Dear ${name},</p>
            <p style="color: #666; font-size: 16px;">
              Your appointment request has been received successfully!
            </p>
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #667eea;">
              <p style="margin: 10px 0;"><strong>Doctor:</strong> ${doctorName}</p>
              <p style="margin: 10px 0;"><strong>Preferred Date:</strong> ${date}</p>
              <p style="margin: 10px 0;"><strong>Reason:</strong> ${reason}</p>
            </div>
            <p style="color: #666; font-size: 16px;">
              The doctor's office will contact you shortly to confirm the exact appointment time.
            </p>
            <p style="color: #666; font-size: 16px;">
              Thank you for choosing Find Doctor!
            </p>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
              <p style="color: #999; font-size: 12px; margin: 0;">
                This is an automated message, please do not reply to this email.
              </p>
            </div>
          </div>
        </div>
      `,
    });

    console.log("Booking confirmation email sent successfully:", emailResponse);

    return new Response(JSON.stringify(emailResponse), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-booking-confirmation function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
