/**
 * auth.js — Supabase Authentication
 * 
 * Handles Google OAuth login/logout using Supabase Auth.
 * 
 * SETUP:
 * 1. Replace SUPABASE_URL and SUPABASE_ANON_KEY with your Supabase project values.
 * 2. Enable Google Auth in your Supabase dashboard under Authentication > Providers.
 * 3. Set your Google OAuth credentials in Supabase.
 */

// ──────── Configuration ────────
// Replace these with your Supabase project credentials
const SUPABASE_URL = 'https://pbuqgpumvnvpwwxzxkpj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBidXFncHVtdm52cHd3eHp4a3BqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyNDc0NTksImV4cCI6MjA4OTgyMzQ1OX0.Iy3CuN8opg8ngMQ7T9mHoZ7jY6-XflRtDjmwAuMKq00'

// ──────── Initialize Supabase Client ────────
// The supabase-js library is loaded via CDN in the HTML
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/**
 * Sign in with Google OAuth.
 * Redirects the user to Google's consent screen.
 */
async function signInWithGoogle() {
  const { error } = await supabaseClient.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin + '/dashboard.html'
    }
  });
  if (error) {
    console.error('Login error:', error.message);
    showToast('Login failed. Please try again.', 'error');
  }
}

/**
 * Sign out the current user.
 */
async function signOut() {
  const { error } = await supabaseClient.auth.signOut();
  if (error) {
    console.error('Logout error:', error.message);
    showToast('Logout failed.', 'error');
  } else {
    showToast('Logged out successfully.', 'success');
    window.location.href = '/';
  }
}

/**
 * Get the currently logged-in user (or null).
 * @returns {Promise<object|null>}
 */
async function getCurrentUser() {
  const { data: { user } } = await supabaseClient.auth.getUser();
  return user;
}

/**
 * Listen for auth state changes and update the UI.
 * Shows/hides the login button and dashboard link.
 */
function initAuthListener() {
  const loginBtn = document.getElementById('login-btn');
  const dashboardLink = document.getElementById('dashboard-link');
  const logoutBtn = document.getElementById('logout-btn');

  // Listen for auth state changes
  supabaseClient.auth.onAuthStateChange((event, session) => {
    updateAuthUI(session?.user);
  });

  // Check initial state
  getCurrentUser().then(user => updateAuthUI(user));

  /**
   * Update UI elements based on whether user is logged in.
   * @param {object|null} user
   */
  function updateAuthUI(user) {
    if (user) {
      // User is logged in
      if (loginBtn) loginBtn.classList.add('hidden');
      if (dashboardLink) dashboardLink.classList.remove('hidden');
      if (logoutBtn) logoutBtn.classList.remove('hidden');
    } else {
      // User is logged out
      if (loginBtn) loginBtn.classList.remove('hidden');
      if (dashboardLink) dashboardLink.classList.add('hidden');
      if (logoutBtn) logoutBtn.classList.add('hidden');
    }
  }
}

// Initialize auth listener when the DOM is ready
document.addEventListener('DOMContentLoaded', initAuthListener);
