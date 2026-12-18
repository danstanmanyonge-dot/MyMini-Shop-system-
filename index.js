//my POS shop system
if (localStorage.getItem("ameshalogin") !== "ndio") {
  window.location.href = "login.html";
}

document.addEventListener('DOMContentLoaded', () => {

  const jinaLaDuka = localStorage.getItem('dukaJina') || 'Duka Langu';
  const logoEl = document.querySelector('.logo-identifier');
  if (logoEl) logoEl.innerHTML = '<span>' + jinaLaDuka + '</span>';

  const bidhaaZaMsingi = [
    { id: 1, jina_sw: "Mafuta ya Kupika", jina_en: "Cooking Oil", bei: 350, picha: "https://i.postimg.cc/xdZw0wjr/IMG-20261023-WA0524.jpg", sizes: [{label:"500ml", bei:180, idadi:10}, {label:"1L", bei:350, idadi:10}, {label:"2L", bei:650, idadi:5}], idadi: 10 },
    { id: 2, jina_sw: "Unga wa Mahindi", jina_en: "Maize Flour", bei: 190, picha: "https://i.postimg.cc/9FyN64w1/IMG-20261023-WA9197.jpg", sizes: [{label:"1kg", bei:95, idadi:15}, {label:"2kg", bei:190, idadi:15}], idadi: 15 },
    { id: 3, jina_sw: "Vinywaji", jina_en: "Drinks", bei: 40, picha: "https://i.postimg.cc/SKPByBQb/IMG-20261023-WA2735.jpg", sizes: [{label:"300ml", bei:40, idadi:20}, {label:"500ml", bei:60, idadi:20}], idadi: 20 },
    { id: 4, jina_sw: "Maji Safi ya Kunywa", jina_en: "Clean Drinking Water", bei: 50, picha: "https://i.postimg.cc/Pq7gtgXg/IMG-20261023-WA6488.jpg", sizes: [{label:"300ml", bei:50, idadi:20}, {label:"400ml", bei:100, idadi:15}, {label:"500ml", bei:150, idadi:10}], idadi: 20 },
    { id: 5, jina_sw: "Mchele", jina_en: "Rice", bei: 320, picha: "https://i.postimg.cc/RFKJGzqX/IMG-20261023-WA7016.jpg", sizes: [{label:"1kg", bei:160, idadi:12}, {label:"2kg", bei:320, idadi:12}], idadi: 12 },
    { id: 6, jina_sw: "Sukari", jina_en: "Sugar", bei: 160, picha: "https://i.postimg.cc/9X9YgvvV/IMG-20261023-WA0445.jpg", sizes: [{label:"500g", bei:80, idadi:8}, {label:"1kg", bei:160, idadi:8}], idadi: 8 },
    { id: 7, jina_sw: "Chumvi", jina_en: "Salt", bei: 100, picha: "https://i.postimg.cc/T1WyhvX8/IMG-20261023-WA3230.jpg", sizes: [{label:"1kg", bei:50, idadi:10}, {label:"2kg", bei:100, idadi:10}], idadi: 10 },
    { id: 8, jina_sw: "Sabuni ya Usafi 500g", jina_en: "Cleaning Soap 500g", bei: 50, picha: "https://i.postimg.cc/cJzpsp1y/IMG-20261023-WA7114.jpg", sizes: [{label:"500g", bei:50, idadi:15}, {label:"1kg", bei:90, idadi:10}], idadi: 15 },
    { id: 9, jina_sw: "Sharubati", jina_en: "Juice", bei: 80, picha: "https://i.postimg.cc/Kzgd40js/IMG-20261023-WA9271.jpg", sizes: [{label:"500ml", bei:80, idadi:18}, {label:"1L", bei:150, idadi:10}], idadi: 18 }
  ];

  const bidhaaZaKujaza = JSON.parse(localStorage.getItem('dukaBidhaaMpya') || '[]');
  const zilizofutwa = JSON.parse(localStorage.getItem('dukaBidhaaZilizofutwa') || '[]');
  let bidhaaZangu = [...bidhaaZaMsingi, ...bidhaaZaKujaza].filter(b => !zilizofutwa.includes(String(b.id)));

  // Kwa bidhaa za zamani ambazo hazina idadi kwa size, weka idadi ya jumla
  bidhaaZangu.forEach(b => {
    if(!b.sizes) b.sizes = [{label:"1", bei:b.bei, idadi:b.idadi ?? 10}];
    b.sizes.forEach(s => { if(s.idadi === undefined) s.idadi = b.idadi ?? 10; });
  });

  let jumlaMauzoLeo = Number(localStorage.getItem('dukaJumlaMauzo') || 0);
  let jumlaPcsLeo = Number(localStorage.getItem('dukaJumlaPcs') || 0);

  // ===== STOCK KWA KILA SIZE =====
  function hifadhiStock(){
    let stockMap = {};
    bidhaaZangu.forEach(b => {
      b.sizes.forEach(s => stockMap[String(b.id)+"|"+s.label] = s.idadi);
      stockMap[String(b.id)] = b.idadi;
    });
    localStorage.setItem('dukaStock', JSON.stringify(stockMap));
    let zilizohifadhiwa = JSON.parse(localStorage.getItem('dukaBidhaaMpya') || '[]');
    zilizohifadhiwa.forEach(s => {
      let halisi = bidhaaZangu.find(b => String(b.id) === String(s.id));
      if(halisi){ s.idadi = halisi.idadi; s.sizes = halisi.sizes; }
    });
    localStorage.setItem('dukaBidhaaMpya', JSON.stringify(zilizohifadhiwa));
  }
  function rudishaStock(){
    let stockMap = JSON.parse(localStorage.getItem('dukaStock') || '{}');
    bidhaaZangu.forEach(b => {
      b.sizes.forEach(s => {
        let key = String(b.id)+"|"+s.label;
        if(stockMap[key] !== undefined) s.idadi = stockMap[key];
      });
      if(stockMap[String(b.id)] !== undefined) b.idadi = stockMap[String(b.id)];
    });
  }

  function getActiveSizeIndex(card){
  let btns = [...card.querySelectorAll('.quantity')];
  if(btns.length === 1) return 0;
  let idx = btns.findIndex(btn => btn.classList.contains('active'));
  return idx === -1 ? 1 : idx;
  }

  function choraBidhaa() {
    const grid = document.querySelector('.products-grid');
    if (!grid) return;
    grid.innerHTML = "";
    bidhaaZangu.forEach(bidhaa => {
      let sizesHTML = bidhaa.sizes.map((s, i) => 
        `<button type="button" class="quantity ${i === 1 || bidhaa.sizes.length === 1 ? 'active' : ''}" data-price="${s.bei}" data-size="${s.label}">${s.label} - ${s.bei} (${s.idadi}pcs)</button>`
      ).join("");
      grid.insertAdjacentHTML('beforeend', `
        <div class="product-container" data-id="${bidhaa.id}">
          <button type="button" class="delete-product" data-id="${bidhaa.id}" style="position:absolute; top:5px; right:5px; background:#ff2d2d; color:white; border:none; border-radius:50%; width:28px; height:28px; cursor:pointer; z-index:2;">✕</button>
          <img src="${bidhaa.picha}" alt="${bidhaa.jina_sw}">
          <h2 class="product"><span class="sw">${bidhaa.jina_sw}</span><span class="en">${bidhaa.jina_en}</span></h2>
          <p class="price">Ksh <span class="price-value">${bidhaa.bei}</span></p>
          <p style="font-size:0.8rem; color:#666;">Stock: <span class="stock-value">${bidhaa.sizes[1]?.idadi ?? bidhaa.sizes[0]?.idadi}</span> pcs - <span class="stock-size-label">${bidhaa.sizes[1]?.label ?? bidhaa.sizes[0]?.label}</span></p>
          <button type="button" class="add-stock-btn" data-id="${bidhaa.id}" style="background:#B8FF00; border:none; padding:4px 8px; border-radius:8px; font-size:0.75rem; cursor:pointer; font-weight:700;">+ Ongeza Stock</button>
          <small class="sticker"><span class="sw">Chagua Ukubwa</span><span class="en">Choose Size</span></small>
          <div class="vareties">${sizesHTML}</div>
          <div class="sales-btn">
            <button type="button" class="subtract-btn">-</button>
            <span class="items-pcs">0pcs</span>
            <button type="button" class="add-btn">+</button>
          </div>
        </div>`);
    });
  }

  function updateTotal(){
    let total = 0; let totalPcs = 0;
    document.querySelectorAll('.product-container').forEach((card) => {
      const count = parseInt(card.querySelector('.items-pcs').textContent) || 0;
      const price = parseInt(card.querySelector('.price-value').textContent) || 0;
      total += count * price; totalPcs += count;
    });
    const totalSalesEl = document.getElementById('total-sales');
    if(totalSalesEl) totalSalesEl.textContent = 'ksh ' + (jumlaMauzoLeo + total);
    const totalPcsEl = document.getElementById('total-pcs');
    if(totalPcsEl) totalPcsEl.textContent = (jumlaPcsLeo + totalPcs) + ' Pcs';
    const dailyEl = document.querySelector('.daily-sales');
    if(dailyEl) dailyEl.textContent = (jumlaMauzoLeo + total).toFixed(2);
  }

  function hifadhiCart(){
    let cart = {};
    document.querySelectorAll('.product-container').forEach(card => {
      let jina = card.querySelector('.product .sw')?.textContent || card.querySelector('.product')?.textContent;
      let count = parseInt(card.querySelector('.items-pcs').textContent) || 0;
      let price = card.querySelector('.price-value').textContent;
      if(count > 0) cart[jina] = { count: count, price: price, sizeIdx: getActiveSizeIndex(card) };
    });
    localStorage.setItem('dukaCart', JSON.stringify(cart));
  }

  function rudishaCart(){
    const savedCart = JSON.parse(localStorage.getItem('dukaCart') || '{}');
    document.querySelectorAll('.product-container').forEach(card => {
      let jina = card.querySelector('.product .sw')?.textContent;
      if (savedCart[jina]) {
        card.querySelector('.items-pcs').textContent = savedCart[jina].count + "pcs";
        card.querySelector('.price-value').textContent = savedCart[jina].price;
        card.querySelectorAll('.quantity').forEach((btn, idx) => {
          btn.classList.toggle('active', idx === (savedCart[jina].sizeIdx ?? 1));
        });
        let bidhaa = bidhaaZangu.find(b => String(b.id) === String(card.dataset.id));
        if(bidhaa){
          let s = bidhaa.sizes[savedCart[jina].sizeIdx ?? 1] || bidhaa.sizes[0];
          if(card.querySelector('.stock-value')) card.querySelector('.stock-value').textContent = s.idadi;
          if(card.querySelector('.stock-size-label')) card.querySelector('.stock-size-label').textContent = s.label;
        }
      }
    });
    updateTotal();
  }

  function fungaButtons(){
    document.querySelectorAll(".add-btn").forEach((button) =>{
      button.onclick = () =>{
        const card = button.closest('.product-container');
        const bidhaa = bidhaaZangu.find(b => String(b.id) === String(card.dataset.id));
        if(!bidhaa) return;
        let idx = getActiveSizeIndex(card);
        let sizeObj = bidhaa.sizes[idx];
        if((sizeObj.idadi ?? 0) <= 0){ alert('Stock imeisha kwa ' + bidhaa.jina_sw + ' ' + sizeObj.label + '!'); return; }
        let pcsElement = card.querySelector('.items-pcs');
        let count = parseInt(pcsElement.textContent) || 0;
        count += 1; pcsElement.textContent = count + "pcs";
        sizeObj.idadi -= 1;
        card.querySelector('.stock-value').textContent = sizeObj.idadi;
        card.querySelector('.stock-size-label').textContent = sizeObj.label;
        card.querySelectorAll('.quantity')[idx].textContent = `${sizeObj.label} - ${sizeObj.bei} (${sizeObj.idadi}pcs)`;
        hifadhiStock(); updateTotal(); hifadhiCart();
      };
    });
    document.querySelectorAll(".subtract-btn").forEach((button) => {
      button.onclick = () =>{
        const card = button.closest('.product-container');
        const bidhaa = bidhaaZangu.find(b => String(b.id) === String(card.dataset.id));
        let pcsElement = card.querySelector('.items-pcs');
        let count = parseInt(pcsElement.textContent) || 0;
        if(count > 0){
          count -= 1; pcsElement.textContent = count + "pcs";
          if(bidhaa){
            let idx = getActiveSizeIndex(card);
            let sizeObj = bidhaa.sizes[idx];
            sizeObj.idadi += 1;
            card.querySelector('.stock-value').textContent = sizeObj.idadi;
            card.querySelectorAll('.quantity')[idx].textContent = `${sizeObj.label} - ${sizeObj.bei} (${sizeObj.idadi}pcs)`;
            hifadhiStock();
          }
          updateTotal(); hifadhiCart();
        }
      };
    });
    document.querySelectorAll(".quantity").forEach((button) =>{
      button.onclick = () =>{
        const card = button.closest('.product-container');
        const bidhaa = bidhaaZangu.find(b => String(b.id) === String(card.dataset.id));
        card.querySelector('.price-value').textContent = button.dataset.price;
        card.querySelectorAll('.quantity').forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');
        if(bidhaa){
          let idx = getActiveSizeIndex(card);
          let s = bidhaa.sizes[idx];
          card.querySelector('.stock-value').textContent = s.idadi;
          card.querySelector('.stock-size-label').textContent = s.label;
        }
        updateTotal(); hifadhiCart();
      };
    });
    document.querySelectorAll(".add-stock-btn").forEach((btn) =>{
      btn.onclick = () => {
        const bidhaa = bidhaaZangu.find(b => String(b.id) === String(btn.dataset.id));
        if(!bidhaa) return;
        let list = bidhaa.sizes.map((s,i)=> (i+1)+". "+s.label+" (sasa "+s.idadi+")").join("\n");
        let chaguo = Number(prompt("Ongeza Stock kwa size gani?\n"+list+"\nWeka namba: 1, 2, 3"));
        if(!chaguo || chaguo < 1 || chaguo > bidhaa.sizes.length) return;
        let ongeza = Number(prompt("Ongeza PCs ngapi kwa " + bidhaa.jina_sw + " " + bidhaa.sizes[chaguo-1].label + "?"));
        if(!ongeza || ongeza <= 0) return;
        bidhaa.sizes[chaguo-1].idadi += ongeza;
        hifadhiStock(); choraBidhaa(); fungaButtons(); rudishaCart();
        alert(bidhaa.jina_sw + " " + bidhaa.sizes[chaguo-1].label + " sasa ina Stock: " + bidhaa.sizes[chaguo-1].idadi);
      };
    });
    document.querySelectorAll(".delete-product").forEach((btn) =>{
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = String(btn.dataset.id);
        const card = btn.closest('.product-container');
        const jina = card.querySelector('.product .sw')?.textContent || "bidhaa";
        if(!confirm("Ufute " + jina + "?")) return;
        bidhaaZangu = bidhaaZangu.filter(b => String(b.id) !== id);
        let mpya = JSON.parse(localStorage.getItem('dukaBidhaaMpya') || '[]').filter(b => String(b.id) !== id);
        localStorage.setItem('dukaBidhaaMpya', JSON.stringify(mpya));
        if(!zilizofutwa.includes(id)) { zilizofutwa.push(id); localStorage.setItem('dukaBidhaaZilizofutwa', JSON.stringify(zilizofutwa)); }
        choraBidhaa(); fungaButtons(); rudishaCart();
      };
    });
  }

  rudishaStock();
  choraBidhaa();
  fungaButtons();
  rudishaCart();

  const langButtons = document.querySelectorAll('.language-toggle button');
  const searchInput = document.getElementById('only-input');
  function setLanguage(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'sw' ? 'sw' : 'en';
    if (searchInput) searchInput.placeholder = lang === 'sw' ? searchInput.dataset.phSw : searchInput.dataset.phEn;
    langButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
    localStorage.setItem('dukaLang', lang);
  }
  langButtons.forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));
  setLanguage(localStorage.getItem('dukaLang') || 'sw');

  (function(){
    var humberger = document.querySelector('.humberg');
    var side = document.getElementById('sideMenu');
    if(!humberger || !side) return;
    function closeSide(){ side.classList.remove('open'); if(humberger) humberger.classList.remove('rotated'); }
    humberger.addEventListener('click', function(e){ e.stopPropagation(); side.classList.toggle('open'); humberger.classList.toggle('rotated'); });
    document.addEventListener('click', function(e){ if(side.classList.contains('open') && !side.contains(e.target) && !humberger.contains(e.target)) closeSide(); });
    side.addEventListener('click', function(e){ if(e.target.closest('a')) closeSide(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeSide(); });
  })();

  let totalProfit = parseFloat(localStorage.getItem('dukaProfit')) || 0;
  const profitEl = document.querySelector('.profit');
  if(profitEl) profitEl.textContent = totalProfit.toFixed(2);

  const newSalesBtn = document.getElementById('new-sales');
  if(newSalesBtn){
    newSalesBtn.addEventListener('click', () => {
      let currentTotal = 0; let currentPcs = 0;
      document.querySelectorAll('.product-container').forEach((card) => {
        const count = parseInt(card.querySelector('.items-pcs').textContent) || 0;
        const price = parseInt(card.querySelector('.price-value').textContent) || 0;
        currentTotal += count * price; currentPcs += count;
      });
      if (currentTotal === 0) { alert('Hakuna bidhaa iliyochaguliwa!'); return; }
      let faidaAsilimia = Number(localStorage.getItem('dukaFaida') || 20) / 100;
      totalProfit += currentTotal * faidaAsilimia;
      if(profitEl) profitEl.textContent = totalProfit.toFixed(2);
      localStorage.setItem('dukaProfit', totalProfit);
      jumlaMauzoLeo += currentTotal; jumlaPcsLeo += currentPcs;
      localStorage.setItem('dukaJumlaMauzo', jumlaMauzoLeo);
      localStorage.setItem('dukaJumlaPcs', jumlaPcsLeo);
      alert('Mauzo yamekamilika! Jumla: Ksh ' + currentTotal.toFixed(2) + ' | Faida: Ksh ' + (currentTotal * faidaAsilimia).toFixed(2));
      document.querySelectorAll('.items-pcs').forEach((el) => el.textContent = '0pcs');
      localStorage.removeItem('dukaCart');
      hifadhiStock(); updateTotal();
    });
  }

  const searchBoxInput = document.getElementById('only-input');
  if(searchBoxInput){
    searchBoxInput.addEventListener('input', (e) => {
      const word = e.target.value.toLowerCase().trim();
      document.getElementById('sideMenu')?.classList.remove('open');
      document.querySelector('.humberg')?.classList.remove('rotated');
      document.querySelectorAll('.product-container').forEach((card) => {
        const name = card.querySelector('.product').textContent.toLowerCase();
        card.style.display = name.includes(word) ? '' : 'none';
      });
    });
  }
  document.querySelector('.search-box')?.addEventListener('submit', (e) => e.preventDefault());

  const prodModal = document.getElementById('addProductModal');
  const debtModal = document.getElementById('addDebtModal');
  const productAddBtn = document.getElementById('product-add');
  const newDebtsBtn = document.getElementById('new-debts');
  if(productAddBtn && prodModal) productAddBtn.onclick = () => prodModal.style.display = 'flex';
  if(newDebtsBtn && debtModal) {
    newDebtsBtn.onclick = () => {
      const sel = document.getElementById('debtProduct');
      if(sel){
        sel.innerHTML = '<option value="">-- Chagua Bidhaa --</option>';
        bidhaaZangu.forEach(b => {
          let opt = document.createElement('option');
          opt.value = b.id; opt.textContent = b.jina_sw;
          sel.appendChild(opt);
        });
      }
      debtModal.style.display = 'flex';
    };
  }
  document.querySelectorAll('.close-modal').forEach(b => b.onclick = () => {
    if(prodModal) prodModal.style.display = 'none';
    if(debtModal) debtModal.style.display = 'none';
  });

  // SAVE PRODUCT - na Stock kwa kila Size
  const saveProductBtn = document.getElementById('saveProduct');
  if(saveProductBtn){
    saveProductBtn.onclick = () => {
      const name = document.getElementById('newProdName').value.trim();
      const price = Number(document.getElementById('newProdPrice').value) || 0;
      const img = document.getElementById('newProdImg').value || 'https://via.placeholder.com/150';
      const stockJumla = Number(document.getElementById('newProdStock')?.value) || 10;
      if(!name) return alert('Weka jina la bidhaa!');
      let sizes = [];
      for(let i=1; i<=3; i++){
        const label = document.getElementById('newProdSize'+i)?.value.trim();
        const sBei = Number(document.getElementById('newProdSizePrice'+i)?.value) || 0;
        const sStock = Number(document.getElementById('newProdSizeStock'+i)?.value);
        if(label && sBei) sizes.push({label, bei: sBei, idadi: isNaN(sStock) ? stockJumla : sStock});
      }
      if(sizes.length === 0){
        if(!price) return alert('Weka bei!');
        sizes = [{label:"1", bei: price, idadi: stockJumla}];
      }
      const bidhaaMpya = { id: Date.now(), jina_sw: name, jina_en: name, bei: sizes[0].bei, picha: img, sizes: sizes, idadi: sizes.reduce((a,s)=>a+s.idadi,0) };
      bidhaaZangu.push(bidhaaMpya); bidhaaZaKujaza.push(bidhaaMpya);
      localStorage.setItem('dukaBidhaaMpya', JSON.stringify(bidhaaZaKujaza));
      hifadhiStock(); choraBidhaa(); fungaButtons(); rudishaCart();
      ['newProdName','newProdPrice','newProdImg','newProdStock'].forEach(id=>{ let el=document.getElementById(id); if(el) el.value=''; });
      for(let i=1;i<=3;i++){ ['newProdSize','newProdSizePrice','newProdSizeStock'].forEach(p=>{ let el=document.getElementById(p+i); if(el) el.value=''; }); }
      if(prodModal) prodModal.style.display = 'none';
      alert('Bidhaa imeongezwa: ' + name);
    };
  }

  // === DENI - SASA KAMA KUUZA ===
  const debtProductSel = document.getElementById('debtProduct');
  const debtSizeSel = document.getElementById('debtSize');
  const debtPcsInput = document.getElementById('debtPcs');
  const debtPriceInput = document.getElementById('debtPrice');
  const debtAmountInput = document.getElementById('debtAmount');
  const debtStockInfo = document.getElementById('debtStockInfo');

  function updateDebtCalc(){
    if(!debtProductSel || !debtSizeSel) return;
    let bidhaa = bidhaaZangu.find(b => String(b.id) === String(debtProductSel.value));
    if(!bidhaa) return;
    let sizeObj = bidhaa.sizes.find(s => s.label === debtSizeSel.value) || bidhaa.sizes[0];
    let pcs = Number(debtPcsInput?.value) || 1;
    if(debtPriceInput) debtPriceInput.value = sizeObj.bei;
    if(debtAmountInput) debtAmountInput.value = sizeObj.bei * pcs;
    if(debtStockInfo) debtStockInfo.textContent = `Stock ya ${sizeObj.label}: ${sizeObj.idadi} pcs - Bei: Ksh ${sizeObj.bei}`;
  }
  if(debtProductSel){
    debtProductSel.addEventListener('change', () => {
      let bidhaa = bidhaaZangu.find(b => String(b.id) === String(debtProductSel.value));
      debtSizeSel.innerHTML = '<option value="">-- Chagua Ukubwa --</option>';
      if(bidhaa){
        bidhaa.sizes.forEach(s => {
          let opt = document.createElement('option');
          opt.value = s.label; opt.textContent = `${s.label} - Ksh ${s.bei} (${s.idadi}pcs)`;
          debtSizeSel.appendChild(opt);
        });
        debtSizeSel.value = bidhaa.sizes[1]?.label || bidhaa.sizes[0]?.label;
      }
      updateDebtCalc();
    });
  }
  if(debtSizeSel) debtSizeSel.addEventListener('change', updateDebtCalc);
  if(debtPcsInput) debtPcsInput.addEventListener('input', updateDebtCalc);

  function updateDebtsDisplay() {
    let madeni = JSON.parse(localStorage.getItem('madeniDuka')) || [];
    let totalDebts = madeni.reduce((sum, m) => sum + Number(m.kiasi), 0);
    const debtsEl = document.querySelector('.debts');
    if(debtsEl) debtsEl.textContent = totalDebts.toFixed(2);
    const cardTransaction = document.querySelectorAll('.price-card .transaction')[2];
    if(cardTransaction) cardTransaction.textContent = 'KSH ' + totalDebts.toFixed(2);
    localStorage.setItem('dukaDebts', totalDebts);
  }
  updateDebtsDisplay();

  const saveDebtBtn = document.getElementById('saveDebt');
  if(saveDebtBtn){
    saveDebtBtn.onclick = () => {
      const name = document.getElementById('debtName').value.trim();
      const prodId = debtProductSel?.value;
      const sizeLabel = debtSizeSel?.value;
      const pcs = Number(debtPcsInput?.value) || 0;
      const bei = Number(debtPriceInput?.value) || 0;
      const amount = Number(debtAmountInput?.value) || 0;
      const itemNyingine = document.getElementById('debtItem')?.value.trim();
      if(!name) return alert('Weka jina la mteja!');
      // Kama amechagua bidhaa kwenye orodha
      if(prodId && sizeLabel){
        let bidhaa = bidhaaZangu.find(b => String(b.id) === String(prodId));
        let sizeObj = bidhaa.sizes.find(s => s.label === sizeLabel);
        if(!pcs || pcs <= 0) return alert('Weka pcs!');
        if(sizeObj.idadi < pcs) return alert('Stock haitoshi! Zimebaki ' + sizeObj.idadi + ' tu kwa ' + sizeLabel);
        sizeObj.idadi -= pcs;
        hifadhiStock(); choraBidhaa(); fungaButtons(); rudishaCart();
        let madeni = JSON.parse(localStorage.getItem('madeniDuka')) || [];
        madeni.push({ id: Date.now().toString(), jina: name, bidhaa: bidhaa.jina_sw + " - " + sizeLabel, size: sizeLabel, pcs: pcs, bei: bei, kiasi: amount, amelipa: 0, simu: '', tarehe: new Date().toLocaleDateString('sw-KE') });
        localStorage.setItem('madeniDuka', JSON.stringify(madeni));
        updateDebtsDisplay();
        alert(name + ' amechukua deni: ' + bidhaa.jina_sw + ' ' + sizeLabel + ' x' + pcs + ' = Ksh ' + amount);
      } else if(itemNyingine && amount){
        // Kama ni bidhaa ambayo haipo kwenye orodha
        let madeni = JSON.parse(localStorage.getItem('madeniDuka')) || [];
        madeni.push({ id: Date.now().toString(), jina: name, bidhaa: itemNyingine, size: '', pcs: pcs || 1, bei: bei || amount, kiasi: amount, amelipa: 0, simu: '', tarehe: new Date().toLocaleDateString('sw-KE') });
        localStorage.setItem('madeniDuka', JSON.stringify(madeni));
        updateDebtsDisplay();
        alert(name + ' amechukua deni la Ksh ' + amount);
      } else {
        return alert('Chagua bidhaa na ukubwa, au andika bidhaa nyingine na kiasi!');
      }
      document.getElementById('debtName').value = '';
      if(debtPcsInput) debtPcsInput.value = '1';
      if(document.getElementById('debtItem')) document.getElementById('debtItem').value = '';
      if(debtModal) debtModal.style.display = 'none';
    };
  }

  updateTotal();
  document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
    e.preventDefault(); localStorage.removeItem("ameshalogin"); window.location.href = "login.html";
  });
  function setTimer(){
    const now = new Date();
    const dateMonth = now.toLocaleDateString("sw-TZ", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true });
    const timerDate = document.getElementById("timer-tarehe");
    if(timerDate) timerDate.textContent = dateMonth;
  }
  setTimer(); setInterval(setTimer, 1000);
});