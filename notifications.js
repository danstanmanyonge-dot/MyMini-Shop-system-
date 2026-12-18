document.addEventListener('DOMContentLoaded', () => {
  const bellBtn = document.getElementById('bellBtn');
  const panel = document.getElementById('notifPanel');
  const list = document.getElementById('notifList');
  const countEl = document.getElementById('bellCount');
  if(!bellBtn) return;

  function somaNotifs(){
    let madeni = JSON.parse(localStorage.getItem('madeniDuka') || '[]');
    list.innerHTML = "";
    let notifs = [];
    
    // --- 1. MADENI - NYEKUNDU - SASA NA SIZE + PCS + BEI ---
    let walionadeni = madeni.filter(m => (Number(m.kiasi) - Number(m.amelipa || 0)) > 0);
    walionadeni.forEach(m => {
      let baki = Number(m.kiasi) - Number(m.amelipa || 0);
      let maelezo = m.bidhaa || 'Bidhaa';
      if(m.size) maelezo += ' - ' + m.size;
      if(m.pcs) maelezo += ' x' + m.pcs + 'pcs';
      if(m.bei) maelezo += ' @' + m.bei;
      notifs.push(`<div class="notif-deni">🔴 <b>${m.jina}</b><span class="sw"> hajalipa</span><span class="en"> Unpaid</span><br><span class="sw">Deni</span><span class="en">Debt</span>: Ksh ${baki} - ${maelezo}</div>`);
    });

    // --- 2. STOCK KWA KILA SIZE - MACHUNGWA ---
    let bidhaaMpya = JSON.parse(localStorage.getItem('dukaBidhaaMpya') || '[]');
    let stockMap = JSON.parse(localStorage.getItem('dukaStock') || '{}');

    // Bidhaa za msingi - na Sizes zake na Stock yake
    let bidhaaZaMsingiStock = [
      { id: 1, jina_sw: "Mafuta ya Kupika", sizes: [{label:"500ml", idadi: stockMap["1|500ml"] ?? 10}, {label:"1L", idadi: stockMap["1|1L"] ?? 10}, {label:"2L", idadi: stockMap["1|2L"] ?? 5}] },
      { id: 2, jina_sw: "Unga wa Mahindi", sizes: [{label:"1kg", idadi: stockMap["2|1kg"] ?? 15}, {label:"2kg", idadi: stockMap["2|2kg"] ?? 15}] },
      { id: 3, jina_sw: "Vinywaji", sizes: [{label:"300ml", idadi: stockMap["3|300ml"] ?? 20}, {label:"500ml", idadi: stockMap["3|500ml"] ?? 20}] },
      { id: 4, jina_sw: "Maji Safi ya Kunywa", sizes: [{label:"300ml", idadi: stockMap["4|300ml"] ?? 20}, {label:"400ml", idadi: stockMap["4|400ml"] ?? 15}, {label:"500ml", idadi: stockMap["4|500ml"] ?? 10}] },
      { id: 5, jina_sw: "Mchele", sizes: [{label:"1kg", idadi: stockMap["5|1kg"] ?? 12}, {label:"2kg", idadi: stockMap["5|2kg"] ?? 12}] },
      { id: 6, jina_sw: "Sukari", sizes: [{label:"500g", idadi: stockMap["6|500g"] ?? 8}, {label:"1kg", idadi: stockMap["6|1kg"] ?? 8}] },
      { id: 7, jina_sw: "Chumvi", sizes: [{label:"1kg", idadi: stockMap["7|1kg"] ?? 10}, {label:"2kg", idadi: stockMap["7|2kg"] ?? 10}] },
      { id: 8, jina_sw: "Sabuni ya Usafi 500g", sizes: [{label:"500g", idadi: stockMap["8|500g"] ?? 15}, {label:"1kg", idadi: stockMap["8|1kg"] ?? 10}] },
      { id: 9, jina_sw: "Sharubati", sizes: [{label:"500ml", idadi: stockMap["9|500ml"] ?? 18}, {label:"1L", idadi: stockMap["9|1L"] ?? 10}] }
    ];

    // Bidhaa za msingi - kila Size peke yake
    bidhaaZaMsingiStock.forEach(b => {
      b.sizes.forEach(s => {
        let idadi = Number(s.idadi ?? 10);
        if(idadi <= 2){
          notifs.push(`<div class="notif-stock">🟠 <b>${b.jina_sw} - ${s.label}</b> <span class="sw">imebaki</span><span class="en">left</span> ${idadi} <span class="sw">tu!</span><span class="en">only!</span></div>`);
        }
      });
    });

    // Bidhaa mpya - kila Size peke yake
    bidhaaMpya.forEach(b => {
      let jina = b.jina_sw || b.jina || "Bidhaa";
      if(b.sizes && b.sizes.length > 0){
        b.sizes.forEach(s => {
          let key = String(b.id) + "|" + s.label;
          let idadi = Number(stockMap[key] ?? s.idadi ?? b.idadi ?? 10);
          if(idadi <= 2){
            notifs.push(`<div class="notif-stock">🟠 <b>${jina} - ${s.label}</b> <span class="sw">imebaki</span><span class="en">left</span> ${idadi} <span class="sw">tu!</span><span class="en">only!</span></div>`);
          }
        });
      } else {
        let idadi = Number(b.idadi ?? 10);
        if(idadi <= 2){
          notifs.push(`<div class="notif-stock">🟠 <b>${jina}</b> <span class="sw">imebaki</span><span class="en">left</span> ${idadi} <span class="sw">tu!</span><span class="en">only!</span></div>`);
        }
      }
    });

    // --- ONYESHA ZOTE ---
    if(notifs.length === 0){
      list.innerHTML = "<p style='font-size:0.85rem; text-align:center;'>Hakuna madeni ✅</p>";
      countEl.style.display = "none";
    } else {
      list.innerHTML = notifs.join("");
      countEl.textContent = notifs.length;
      countEl.style.display = "block";
    }

    // Badilisha pia kadi ya "Bidhaa zilizo pungua" kwenye index.html
    let lowCount = notifs.filter(n => n.includes('notif-stock')).length;
    document.querySelectorAll('.price-card .transaction').forEach(el => {
      if(el.textContent.includes('Vifaa') || el.textContent.includes('0 Vifaa')){
        el.textContent = lowCount + ' Vifaa';
      }
    });
  }

  bellBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if(!panel.contains(e.target)) panel.classList.remove('open');
  });

  somaNotifs();
  setInterval(somaNotifs, 5000);
});