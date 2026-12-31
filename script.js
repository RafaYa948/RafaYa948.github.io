// Keep a complete text layout while optional photography is unavailable.
for (const image of document.querySelectorAll('.story-photo img')) {
  const section = image.closest('.chapter');
  const show = () => {
    if (!image.naturalWidth) return;
    section.classList.toggle('wide-photo', image.naturalWidth > image.naturalHeight);
    section.classList.add('with-photo');
  };
  if (image.complete) show();
  else image.addEventListener('load', show, {once:true});
}

// Local time, footer year and navigation border.
{
  const clock = document.getElementById('kl-time');
  const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', hour: 'numeric', minute: '2-digit', hour12: true });
  const tick = () => { clock.textContent = format.format(new Date()); };
  const nav = document.getElementById('nav');
  const updateNav = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  tick();
  setInterval(tick, 10000);
  document.getElementById('year').textContent = new Date().getFullYear();
  updateNav();
  addEventListener('scroll', updateNav, { passive: true });
}
