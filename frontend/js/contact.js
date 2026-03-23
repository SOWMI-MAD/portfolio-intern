/**
 * contact.js — Contact Form Handler
 * 
 * Validates and submits the contact form data to the backend API.
 * Shows loading states and toast notifications.
 */

// ──────── Configuration ────────
// Replace with your Vercel backend URL after deployment
const API_BASE_URL = 'https://your-backend.vercel.app/api';

/**
 * Initialize the contact form.
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Gather form values
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    // ── Validation ──
    if (!name || !email || !message) {
      showToast('Please fill in all fields.', 'error');
      return;
    }

    // Simple email check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    // ── Submit ──
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
    submitBtn.disabled = true;

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });

      if (!response.ok) {
        throw new Error('Server error');
      }

      showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
      form.reset();
    } catch (err) {
      console.error('Contact form error:', err);
      showToast('Failed to send message. Please try again later.', 'error');
    } finally {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

document.addEventListener('DOMContentLoaded', initContactForm);
