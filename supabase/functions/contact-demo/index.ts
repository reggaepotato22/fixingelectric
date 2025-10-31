/**
 * DEMO CONTACT FORM HANDLER
 * 
 * This is a mock backend endpoint for demonstration purposes.
 * It logs form submissions but doesn't actually send emails.
 * 
 * TO MAKE THIS PRODUCTION-READY:
 * 
 * 1. ENABLE EMAIL SENDING:
 *    - Sign up at https://resend.com (free tier available)
 *    - Verify your domain at https://resend.com/domains
 *    - Get API key from https://resend.com/api-keys
 *    - Add RESEND_API_KEY secret to your project
 * 
 * 2. UNCOMMENT EMAIL CODE BELOW (lines marked with // PRODUCTION)
 * 
 * 3. INSTALL RESEND:
 *    - Uncomment the Resend import at the top
 * 
 * 4. UPDATE EMAIL ADDRESSES:
 *    - Change 'from' email to your verified domain
 *    - Change 'to' email to your business email
 */

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
// PRODUCTION: Uncomment line below when ready to send real emails
// import { Resend } from "npm:resend@2.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  premise: string;
  details: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData: ContactFormData = await req.json();
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.phone || !formData.details) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // DEMO MODE: Log the submission
    console.log("=== CONTACT FORM SUBMISSION (DEMO) ===");
    console.log("Name:", formData.name);
    console.log("Email:", formData.email);
    console.log("Phone:", formData.phone);
    console.log("Service:", formData.service);
    console.log("Premise Type:", formData.premise);
    console.log("Details:", formData.details);
    console.log("Timestamp:", new Date().toISOString());
    console.log("=====================================");

    // PRODUCTION: Uncomment this section to send real emails
    /*
    const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
    
    // Send email to business
    const businessEmail = await resend.emails.send({
      from: "Fixing Electric <noreply@yourdomain.com>", // Change to your verified domain
      to: ["info@fixingelectric.com"], // Change to your business email
      subject: `New Service Request from ${formData.name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${formData.name}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Phone:</strong> ${formData.phone}</p>
        <p><strong>Service Needed:</strong> ${formData.service}</p>
        <p><strong>Premise Type:</strong> ${formData.premise}</p>
        <p><strong>Details:</strong></p>
        <p>${formData.details}</p>
        <hr>
        <p><small>Submitted at ${new Date().toLocaleString()}</small></p>
      `,
    });

    // Send confirmation email to customer
    const customerEmail = await resend.emails.send({
      from: "Fixing Electric <noreply@yourdomain.com>", // Change to your verified domain
      to: [formData.email],
      subject: "We've Received Your Service Request",
      html: `
        <h2>Thank you for contacting Fixing Electric, ${formData.name}!</h2>
        <p>We've received your service request and will get back to you within 24 hours.</p>
        <h3>Your Request Details:</h3>
        <p><strong>Service:</strong> ${formData.service}</p>
        <p><strong>Premise Type:</strong> ${formData.premise}</p>
        <p><strong>Details:</strong> ${formData.details}</p>
        <hr>
        <p>If you need immediate assistance, please call us at +1 (555) 123-4567</p>
        <p>Best regards,<br>The Fixing Electric Team</p>
      `,
    });

    if (businessEmail.error || customerEmail.error) {
      throw new Error("Failed to send emails");
    }
    */

    // Return success response
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Form submitted successfully (Demo mode - check console logs)",
        // PRODUCTION: Change message to "Your request has been submitted!"
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );

  } catch (error: any) {
    console.error("Error processing contact form:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Internal server error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
