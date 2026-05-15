// Animate progress bar on load
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('progressFill').style.width = '68%';
    let current = 0;
    const target = 68;
    const step = () => {
      current = Math.min(current + 2, target);
      document.getElementById('progressPct').textContent = current + '%';
      if (current < target) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, 300);
});

// Toast
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

// Nav switching
function setNav(el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
  showToast('Navigating to ' + el.querySelector('.nav-label').textContent);
}

// Reply
function sendReply() {
  const input = document.getElementById('replyInput');
  const val = input.value.trim();
  if (!val) { showToast('Type a message first'); return; }
  showToast('Reply sent to Isabelle ✓');
  input.value = '';
}

// Auto-resize textarea
document.getElementById('replyInput').addEventListener('input', function() {
  this.style.height = 'auto';
  this.style.height = Math.min(this.scrollHeight, 100) + 'px';
});