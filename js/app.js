/**
 * FlowDesk B2B Minimal Light Template Interactivity
 * - Interactive product view tabs
 * - Demo request form feedback
 */

document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('[data-tab-btn]');
  const views = document.querySelectorAll('[data-tab-view]');

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab-btn');

      tabs.forEach((t) => {
        t.classList.remove('bg-slate-900', 'text-white');
        t.classList.add('bg-white', 'text-slate-600', 'hover:text-slate-900');
      });
      btn.classList.add('bg-slate-900', 'text-white');
      btn.classList.remove('bg-white', 'text-slate-600', 'hover:text-slate-900');

      views.forEach((v) => {
        if (v.getAttribute('data-tab-view') === target) {
          v.classList.remove('hidden');
        } else {
          v.classList.add('hidden');
        }
      });
    });
  });

  const demoForm = document.getElementById('demo-form');
  const demoMsg = document.getElementById('demo-msg');
  if (demoForm && demoMsg) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = demoForm.querySelector('input[type="email"]');
      if (!input || !input.value.trim()) return;
      demoMsg.textContent = `Invite sent to ${input.value.trim()} (Demo mode — connect Formspree or Cal.com).`;
      demoMsg.className = 'mt-3 text-xs font-medium text-emerald-700';
      demoForm.reset();
    });
  }
});
