/* ภาษา ไทย / English สำหรับหน้าร้าน
 * - เลือกภาษาเก็บไว้ในเครื่อง (localStorage silkLang) เปลี่ยนแล้วโหลดหน้าใหม่
 * - ข้อความหน้าเว็บแปลจากพจนานุกรม T (ข้อความไทยตรงตัว -> อังกฤษ) และรูปแบบ P (มีตัวเลข)
 * - ชื่อลายผ้า ชื่อสถานที่ ศัพท์เฉพาะ เขียนทับศัพท์ (อิงระบบราชบัณฑิตยสถาน อ่านง่าย) เช่น ลายจี่เพชร = Chi Phet
 * - ข้อมูลสินค้า (ชื่อ สี วัสดุ) แปลตอนโหลดด้วย __i18nP แต่ patName ยังเก็บภาษาไทยไว้ให้ระบบค้นหาลาย */
(function () {
  'use strict';
  let lang = 'th';
  try { lang = localStorage.getItem('silkLang') || ''; } catch (_) {}
  if (!lang) { const q = new URLSearchParams(location.search).get('lang'); lang = q === 'en' ? 'en' : 'th'; }
  { const q = new URLSearchParams(location.search).get('lang'); if (q === 'en' || q === 'th') { lang = q; try { localStorage.setItem('silkLang', q); } catch (_) {} } }
  window.SILK_LANG = lang;
  document.documentElement.lang = lang;
  window.__setLang = l => { try { localStorage.setItem('silkLang', l); } catch (_) {} const u = new URL(location.href); u.searchParams.delete('lang'); location.replace(u.pathname + u.search + location.hash); setTimeout(() => location.reload(), 50); };
  if (lang !== 'en') return;

  /* ---------- ทับศัพท์ ---------- */
  // หน่วยคำในชื่อลาย/สถานที่ เรียงยาวก่อนสั้น ตัดคำแบบยาวสุดก่อน
  const W = {
    'มัดหมี่ประยุกต์': 'Contemporary Mudmee', 'ลายหมี่ประยุกต์': 'Contemporary Mudmee', 'หมี่ประยุกต์': 'Contemporary Mudmee', 'มัดหมี่': 'Mudmee', 'ประยุกต์': 'Contemporary', 'โบราณ': 'Classic', 'ผสม': '&',
    'จี่เพชร': 'Chi Phet', 'พวงดอกไม้': 'Phuang Dok Mai', 'นพเก้า': 'Nopphakao', 'กงสาย': 'Kong Sai', 'ไข่เขรม': 'Khai Khem',
    'นาคเชิงเทียน': 'Nak Choeng Thian', 'เชิงเทียน': 'Choeng Thian', 'นาค': 'Nak', 'ขุมทรัพย์': 'Khum Sap', 'ขอเจ้าฟ้า': 'Kho Chao Fa',
    'จั๋ว': 'Chua', 'จั่ว': 'Chua', 'ลำน้ำพอง': 'Lam Nam Phong', 'หมีบักบก': 'Mi Bak Bok', 'หมี่บักบก': 'Mi Bak Bok', 'ปีกหงส์': 'Pik Hong',
    'หางปลาวาฬ': 'Hang Pla Wan', 'แคนแก่นคูน': 'Khaen Kaen Khun', 'แคนแก่นคูณ': 'Khaen Kaen Khun', 'ลูกแก้ว': 'Luk Kaeo', 'ดอกแก้ว': 'Dok Kaeo',
    'ข้าวหลามตัด': 'Khao Lam Tat', 'สร้อยดอกหมาก': 'Soi Dok Mak', 'หมี่ข้อ': 'Mi Kho', 'ดอกพิกุล': 'Dok Phikun', 'ฟองน้ำ': 'Fong Nam',
    'ขอนาค': 'Kho Nak', 'ขอ': 'Kho', 'โคม': 'Khom', 'ช่อ': 'Cho', 'เพชร': 'Phet', 'ดอกไม้': 'Dok Mai', 'ดอก': 'Dok', 'กระจับ': 'Krachap',
    'แมงมุม': 'Maeng Mum', 'ตะขอ': 'Ta Kho', 'คชสีห์': 'Khotchasi', 'นกยูง': 'Nok Yung', 'ช้าง': 'Chang', 'ม้า': 'Ma', 'หงส์': 'Hong',
    'บักจับ': 'Bak Chap', 'ใบไผ่': 'Bai Phai', 'ต้นสน': 'Ton Son', 'ปลา': 'Pla', 'กาบ': 'Kap', 'กาบบัว': 'Kap Bua', 'บัว': 'Bua',
    'ขิด': 'Khit', 'แพรวา': 'Phrae Wa', 'สายฝน': 'Sai Fon', 'ไข่มด': 'Khai Mot', 'เอื้อ': 'Uea', 'คูน': 'Khun', 'แคน': 'Khaen',
    'ชนบท': 'Chonnabot', 'ขอนแก่น': 'Khon Kaen', 'ศรีบุญเรือง': 'Si Bun Rueang', 'กุดเพียขอม': 'Kut Phia Khom', 'โนนพะยอม': 'Non Phayom',
    'ห้วยแก': 'Huai Kae', 'ประจันตะเสน': 'Prachantasen', 'บ้านแท่น': 'Ban Thaen', 'ปอแดง': 'Po Daeng', 'วังแสง': 'Wang Saeng', 'หัวฝาย': 'Hua Fai',
  };
  const WK = Object.keys(W).sort((a, b) => b.length - a.length);
  // ทับศัพท์ไทย->อังกฤษแบบกฎ (ใกล้ RTGS) ใช้เมื่อไม่มีในพจนานุกรม ผลแยกพยางค์ ขึ้นต้นตัวใหญ่
  function roman(s) {
    const INI = { 'ก':'k','ข':'kh','ฃ':'kh','ค':'kh','ฅ':'kh','ฆ':'kh','ง':'ng','จ':'ch','ฉ':'ch','ช':'ch','ซ':'s','ฌ':'ch','ญ':'y','ฎ':'d','ฏ':'t','ฐ':'th','ฑ':'th','ฒ':'th','ณ':'n','ด':'d','ต':'t','ถ':'th','ท':'th','ธ':'th','น':'n','บ':'b','ป':'p','ผ':'ph','ฝ':'f','พ':'ph','ฟ':'f','ภ':'ph','ม':'m','ย':'y','ร':'r','ล':'l','ว':'w','ศ':'s','ษ':'s','ส':'s','ห':'h','ฬ':'l','อ':'','ฮ':'h' };
    const FIN = { 'ก':'k','ข':'k','ค':'k','ฆ':'k','ง':'ng','จ':'t','ช':'t','ซ':'t','ฌ':'t','ญ':'n','ฎ':'t','ฏ':'t','ฐ':'t','ฑ':'t','ฒ':'t','ณ':'n','ด':'t','ต':'t','ถ':'t','ท':'t','ธ':'t','น':'n','บ':'p','ป':'p','พ':'p','ฟ':'p','ภ':'p','ม':'m','ย':'i','ร':'n','ล':'n','ว':'o','ศ':'t','ษ':'t','ส':'t','ฬ':'n' };
    const isC = c => c && INI[c] !== undefined;
    const PRE = 'เแโใไ', DEP = 'ัิีึืุู็', TONE = '่้๊๋';
    s = String(s || '').replace(/[่้๊๋]/g, '').replace(/[ก-ฮ]([ิุ])?์/g, '').replace(/ๆ/g, '');
    const out = []; let i = 0; const n = s.length;
    while (i < n) {
      const ch = s[i];
      if (!/[ก-๙]/.test(ch)) { if (/\S/.test(ch)) out.push(ch); i++; continue; }
      let pre = ''; if (PRE.includes(ch)) { pre = ch; i++; }
      if (!isC(s[i])) { i++; continue; }
      // พยัญชนะต้น (+ ห นำ / อย / ควบกล้ำ)
      let c1 = s[i], init = INI[c1]; i++;
      const vow = x => !!x && (DEP.includes(x) || 'าำะอ'.includes(x));
      if ((c1 === 'ห' && 'งญนมยรลว'.includes(s[i] || '') && (vow(s[i + 1]) || pre)) || (c1 === 'อ' && s[i] === 'ย')) { init = INI[s[i]]; i++; }
      else if (s[i] === 'ร' && 'สศซจ'.includes(c1) && (vow(s[i + 1]) || pre)) { i++; }
      else if ('รล'.includes(s[i] || '') && 'กขคปผพต'.includes(c1) && (vow(s[i + 1]) || (pre && s[i + 1]))) { init += INI[s[i]]; i++; }
      else if (s[i] === 'ร' && c1 === 'ท' && (vow(s[i + 1]) || pre)) { init = 's'; i++; }
      else if (s[i] === 'ว' && 'กขค'.includes(c1) && (s[i + 1] === 'า' || s[i + 1] === 'ั' || (pre && isC(s[i + 1])))) { init += 'w'; i++; }
      let v = '', fin = '';
      const take = x => { if (s[i] === x) { i++; return true; } return false; };
      if (pre === 'เ') {
        if (take('ี')) { take('ย'); v = 'ia'; }
        else if (take('ิ')) v = 'oe';
        else if (take('ื')) { take('อ'); v = 'uea'; }
        else if (s[i] === 'า') { i++; v = 'ao'; }
        else if (take('็')) v = 'e';
        else if (s[i] === 'อ' && !DEP.includes(s[i+1]||'')) { i++; v = 'oe'; }
        else if (take('ะ')) v = 'e';
        else v = 'e';
      } else if (pre === 'แ') { take('็'); v = 'ae'; take('ะ'); }
      else if (pre === 'โ') { v = 'o'; take('ะ'); }
      else if (pre) { v = 'ai'; }
      else {
        if (take('ั')) { if (s[i] === 'ว') { i++; v = 'ua'; } else v = 'a'; }
        else if (take('ิ') || take('ี')) v = 'i';
        else if (take('ึ')) v = 'ue';
        else if (take('ื')) { take('อ'); v = 'ue'; }
        else if (take('ุ') || take('ู')) v = 'u';
        else if (take('า')) v = 'a';
        else if (take('ำ')) v = 'am';
        else if (take('ะ')) v = 'a';
        else if (s[i] === 'ร' && s[i + 1] === 'ร') { i += 2; v = 'a'; if (!isC(s[i]) || DEP.includes(s[i+1]||'')) fin = 'n'; }
        else if (s[i] === 'อ' && (!s[i + 1] || !DEP.includes(s[i + 1]) && !'าะ'.includes(s[i+1]))) { i++; v = 'o'; }
        else if (s[i] === 'ว' && s[i + 1] === 'ร' && s[i + 2] === 'ร') { v = 'a'; }
        else if (s[i] === 'ว' && isC(s[i + 1]) && !DEP.includes(s[i + 2] || '') && !'าะ'.includes(s[i+2]||'')) { i++; v = 'ua'; }
      }
      // ตัวสะกด: พยัญชนะถัดไปที่ไม่ได้มีสระตามหลัง
      const nx = s[i], nn = s[i + 1] || '';
      const followedByVowel = nn && (DEP.includes(nn) || 'าำะ'.includes(nn) || (nn === 'อ' && !DEP.includes(s[i + 2] || '') && !'าะ'.includes(s[i + 2] || '')));
      if (!fin && isC(nx) && !followedByVowel && !(v && 'ao ai am'.includes(v) && v.length>1 && ['ao','ai','am'].includes(v))) {
        if (!(nx === 'อ') && !(v === 'a' && s[i] === 'ว' && s[i+1] === 'ร')) { fin = FIN[nx] ?? ''; i++; if (s[i] === 'ร' && !(s[i + 1] && (DEP.includes(s[i + 1]) || 'าำะอ'.includes(s[i + 1])))) i++; }
      }
      if (!v) v = fin ? 'o' : 'a';
      if (v === 'ae' || v === 'e' || v === 'o') {}
      out.push(init + v + fin);
    }
    return out.filter(Boolean).map(x => x[0].toUpperCase() + x.slice(1)).join(' ');
  }

  // ตัดคำด้วยพจนานุกรมก่อน ส่วนที่ไม่รู้จักใช้กฎทับศัพท์ (roman)
  function translit(s) {
    s = String(s || '').replace(/^ลาย\s*/, '').trim(); if (!s) return '';
    const M = window.__SILK_I18N || {}; if (M[s] || M['ลาย' + s]) return M[s] || M['ลาย' + s];
    const out = []; let i = 0, buf = '';
    const flush = () => { if (buf) { out.push(roman(buf)); buf = ''; } };
    while (i < s.length) {
      if (/\s/.test(s[i])) { flush(); i++; continue; }
      const k = WK.find(k => s.startsWith(k, i));
      if (k) { flush(); out.push(W[k]); i += k.length; } else { buf += s[i]; i++; }
    }
    flush();
    return out.filter(Boolean).join(' ').replace(/\s*&\s*/g, ' & ').replace(/\s+/g, ' ').trim();
  }
  // ชื่อลาย: ทับศัพท์ได้ครบ -> "Chi Phet" ; ไม่ได้ -> คงภาษาไทยไว้ (ดีกว่าเดามั่ว)
  const pat = s => translit(s) || String(s || '').replace(/^ลาย/, '');
  // ส่วนบรรยายไปไว้ท้ายชื่อ: Contemporary Nak -> Nak Contemporary
  window.__trPat = pat;

  const COLOR = {
    'ม่วงกะปิ': 'mauve', 'ม่วงแดง': 'plum red', 'ม่วงเข้ม': 'deep purple', 'ม่วงอ่อน': 'light purple', 'ม่วง': 'purple',
    'เขียวตอง': 'leaf green', 'เขียวมะกอก': 'olive green', 'เขียวขี้ม้า': 'army green', 'เขียวเข้ม': 'dark green', 'เขียวอ่อน': 'light green', 'เขียว': 'green',
    'ทองอ่อน': 'light gold', 'ทอง': 'gold', 'เทาอ่อน': 'light grey', 'เทาเข้ม': 'charcoal', 'เทา': 'grey', 'กรม': 'navy', 'กรมท่า': 'navy',
    'ดำ': 'black', 'ชา': 'tea brown', 'ฟ้า': 'sky blue', 'ฟ้าอ่อน': 'pale blue', 'น้ำเงิน': 'blue', 'แดงเลือดหมู': 'maroon', 'เลือดหมู': 'maroon', 'แดงเข้ม': 'dark red', 'แดง': 'red',
    'น้ำทะเล': 'sea blue', 'ฟ้าน้ำทะเล': 'sea blue', 'เขียวมรกต': 'emerald green', 'เขียวมิ้นท์': 'mint green', 'เขียวหัวเป็ด': 'duck green', 'แดงครั่ง': 'lac red', 'ครั่ง': 'lac red', 'ม่วงแดง': 'plum red', 'ชมพูเข้ม': 'magenta', 'โอล์ดโรสอ่อน': 'light old rose', 'เหลืองอ่อน': 'pale yellow', 'ส้มอ่อน': 'light orange', 'เม็ดมะขาม': 'tamarind red', 'ชมพูอ่อน': 'light pink', 'ชมพู': 'pink', 'บานเย็น': 'magenta', 'ส้ม': 'orange', 'เหลือง': 'yellow', 'ขาว': 'white', 'ครีม': 'cream',
    'น้ำตาลเข้ม': 'dark brown', 'น้ำตาล': 'brown', 'เงิน': 'silver', 'ทองเหลือง': 'brass', 'โอรส': 'salmon pink', 'มะปราง': 'peach', 'เหลืองทอง': 'golden yellow',
    'โอล์ดโรส': 'old rose', 'โอลด์โรส': 'old rose', 'เบจ': 'beige', 'เบจ์': 'beige', 'นู้ด': 'nude', 'พีช': 'peach', 'มิ้นท์': 'mint', 'มิ้น': 'mint', 'ลาเวนเดอร์': 'lavender', 'ไวน์': 'wine', 'มัสตาร์ด': 'mustard', 'เทอร์ควอยซ์': 'turquoise', 'ม่วงลาเวนเดอร์': 'lavender', 'กากี': 'khaki', 'คาราเมล': 'caramel', 'ช็อกโกแลต': 'chocolate', 'ทับทิม': 'ruby red', 'ชมพูกะปิ': 'dusty pink', 'แสด': 'vermilion', 'ครามเข้ม': 'dark indigo', 'คราม': 'indigo',
  };
  const CMOD = { 'เข้ม': 'dark', 'อ่อน': 'light', 'สด': 'bright', 'ตุ่น': 'muted', 'หม่น': 'muted', 'อม': '', 'ผสม': '', 'ปน': '', 'กับ': '' };
  const CK = Object.keys(COLOR).concat(Object.keys(CMOD)).sort((a, b) => b.length - a.length);
  const color = c => { c = String(c || '').replace(/^สี/, '').replace(/\s+/g, '').trim(); if (!c) return ''; const M = window.__SILK_I18N || {}; if (M[c]) return M[c]; if (COLOR[c]) return COLOR[c];
    const cols = [], mods = []; let i = 0, buf = '';
    const flush = () => { if (buf) { cols.push(roman(buf).toLowerCase()); buf = ''; } };
    while (i < c.length) { const k = CK.find(k => c.startsWith(k, i)); if (k) { flush(); if (k in CMOD) { if (CMOD[k]) mods.push(CMOD[k]); } else cols.push(COLOR[k]); i += k.length; } else buf += c[i++]; }
    flush(); return (mods.length ? mods.join(' ') + ' ' : '') + cols.join('-'); };
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  // คำในรายละเอียดสินค้า
  const TERMS = [
    [/มัดหมี่\s*(\d+)\s*ตะกอ/g, (m, n) => `${n}-heddle Mudmee (${n} takor)`], [/(\d+)\s*ตะกอ/g, (m, n) => `${n}-heddle (${n} takor)`],
    [/ไหมจุล/g, 'Mai Chun silk'], [/ไหมน้อย/g, 'Mai Noi (fine) silk'], [/ไหมลืบ/g, 'Mai Luep silk'], [/ไหมไทย/g, 'Thai silk'], [/ไหมแท้/g, 'genuine silk'],
    [/สีเคมี/g, 'chemical dyes'], [/สีธรรมชาติ/g, 'natural dyes'], [/ย้อมสีธรรมชาติ/g, 'natural dyes'], [/ทอมือ/g, 'handwoven'],
    [/เหมาะสำหรับ/g, 'Good for:'], [/ตัดชุด/g, 'tailoring,'], [/ออกงาน/g, 'formal events,'], [/งานแต่ง/g, 'weddings,'], [/ใส่ทำงาน/g, 'office wear,'], [/ของฝาก/g, 'gifts,'], [/ทำบุญ/g, 'merit-making,'],
    [/มัดหมี่/g, 'Mudmee'], [/ขิด/g, 'Khit'], [/ผ้าไหม/g, 'silk'],
  ];
  const terms = s => { let t = String(s || ''); for (const [re, r] of TERMS) t = t.replace(re, r); return t.replace(/,(\s*)(\n|$)/g, '$2').replace(/,\s*$/, '').replace(/[ \t]+/g, ' ').trim(); };
  const hasThai = s => /[฀-๿]/.test(s);
  const UNIT = { 'ผืน': 'piece', 'ตัว': 'piece', 'ใบ': 'piece', 'ชิ้น': 'piece' };
  const CAT = { 'ผ้าไหม': 'Silk', 'เสื้อผ้า': 'Silk Clothing', 'กระเป๋า': 'Silk Bag', 'ของที่ระลึก': 'Souvenir' };
  const baht = n => '฿' + Number(n || 0).toLocaleString('en-US');

  // ข้อมูลสินค้าจากคลัง -> ภาษาอังกฤษ
  let asked = false;
  window.__i18nAsk = function (items) { if (asked) return; const M = window.__SILK_I18N || {};
    const miss = (items || []).some(i => (i.pattern && !M[String(i.pattern).trim()]) || (i.color_main && !M[String(i.color_main).trim()]));
    if (!miss) return; asked = true;
    try { fetch('https://hokoxlnjplkaxufsutsl.supabase.co/functions/v1/silk-i18n', { method: 'POST', headers: { 'content-type': 'application/json', apikey: 'sb_publishable_QpJ4XNEF2CZii9cbcTShdg_ZQiMosLl' }, body: '{}', keepalive: true }).catch(() => {}); } catch (_) {} };
  window.__i18nP = function (p, i) {
    i = i || {};
    const q = Number(p.qty) || 1, cat = p.category || 'ผ้าไหม', fab = cat === 'ผ้าไหม', mud = /มัดหมี่/.test(i.tech || p.material || p.name || '');
    const pn = p.patName ? pat(p.patName) : '';
    let head = fab ? (pn ? (/Mudmee/.test(pn) ? pn + ' Silk' : pn + (mud ? ' Mudmee Silk' : ' Silk')) : (mud ? 'Mudmee Silk' : /ทอมือ/.test(p.name) ? 'Handwoven Silk' : 'Thai Silk'))
      : (pn ? pn + ' ' : '') + (CAT[cat] || 'Silk Item');
    const col = color(p.color);
    p.name_th = p.name;
    p.name = head + (col ? ', ' + col : '') + (q > 1 ? ` (${q} pieces)` : '');
    const parts = (i.silk || i.tech || i.dye) ? [i.silk, i.tech, i.dye].filter(x => x && x !== 'ไม่ระบุ').map(terms) : [terms(p.material)]; const mat = parts.filter(x => x && !hasThai(x)).map(cap).join(' · '); p.material = mat;
    const det = terms(p.details); p.details = det.split('\n').filter(l => l && !hasThai(l)).map(cap).join('\n');
    p.short = (q > 1 ? `${baht(i.price || p.was || p.price)} per piece, ${q} pieces — buy one or the set. ` : '') + (p.material || (fab ? 'Handwoven Thai silk' : 'Genuine silk'));
    p.unit_en = UNIT[p.unit] || 'piece';
    p.color_en = col; p.subtype = hasThai(p.subtype) ? '' : p.subtype; p.detail = hasThai(p.detail) ? '' : p.detail; p.size = trSize(p.size);
    if (p.saleName && hasThai(p.saleName)) p.saleName = 'Sale';
    return p;
  };

  /* ---------- ข้อความหน้าเว็บ ---------- */
  const T = {
    'บ้านผ้าไหมชนบท': 'Baan Pha Mai Chonnabot', 'สินค้าทั้งหมด': 'Shop all', 'เรื่องของเรา': 'Our story', 'ประวัติผ้าไหม': 'History', 'ประวัติผ้าไหมชนบท': 'History', 'วิธีซื้อ': 'How to buy',
    'ที่ตั้งร้าน': 'Visit', 'ค้นหาลายผ้า': 'Pattern finder', 'ใหม่': 'New', 'คำถาม': 'FAQ', 'ติดต่อร้าน': 'Contact', 'บ้านผ้าไหม': 'Baan Pha Mai', 'ชนบท': 'Chonnabot',
    'ผ้าไหมแท้ทอมือ 100% สืบสานภูมิปัญญาท้องถิ่น': '100% genuine handwoven silk, carrying on a local craft', 'อำเภอชนบท จังหวัดขอนแก่น': 'Chonnabot District, Khon Kaen, Thailand',
    'ชมสินค้าทั้งหมด': 'Browse the shop', 'ค้นหาลายผ้าจากรูป': 'Find a pattern from a photo', 'ผู้ติดตาม': 'Followers on', 'ขายออนไลน์': 'Selling online', 'ตั้งแต่ปี': ' since',
    'สินค้ามาใหม่': 'New arrivals', 'ผ้าไหมทอมือที่เพิ่งเข้าร้าน': 'Handwoven silk, just in', '← หน้าหลัก': '← Home', 'สินค้าในร้าน': 'In the shop',
    'ผ้าทอมือส่วนใหญ่มีเพียงผืนเดียว สอบถามหรือสั่งซื้อได้ผ่าน Messenger': 'Most handwoven pieces are one of a kind. Ask or order through Messenger.',
    'ทั้งหมด': 'All', 'ผ้าไหม': 'Silk', 'เสื้อผ้า': 'Clothing', 'กระเป๋า': 'Bags', 'ของที่ระลึก': 'Souvenirs', 'ทุกหมวด': 'All categories', 'ลงล่าสุด': 'Newest',
    'ราคาต่ำไปสูง': 'Price: low to high', 'ราคาสูงไปต่ำ': 'Price: high to low', 'ยังไม่มีสินค้าในหมวดนี้ กรุณาเลือกหมวดอื่นหรือติดต่อร้าน': 'Nothing in this category yet. Try another one or contact us.',
    'ดูสินค้าทั้งหมด': 'See all products', 'ถ่ายรูปผ้าที่ชอบ แล้วดูว่าเป็นลายอะไร พร้อมผืนในร้านที่คล้ายกัน': 'Snap a fabric you like to see which pattern it is, plus similar pieces in our shop.',
    'แตะเพื่อเลือกรูปผ้า': 'Tap to choose a photo', 'หรือลากรูปมาวางตรงนี้': 'or drop an image here', 'ถ่ายรูป': 'Take photo', 'เลือกรูปในเครื่อง': 'Choose photo',
    'ถ่ายให้เห็นลายเต็มกรอบ ในที่แสงสว่าง รูปจะไม่ถูกอัปโหลด': 'Fill the frame with the pattern in good light. Your photo never leaves your device.',
    'ผ้าไหมทอมือแท้': 'Genuine handwoven silk', 'รับตรงจากมือช่างทอชนบท': 'straight from Chonnabot weavers',
    'บ้านผ้าไหมชนบทรับผ้าไหมทอมือโดยตรงจากช่างทอในอำเภอชนบทและอำเภอใกล้เคียงกว่า 60 ราย รวมถึงกลุ่มวิสาหกิจชุมชนทอผ้า ทุกผืนติดป้ายรหัสและราคา และนำเสนอผ่านคลิปและไลฟ์ก่อนจำหน่าย': 'We buy handwoven silk directly from more than 60 weavers in Chonnabot and nearby districts, including community weaving enterprises. Every piece is tagged with a code and price, and shown in our clips and live streams before it is sold.',
    'ขั้นตอนการผลิตผ้าไหม': 'How the silk is made', 'ตั้งแต่เส้นไหมจนถึงมือลูกค้า': 'from thread to your hands', 'ที่บ้านช่างทอ ผืนหนึ่งทอหลายวัน': "At the weaver's home, one piece takes days", 'ที่ร้าน': 'at our shop',
    'เตรียมเส้นไหม': 'Prepare the silk', 'รับเส้นไหม แล้วสาวให้พร้อม': 'Reel the thread ready for use', 'มัดหมี่': 'Tie the pattern', 'มัดเชือกตรงที่ไม่ให้สีติด': 'Tie off areas the dye must not reach',
    'ย้อมสี': 'Dye', 'มัดและย้อมซ้ำทีละสี': 'Tie and dye again, one colour at a time', 'ทอบนกี่': 'Weave on the loom', 'ปั่นหลอด แล้วทอทีละเส้น': 'Wind bobbins, then weave thread by thread',
    'ร้านคัดผ้า': 'Quality check', 'ตรวจทุกผืน ติดป้ายรหัสและราคา': 'Every piece checked, coded and priced', 'ส่งถึงบ้าน': 'Delivered to you', 'แพ็กส่งทั่วประเทศ': 'Packed and shipped nationwide',
    'ผ้าไหมมัดหมี่ชนบท': 'Chonnabot Mudmee Silk', 'มรดกภูมิปัญญาการทอผ้าของอำเภอชนบท': "Chonnabot's weaving heritage", 'อำเภอชนบทอยู่ทางใต้ของจังหวัดขอนแก่น': 'Chonnabot lies in the south of Khon Kaen province.',
    'ชาวบ้านทอผ้าไหมสืบต่อกันมากว่า 200 ปี': 'Villagers have woven silk here for more than 200 years,',
    'ความรู้ส่งต่อจากรุ่นปู่ย่าตายาย ตั้งแต่ปลูกหม่อน เลี้ยงไหม สาวเส้น ย้อมสี มัดลาย ไปจนถึงทอด้วยมือ': 'passing the craft down the generations: growing mulberry, raising silkworms, reeling, dyeing, tying patterns and weaving by hand.',
    'หลักฐานสำคัญคือ': 'A key piece of evidence is', 'ผ้ามัดหมี่ที่เจ้าเมืองคนแรกมอบไว้': 'a Mudmee cloth left by the first town governor.',
    'ลูกหลานเก็บรักษาต่อกันมา และช่างทอรุ่นหลังใช้ผืนนั้นเป็นต้นแบบลาย ทุกวันนี้ผ้าไหมมัดหมี่ยังเป็นงานหลักของหลายหมู่บ้านในชนบท ทอกันใต้ถุนบ้าน ระหว่างรอฤดูทำนา': 'His descendants kept it, and later weavers used it as a pattern model. Today Mudmee silk is still the main work of many Chonnabot villages, woven under the stilt houses between rice seasons.',
    'ปี': 'years', 'ที่คนชนบททอผ้าไหม ทำเองในหมู่บ้านตั้งแต่ปลูกหม่อนจนทอเป็นผืน': 'of silk weaving in Chonnabot, made in the village from mulberry to finished cloth',
    'ปลูกหม่อน': 'Mulberry', 'เลี้ยงไหม': 'Silkworms', 'สาวไหม': 'Reeling', 'มัดย้อม': 'Tie-dye', 'ทอมือ': 'Hand weaving',
    'ราว 200 ปีก่อน': 'About 200 years ago', 'ตั้งเมือง เริ่มทอผ้า': 'The town is founded, weaving begins', 'ผ้ามัดหมี่จากเจ้าเมืองคนแรก กลายเป็นต้นแบบลายของช่างทอชนบท': "The first governor's Mudmee cloth becomes the model for Chonnabot patterns.",
    'ชุดไทยพระราชนิยม': 'Royal Thai dress', 'สมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง ทรงริเริ่มชุดไทยพระราชนิยม ทำให้ผ้าไหมไทยเป็นที่รู้จักและสร้างอาชีพให้ช่างทอ': 'Her Majesty Queen Sirikit The Queen Mother introduced the royal Thai dress styles, bringing Thai silk to the world and livelihoods to weavers.',
    'ขอขึ้นทะเบียน GI': 'GI registration', 'จังหวัดขอนแก่นยื่นขอขึ้นทะเบียน “ผ้าไหมมัดหมี่ชนบท” เป็นสิ่งบ่งชี้ทางภูมิศาสตร์ ประกาศโฆษณาในปี 2553': 'Khon Kaen applied to register "Chonnabot Mudmee Silk" as a Geographical Indication, published in 2010.',
    'เมืองหัตถกรรมโลก': 'World Craft City', '4 ธ.ค. 2561 สภาหัตถกรรมโลกยกขอนแก่นเป็นเมืองหัตถกรรมโลกแห่งผ้ามัดหมี่ แห่งแรกในเอเชีย': 'On 4 Dec 2018 the World Crafts Council named Khon Kaen a World Craft City for Mudmee, the first in Asia.',
    'มัดหมี่ คือการวาดลายก่อนทอ': 'Mudmee: drawing the pattern before weaving',
    'ช่างจะมัดเชือกรัดเส้นไหมพุ่งไว้เป็นช่วง ๆ ก่อนย้อม ตรงที่มัดสีจะเข้าไม่ถึง พอแกะออกจึงเกิดลาย อยากได้กี่สีก็มัดและย้อมซ้ำกี่รอบ ต้องคำนวณตำแหน่งให้แม่นตั้งแต่ก่อนทอ เพราะลายทั้งผืนเกิดจากเส้นไหมที่เรียงกันตรงนี้': 'Weavers bind sections of the weft threads before dyeing. The dye cannot reach the tied parts, so the pattern appears once the ties come off. Each extra colour means another round of tying and dyeing, and every position must be planned before weaving, because the whole pattern comes from how these threads line up.',
    '1. มัด': '1. Tie', 'รัดเชือกบนลำหมี่ตรงจุดที่จะเก็บสีเดิมไว้': 'Bind the thread bundle where the colour should stay', '2. ย้อม': '2. Dye', 'จุ่มลงหม้อสี ส่วนที่ไม่ได้มัดจะกินสี': 'Dip into the dye pot; untied parts take the colour',
    '3. แกะ': '3. Untie', 'แกะเชือกออก เห็นช่วงสีสลับบนเส้นไหม': 'Remove the ties to reveal alternating colours', '4. ทอ': '4. Weave', 'พุ่งเส้นไหมทีละเส้นตามลำดับ ลายจึงต่อกันเป็นผืน': 'Pass each thread in order and the pattern joins into cloth',
    'ผ้าไหมมัดหมี่ชนบท (GI) มาจากไหน': 'Where Chonnabot Mudmee Silk (GI) comes from', 'ต้องทอในอำเภอชนบทด้วยวิธีมัดย้อม และเส้นพุ่งต้องเป็นไหมพันธุ์ไทยที่ผลิตในขอนแก่น พื้นที่ครอบคลุมตำบลเหล่านี้': 'It must be tie-dyed and woven in Chonnabot District, with a weft of Thai-breed silk produced in Khon Kaen. The area covers these subdistricts:',
    'ลายที่คนรู้จัก เช่น ลายฟองน้ำ ของกลุ่มทอผ้าบ้านหัวฝาย ต.ปอแดง และลายแคนแก่นคูน ลายประจำจังหวัดขอนแก่น': 'Well-known patterns include Fong Nam from the Ban Hua Fai weaving group in Po Daeng, and Khaen Kaen Khun, the signature pattern of Khon Kaen.',
    'ขนาดผ้าตามมาตรฐาน GI': 'GI standard sizes', 'ขนาดขั้นต่ำของผ้าแต่ละแบบ (ภาพย่อตามสัดส่วนความยาว)': 'Minimum size of each type (bars drawn to scale by length)',
    'ผ้าหน้านาง / ผ้าชุด': 'Dress-length fabric', 'ผ้าซิ่น': 'Sinh (tube skirt)', 'ผ้าคลุมไหล่': 'Shawl', 'ผ้าสไบ / ผ้าพันคอ': 'Sabai / scarf',
    'วิธีสั่งซื้อ': 'How to order', 'สั่งซื้อผ่าน Facebook Messenger': 'Order through Facebook Messenger', 'สั่งซื้อและจ่ายเงินในเว็บไซต์': 'Order and pay on the website',
    'สั่งทาง Messenger': 'Via Messenger', 'สั่งซื้อในเว็บ จ่ายด้วย QR': 'On the web, pay by QR', 'ไม่ต้องสมัครสมาชิก': 'No sign-up needed', 'เลือกหลายชิ้นในตะกร้าเดียว': 'Many pieces in one cart', 'ใช้ Messenger ที่มีอยู่แล้ว': 'Use the Messenger you already have',
    'เลือกสินค้าใส่ตะกร้า': 'Add pieces to your cart', 'ดูรูป สี ลาย และราคา กดปุ่มรูปถุงเพื่อเลือกได้หลายชิ้น สินค้าที่มีหลายผืนเลือกจำนวนได้ในตะกร้า': 'Check photos, colours, patterns and prices. Tap the bag button to pick several; choose quantities for sets in the cart.',
    'ส่งรายการทาง Messenger': 'Send the list on Messenger', 'เปิดตะกร้าแล้วกด “ส่งรายการให้ร้าน” ระบบเตรียมรหัส จำนวน และยอดรวมไว้ให้ เพียงกดส่ง ซื้อชิ้นเดียวกดสั่งซื้อจากหน้าสินค้าได้ทันที': 'Open the cart and tap "Send list to shop". Codes, quantities and the total are filled in for you; just press send. For a single piece, order straight from its page.',
    'ร้านยืนยันสินค้าและยอดชำระ': 'We confirm items and total', 'ทางร้านตรวจสอบสินค้าจริงทุกชิ้น แจ้งยอดรวมพร้อมค่าจัดส่ง และเลขบัญชีผ่านแชทของเพจ': 'We check every piece, then send the total with shipping and our bank details in the page chat.',
    'ชำระเงินและรับสินค้า': 'Pay and receive', 'ชำระเงินและส่งหลักฐานการโอน ทางร้านจัดส่งทั่วประเทศพร้อมแจ้งเลขพัสดุ': 'Pay and send the transfer slip. We ship nationwide and share the tracking number.',
    'รายการสั่งซื้อ 2 รายการ': 'Order: 2 items', 'สวัสดีค่ะ สนใจสั่งซื้อ 2 รายการ': "Hi, I'd like to order 2 items", '1) A-006 ผ้าไหมมัดหมี่ × 1 ฿3,490': '1) A-006 Mudmee silk × 1 ฿3,490', '2) A-012 เสื้อผ้าไหม × 1 ฿1,290': '2) A-012 Silk shirt × 1 ฿1,290',
    'รวม ฿4,780 (ยังไม่รวมค่าส่ง)': 'Total ฿4,780 (excl. shipping)', 'มีครบทั้ง 2 รายการค่ะ ยอดรวมค่าส่ง...': 'Both are available. With shipping that comes to...', 'ระบบเตรียมรายการและยอดรวมไว้ให้ เพียงกดส่ง': 'The list and total are ready. Just press send.',
    'จ่ายด้วย QR พร้อมเพย์ ทุกธนาคาร': 'Pay by PromptPay QR, any Thai bank', 'ติดตามสถานะออเดอร์ได้เอง': 'Track your order yourself', 'กด "ซื้อเลย" หรือใส่ตะกร้า': 'Tap "Buy now" or add to cart',
    'ซื้อผืนเดียวกด "ซื้อเลย" ที่หน้าสินค้า ซื้อหลายชิ้นใส่ตะกร้าแล้วกด "สั่งซื้อและจ่ายด้วย QR พร้อมเพย์"': 'For one piece tap "Buy now" on its page. For several, add them to the cart and tap "Order and pay with PromptPay QR".',
    'กรอกที่อยู่จัดส่ง': 'Enter your address', 'ชื่อ เบอร์มือถือ และที่อยู่ ใส่รหัสไปรษณีย์แล้วเลือกตำบลได้เลย ระบบจองสินค้าไว้ให้ระหว่างชำระเงิน': 'Name, mobile and address. Enter the postcode and pick your subdistrict. Your items are held while you pay.',
    'สแกน QR แล้วแนบสลิป': 'Scan the QR, attach the slip', 'สแกนด้วยแอปธนาคารไหนก็ได้ ยอดเงินขึ้นให้อัตโนมัติ โอนแล้วแนบสลิปในหน้าเดิม': 'Scan with any Thai banking app; the amount fills in automatically. Attach the slip on the same page.',
    'รอรับของ': 'Receive your order', 'ร้านตรวจยอด แพ็ก และส่งทั่วประเทศ เลขพัสดุขึ้นในลิงก์ติดตามออเดอร์': 'We verify the payment, pack and ship. The tracking number appears on your order link.',
    'ชำระเงิน': 'Payment', 'ออเดอร์ W2612070A1': 'Order W2612070A1', 'จองสินค้าไว้ให้อีก 14:52 นาที': 'Items held for 14:52 min', 'แนบสลิปโอนเงิน': 'Attach transfer slip', 'สแกนจ่ายได้ทันที ยอดเงินตรงกับออเดอร์': 'Scan to pay instantly, amount matches the order',
    'แวะมาดูผ้า': 'Come see the silk', 'ที่บ้าน': ' at our home', 'หมู่': 'Moo', 'ถนนประจันตะเสน': 'Prachantasen Rd.', 'ตำบลศรีบุญเรือง': 'Si Bun Rueang', 'อำเภอชนบท': 'Chonnabot', 'จังหวัดขอนแก่น': 'Khon Kaen',
    'ร้านเปิดทุกวัน': 'Open every day.', 'ชมการทอผ้า': 'Watch the weaving', 'และเลือกผ้าจริงได้ที่ร้าน': ' and choose real pieces in person.', 'แนะนำให้นัดล่วงหน้า': 'Please book ahead', 'ทาง Messenger': ' on Messenger.',
    'นำทางด้วย Google Maps': 'Directions in Google Maps', 'นัดหมายเข้าชม': 'Book a visit', 'ผลงานจากร้าน': 'Our work', 'ชุดที่ร้านตัดเย็บจากผ้าไหมทอมือชนบท สั่งตัดตามแบบได้': 'Outfits we tailor from Chonnabot handwoven silk. Custom orders welcome.', 'รีวิวจากลูกค้า': 'Customer reviews', 'เขียนรีวิว': 'Write a review',
    'ยังไม่มีรีวิวบนเว็บ ซื้อผ้าจากร้านแล้วเป็นยังไง เล่าให้คนอื่นฟังได้เลย': 'No reviews on the site yet. Bought from us? Tell others how it went.',
    'ชื่อที่แสดง': 'Display name', 'เล่าให้ฟังหน่อย': 'Your review', 'รหัสสินค้าที่ซื้อ (ถ้าจำได้)': 'Product code (if you remember)', 'ส่งรีวิว': 'Submit review', 'รีวิวจะขึ้นหน้าเว็บหลังร้านตรวจแล้ว': 'Reviews appear after we check them.',
    'คำถามที่พบบ่อย': 'Frequently asked questions', 'สั่งซื้อยังไง ค่าส่งเท่าไหร่': 'How do I order? How much is shipping?',
    'กดปุ่มรูปถุงที่ผ้าที่ชอบ (เลือกได้หลายผืน) แล้วกดส่งรายการให้ร้านทาง Messenger หรือพิมพ์รหัสสินค้า เช่น A-006 ในแชทก็ได้ ร้านจะเช็กว่ายังมีของ แล้วแจ้งยอดรวม ค่าส่ง และวิธีชำระเงินในแชท ส่งได้ทั่วประเทศ ถ้าสินค้ากำลังลดราคา จะได้ราคาลดตามช่วงเวลาที่แสดง': 'Tap the bag button on pieces you like (as many as you want) and send the list to us on Messenger, or just type a code such as A-006 in the chat. We confirm availability, then send the total, shipping and payment details. We ship across Thailand. Sale prices apply during the period shown.',
    'เป็นผ้าไหมแท้ไหม': 'Is it genuine silk?', 'ทุกชิ้นในร้านเป็นไหมแท้ ทอมือโดยชาวบ้านอำเภอชนบท จังหวัดขอนแก่น': 'Every piece is genuine silk, handwoven by villagers in Chonnabot, Khon Kaen.',
    'จองผ้าหรือสั่งตัดชุดได้ไหม': 'Can I pre-order or have a dress made?', 'ได้ทั้งสองอย่าง ผืนที่ขึ้นว่า “เปิดจอง” คือผ้าที่กำลังทอ ทักจองได้เลย ทอเสร็จร้านจะแจ้งและส่งให้ ส่วนการตัดชุด เลือกผ้าแล้วส่งแบบและขนาดมาทาง Messenger ราคาขึ้นอยู่กับแบบ': 'Yes to both. Pieces marked "Pre-order" are still on the loom; message us to reserve and we ship when finished. For tailoring, pick a fabric and send the design and measurements on Messenger; the price depends on the design.',
    'เปลี่ยนหรือคืนสินค้าได้ไหม': 'Can I exchange or return?', 'ทุกชิ้นร้านตรวจและถ่ายรูปจริงก่อนส่ง ถ้าได้รับแล้วเจอตำหนิที่ร้านไม่ได้แจ้งไว้ หรือได้ของผิด แจ้งร้านภายใน 7 วันหลังได้รับ พร้อมรูปหรือคลิปตอนแกะพัสดุ ร้านคืนเงินเต็มจำนวนหรือเปลี่ยนให้ และออกค่าส่งเอง': 'We inspect and photograph every piece before shipping. If you find a flaw we did not mention, or receive the wrong item, tell us within 7 days of delivery with photos or an unboxing video. We refund in full or exchange, and cover shipping.',
    'ถ้าเปลี่ยนใจหรือไม่ถูกใจ เปลี่ยนเป็นชิ้นอื่นที่ราคาใกล้เคียงกันได้ภายใน 7 วัน ของต้องอยู่สภาพเดิม ไม่ผ่านการใช้ ซัก หรือตัด และลูกค้าเป็นผู้ส่งคืน ถ้าต้องการคืนเงิน ทักร้านเพื่อตกลงกันเป็นกรณีไป อาจมีการหักค่าดำเนินการบางส่วน': 'If you change your mind, you can exchange for a similarly priced piece within 7 days. Items must be unused, unwashed and uncut, and returned at your cost. For refunds, message us to agree case by case; a handling fee may apply.',
    'ดูแลผ้าไหมยังไง': 'How do I care for silk?', 'ซักมือด้วยน้ำเย็นกับแชมพูอ่อนๆ ไม่บิด ตากในที่ร่ม รีดไฟอ่อนจากด้านใน เก็บแบบม้วนห่อกระดาษไว้ในที่แห้ง': 'Hand wash in cold water with mild shampoo, do not wring, dry in the shade, iron on low from the reverse, and store rolled in paper somewhere dry.',
    'รู้ได้ยังไงว่ากำลังคุยกับร้านจริง': 'How do I know I am talking to the real shop?', 'เพจ Facebook ของร้านมีเพจเดียวคือ': 'Our only Facebook page is', 'และ TikTok คือ @home.silk_ch ก่อนโอนเงินทุกครั้ง ดูให้แน่ใจว่าคุยอยู่ในแชทของเพจนี้': 'and our TikTok is @home.silk_ch. Before any transfer, make sure you are chatting with this page.',
    'ไม่เจอคำตอบที่หา?': "Can't find your answer?", 'ถามร้านทาง Messenger': 'Ask us on Messenger', 'สนใจสินค้า': 'Interested?', 'ติดต่อร้านได้ทุกวัน': 'We reply every day',
    'แจ้งรหัสสินค้าที่สนใจ ทางร้านจะตรวจสอบและตอบกลับผ่าน Messenger': 'Send us the product code and we will check and reply on Messenger.', 'เพจทางการ: facebook.com/Banpamaichonabot': 'Official page: facebook.com/Banpamaichonabot',
    'ติดต่อร้านผ่าน Facebook Messenger': 'Contact us on Facebook Messenger', 'ติดตาม': 'Follow', 'สินค้า': 'Shop', 'รีวิว': 'Reviews', 'ติดต่อ': 'Contact',
    'ภาพและเนื้อหาทั้งหมดเป็นลิขสิทธิ์ของร้านบ้านผ้าไหมชนบท': 'All photos and content © Baan Pha Mai Chonnabot.', 'ห้ามคัดลอกหรือนำไปใช้': 'Do not copy or reuse', 'โดยไม่ได้รับอนุญาต': 'without permission.',
    'ซื้อเลย': 'Buy now', 'สั่งซื้อชิ้นนี้ทาง Messenger': 'Order this on Messenger', 'ใส่ตะกร้า': 'Add to cart', 'อยู่ในตะกร้าแล้ว ดูตะกร้า': 'In cart · View cart',
    'สั่งชิ้นเดียว กดปุ่มด้านบน ระบบจะเปิด Messenger พร้อมข้อความและรูปสินค้า ต้องการหลายชิ้น ใส่ตะกร้าแล้วส่งรายการทีเดียว': 'For one piece, tap the button above to open Messenger with the details filled in. For several, add them to the cart and send one list.',
    'ซื้อเลย จ่ายผ่าน QR พร้อมเพย์ได้ทันที หรือใส่ตะกร้าเพื่อซื้อหลายชิ้นพร้อมกัน': 'Buy now and pay by PromptPay QR, or add to cart to buy several together.',
    'ดูคลิปผ้าผืนนี้': 'Watch the clip', 'คัดลอกลิงก์': 'Copy link', 'ดูตะกร้า': 'View cart', 'ตะกร้าสินค้า': 'Your cart', 'รายการที่ลูกค้าเลือก': "Customer's list",
    'จ่ายผ่าน QR พร้อมเพย์ได้เลย หรือส่งรายการให้ร้านทางแชทก็ได้': 'Pay by PromptPay QR, or send the list to us in chat.', 'ส่งรายการให้ร้านทาง Messenger': 'Send list to shop on Messenger',
    'สั่งซื้อและจ่ายด้วย QR พร้อมเพย์': 'Order and pay with PromptPay QR', 'ล้างตะกร้า': 'Clear cart', 'ใส่รายการนี้ลงตะกร้าของฉัน': 'Add this list to my cart', 'ลบ': 'Remove', 'สินค้านี้ขายแล้ว': 'Sold',
    'ยังไม่มีสินค้าในตะกร้า': 'Your cart is empty', 'กดปุ่มรูปถุงที่สินค้าเพื่อเลือกหลายชิ้น': 'Tap the bag button on any piece to add it',
    'เมนูหลัก': 'Main menu', 'ค้นหาสินค้า': 'Search', 'โลโก้บ้านผ้าไหมชนบท': 'Baan Pha Mai Chonnabot logo', 'ก่อนหน้า': 'Previous', 'ถัดไป': 'Next',
    'ค้นหาสินค้า ชื่อลาย สี หรือรหัส': 'Search by pattern, colour or code', 'ค้นหา ชื่อลาย สี หรือรหัสสินค้า': 'Search by pattern, colour or code', 'หมวดสินค้า': 'Categories', 'กรองสินค้า': 'Filter', 'หมวดหมู่': 'Category', 'เรียงลำดับ': 'Sort',
    'แผนที่ร้านบ้านผ้าไหมชนบท': 'Map to our shop', 'ปิด': 'Close', 'ให้คะแนน': 'Rating', 'เช่น คุณน้อย ขอนแก่น': 'e.g. Noi, Khon Kaen', 'ผ้าเป็นยังไง สีตรงไหม ใส่ไปงานไหน': 'How was the fabric? True to colour? Where did you wear it?', 'เช่น A-006': 'e.g. A-006',
    'สินค้าก่อนหน้า': 'Previous item', 'สินค้าถัดไป': 'Next item', 'จำนวนที่ต้องการ': 'Quantity', 'ดูตะกร้าสินค้า': 'View cart', 'ปิดตะกร้า': 'Close cart', 'ล้างคำค้นหา': 'Clear search', 'ตะกร้าสินค้า ': 'Cart',
    'ทีมร้านบ้านผ้าไหมชนบทกับผ้าไหมของร้านที่บูธงานแสดงสินค้า': 'Our team with our silk at a trade fair booth', 'ผ้าไหมและเสื้อผ้าไหมของร้านที่บูธงานแสดงสินค้า': 'Our silk fabrics and garments at a trade fair booth',
    'ผ้าไหมมัดหมี่พื้นส้มและพื้นม่วงอ่อน จัดแสดงพร้อมกงปั่นไหม': 'Orange and lilac Mudmee silk with a spinning wheel', 'ผ้าไหมมัดหมี่พื้นเขียวมะกอก เชิงผ้าลายนาค': 'Olive Mudmee silk with a Nak border', 'ผ้าไหมมัดหมี่พื้นน้ำเงินม่วง และผ้าผืนลายต่าง ๆ': 'Blue-purple Mudmee silk and other patterns', 'ผ้าไหมมัดหมี่พื้นเหลือง ในตู้จัดแสดงของร้าน': 'Yellow Mudmee silk in our display case',
    'พร้อมส่ง': 'In stock', 'พร้อมขาย': 'In stock', 'เปิดจอง': 'Pre-order', 'จองแล้ว': 'Reserved', 'ขายแล้ว': 'Sold', 'ดูรายละเอียด': 'Details', 'ดูรายละเอียด ›': 'Details ›', 'สั่งซื้อผ่าน Messenger': 'Order on Messenger',
    'รายละเอียด': 'Details', 'วัสดุ': 'Material', 'ขนาด': 'Size', 'สี': 'Colour', 'ลาย': 'Pattern', 'ชนิด': 'Type', 'หมวด': 'Category', 'รหัส': 'Code', 'ราคา': 'Price', 'ช่างทอ': 'Weaver', 'จำนวน': 'Quantity',
    'ค้นหายอดนิยม': 'Popular searches', 'ไม่พบสินค้าที่ค้นหา': 'No matching products', 'ดูทั้งหมด': 'See all', 'ราคาโปร': 'Sale price',
    'ในตะกร้า': 'In cart', 'รอชำระเงิน': 'awaiting payment', 'ดูตะกร้า ': 'View cart',
    'กลับ': 'Back', 'ภาษา / Language': 'Language', 'ลดราคา': 'Sale', 'สอบถามผืนนี้ทาง Messenger': 'Ask about this piece on Messenger', 'อ่านเงื่อนไขทั้งหมด': 'Read the full policy',
    'กรอกข้อมูลที่ขึ้นสีแดงให้ครบก่อน': 'Please complete the fields marked in red', 'ชื่อ-นามสกุลผู้รับ': "Recipient's full name", 'ที่อยู่จัดส่ง': 'Shipping address', 'รหัสไปรษณีย์ต้องมี 5 หลัก': 'Postcode must be 5 digits',
    'อ่านและยอมรับเงื่อนไขการเปลี่ยนคืนสินค้า และยินยอมให้ร้านใช้ชื่อ เบอร์ และที่อยู่นี้เพื่อจัดส่งเท่านั้น': 'I have read and accept the exchange and return policy, and allow the shop to use this name, phone number and address for delivery only.',
    'เบอร์มือถือ (10 หลัก)': 'Mobile number (10 digits)', 'เปลี่ยนสินค้าได้ภายใน 7 วัน ถ้าเจอตำหนิที่ร้านไม่ได้แจ้ง ร้านคืนเงินเต็มจำนวน': 'Exchanges within 7 days. Full refund for flaws we did not disclose.',
    'ใส่ชื่อผู้รับ': 'Enter the recipient name', 'ใส่บ้านเลขที่และรายละเอียดที่อยู่': 'House number, street and details', 'ใส่เบอร์มือถือ': 'Enter a mobile number', '5 หลัก': '5 digits',
    'ลองเอาออกจากตะกร้าแล้วสั่งใหม่': 'Remove it from the cart and order again', 'กดยอมรับเงื่อนไขก่อน': 'Please accept the policy first', 'กำลังจองสินค้า…': 'Reserving your items…', 'กำลังตรวจสลิป…': 'Checking slip…',
    'กำลังส่ง…': 'Sending…', 'กำลังแพ็กสินค้า': 'Packing your order', 'คัดลอกลิงก์สินค้าแล้ว': 'Product link copied', 'คัดลอกไม่สำเร็จ': "Couldn't copy", 'จองผ่าน Messenger': 'Reserve on Messenger',
    'ชำระเงินแล้ว รอจัดส่ง': 'Paid, awaiting shipment', 'ชื่อไม่ควรมีตัวเลข': 'Name should not contain numbers', 'ตรวจรหัสไปรษณีย์อีกครั้ง': 'Please check the postcode', 'ตอนนี้มีรีวิวเข้ามาเยอะ ลองใหม่อีกครั้งภายหลัง': 'Lots of reviews right now. Please try later.',
    'มีบางชิ้นเพิ่งขายไปหรือติดจองอยู่:': 'Some items just sold or are reserved:', 'ยอดในสลิปไม่ตรงกับยอดสั่งซื้อ ร้านจะติดต่อกลับ': "The slip amount doesn't match the order. We'll contact you.", 'ยังไม่เปิดสั่งซื้อในเว็บ (ใส่ PIN ร้านเพื่อทดสอบ)': 'Web ordering is not open yet (shop PIN needed to test)',
    'รอร้านตรวจสลิป': 'Waiting for the shop to check the slip', 'ร้านจะตรวจและยืนยันให้เร็วที่สุด': "We'll check and confirm as soon as possible", 'ร้านยกเลิกการจอง': 'Reservation cancelled by shop', 'ร้านยกเลิกการจองแล้ว': 'The shop cancelled this reservation',
    'ร้านยังไม่ได้ตั้งค่าพร้อมเพย์': 'PromptPay is not set up yet', 'ร้านได้รับเงินแล้ว จะแพ็กและส่งเลขพัสดุให้ทางหน้านี้': "Payment received. We'll pack it and post the tracking number here.", 'สลิปนี้ถูกใช้ไปแล้ว': 'This slip has already been used',
    'สั่งซื้อไม่สำเร็จ ลองอีกครั้ง': 'Order failed. Please try again.', 'สินค้าทั้งหมด | บ้านผ้าไหมชนบท': 'All products | Baan Pha Mai Chonnabot', 'สินค้านี้จำหน่ายแล้ว สอบถามสินค้าใกล้เคียง': 'Sold. Ask us about similar pieces',
    'ส่งสลิปไม่สำเร็จ ลองอีกครั้ง': 'Slip upload failed. Please try again.', 'ส่งแล้ว': 'Shipped', 'ส่งไม่สำเร็จ ลองอีกครั้ง': 'Sending failed. Please try again.', 'หมดเวลาชำระ': 'Payment time expired', 'อ.ชนบท จ.ขอนแก่น': 'Chonnabot, Khon Kaen',
    'เขียนเล่าอีกนิด': 'Please write a little more', 'เตรียมข้อความและรูปสินค้าไว้ในแชทแล้ว กรุณากดส่ง': 'Message and photo are ready in the chat. Please press send.', 'เตรียมรายการไว้ในแชทแล้ว กรุณากดส่ง': 'Your list is ready in the chat. Please press send.',
    'เบอร์มือถือต้องขึ้นต้นด้วย 06, 08 หรือ 09': 'Mobile numbers start with 06, 08 or 09', 'เลือกจำนวนดาวก่อน': 'Choose a star rating first', 'เลือกตำบล': 'Choose subdistrict', 'โหมดทดสอบ: ยังไม่เปิดให้ลูกค้าใช้': 'Test mode: not open to customers yet',
    'โหมดมืด': 'Dark mode', 'โหมดสว่าง': 'Light mode', 'ใส่ชื่อที่จะแสดง': 'Enter a display name', 'ใส่บ้านเลขที่ด้วย': 'Please include the house number', 'ใส่รายการลงตะกร้าแล้ว': 'Added to your cart', 'ได้รับสลิปแล้ว': 'Slip received',
    'ไม่พบรหัสไปรษณีย์นี้ ตรวจอีกครั้ง': 'Postcode not found. Please check.', 'ผ้าไหมทอมือ จากช่างทออำเภอชนบท จังหวัดขอนแก่น': 'Handwoven silk from weavers in Chonnabot, Khon Kaen', 'ผ้าไหมชนบท': 'Chonnabot silk', 'ไหมแท้': 'Genuine silk', 'อื่นๆ': 'Other',
    'กรุงเทพมหานคร': 'Bangkok', 'ออเดอร์': 'Order', 'ต่ำ': 'low', 'ปานกลาง': 'medium', 'สูง': 'high', 'รับทั้งชุด': 'Take the whole set', 'ชำระเงินแล้ว': 'Paid',
    // ค้นหาลายจากรูป
    'รูปนี้ไม่น่าใช่ผ้าไหม': "This doesn't look like silk", 'ระบบไม่เห็นผืนผ้าในรูปนี้ ลองถ่ายใหม่ให้ผ้าเต็มกรอบ แสงสว่าง ไม่มีคนหรือของอื่นบัง': "We can't see fabric in this photo. Try again with the cloth filling the frame, in good light, with nothing in the way.",
    'เลือกรูปใหม่': 'Choose another photo', 'เป็นผ้าไหม ลองดูลายต่อ': "It's silk, identify anyway", 'ขั้นที่ 1 · ตรวจรูป': 'Step 1 · Photo check', '✓ เป็นผ้า': '✓ Fabric', 'น่าจะเป็น': 'Most likely', 'ใกล้เคียงที่สุด': 'Closest match',
    'ในร้านตอนนี้': 'In the shop now', 'ยังไม่มี': 'None yet', 'โทนสีในรูป': 'Colour in photo', 'ใช้หาผืนสีใกล้กัน': 'Used to find similar colours', 'ดูผืนที่คล้ายกัน': 'See similar pieces',
    'ยังไม่แน่ใจนัก ลายนี้อาจยังไม่มีในระบบ ลองถ่ายใหม่ให้เห็นลายเต็มกรอบ': 'Not very sure. This pattern may not be in our system yet; try a photo that fills the frame.',
    'ผลนี้เป็นการประเมินเบื้องต้น สอบถามร้านเพื่อยืนยันได้': 'This is an estimate. Ask us to confirm.', 'ผืนในร้านที่คล้ายกัน': 'Similar pieces in the shop', 'กำลังหาผืนที่คล้ายกัน…': 'Finding similar pieces…',
    'ขณะนี้ยังไม่มีสินค้าให้เทียบ ติดต่อร้านได้เลย': 'No products to compare right now. Contact us.', 'ยังไม่พบผืนที่คล้ายกัน ติดต่อร้านเพื่อสอบถามได้': 'No similar pieces found. Contact us to ask.',
    'ดูลายจากรูปนี้ไม่ได้ ลองเลือกรูปใหม่อีกครั้ง': "Couldn't read this photo. Please try another.", 'ขั้นที่ 1/2 · กำลังดูว่าในรูปเป็นผ้าไหมหรือไม่… ครั้งแรกต้องโหลดโมเดลสักครู่': 'Step 1/2 · Checking the photo shows silk… the first run downloads a model.',
    'ขั้นที่ 2/2 · กำลังดูลายผ้า…': 'Step 2/2 · Reading the pattern…', 'กำลังดูลายผ้า… ครั้งแรกอาจใช้เวลาสักครู่': 'Reading the pattern… the first run may take a moment.',
    'ดูว่าตรงไหนเป็นลายอะไร': 'Show which area is which pattern', 'ซ่อนช่องลาย': 'Hide pattern map', 'ไม่แน่ใจ': 'Unsure',
    'แบ่งรูปเป็นช่องแล้วให้ AI ดูทีละช่อง ตัวเลขคือความมั่นใจของช่องนั้น ใช้ดูประกอบ ไม่ได้แม่นทุกจุด': 'The photo is split into tiles and the AI reads each one. Numbers show its confidence per tile. A guide only, not exact everywhere.',
    'ลายที่คิดขึ้นใหม่หรือผสมหลายลาย': 'A new design or a blend of patterns', 'ส่วนในผืนที่คล้ายลาย': 'Parts that resemble', 'เห็นหลายลายอยู่ในผืนเดียว': 'Several patterns in one piece',
    'ลายนี้ยังไม่มีในระบบ': 'Not in our pattern library yet', 'ไม่ใกล้ลายไหนในระบบเลย': 'Not close to any pattern we know', 'ก้ำกึ่งระหว่างหลายลาย': 'Between several patterns', 'ร้านจัดผืนแบบนี้เป็นลายหมี่ประยุกต์': 'We list pieces like this as Contemporary Mudmee',
    'ลายหมี่ประยุกต์ทายชื่อเป๊ะไม่ได้ ดูในรูปว่าส่วนไหนคล้ายลายอะไร สอบถามร้านเพื่อยืนยันชื่อลายได้': "Contemporary Mudmee designs can't be named exactly. The map shows which part resembles which pattern. Ask us to confirm.",
    'ยังไม่เห็นลายที่ระบบรู้จักชัดๆ สอบถามร้านเพื่อยืนยันชื่อลายได้': "No pattern we know is clearly visible. Ask us to confirm.",
    'เช่น 160 หมู่ 3 ถ.ประจันตะเสน': 'e.g. 160 Moo 3, Prachantasen Rd.',
    'น้ำไหล': 'Nam Lai', 'รวมดาว': 'Ruam Dao', '2 ตะกอ': '2-heddle', '3 ตะกอ': '3-heddle', 'ผ้าหน้านาง': 'Na Nang', 'ผ้าไหมทั้งหมด': 'All silk',
    'ราคา': 'Price', 'ต่ำสุด': 'Min', 'สูงสุด': 'Max', 'ช่วงราคา': 'Price range', 'ราคาต่ำสุด': 'Minimum price', 'ราคาสูงสุด': 'Maximum price', 'ล้างช่วงราคา': 'Clear price range', 'ไม่มีสินค้าในช่วงราคานี้ ลองขยายช่วงราคา': 'Nothing in this price range. Try widening it.',
    'ความมั่นใจสูง': 'High confidence', 'ความมั่นใจปานกลาง': 'Medium confidence', 'ความมั่นใจต่ำ': 'Low confidence', 'รูปผ้าที่เลือก': 'Selected photo',
    // สั่งซื้อในเว็บ
    'ชื่อ-นามสกุล': 'Full name', 'ชื่อผู้รับ': 'Recipient name', 'เบอร์มือถือ': 'Mobile number', 'ที่อยู่': 'Address', 'รหัสไปรษณีย์': 'Postcode', 'ตำบล / อำเภอ': 'Subdistrict / district', 'แขวง / เขต': 'Subdistrict / district',
    'หมายเหตุถึงร้าน (ถ้ามี)': 'Note to shop (optional)', 'ค่าส่ง': 'Shipping', 'รวม': 'Total', 'ยอดรวม': 'Total', 'ไปหน้าชำระเงิน': 'Continue to payment', 'ยืนยันและไปชำระเงิน': 'Confirm and pay',
    'แนบสลิป': 'Attach slip', 'ชำระเงินแล้ว': 'Paid', 'ขอบคุณที่สั่งซื้อ': 'Thank you for your order', 'คัดลอกลิงก์ติดตาม': 'Copy tracking link', 'ติดตามออเดอร์': 'Track order', 'กลับไปหน้าร้าน': 'Back to shop',
  };
  const P = [
    [/^(.*?)\s*รูปที่ (\d+)$/, (m, a, n) => (a ? (tr(a) || a) + ', ' : '') + 'photo ' + n],
    [/^ทั้งชุด (\d+) ผืน$/, (m, n) => `Set of ${n} pieces`], [/^(\d+) ผืน$/, (m, n) => `${n} piece${n > 1 ? 's' : ''}`],
    [/^ขั้นที่ 2\/2 · กำลังดูทีละส่วน (\d+)\/(\d+)…$/, (m, k, n) => `Step 2/2 · Reading part ${k} of ${n}…`],
    [/^ใส่ตะกร้าแล้ว · มี (\d+) รายการ$/, (m, n) => `Added to cart · ${n} item${n > 1 ? 's' : ''}`],
    [/^ใส่ตะกร้าแล้ว ตอนนี้มี (\d+) รายการ$/, (m, n) => `Added to cart · ${n} item${n > 1 ? 's' : ''}`],
    [/^ในตะกร้า (\d+) ชิ้น$/, (m, n) => `${n} in cart`], [/^รอชำระเงิน · รวม (฿[\d,]+)$/, (m, a) => `Awaiting payment · ${a}`],
    [/^(\d+) ชิ้น$/, (m, n) => `${n} item${n > 1 ? 's' : ''}`], [/^พบ (\d+) รายการ$/, (m, n) => `${n} result${n > 1 ? 's' : ''}`],
    [/^ทั้งหมด (\d+)$/, (m, n) => `All ${n}`], [/^พร้อมส่ง (\d+)$/, (m, n) => `In stock ${n}`], [/^พร้อมส่ง · (.+)$/, (m, c) => `In stock · ${c}`], [/^เปิดจอง · (.+)$/, (m, c) => `Pre-order · ${c}`],
    [/^ผ้าไหม (\d+)$/, (m, n) => `Silk ${n}`], [/^เสื้อผ้า (\d+)$/, (m, n) => `Clothing ${n}`], [/^กระเป๋า (\d+)$/, (m, n) => `Bags ${n}`], [/^ของที่ระลึก (\d+)$/, (m, n) => `Souvenirs ${n}`],
    [/^\/ ?ผืน$/, () => '/ piece'], [/^ผืน$/, () => 'piece'], [/^(\d+) ผืน$/, (m, n) => `${n} piece${n > 1 ? 's' : ''}`],
    [/^คล้ายกัน (\d+%)$/, (m, p) => `${p} similar`], [/^รู้จัก (\d+) ลาย$/, (m, n) => `Knows ${n} patterns`], [/^ลายใหม่ (\d+) ลาย$/, (m, n) => `${n} new patterns`],
    [/^ลด (\d+)%$/, (m, n) => `${n}% off`], [/^จองสินค้าไว้ให้อีก (.+) นาที$/, (m, t) => `Items held for ${t} min`], [/^ออเดอร์ (\S+)$/, (m, id) => `Order ${id}`],
    [/^รหัส (\S+)$/, (m, c) => `Code ${c}`], [/^ใส่ตะกร้า (\S+)$/, (m, c) => `Add ${c} to cart`], [/^รายละเอียด (\S+)$/, (m, c) => `Details ${c}`],
    [/^(\d) ดาว$/, (m, n) => `${n} star${n > 1 ? 's' : ''}`], [/^ราคาผืนละ (฿[\d,]+)$/, (m, a) => `${a} per piece`],
    [/^สีหน้าเว็บ: (.+)$/, (m, s) => 'Theme: ' + s.replace(/โหมด/g, '').replace('ตามเครื่อง', 'system').replace('สว่าง', 'light').replace('มืด', 'dark').replace(/\(ตอนนี้/, '(now').replace('แตะเพื่อเปลี่ยน', 'tap to change')],
    [/^(.*\S)\s*\/\s*ผืน$/, (m, a) => `${a} / piece`], [/^ดูสินค้าทั้งหมด \((\d+)\)$/, (m, n) => `See all products (${n})`],
    [/^([\d.–× ]+)\s*ม\.$/, (m, a) => `${a.trim()} m`], [/^([\d.–× ]+)\s*ซม\.$/, (m, a) => `${a.trim()} cm`],
    [/(หมู่|ตำบล|อำเภอ|จังหวัด|ถนน)/, (m) => addr(m)],
    [/^เบอร์ต้องมี 10 หลัก \(ตอนนี้ (\d+) หลัก\)$/, (m, n) => `Mobile number needs 10 digits (now ${n})`], [/^รับ (\d+) ผืน ราคา (.+)$/, (m, n, a) => `Take ${n} piece${n > 1 ? 's' : ''}: ${a}`],
    [/^(.+) ลด (\d+)% จากปกติ (.+)$/, (m, a, n, b) => `${a}, ${n}% off the usual ${b}`], [/^ถึง (.+)$/, (m, d) => `until ${d}`],
    [/^· (.+)$/, (m, x) => { const y = tr(x); return y ? '· ' + y : null; }],
    [/^กำลังดูทีละช่อง (\d+)\/(\d+)$/, (m, a, b) => `Reading tile ${a} of ${b}`], [/^(\d+) ช่อง$/, (m, n) => `${n} tile${n > 1 ? 's' : ''}`],
    [/^ดูรายละเอียด (.+)$/, (m, x) => `View details: ${x}`], [/^ผืนที่ (\d+)$/, (m, n) => `Item ${n}`],
    [/^ไม่พบสินค้าที่ตรงกับ "(.*)".*$/, (m, q) => `Nothing matches "${q}". Try another word or ask us on Messenger.`],
    [/^(.+) · (.+)$/, (m, a, b) => { const x = tr(a) || a, y = tr(b) || b; return hasThai(x + y) ? null : x + ' · ' + y; }],
    [/^(ลาย[^,]+)(, ลาย[^,]+)+$/, (m) => m.split(', ').map(x => tr(x) || x).join(', ')],
    [/^ลาย(.+)$/, (m, s) => { const t = translit(s); return t ? t : null; }],
    [/^สี(.+)$/, (m, s) => { const c = color(s); return c !== s ? cap(c) : null; }],
    [/^[\u0E00-\u0E7F]+$/, (m) => COLOR[m] ? cap(COLOR[m]) : translit(m)],
  ];
  function addr(s) { const out = []; let prov = '', zip = '';
    for (let t of String(s).split(/\s+/)) { if (!t) continue;
      if (t === 'หมู่' || t === 'ม.') { out.push('Moo'); continue; }
      if (/^\d{5}$/.test(t)) { zip = t; continue; }
      if (!hasThai(t)) { out.push(t); continue; }
      let suf = '';
      if (/^ถนน/.test(t)) { t = t.slice(3); suf = ' Road'; } else if (/^(ตำบล|ต\.|แขวง)/.test(t)) { t = t.replace(/^(ตำบล|ต\.|แขวง)/, ''); suf = ' Subdistrict'; }
      else if (/^(อำเภอ|อ\.|เขต)/.test(t)) { t = t.replace(/^(อำเภอ|อ\.|เขต)/, ''); suf = ' District'; } else if (/^(จังหวัด|จ\.)/.test(t)) { t = t.replace(/^(จังหวัด|จ\.)/, ''); prov = translit(t); continue; }
      out.push(translit(t) + suf + ','); }
    let r = out.join(' ').replace(/^(\d+\S*) Moo (\d+)/, '$1 Moo $2,').replace(/,\s*$/, '');
    if (prov) r += ', ' + prov + (zip ? ' ' + zip : ''); else if (zip) r += ' ' + zip;
    return r + ', Thailand'; }
  window.__trAddr = addr;
  const norm = s => s.replace(/\s+/g, ' ').trim();
  /* ขนาด: กว้าง 1 ม. ยาว 2 ม. → W 1 m × L 2 m, 44 นิ้ว → 44 in */
  const SZ = [[/รอบอก|อก/g, 'Chest'], [/รอบเอว|เอว/g, 'Waist'], [/สะโพก/g, 'Hip'], [/ไหล่/g, 'Shoulder'], [/แขนยาว/g, 'Sleeve'], [/ความยาว|ยาว/g, 'L'], [/ความกว้าง|กว้าง/g, 'W'], [/สูง/g, 'H'],
    [/เซนติเมตร|เซน\.?|ซม\.?/g, 'cm'], [/เมตร|ม\.|ม(?![\u0E00-\u0E7F])/g, 'm'], [/นิ้ว/g, 'in'], [/หลา/g, 'yd'], [/ฟรีไซส์|ฟรีไซซ์/g, 'Free size'], [/ประมาณ|ราว/g, 'approx.'], [/ถึง/g, '–'], [/และ|กับ/g, '&']];
  function trSize(v) { let t = String(v || ''); if (!hasThai(t)) return t; for (const [re, r] of SZ) t = t.replace(re, ' ' + r + ' ');
    t = t.replace(/\s+/g, ' ').replace(/ ([,.)])/g, '$1').trim(); if (/^W .+ L /.test(t)) t = t.replace(/ L /, ' × L '); else t = t.replace(/(\S) L (?=\d)/, '$1 · Length ').replace(/^L (?=\d)/, 'Length '); return hasThai(t) ? (tr(String(v)) || t) : t; }
  window.__trSize = trSize;
  function tr(s) {
    const k = norm(s); if (!k || !hasThai(k)) return null;
    if (T[k] != null) return T[k];
    for (const [re, f] of P) { const m = k.match(re); if (m) { const r = f(...m); if (r != null) return r; } }
    return null;
  }
  window.__tr = s => tr(s) || s;
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE)$/;
  const done = new WeakMap();
  function doText(n) {
    const v = n.nodeValue; if (done.get(n) === v) return;
    const r = tr(v);
    if (r != null) { const lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0]; n.nodeValue = lead + r + tail; }
    done.set(n, n.nodeValue);
  }
  const ATTR = ['placeholder', 'aria-label', 'title', 'alt'];
  function doEl(el) { for (const a of ATTR) { const v = el.getAttribute && el.getAttribute(a); if (v && hasThai(v)) { const r = tr(v); if (r != null) el.setAttribute(a, r); } } }
  function walk(root) {
    if (root.nodeType === 3) { if (!SKIP.test(root.parentNode && root.parentNode.nodeName)) doText(root); return; }
    if (root.nodeType !== 1 || SKIP.test(root.nodeName) || root.hasAttribute && root.hasAttribute('data-noi18n')) return;
    doEl(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: n => n.nodeType === 1 ? (SKIP.test(n.nodeName) || n.hasAttribute('data-noi18n') ? 2 : 3) : 1 });
    let n; while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); }
    root.querySelectorAll && root.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(doEl);
  }
  function start() {
    document.title = 'Baan Pha Mai Chonnabot · Handwoven Mudmee silk from Chonnabot, Khon Kaen';
    const bt = document.querySelector('.nav .brand .bt'); if (bt) { bt.innerHTML = 'Baan Pha Mai<span class="bt2"> Chonnabot</span>'; bt.setAttribute('data-noi18n', ''); }
    document.querySelectorAll('.facts .num').forEach(e => { if (/^25\d\d$/.test(e.textContent.trim())) e.textContent = String(+e.textContent.trim() - 543); });
    document.querySelectorAll('.yr').forEach(e => e.childNodes.forEach(n => { if (n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/\b(25\d\d)\b/g, (m, y) => String(y - 543)); }));
    document.querySelectorAll('[data-y]').forEach(e => { const v = e.getAttribute('data-y').replace(/พ\.ศ\.\s*(25\d\d)/, (m, y) => String(y - 543)); e.setAttribute('data-y', tr(v) || v); });
    walk(document.body);
    new MutationObserver(ms => { for (const m of ms) {
      if (m.type === 'characterData') { if (!SKIP.test(m.target.parentNode && m.target.parentNode.nodeName)) doText(m.target); }
      else if (m.type === 'attributes') doEl(m.target);
      else m.addedNodes.forEach(walk);
    } }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
