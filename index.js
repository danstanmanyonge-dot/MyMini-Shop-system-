//my POS shop systes
/*Am using DOMContentLoaded for eficient html loading before executing javascript*/
document.addEventListener('DOMContentLoaded', () => {



   function updateTotal(){
     let total = 0;
     let totalPcs = 0;

     document.querySelectorAll('.product-container').forEach((card) => {
       const pcsText = card.querySelector('.items-pcs').textContent;
       const count = parseInt(pcsText) || 0;


       const priceText = card.querySelector('.price-value').textContent;
       const price = parseInt(priceText) || 0;


       total +=  count *  price;
       totalPcs += count;
       
     });
     document.getElementById('total-sales').textContent = 'ksh ' + total;
     document.getElementById('total-pcs').textContent = totalPcs + ' Pcs';
     document.querySelector('.daily-sales').textContent = total;
     
   }

  

// === LUGHA - ENG / KISW ===
const langButtons = document.querySelectorAll('.language-toggle button');
const searchInput = document.getElementById('only-input');

function setLanguage(lang) {
  // 1. Badilisha lugha kwenye html - CSS itaficha .sw au .en
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.lang = lang === 'sw' ? 'sw' : 'en';

  // 2. Badilisha placeholder ya search
  if (searchInput) {
    searchInput.placeholder = lang === 'sw'
      ? searchInput.dataset.phSw
      : searchInput.dataset.phEn;
  }

  // 3. Weka active kwenye button sahihi
  langButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // 4. Hifadhi ili refresh isirudi KISW
  localStorage.setItem('dukaLang', lang);
}

langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.lang);
  });
});

// Rudisha lugha ya mwisho aliyochagua mtumiaji
const savedLang = localStorage.getItem('dukaLang') || 'sw';
setLanguage(savedLang);


  
  




(function(){
  var humberger = document.querySelector('.humberg');
  var side = document.getElementById('sideMenu');

  function closeSide(){
    side.classList.remove('open');
  }

  // Open / close with button
  humberger.addEventListener('click', function(e){
    e.stopPropagation();
    side.classList.toggle('open');
    humberger.classList.toggle('rotated');
  });

  // Tap anywhere NOT on nav = close
  document.addEventListener('click', function(e){
    if(side.classList.contains('open') && !side.contains(e.target) && !toggle.contains(e.target)){
      closeSide();
    }
  });

  // Tap a link inside nav = close
  side.addEventListener('click', function(e){
    if(e.target.closest('a')){
      closeSide();
    }
  });

  // Escape = close
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeSide();
  });
})();
  



  const allAddButtons = document.querySelectorAll(".add-btn");
  const allSubtractButtons = document.querySelectorAll(".subtract-btn");
  let productSelected = document.querySelector(".items-pcs");
  const itemNotation = "pcs";
  let count = 0; //Hii ndio number 
  

  allAddButtons.forEach((button) =>{
    button.addEventListener('click', () =>{
      const card = button.closest('.product-container');
      let pcsElement = card.querySelector('.items-pcs');
      let count = parseInt(pcsElement.textContent);
      count += 1;
      pcsElement.textContent = count + itemNotation;
      updateTotal();
    });
  });

allSubtractButtons.forEach((button) => {
  button.addEventListener('click', () =>{
    const card = button.closest('.product-container');
    let pcsElement = card.querySelector('.items-pcs');
    let count = parseInt(pcsElement.textContent);
    if(count > 0){
      count -= 1;
      pcsElement.textContent = count + itemNotation;
      
      updateTotal();
    }
  });
});


const allQuantityButtons = document.querySelectorAll(".quantity");

  allQuantityButtons.forEach((button) =>{
    button.addEventListener('click', () =>{
      const card = button.closest('.product-container');
      const newPrice = button.dataset.price;
      const priceElement = card.querySelector('.price-value');
      priceElement.textContent = newPrice;
      
      updateTotal();
      
      card.querySelectorAll('.quantity').forEach((btn) => {
      btn.classList.remove('active');
      });
      button.classList.add('active');
    });
  });




  let totalProfit = parseFloat(localStorage.getItem('dukaProfit')) || 0;
