# Email Setup Instructions

## Quick Setup with EmailJS (Recommended)

1. **Go to EmailJS.com**
   - Sign up for free account
   - Verify your email

2. **Create Email Service**
   - Add Gmail service
   - Connect your Gmail (abhisekpraharaj246@gmail.com)

3. **Create Email Template**
   - Template content:
   ```
   Subject: Website Feedback: {{subject}}
   
   New feedback received:
   
   Name: {{from_name}}
   Email: {{from_email}}
   Rating: {{rating}}
   Subject: {{subject}}
   
   Message:
   {{message}}
   ```

4. **Get Your IDs**
   - Service ID (e.g., service_8x7y9z1)
   - Template ID (e.g., template_abc123)
   - User ID (e.g., user_xyz789)

5. **Update Code**
   - Replace the IDs in `/src/app/feedback/page.tsx`:
   ```javascript
   await emailjs.send(
     'YOUR_SERVICE_ID',
     'YOUR_TEMPLATE_ID', 
     templateParams,
     'YOUR_USER_ID'
   );
   ```

## Alternative: Simple mailto (No setup required)

Replace the handleSubmit function with:
```javascript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  const subject = encodeURIComponent(`Website Feedback: ${formData.subject}`);
  const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nRating: ${rating}/5 stars\nMessage: ${formData.message}`);
  window.location.href = `mailto:abhisekpraharaj246@gmail.com?subject=${subject}&body=${body}`;
};
```