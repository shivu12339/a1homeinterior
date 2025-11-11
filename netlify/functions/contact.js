// Netlify serverless function for contact form submission
// Sends email using SendGrid API

const sendgrid = require('@sendgrid/mail')

exports.handler = async (event) => {
  // Allow only POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    }
  }

  try {
    // Load environment variables
    const apiKey =
      process.env.SENDGRID_API_KEY || process.env.VITE_SENDGRID_API_KEY
    const toEmail =
      process.env.CONTACT_TO_EMAIL ||
      process.env.VITE_CONTACT_TO_EMAIL ||
      'a1homeinterior@gmail.com'

    if (!apiKey) {
      console.error('❌ SendGrid API key not configured')
      return {
        statusCode: 500,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Email service not configured' }),
      }
    }

    sendgrid.setApiKey(apiKey)

    // Parse JSON body
    const body = JSON.parse(event.body || '{}')
    const { name, phone, email, service, message } = body

    // Validate required fields
    if (!name || !phone) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Name and phone are required' }),
      }
    }

    // Prepare email for admin
    const emailContent = {
      to: toEmail,
      from: {
        email: toEmail,
        name: 'A1 Home Interior Website',
      },
      replyTo: email || toEmail,
      subject: `New Contact Form Submission - ${service || 'General Inquiry'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1e40af; border-bottom: 2px solid #f59e0b; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
            ${email ? `<p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>` : ''}
            ${service ? `<p><strong>Service Required:</strong> ${service}</p>` : ''}
          </div>
          ${
            message
              ? `<div style="margin: 20px 0;">
                  <h3 style="color: #374151;">Message:</h3>
                  <p style="background-color: #f9fafb; padding: 15px; border-left: 4px solid #1e40af; border-radius: 4px;">
                    ${message.replace(/\n/g, '<br>')}
                  </p>
                </div>`
              : ''
          }
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 12px;">
            <p>This email was sent from the A1 Home Interior contact form.</p>
            <p>Please respond to the customer within 24 hours.</p>
          </div>
        </div>
      `,
      text: `
New Contact Form Submission

Name: ${name}
Phone: ${phone}
${email ? `Email: ${email}` : ''}
${service ? `Service Required: ${service}` : ''}

${message ? `Message:\n${message}` : ''}

---
This email was sent from the A1 Home Interior contact form.
      `,
    }

    // Send main email
    await sendgrid.send(emailContent)

    // Optional: Confirmation email to the customer
    if (email) {
      try {
        await sendgrid.send({
          to: email,
          from: {
            email: toEmail,
            name: 'A1 Home Interior',
          },
          subject: 'Thank You for Contacting A1 Home Interior',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #1e40af;">Thank You for Contacting Us!</h2>
              <p>Dear ${name},</p>
              <p>Thank you for your interest in A1 Home Interior. We have received your inquiry and will get back to you within 24 hours.</p>
              <div style="background-color: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #1e40af; margin-top: 0;">Your Submission Details:</h3>
                <p><strong>Service Required:</strong> ${service || 'Not specified'}</p>
                ${message ? `<p><strong>Your Message:</strong><br>${message.replace(/\n/g, '<br>')}</p>` : ''}
              </div>
              <p>In the meantime, feel free to:</p>
              <ul>
                <li>Call us directly at <a href="tel:+919742341870" style="color: #1e40af;">+91 97423 41870</a></li>
                <li>WhatsApp us for instant response</li>
                <li>Visit our showroom (please call before visiting)</li>
              </ul>
              <p>Best regards,<br><strong>A1 Home Interior Team</strong></p>
              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 12px;">
                <p>
                  A1 Home Interior<br>
                  Building no 2 Ground Floor, Balaji Layout 1st Main<br>
                  Rayasandra, Naganathpura, Bangalore - 560100<br>
                  Phone: +91 97423 41870 | Email: a1homeinterior@gmail.com
                </p>
              </div>
            </div>
          `,
        })
      } catch (err) {
        console.error('⚠️ Failed to send confirmation email:', err)
      }
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: true,
        message:
          'Your message has been sent successfully. We will contact you soon.',
      }),
    }
  } catch (error) {
    console.error('❌ Contact form error:', error)
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error: 'Failed to send message. Please try again or contact us directly.',
        details:
          process.env.NODE_ENV === 'development' ? error.message : undefined,
      }),
    }
  }
}
