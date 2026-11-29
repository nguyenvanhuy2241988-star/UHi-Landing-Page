(() => {
  const lang = new URLSearchParams(location.search).get('lang') || document.documentElement.lang || 'vi';
  if (!lang.startsWith('vi')) return;
  const key = 'uhi-shopping-popup-v1';
  const cooldown = 3 * 24 * 60 * 60 * 1000;
  try { if (Date.now() - Number(localStorage.getItem(key)) < cooldown) return; } catch {}
  let shown = false;
  let timer;
  function show() {
    if (shown || document.visibilityState !== 'visible' || document.querySelector('dialog[open], input:focus, textarea:focus, select:focus')) return;
    shown = true;
    clearTimeout(timer);
    window.removeEventListener('scroll', onScroll);
    const dialog = document.createElement('dialog');
    dialog.className = 'uhi-shopping-popup';
    dialog.setAttribute('aria-labelledby', 'uhi-shopping-title');
    dialog.innerHTML = `<button class="uhi-popup-close" type="button" aria-label="Đóng lời mời mua hàng">×</button>
      <div class="uhi-popup-hero"><img src="/assets/shopping-popup.webp" width="900" height="900" alt="Bộ ba kẹo KING UHi Soda, Cola và Đào cùng nhân vật KING" decoding="async"></div>
      <div class="uhi-popup-copy"><h2 id="uhi-shopping-title">THÈM CHUA?<br><span>CHỌN VỊ THÔI!</span></h2>
      <p>Soda, Cola hay Đào — bạn chọn vị nào?</p>
      <a class="uhi-popup-shop uhi-popup-shopee" href="https://shopee.vn/boyo.vn" target="_blank" rel="noopener noreferrer">Mua trên Shopee</a>
      <a class="uhi-popup-shop uhi-popup-tiktok" href="https://www.tiktok.com/@ly.lyhu" target="_blank" rel="noopener noreferrer">Mua trên TikTok Shop</a>
      <small>Xem giá và voucher tại gian hàng</small>
      <button class="uhi-popup-dismiss" type="button">Tiếp tục khám phá UHi</button></div>`;
    const previousFocus = document.activeElement;
    document.body.append(dialog);
    const oldOverflow = document.body.style.overflow;
    function close() { dialog.close(); }
    dialog.querySelector('.uhi-popup-close').addEventListener('click', close);
    dialog.querySelector('.uhi-popup-dismiss').addEventListener('click', close);
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
    });
    dialog.querySelectorAll('.uhi-popup-shop').forEach(link => link.addEventListener('click', close));
    dialog.addEventListener('close', () => {
      document.body.style.overflow = oldOverflow;
      try { localStorage.setItem(key, String(Date.now())); } catch {}
      dialog.remove();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    }, { once: true });
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    try { localStorage.setItem(key, String(Date.now())); } catch {}
    dialog.querySelector('.uhi-popup-close').focus({ preventScroll: true });
  }
  function onScroll() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    if (distance > 0 && scrollY / distance >= .5) show();
  }
  timer = setTimeout(show, 15000);
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', () => { if (!shown && document.visibilityState === 'visible') timer = setTimeout(show, 15000); });
})();
