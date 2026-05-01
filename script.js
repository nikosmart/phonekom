// ============================================================
//  PHONEKOM — prototype (no backend, logs to console)
// ============================================================

const btnSell    = document.getElementById('btn-sell');
const btnBuy     = document.getElementById('btn-buy');
const stanGroup  = document.getElementById('stan-group');
const subtitle   = document.getElementById('form-subtitle');
const submitBtn  = document.getElementById('submit-btn');
const mainForm   = document.getElementById('main-form');
const successEl  = document.getElementById('success-state');
const resetBtn   = document.getElementById('reset-btn');
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('nav-links');

let mode = 'sell'; // 'sell' | 'buy'

const copy = {
  sell: {
    subtitle: 'Podaj model i dane — oddzwonimy z wyceną.',
    submit:   'Wyślij zgłoszenie sprzedaży',
  },
  buy: {
    subtitle: 'Podaj model który szukasz — sprawdzimy dostępność.',
    submit:   'Wyślij zapytanie o zakup',
  },
};

// --- toggle mode ---
function setMode(m) {
  mode = m;
  btnSell.classList.toggle('active', m === 'sell');
  btnBuy.classList.toggle('active',  m === 'buy');
  stanGroup.classList.toggle('hidden', m === 'buy');
  subtitle.textContent  = copy[m].subtitle;
  submitBtn.textContent = copy[m].submit;
}

btnSell.addEventListener('click', () => setMode('sell'));
btnBuy.addEventListener('click',  () => setMode('buy'));

// --- form submit ---
mainForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fd = new FormData(mainForm);
  const lead = {
    type:      mode,                        // 'sell' | 'buy'
    model:     fd.get('model'),
    stan:      mode === 'sell' ? fd.get('stan') : null,
    name:      fd.get('name'),
    phone:     fd.get('phone'),
    email:     fd.get('email') || null,
    created_at: new Date().toISOString(),
  };

  // TODO: send to Supabase / CRM
  console.log('📥 Nowe zgłoszenie:', lead);

  // show success
  mainForm.classList.add('hidden');
  document.querySelector('.form-toggle').style.display = 'none';
  subtitle.style.display = 'none';
  successEl.classList.remove('hidden');
});

// --- reset ---
resetBtn.addEventListener('click', () => {
  mainForm.reset();
  mainForm.classList.remove('hidden');
  document.querySelector('.form-toggle').style.display = '';
  subtitle.style.display = '';
  successEl.classList.add('hidden');
  setMode('sell');
});

// --- hamburger ---
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// close menu on nav link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// --- init icons ---
lucide.createIcons();

// --- FAQ accordion ---
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});
