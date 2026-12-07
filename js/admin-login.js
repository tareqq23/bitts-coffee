import { apiFetch, supabase } from './supabaseClient.js';

window.supabaseLogin = async (options) => {
  return apiFetch('/api/login', options);
};

window.supabaseAuthCheck = async () => {
  const res = await apiFetch('/api/auth/check');
  return res.json();
};

const adminTarget = window.location.protocol === 'file:' ? 'admin.html' : '/admin';
if (localStorage.getItem('bitts_demo_session') === 'active') {
  window.location.replace(adminTarget);
} else {
  const existingSession = await supabase.auth.getSession();
  if (existingSession.data.session) window.location.replace(adminTarget);
}
