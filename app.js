/* StrideX POS — ข้อมูลเก็บใน localStorage ของเบราว์เซอร์ (เดโม) */
const $ = s => document.querySelector(s);
const L = (k, d) => JSON.parse(localStorage.getItem(k) || 'null') ?? d;
const S = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const baht = n => '฿' + n.toLocaleString('th-TH');
const sum = a => a.reduce((x, y) => x + y, 0);
const hash = s => { let x = 5381; for (const c of s) x = (x * 33 ^ c.charCodeAt(0)) >>> 0; return x.toString(36); };

// รูปรองเท้า: วาดเป็น SVG แยกตามประเภท (วิ่ง / บาสเก็ตบอล / สตั๊ด / เทรนนิ่ง / ลำลอง / แตะ)
const TYPE = { 'วิ่ง': 'run', 'บาสเกตบอล': 'high', 'ฟุตบอล': 'cleat', 'เทรนนิ่ง': 'train', 'ลำลอง': 'casual' };
const shoe = p => {
  const a = p.c1, b = p.c2, t = p.type || TYPE[p.cat] || 'run';
  const low = `M18 92C16 70 24 56 40 52L60 50L84 56L112 66C150 70 192 74 196 92Z`;
  const laces = (x, y) => `<path d="M${x} ${y}l10 8M${x + 12} ${y + 4}l10 8M${x + 24} ${y + 8}l10 8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
  const sole = `<path d="M14 90h184c0 9-6 16-15 16H29c-9 0-15-7-15-16z" fill="#fff" stroke="#0E1A3D" stroke-opacity=".15"/><path d="M16 98h180" stroke="${a}" stroke-width="3"/>`;
  const toe = `<path d="M152 71C176 74 194 80 196 92H152z" fill="#000" opacity=".16"/>`;
  const gloss = `<path d="M40 60C70 56 96 62 120 70" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>`;
  const S = {
    run: `${sole}<path d="${low}" fill="${a}"/>${toe}${gloss}<path d="M30 82C66 80 108 78 150 82" stroke="#fff" stroke-width="6" fill="none" opacity=".85" stroke-linecap="round"/>${laces(88, 60)}<path d="M40 52Q58 40 84 56L60 50z" fill="#000" opacity=".25"/>`,
    train: `${sole}<path d="${low}" fill="${a}"/>${toe}${gloss}<path d="M98 62Q100 84 124 88" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>${laces(88, 60)}<path d="M18 92h30" stroke="#000" stroke-width="10" opacity=".18"/>`,
    high: `${sole}<path d="M18 92C16 52 22 28 40 22L72 22L80 54L112 66C150 70 192 74 196 92Z" fill="${a}"/>${toe}<path d="M22 40h52" stroke="#fff" stroke-width="6" opacity=".9"/><path d="M26 66C60 62 100 66 140 76" stroke="#fff" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"/>${laces(82, 40)}<path d="M40 22h32" stroke="#000" stroke-width="8" opacity=".25"/>`,
    cleat: `<path d="M14 86h184v6H14z" fill="#1b1b1b"/><path d="M28 92h8l-2 9h-4zM62 92h8l-2 9h-4zM122 92h8l-2 9h-4zM170 92h8l-2 9h-4z" fill="#1b1b1b"/><path d="M18 86C16 66 24 54 40 50L60 48L84 54L112 64C150 68 190 70 196 86Z" fill="${a}"/>${gloss}<path d="M30 76C70 72 110 72 160 78" stroke="#fff" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"/>${laces(90, 58)}`,
    casual: `<rect x="14" y="88" width="184" height="16" rx="8" fill="#fff" stroke="#0E1A3D" stroke-opacity=".15"/><path d="M16 90C16 72 26 64 42 62L70 62L96 64C140 66 190 74 196 90Z" fill="${a}"/><path d="M150 70C176 74 194 80 196 90H150z" fill="#fff" opacity=".9"/>${laces(84, 66)}<path d="M18 90h176" stroke="${b}" stroke-width="3" opacity=".6"/>`,
    slide: `<rect x="20" y="90" width="172" height="14" rx="7" fill="#fff" stroke="#0E1A3D" stroke-opacity=".15"/><path d="M52 90C56 52 134 46 156 90Z" fill="${a}"/><path d="M70 82C90 66 118 66 138 82" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>`,
  };
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="210" height="120" fill="url(#g)"/><path d="M-10 118L60 0h14L4 120z M150 120L220 0h-12L138 120z" fill="${a}" opacity=".07"/><ellipse cx="106" cy="110" rx="86" ry="5" fill="#0E1A3D" opacity=".14"/><g transform="translate(2 -4)">${S[t] || S.run}</g></svg>`);
};
const pic = p => p.img || shoe(p);

const SEED = [
  { id: 1, name: 'StrideX Aero Run', cat: 'วิ่ง', price: 3290, stock: 24, c1: '#FF5A1F', c2: '#DCE4FF' },
  { id: 2, name: 'StrideX Velocity Pro', cat: 'วิ่ง', price: 4590, stock: 12, c1: '#0E1A3D', c2: '#FFD9C8' },
  { id: 3, name: 'StrideX Marathon Lite', cat: 'วิ่ง', price: 2890, stock: 30, c1: '#12A66A', c2: '#D8F5E8' },
  { id: 4, name: 'StrideX Court King', cat: 'บาสเกตบอล', price: 3990, stock: 15, c1: '#E5484D', c2: '#FFE0E1' },
  { id: 5, name: 'StrideX Dunk High', cat: 'บาสเกตบอล', price: 4290, stock: 4, c1: '#6E56CF', c2: '#E8E2FF' },
  { id: 6, name: 'StrideX Striker FG', cat: 'ฟุตบอล', price: 2790, stock: 20, c1: '#F5B700', c2: '#FFF1BF' },
  { id: 7, name: 'StrideX Turf Master', cat: 'ฟุตบอล', price: 1990, stock: 18, c1: '#0E1A3D', c2: '#D8F5E8' },
  { id: 8, name: 'StrideX Gym Flex', cat: 'เทรนนิ่ง', price: 2490, stock: 22, c1: '#1E88E5', c2: '#DCEBFF' },
  { id: 9, name: 'StrideX Lift Base', cat: 'เทรนนิ่ง', price: 3190, stock: 3, c1: '#37474F', c2: '#E4E9EC' },
  { id: 10, name: 'StrideX Street Classic', cat: 'ลำลอง', price: 1790, stock: 40, c1: '#FFFFFF', c2: '#DCE4FF' },
  { id: 11, name: 'StrideX Urban Walk', cat: 'ลำลอง', price: 1590, stock: 35, c1: '#8D6E63', c2: '#F1E6E1' },
  { id: 12, name: 'StrideX Cloud Slide', cat: 'ลำลอง', type: 'slide', price: 990, stock: 50, c1: '#FF5A1F', c2: '#FFE5DA' },
];

const PK = 'sx_products_v2';
let products = L(PK, null) || (S(PK, SEED), SEED);
let me = L('sx_me', null), cart = {}, cat = 'ทั้งหมด', q = '';

/* ---------- สมัคร / เข้าสู่ระบบ ---------- */
const msg = t => $('#authMsg').textContent = t;
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
  $('#login').hidden = b.dataset.t !== 'login';
  $('#reg').hidden = b.dataset.t !== 'reg';
  msg('');
});

$('#reg').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target), users = L('sx_users', []);
  const user = f.get('user').trim().toLowerCase();
  if (users.some(u => u.user === user)) return msg('ชื่อผู้ใช้นี้ถูกใช้แล้ว');
  if (f.get('pass').length < 6) return msg('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
  const u = { name: f.get('name').trim(), user, pass: hash(f.get('pass')), role: users.length ? 'พนักงาน' : 'เจ้าของร้าน' };
  users.push(u); S('sx_users', users); login(u);
};

$('#login').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const u = L('sx_users', []).find(x => x.user === f.get('user').trim().toLowerCase() && x.pass === hash(f.get('pass')));
  u ? login(u) : msg('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
};

function login(u) { me = { name: u.name, user: u.user, role: u.role }; S('sx_me', me); boot(); }
$('#out').onclick = () => { localStorage.removeItem('sx_me'); me = null; cart = {}; boot(); };

function boot() {
  $('#auth').hidden = !!me;
  $('#app').hidden = !me;
  if (!me) return;
  $('#me').textContent = `${me.name} (${me.role})`;
  document.querySelector('nav [data-v=back]').hidden = me.role !== 'เจ้าของร้าน';
  show('shop');
  renderAll();
}

/* ---------- หน้าร้าน ---------- */
function renderCats() {
  const cats = ['ทั้งหมด', ...new Set(products.map(p => p.cat))];
  $('#cats').innerHTML = cats.map(c => `<button class="${c === cat ? 'on' : ''}" data-cat="${c}">${c}</button>`).join('');
}

function renderShop() {
  const list = products.filter(p => (cat === 'ทั้งหมด' || p.cat === cat) && p.name.toLowerCase().includes(q));
  $('#grid').innerHTML = list.map(p => {
    const left = p.stock - (cart[p.id] || 0);
    return `<article class="card ${left <= 0 ? 'out' : ''}">
      <img src="${pic(p)}" alt="${p.name}">
      <div class="info"><h3>${p.name}</h3>
        <div class="row"><b class="price">${baht(p.price)}</b>
          <span class="stock ${left <= 5 ? 'low' : ''}">${left <= 0 ? 'หมด' : 'เหลือ ' + left + ' คู่'}</span></div>
        <button data-add="${p.id}" ${left <= 0 ? 'disabled' : ''}>เพิ่มลงบิล</button>
        ${me.role === 'เจ้าของร้าน' ? `<button class="ghost" data-restock="${p.id}">+ เติมสต๊อก 10 คู่</button>` : ''}
      </div></article>`;
  }).join('') || '<p class="empty">ไม่พบสินค้าที่ค้นหา</p>';
}

function renderCart() {
  const items = Object.entries(cart).map(([id, n]) => ({ p: products.find(x => x.id == id), n }));
  $('#cart').innerHTML = items.map(({ p, n }) => `<li>
    <img src="${pic(p)}" alt=""><div><b>${p.name}</b><small>${baht(p.price)} × ${n}</small></div>
    <div class="qty"><button data-dec="${p.id}" aria-label="ลด">−</button><span>${n}</span><button data-add="${p.id}" aria-label="เพิ่ม">+</button></div></li>`).join('')
    || '<li class="empty">ยังไม่มีสินค้าในบิล<br>เลือกรองเท้าจากรายการด้านซ้าย</li>';
  $('#total').textContent = baht(sum(items.map(i => i.p.price * i.n)));
  $('#pay').disabled = !items.length;
}

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  const d = t.dataset;
  if (d.cat) { cat = d.cat; renderCats(); renderShop(); }
  if (d.add) { const p = products.find(x => x.id == d.add); if ((cart[p.id] || 0) < p.stock) cart[p.id] = (cart[p.id] || 0) + 1; renderShop(); renderCart(); }
  if (d.dec) { if (--cart[d.dec] <= 0) delete cart[d.dec]; renderShop(); renderCart(); }
  if (d.restock) { products.find(x => x.id == d.restock).stock += 10; S(PK, products); renderAll(); toast('เติมสต๊อกแล้ว +10 คู่'); }
  if (d.v) show(d.v);
});
$('#search').oninput = e => { q = e.target.value.trim().toLowerCase(); renderShop(); };

/* ---------- ชำระเงิน ---------- */
$('#pay').onclick = () => {
  const items = Object.entries(cart).map(([id, n]) => {
    const p = products.find(x => x.id == id); p.stock -= n;
    return { id: +id, name: p.name, price: p.price, n };
  });
  const total = sum(items.map(i => i.price * i.n));
  const sales = L('sx_sales', []);
  sales.push({ no: sales.length + 1, t: Date.now(), by: me.name, method: $('#method').value, items, total });
  S('sx_sales', sales); S(PK, products);
  cart = {}; renderAll(); toast('ชำระเงินสำเร็จ ' + baht(total));
};

/* ---------- สรุปยอดขายเรียลไทม์ ---------- */
function renderSum() {
  const d0 = new Date(); d0.setHours(0, 0, 0, 0);
  const today = L('sx_sales', []).filter(s => s.t >= d0.getTime());
  const rev = sum(today.map(s => s.total)), pcs = sum(today.flatMap(s => s.items.map(i => i.n)));
  $('#stats').innerHTML = [
    ['ยอดขายวันนี้', baht(rev)], ['จำนวนบิล', today.length],
    ['รองเท้าที่ขายได้ (คู่)', pcs], ['เฉลี่ยต่อบิล', baht(today.length ? Math.round(rev / today.length) : 0)],
  ].map(([l, v]) => `<div class="stat"><span>${l}</span><b>${v}</b></div>`).join('');

  const hrs = Array.from({ length: 15 }, (_, i) => i + 8);
  const byH = hrs.map(h => sum(today.filter(s => new Date(s.t).getHours() === h).map(s => s.total)));
  const max = Math.max(...byH, 1);
  $('#chart').innerHTML = hrs.map((h, i) => `<div title="${baht(byH[i])}"><i style="height:${byH[i] / max * 85}%"></i>${h}</div>`).join('');

  const tally = {};
  today.forEach(s => s.items.forEach(i => tally[i.name] = (tally[i.name] || 0) + i.n));
  const top = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 5);
  $('#top').innerHTML = top.map(([n, c]) => `<li>${n}<span>${c} คู่</span></li>`).join('') || '<li class="empty">ยังไม่มีการขายวันนี้</li>';

  $('#recent').innerHTML = today.slice(-8).reverse().map(s => `<li>
    <span>บิล #${s.no} · ${new Date(s.t).toLocaleTimeString('th-TH')} · ${s.method} · ${s.by}</span><b>${baht(s.total)}</b></li>`).join('')
    || '<li class="empty">เมื่อมีการชำระเงิน บิลจะแสดงที่นี่ทันที</li>';
}