document.querySelector('.profit').textContent = totalProfit.toFixed(2);

document.getElementById('new-sales').addEventListener('click', () => {
  let currentTotal = 0;

  document.querySelectorAll('.product-container').forEach((card) => {
    const count = parseInt(card.querySelector('.items-pcs').textContent) || 0;
    const price = parseInt(card.querySelector('.price-value').textContent) || 0;
    currentTotal += count * price;
  });

  if (currentTotal === 0) {
    alert('Hakuna bidhaa iliyochaguliwa!');
    return;
  }

  // 🤔 Faida tunaihesabu kama 20% ya mauzo kwa sasa
  totalProfit += currentTotal * 0.2;
  document.querySelector('.profit').textContent = totalProfit.toFixed(2);
  localStorage.setItem('dukaProfit', totalProfit);

  alert('Mauzo yamekamilika! Jumla: Ksh ' + currentTotal.toFixed(2));

  // Futa zote kurudi 0pcs
  document.querySelectorAll('.items-pcs').forEach((el) => {
    el.textContent = '0pcs';
  });

  updateTotal();
});





  


  document.getElementById('only-input').addEventListener('input', (e) => {
  const word = e.target.value.toLowerCase().trim();

  // Funga menu ili uone bidhaa zilizochujwa
  document.getElementById('sideMenu').classList.remove('open');
  document.querySelector('.humberg').classList.remove('rotated');

  document.querySelectorAll('.product-container').forEach((card) => {
    const name = card.querySelector('.product').textContent.toLowerCase();
    if (name.includes(word)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
});

// Zuia form isirefresh ukurasa ukibonyeza Enter
document.querySelector('.search-box').addEventListener('submit', (e) => {
  e.preventDefault();
});



// --- MODALS ---
const prodModal = document.getElementById('addProductModal');
const debtModal = document.getElementById('addDebtModal');

document.getElementById('product-add').onclick = () => prodModal.style.display = 'flex';
document.getElementById('new-debts').onclick = () => debtModal.style.display = 'flex';
document.querySelectorAll('.close-modal').forEach(b => b.onclick = () => {
  prodModal.style.display = 'none';
  debtModal.style.display = 'none';
});

// --- SAVE PRODUCT ---
document.getElementById('saveProduct').onclick = () => {
  const name = document.getElementById('newProdName').value;
  const price = document.getElementById('newProdPrice').value || 0;
  const img = document.getElementById('newProdImg').value || 'https://via.placeholder.com/150';
  if(!name) return alert('Weka jina la bidhaa!');
  
  const grid = document.querySelector('.products-grid');
  grid.insertAdjacentHTML('beforeend', `
    <div class="product-container">
      <img src="${img}" alt="${name}">
      <h2 class="product">${name}</h2>
      <p class="price">Ksh <span class="price-value">${price}</span></p>
      <small class="sticker"><span class="sw">Chagua Ukubwa</span><span class="en">Choose Size</span></small>
      <div class="vareties"><button type="button" class="quantity active" data-price="${price}" aria-pressed="true">1 - ${price}</button></div>
      <div class="sales-btn">
        <button type="button" class="subtract-btn">-</button>
        <span class="items-pcs">0pcs</span>
        <button type="button" class="add-btn">+</button>
      </div>
    </div>`);
  prodModal.style.display = 'none';
};

// --- SAVE DEBT ---
let totalDebts = 0;
document.getElementById('saveDebt').onclick = () => {
  const name = document.getElementById('debtName').value;
  const amount = Number(document.getElementById('debtAmount').value || 0);
  if(!name || !amount) return alert('Weka jina na kiasi!');
  totalDebts += amount;
  // Update footer + card
  document.querySelector('.debts').textContent = totalDebts.toFixed(2);
  document.querySelectorAll('.price-card .transaction')[2].textContent = 'KSH ' + totalDebts.toFixed(2);
  alert(name + ' amechukua deni la Ksh ' + amount);
  debtModal.style.display = 'none';
};

//Voice help coming soon as i progress





  


  
  
});

