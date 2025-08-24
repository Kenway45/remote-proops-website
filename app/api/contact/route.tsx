import { type NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend("re_X9fLF7pi_QKfX3wkXia3uDUPp7qTK8vVU")

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    const businessEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1a1a1a; border-bottom: 2px solid #10b981; padding-bottom: 10px;">
          New Contact Form Message - Remote ProOps
        </h2>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">Contact Information</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
        </div>

        <div style="background: #ffffff; padding: 20px; border-left: 4px solid #10b981; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">Message</h3>
          <p style="line-height: 1.6;">${message}</p>
        </div>

        <div style="margin-top: 30px; padding: 20px; background: #f0f9ff; border-radius: 8px;">
          <p style="margin: 0; color: #1e40af;">
            <strong>Next Steps:</strong> Respond to this inquiry within 4 hours.
          </p>
        </div>
      </div>
    `

    const customerEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #1a1a1a 0%, #374151 100%); color: white; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0; font-size: 28px;">Remote ProOps</h1>
          <p style="margin: 10px 0 0 0; opacity: 0.9;">Your Operations Partner</p>
        </div>
        
        <div style="padding: 30px; background: white; border-radius: 0 0 8px 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <h2 style="color: #1a1a1a; margin-top: 0;">Thank You for Contacting Us!</h2>
          
          <p style="color: #374151; line-height: 1.6;">
            Hi ${name},
          </p>
          
          <p style="color: #374151; line-height: 1.6;">
            Thank you for reaching out to Remote ProOps! We've received your message and will get back to you within 4 hours during business hours.
          </p>

          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Your Message</h3>
            <p style="margin: 5px 0;"><strong>Subject:</strong> ${subject}</p>
            <p style="margin: 5px 0; color: #6b7280;">${message}</p>
          </div>

          <p style="color: #374151; line-height: 1.6;">
            Our team is committed to providing you with the best possible support for your operations needs.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <p style="color: #6b7280; font-size: 14px;">
              Need immediate assistance? Try our live chat or book a consultation.
            </p>
          </div>
        </div>
      </div>
    `

    const businessEmail = await resend.emails.send({
      from: "Acme <onboarding@resend.dev>",
      to: ["afterhours5455@gmail.com"],
      subject: `Contact Form: ${subject} - from ${name}`,
      html: businessEmailHtml,
    })

    const customerEmail = await resend.emails.send({
      from: "Acme <onboarding@resend.dev>",
      to: [email],
      subject: "We've Received Your Message - Remote ProOps",
      html: customerEmailHtml,
    })

    console.log("[API] Business email sent:", businessEmail.data?.id)
    console.log("[API] Customer email sent:", customerEmail.data?.id)

    return NextResponse.json({
      success: true,
      message: "Contact form submitted successfully",
      businessEmailId: businessEmail.data?.id,
      customerEmailId: customerEmail.data?.id,
    })
  } catch (error) {
    console.error("[API] Contact form error:", error)
    return NextResponse.json({ success: false, error: "Failed to send message" }, { status: 500 })
  }
}