function renderAll() { renderCats(); renderShop(); renderCart(); renderSum(); if (me.role === 'เจ้าของร้าน') renderBack(); }

/* ---------- เรียลไทม์ ---------- */
setInterval(() => { if (me) { $('#clock').textContent = new Date().toLocaleString('th-TH'); } }, 1000);
setInterval(() => me && renderSum(), 30000); // เปลี่ยนวันอัตโนมัติ
window.addEventListener('storage', () => { // อีกแท็บ/เครื่องเดียวกันขายของ → อัปเดตทันที
  products = L(PK, products);
  if (me) renderAll();
});

function toast(t) {
  const el = $('#toast'); el.textContent = t; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------- หลังร้าน (เจ้าของร้านเท่านั้น) ---------- */
function show(v) {
  ['shop', 'sum', 'back', 'help'].forEach(x => $('#' + x).hidden = x !== v);
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
}

function renderBack() {
  const sales = L('sx_sales', []), week = Date.now() - 7 * 864e5, sold = {};
  sales.filter(s => s.t >= week).forEach(s => s.items.forEach(i => sold[i.id] = (sold[i.id] || 0) + i.n));
  $('#bstats').innerHTML = [
    ['มูลค่าสต๊อก (ตามราคาขาย)', baht(sum(products.map(p => p.price * p.stock)))],
    ['รองเท้าในคลัง (คู่)', sum(products.map(p => p.stock))],
    ['สินค้าใกล้หมด (≤ 5 คู่)', products.filter(p => p.stock <= 5).length],
    ['ยอดขายสะสม', baht(sum(sales.map(s => s.total)))],
  ].map(([l, v]) => `<div class="stat"><span>${l}</span><b>${v}</b></div>`).join('');

  const tips = [];
  products.forEach(p => {
    const v = (sold[p.id] || 0) / 7;
    if (p.stock === 0) tips.push(['red', `<b>${p.name}</b> หมดสต๊อกแล้ว ควรสั่งเพิ่มทันที ไม่งั้นเสียโอกาสขาย`]);
    else if (v > 0 && p.stock / v < 7) tips.push(['org', `<b>${p.name}</b> ขายเฉลี่ย ${v.toFixed(1)} คู่/วัน สต๊อกพอขายอีกราว ${Math.floor(p.stock / v)} วัน ควรสั่งเพิ่ม`]);
    else if (p.stock <= 5) tips.push(['org', `<b>${p.name}</b> เหลือ ${p.stock} คู่ ใกล้หมดแล้ว`]);
    else if (p.stock >= 30 && !sold[p.id]) tips.push(['yel', `<b>${p.name}</b> มี ${p.stock} คู่ แต่ไม่ขายออกใน 7 วัน ลองทำโปรโมชันหรือจัดวางหน้าร้านใหม่`]);
  });
  if (!sales.length) tips.push(['blue', 'ยังไม่มีประวัติการขาย คำแนะนำเรื่องความเร็วในการขายจะเริ่มแสดงเมื่อมีการขายจริง']);
  $('#tips').innerHTML = tips.map(([c, t]) => `<li class="t-${c}">${t}</li>`).join('') || '<li class="t-blue">สต๊อกอยู่ในเกณฑ์ดี ไม่มีรายการที่ต้องรีบจัดการ</li>';

  $('#ptable').innerHTML = products.map(p => `<tr><td><img src="${pic(p)}" alt=""></td><td>${p.name}</td><td>${p.cat}</td><td>${baht(p.price)}</td>
    <td class="${p.stock <= 5 ? 'lowtxt' : ''}">${p.stock}</td>
    <td><button class="ghost" data-edit="${p.id}">แก้ไข</button> <button class="ghost" data-del="${p.id}">ลบ</button></td></tr>`).join('');

  $('#stable').innerHTML = sales.slice(-50).reverse().map(s => `<tr><td>#${s.no}</td><td>${new Date(s.t).toLocaleString('th-TH')}</td><td>${s.by}</td><td>${s.method}</td>
    <td>${s.items.map(i => i.name + ' ×' + i.n).join(', ')}</td><td>${baht(s.total)}</td></tr>`).join('')
    || '<tr><td colspan="6" class="empty">ยังไม่มีบิล</td></tr>';

  $('#team').innerHTML = L('sx_users', []).map(u => `<li><span><b>${u.name}</b> (${u.user}) · ${u.role}</span>
    ${u.role === 'พนักงาน' ? `<button class="ghost" data-rmuser="${u.user}">ลบบัญชี</button>` : ''}</li>`).join('');
}

let editId = null, newImg;
function openForm(id) {
  editId = id; newImg = undefined;
  const p = products.find(x => x.id == id) || { name: '', cat: 'วิ่ง', price: '', stock: '', c1: '#FF5A1F', c2: '#DCE4FF' };
  $('#ptitle').textContent = id ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่';
  $('#pname').value = p.name; $('#pcat').value = p.cat; $('#ppr').value = p.price; $('#pst').value = p.stock;
  $('#pc1').value = p.c1; $('#pimg').value = ''; $('#ppre').src = pic(p);
  $('#catlist').innerHTML = [...new Set(products.map(x => x.cat))].map(c => `<option value="${c}">`).join('');
  $('#pdlg').showModal();
}

document.addEventListener('click', e => {
  const d = (e.target.closest('button') || {}).dataset; if (!d) return;
  if ('new' in d) openForm(null);
  if (d.edit) openForm(d.edit);
  if (d.del && confirm('ลบสินค้านี้ออกจากระบบ? (ประวัติการขายเดิมยังอยู่)')) {
    products = products.filter(p => p.id != d.del); delete cart[d.del]; S(PK, products); renderAll(); toast('ลบสินค้าแล้ว');
  }
  if (d.rmuser && confirm('ลบบัญชีพนักงานนี้?')) { S('sx_users', L('sx_users', []).filter(u => u.user !== d.rmuser)); renderBack(); }
});
$('#pcancel').onclick = () => $('#pdlg').close();
$('#pclr').onclick = () => { newImg = ''; const p = products.find(x => x.id == editId) || {}; $('#ppre').src = shoe({ ...p, c1: $('#pc1').value, c2: p.c2 || '#DCE4FF', img: '' }); };
$('#pc1').oninput = () => { if (!newImg) $('#pclr').click(); };

$('#pimg').onchange = e => { // ย่อรูปก่อนเก็บ เพื่อไม่ให้พื้นที่เบราว์เซอร์เต็ม
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas'), k = Math.min(1, 480 / im.width);
      c.width = im.width * k; c.height = im.height * k;
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      newImg = c.toDataURL('image/jpeg', .8); $('#ppre').src = newImg;
    };
    im.src = r.result;
  };
  r.readAsDataURL(f);
};

