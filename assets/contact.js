// Copies the email address when the visitor presses the button.
{
  const copy = document.getElementById('copy');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copy.dataset.email); copy.textContent = copy.dataset.done; }
    catch { location.href = `mailto:${copy.dataset.email}`; }
  });
}
