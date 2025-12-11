// EmailJS Configuration
// 
// INSTRUCTIONS TO SET UP EMAILJS:
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add an email service (Gmail, Outlook, etc.) in the "Email Services" section
// 3. Create an email template in the "Email Templates" section
// 4. Get your Public Key from the "Account" section
// 5. Replace the placeholder values below with your actual credentials

export const emailConfig = {
    // Your EmailJS Service ID (from Email Services section)
    serviceId: 'service_yilgjxb',

    // Your EmailJS Template ID (from Email Templates section)
    templateId: 'template_sdukmpk',

    // Your EmailJS Public Key (from Account section)
    publicKey: 'xaRRqEfwUDc9VCWwH'
};

// EXAMPLE TEMPLATE VARIABLES:
// When creating your email template, use these variable names:
// - {{from_name}} - User's name
// - {{from_email}} - User's email
// - {{phone}} - User's phone number (optional)
// - {{message}} - User's message
//
// Example template:
// Subject: New Contact Form Submission from {{from_name}}
//
// Body:
// You have received a new message from your website contact form.
//
// Name: {{from_name}}
// Email: {{from_email}}
// Phone: {{phone}}
//
// Message:
// {{message}}
