// โค้ดที่ใช้ร่วมกันระหว่างหน้าร้าน (index.html) และหน้าจัดการสินค้า (admin.html)
(function () {
  // ลายผ้าสำหรับสินค้าที่ยังไม่มีรูป
  const TILES = {
    mudmee: { w: 40, h: 40, svg: '<rect width="40" height="40" fill="#8a1c2b"/><path d="M20 4 32 20 20 36 8 20Z" fill="#c2413a"/><path d="M20 11 27 20 20 29 13 20Z" fill="#e2b35a"/><path d="M20 16 24 20 20 24 16 20Z" fill="#8a1c2b"/><rect width="40" height="2" fill="#5a0f1b"/>' },
    namlai: { w: 60, h: 30, svg: '<rect width="60" height="30" fill="#1f4f6e"/><path d="M0 15Q15 0 30 15T60 15" stroke="#7fc1d8" stroke-width="5" fill="none"/><path d="M0 24Q15 9 30 24T60 24" stroke="#e2b35a" stroke-width="2" fill="none"/><path d="M0 6Q15-9 30 6T60 6" stroke="#2f7aa0" stroke-width="3" fill="none"/>' },
    tako: { w: 16, h: 16, svg: '<rect width="16" height="16" fill="#5b2a6e"/><rect width="8" height="8" fill="#a8558a"/><rect x="8" y="8" width="8" height="8" fill="#a8558a"/><rect x="3" y="3" width="2" height="2" fill="#f0c7a0"/><rect x="11" y="11" width="2" height="2" fill="#f0c7a0"/>' },
    green: { w: 36, h: 36, svg: '<rect width="36" height="36" fill="#1f5c4a"/><path d="M18 2 34 18 18 34 2 18Z" fill="none" stroke="#d9c27a" stroke-width="2"/><circle cx="18" cy="18" r="4" fill="#d9c27a"/><circle r="3" fill="#3f8f6e"/><circle cx="36" r="3" fill="#3f8f6e"/><circle cy="36" r="3" fill="#3f8f6e"/><circle cx="36" cy="36" r="3" fill="#3f8f6e"/>' },
    gold: { w: 24, h: 24, svg: '<rect width="24" height="24" fill="#7a3a12"/><rect width="24" height="6" fill="#c9832e"/><rect y="12" width="24" height="3" fill="#f2d79b"/><path d="M0 18 6 22 12 18 18 22 24 18" stroke="#f2d79b" stroke-width="1.5" fill="none"/>' },
    pink: { w: 30, h: 30, svg: '<rect width="30" height="30" fill="#b03a5b"/><path d="M15 3 27 15 15 27 3 15Z" fill="#e57a95"/><path d="M15 9 21 15 15 21 9 15Z" fill="#fde2e8"/>' },
    indigo: { w: 28, h: 28, svg: '<rect width="28" height="28" fill="#23305e"/><path d="M0 14H28M14 0V28" stroke="#3f4f8a" stroke-width="6"/><circle cx="14" cy="14" r="3" fill="#e9e1cf"/>' }
  };
  const PATTERN_NAMES = { mudmee: 'มัดหมี่แดง', namlai: 'น้ำไหล', tako: '2 ตะกอ', green: 'เขียวทอง', gold: 'ทองลายขิด', pink: 'ชมพู', indigo: 'คราม' };

  function patternURI(name, scale) {
    const t = TILES[name] || TILES.mudmee;
    const s = scale || 2;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${t.w * s}" height="${t.h * s}" viewBox="0 0 ${t.w} ${t.h}">${t.svg}</svg>`;
    // ใช้เครื่องหมาย ' เพื่อให้ใส่ใน style="..." ได้โดยไม่พัง
    return "url('data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, '%27') + "')";
  }

  const STATUS = {
    available: { label: 'พร้อมส่ง', cls: 'ok' },
    reserve: { label: 'เปิดจอง', cls: 'wait' },
    sold: { label: 'ขายแล้ว', cls: 'sold' }
  };

  function price(n) {
    n = Number(n) || 0;
    return n > 0 ? '฿' + n.toLocaleString('th-TH') : 'สอบถามราคา';
  }

  function chatUrl(shop) {
    shop = shop || {};
    return shop.messengerUrl || shop.facebookUrl ||
      'https://www.facebook.com/search/top?q=' + encodeURIComponent(shop.name || 'บ้านผ้าไหมชนบท');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  window.Silk = { TILES, PATTERN_NAMES, patternURI, STATUS, price, chatUrl, esc };
})();
