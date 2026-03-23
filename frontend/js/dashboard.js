/**
 * dashboard.js — Admin Dashboard Logic
 * 
 * Handles:
 * - Auth guard (redirect to index if not logged in)
 * - Loading projects from backend for editing
 * - Add / Edit / Delete projects via API
 * - View contact messages
 * 
 * This script runs only on dashboard.html.
 */

// ──────── Configuration ────────
// Must match the same URL used in app.js and contact.js
const DASH_API_URL = 'https://your-backend.vercel.app/api';

// ──────── Auth Guard ────────
/**
 * Checks if the user is logged in.
 * If not, redirects back to the home page.
 */
async function guardDashboard() {
  const user = await getCurrentUser(); // from auth.js
  if (!user) {
    window.location.href = '/';
    return null;
  }
  // Display user info
  const userInfo = document.getElementById('user-info');
  if (userInfo) {
    userInfo.textContent = `Logged in as ${user.email}`;
  }
  return user;
}

// ──────── Load Projects for Editing ────────
async function loadDashboardProjects() {
  const list = document.getElementById('project-list');
  if (!list) return;

  list.innerHTML = '<div class="spinner" style="margin:1rem auto;"></div>';

  try {
    const res = await fetch(`${DASH_API_URL}/projects`);
    if (!res.ok) throw new Error('Failed to load');
    const projects = await res.json();

    if (projects.length === 0) {
      list.innerHTML = '<p style="color:var(--text-muted);padding:.5rem;">No projects yet. Add one below!</p>';
      return;
    }

    list.innerHTML = projects.map(p => `
      <div class="dashboard-project-item" data-id="${p.id}">
        <div>
          <h4>${p.title}</h4>
          <p style="font-size:.82rem;color:var(--text-muted);">${p.tech_stack || ''}</p>
        </div>
        <div class="actions">
          <button class="btn btn-outline btn-sm" onclick="editProject(${p.id})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteProject(${p.id})">Delete</button>
        </div>
      </div>
    `).join('');
  } catch (err) {
    console.error('Error loading projects:', err);
    list.innerHTML = '<p style="color:var(--text-muted);padding:.5rem;">Could not load projects. Is the backend running?</p>';
  }
}

// ──────── Add Project ────────
async function addProject(e) {
  e.preventDefault();

  const title = document.getElementById('new-title').value.trim();
  const description = document.getElementById('new-description').value.trim();
  const techStack = document.getElementById('new-tech').value.trim();
  const link = document.getElementById('new-link').value.trim();

  if (!title || !description) {
    showToast('Title and description are required.', 'error');
    return;
  }

  const btn = e.target.querySelector('button[type="submit"]');
  btn.innerHTML = '<span class="spinner"></span> Adding...';
  btn.disabled = true;

  try {
    // Get the auth token for protected endpoints
    const { data: { session } } = await supabaseClient.auth.getSession();
    const token = session?.access_token || '';

    const res = await fetch(`${DASH_API_URL}/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ title, description, tech_stack: techStack, link })
    });

    if (!res.ok) throw new Error('Failed to add project');

    showToast('Project added successfully!', 'success');
    e.target.reset();
    loadDashboardProjects();
  } catch (err) {
    console.error('Add project error:', err);
    showToast('Failed to add project.', 'error');
  } finally {
    btn.innerHTML = 'Add Project';
    btn.disabled = false;
  }
}

// ──────── Edit Project ────────
/**
 * Opens inline editing for a project.
 * The project data is fetched, displayed in the add form, and the form
 * is temporarily converted to an "update" form.
 */
async function editProject(id) {
  try {
    const res = await fetch(`${DASH_API_URL}/projects`);
    if (!res.ok) throw new Error('Failed to fetch');
    const projects = await res.json();
    const project = projects.find(p => p.id === id);
    if (!project) throw new Error('Project not found');

    // Fill the form with existing data
    document.getElementById('new-title').value = project.title || '';
    document.getElementById('new-description').value = project.description || '';
    document.getElementById('new-tech').value = project.tech_stack || '';
    document.getElementById('new-link').value = project.link || '';

    // Change the form to "update" mode
    const form = document.getElementById('add-project-form');
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Update Project';

    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Replace submit handler temporarily
    form.onsubmit = async (e) => {
      e.preventDefault();
      btn.innerHTML = '<span class="spinner"></span> Updating...';
      btn.disabled = true;

      try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        const token = session?.access_token || '';

        const res = await fetch(`${DASH_API_URL}/projects/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            title: document.getElementById('new-title').value.trim(),
            description: document.getElementById('new-description').value.trim(),
            tech_stack: document.getElementById('new-tech').value.trim(),
            link: document.getElementById('new-link').value.trim()
          })
        });

        if (!res.ok) throw new Error('Update failed');

        showToast('Project updated!', 'success');
        form.reset();
        btn.textContent = 'Add Project';
        form.onsubmit = addProject; // Reset handler
        loadDashboardProjects();
      } catch (err) {
        console.error('Update error:', err);
        showToast('Failed to update project.', 'error');
      } finally {
        btn.innerHTML = 'Update Project';
        btn.disabled = false;
      }
    };
  } catch (err) {
    console.error('Edit project error:', err);
    showToast('Could not load project for editing.', 'error');
  }
}

// ──────── Delete Project ────────
async function deleteProject(id) {
  if (!confirm('Are you sure you want to delete this project?')) return;

  try {
    const { data: { session } } = await supabaseClient.auth.getSession();
    const token = session?.access_token || '';

    const res = await fetch(`${DASH_API_URL}/projects/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (!res.ok) throw new Error('Delete failed');

    showToast('Project deleted.', 'success');
    loadDashboardProjects();
  } catch (err) {
    console.error('Delete error:', err);
    showToast('Failed to delete project.', 'error');
  }
}

// ──────── Load Messages ────────
async function loadMessages() {
  const list = document.getElementById('messages-list');
  if (!list) return;

  list.innerHTML = '<div class="spinner" style="margin:1rem auto;"></div>';

  try {
    const { data: { session } } = await supabaseClient.auth.getSession();
    const token = session?.access_token || '';

    const res = await fetch(`${DASH_API_URL}/messages`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Failed to load messages');
    const messages = await res.json();

    if (messages.length === 0) {
      list.innerHTML = '<p style="color:var(--text-muted);padding:.5rem;">No messages yet.</p>';
      return;
    }

    list.innerHTML = messages.map(m => `
      <div class="message-item">
        <div class="meta"><strong>${m.name}</strong> &lt;${m.email}&gt;</div>
        <p>${m.message}</p>
      </div>
    `).join('');
  } catch (err) {
    console.error('Error loading messages:', err);
    list.innerHTML = '<p style="color:var(--text-muted);padding:.5rem;">Could not load messages.</p>';
  }
}

// ──────── Init Dashboard ────────
document.addEventListener('DOMContentLoaded', async () => {
  const user = await guardDashboard();
  if (!user) return;

  // Load data
  loadDashboardProjects();
  loadMessages();

  // Attach form handler
  const form = document.getElementById('add-project-form');
  if (form) form.onsubmit = addProject;
});
