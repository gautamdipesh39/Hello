// Update these three personal summary numbers whenever you want.
// They are intentionally displayed as a private memory summary, not chat content.
const moments = { calls: 14, videos: 127, loves: 15 };
document.addEventListener('DOMContentLoaded', () => {
  Object.entries(moments).forEach(([name, total]) => { document.getElementById(name).textContent = total; });
  const note = `Kritika, I know things have been difficult, and I’m sorry for the ways I hurt you. I keep returning to the beauty of how we began—the talks, the laughter, and the care we shared.\n\nI’m not asking you to forget anything or decide today. If there is room for it, I would be grateful for one chance to listen better, grow, and rebuild trust slowly. And if you need space, I will respect that too.\n\nWith love,\nDipesh`;
  const status = document.getElementById('copyStatus');
  document.getElementById('copyButton').addEventListener('click', async () => { try { await navigator.clipboard.writeText(note); status.textContent = 'Note copied.'; } catch { status.textContent = 'Select the note above to copy it.'; } });
  document.getElementById('shareButton').addEventListener('click', async () => { const shareData = { title: 'A small garden of us', text: 'A small note from my heart.', url: window.location.href }; try { if (navigator.share) await navigator.share(shareData); else { await navigator.clipboard.writeText(window.location.href); status.textContent = 'Link copied—ready to send.'; } } catch (error) { if (error.name !== 'AbortError') status.textContent = 'You can copy the link from your browser address bar.'; } });
});