$('#pf').onsubmit = e => {
  e.preventDefault();
  let p = products.find(x => x.id == editId);
  if (!p) { p = { id: Math.max(0, ...products.map(x => x.id)) + 1, c2: '#DCE4FF' }; products.push(p); }
  Object.assign(p, { name: $('#pname').value.trim(), cat: $('#pcat').value.trim(), price: +$('#ppr').value, stock: +$('#pst').value, c1: $('#pc1').value });
  if (newImg !== undefined) p.img = newImg;
  if ((cart[p.id] || 0) > p.stock) p.stock ? cart[p.id] = p.stock : delete cart[p.id];
  try { S(PK, products); } catch { return toast('พื้นที่จัดเก็บเต็ม ลองใช้รูปที่เล็กลง'); }
  $('#pdlg').close(); renderAll(); toast('บันทึกสินค้าแล้ว');
};

$('#csv').onclick = () => { // ส่งออกประวัติการขายเป็น CSV (เปิดใน Excel ได้)
  const rows = [['บิล', 'เวลา', 'ผู้ขาย', 'ชำระ', 'รายการ', 'ยอดรวม'], ...L('sx_sales', []).map(s =>
    [s.no, new Date(s.t).toLocaleString('th-TH'), s.by, s.method, s.items.map(i => i.name + ' x' + i.n).join(' | '), s.total])];
  const csv = '\ufeff' + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'stridex-sales.csv'; a.click();
};

boot();
