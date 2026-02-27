// ========================================================
// CONSTANTS & CONFIGURATION
// ========================================================
const RATE = 18.42;
const FEE_PCT = 0.015;
const FEE_FIXED = 0.25;
const MAX_TRANSFER = 10000;
const MIN_TRANSFER = 1;

let timerInt;
let currentPIN = '';
let selectedBank = 'FNB';
let selectedBankAccount = '••••7823';
let registeredEmail = '';
let registeredPhone = '';

// ========================================================
// BANK DATA — full details for info modal
// ========================================================
const BANK_DATA = {
  'Standard Bank': {
    logo: '🏛',
    color: '#0033A0',
    tagline: 'Africa\'s largest bank by assets',
    founded: '1862',
    branches: '1,200+ branches nationwide',
    atms: '8,000+ ATMs',
    swift: 'SBZAZAJJ',
    sortCode: '051001',
    features: ['Instant PayShap transfers', 'UCount Rewards integration', 'Business & personal accounts', 'International transfers'],
    transferTime: '1–2 hours via PayShap',
    fee: 'No additional fee',
    supportedTypes: ['Cheque', 'Savings', 'Transmission', 'Business']
  },
  'FNB': {
    logo: '🏦',
    color: '#007DC5',
    tagline: 'First National Bank – Innovating for 185 years',
    founded: '1838',
    branches: '700+ branches nationwide',
    atms: '5,000+ ATMs',
    swift: 'FIRNZAJJ',
    sortCode: '250655',
    features: ['eBucks Rewards', 'Instant money transfers', 'FNB App rated #1 in SA', 'Free inContact notifications'],
    transferTime: '30 min – 2 hours via PayShap',
    fee: 'No additional fee',
    supportedTypes: ['Cheque', 'Savings', 'RMB Private Bank']
  },
  'Absa': {
    logo: '💼',
    color: '#DC0032',
    tagline: 'Your possibilities, our purpose',
    founded: '1991',
    branches: '800+ branches nationwide',
    atms: '9,000+ ATMs',
    swift: 'ABSAZAJJ',
    sortCode: '632005',
    features: ['CashSend without card', 'Absa Rewards programme', 'Pan-African presence', 'Flexi Core Account'],
    transferTime: '1–2 hours via EFT',
    fee: 'No additional fee',
    supportedTypes: ['Cheque', 'Savings', 'Gold Value', 'Premium']
  },
  'Nedbank': {
    logo: '🟢',
    color: '#007A4D',
    tagline: 'See money differently',
    founded: '1888',
    branches: '700+ branches nationwide',
    atms: '3,600+ ATMs',
    swift: 'NEDSZAJJ',
    sortCode: '198765',
    features: ['PayShap instant payments', 'Greenbacks Rewards', 'Solar-powered banking', 'API open banking'],
    transferTime: '1–3 hours via EFT',
    fee: 'No additional fee',
    supportedTypes: ['Cheque', 'Savings', 'Professional Banking']
  },
  'Capitec': {
    logo: '💚',
    color: '#007DC5',
    tagline: 'Simplified banking for everyone',
    founded: '2001',
    branches: '850+ branches nationwide',
    atms: '4,500+ ATMs',
    swift: 'CABLZAJJ',
    sortCode: '470010',
    features: ['Zero monthly fees on Global One', 'Real-time notifications', 'Multi-save with 9.5% interest', 'SendCash feature'],
    transferTime: '30 min – 1 hour via PayShap',
    fee: 'No additional fee',
    supportedTypes: ['Global One Transact', 'Global One Save', 'Business']
  },
  'Investec': {
    logo: '💎',
    color: '#002060',
    tagline: 'Distinctive. Exceptional. Entrepreneurial.',
    founded: '1974',
    branches: '10 private banking suites',
    atms: 'Shared network via FNB',
    swift: 'IVESZAJJ',
    sortCode: '580105',
    features: ['Private banking focus', 'Platinum bank card', 'Forex expertise', '24/7 private banker access'],
    transferTime: '1–2 hours via SWIFT/EFT',
    fee: 'No additional fee',
    supportedTypes: ['Private Bank Account', 'Business Account']
  },
  'Discovery': {
    logo: '🔵',
    color: '#0033A0',
    tagline: 'Banking that rewards healthy financial behaviour',
    founded: '2018',
    branches: '100+ Discovery Bank advisers',
    atms: 'Shared Nedbank ATM network',
    swift: 'DISCZAJJ',
    sortCode: '679000',
    features: ['Vitality Money rewards', 'Dynamic Interest rates', 'Behaviour-based pricing', 'Full digital banking app'],
    transferTime: '1–2 hours via EFT',
    fee: 'No additional fee',
    supportedTypes: ['Transact', 'Save', 'Gold Card']
  },
  'TymeBank': {
    logo: '🟡',
    color: '#FF6600',
    tagline: 'Real banking. Simply done.',
    founded: '2019',
    branches: '800+ kiosk locations (Pick n Pay & Boxer)',
    atms: 'Shared Nedbank ATM network',
    swift: 'TYMEZAJJ',
    sortCode: '678910',
    features: ['Zero monthly fees', 'MoreTyme buy-now-pay-later', 'GoalSave up to 10% p.a.', '100% digital onboarding'],
    transferTime: '1–2 hours via EFT',
    fee: 'No additional fee',
    supportedTypes: ['Everyday Account', 'Business Account']
  }
};

// ========================================================
// SCREEN NAVIGATION
// ========================================================
function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
    screen.setAttribute('aria-hidden', 'true');
    screen.style.display = '';
  });

  const targetScreen = document.getElementById(screenId);
  if (!targetScreen) { console.error('Screen not found:', screenId); return; }

  targetScreen.classList.add('active');
  targetScreen.setAttribute('aria-hidden', 'false');

  // Update bottom nav active state
  document.querySelectorAll('.bnav-item').forEach(item => {
    item.classList.remove('active');
    item.removeAttribute('aria-current');
  });
  const navMap = {
    'screen-dashboard': 0,
    'screen-send': 1,
    'screen-transactions': 2,
    'screen-profile': 3
  };
  if (navMap[screenId] !== undefined) {
    const navItems = document.querySelectorAll('.bnav-item');
    if (navItems[navMap[screenId]]) {
      navItems[navMap[screenId]].classList.add('active');
      navItems[navMap[screenId]].setAttribute('aria-current', 'page');
    }
  }

  setTimeout(() => {
    const heading = targetScreen.querySelector('h1, .auth-title, .send-title, .dash-name');
    if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus(); }
  }, 50);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========================================================
// BANK INFO MODAL
// ========================================================
function showBankInfo(bankName) {
  const bank = BANK_DATA[bankName];
  if (!bank) return;

  // Build modal HTML
  const modal = document.getElementById('modal-bank-info');
  const content = document.getElementById('bank-info-content');

  content.innerHTML = `
    <div class="bank-info-header" style="background: ${bank.color}20; border-left: 4px solid ${bank.color}; border-radius: 12px; padding: 16px; margin-bottom: 20px;">
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="font-size:40px;">${bank.logo}</div>
        <div>
          <div style="font-family:'Montserrat',sans-serif; font-weight:900; font-size:20px; color:var(--black);">${bankName}</div>
          <div style="font-size:13px; color:var(--gray); margin-top:2px;">${bank.tagline}</div>
        </div>
      </div>
    </div>

    <div class="bank-info-grid">
      <div class="bank-info-stat">
        <div class="bank-info-stat-icon">📅</div>
        <div>
          <div class="bank-info-stat-label">Founded</div>
          <div class="bank-info-stat-value">${bank.founded}</div>
        </div>
      </div>
      <div class="bank-info-stat">
        <div class="bank-info-stat-icon">🏢</div>
        <div>
          <div class="bank-info-stat-label">Network</div>
          <div class="bank-info-stat-value">${bank.branches}</div>
        </div>
      </div>
      <div class="bank-info-stat">
        <div class="bank-info-stat-icon">🏧</div>
        <div>
          <div class="bank-info-stat-label">ATMs</div>
          <div class="bank-info-stat-value">${bank.atms}</div>
        </div>
      </div>
      <div class="bank-info-stat">
        <div class="bank-info-stat-icon">⚡</div>
        <div>
          <div class="bank-info-stat-label">Transfer Time</div>
          <div class="bank-info-stat-value">${bank.transferTime}</div>
        </div>
      </div>
    </div>

    <div style="background:var(--green-light); border-radius:10px; padding:14px; margin:16px 0;">
      <div style="font-family:'Montserrat',sans-serif; font-weight:700; font-size:12px; color:var(--green); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">Key Features</div>
      ${bank.features.map(f => `<div style="display:flex; align-items:center; gap:8px; font-size:13px; margin-bottom:6px;"><span style="color:var(--green); font-weight:700;">✓</span> ${f}</div>`).join('')}
    </div>

    <div style="background:var(--cream); border-radius:10px; padding:14px; margin-bottom:16px;">
      <div style="font-family:'Montserrat',sans-serif; font-weight:700; font-size:12px; color:var(--gray); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">Banking Details</div>
      <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:6px;"><span style="color:var(--gray);">SWIFT Code</span><span style="font-weight:700; font-family:'Montserrat',sans-serif;">${bank.swift}</span></div>
      <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:6px;"><span style="color:var(--gray);">Sort Code</span><span style="font-weight:700;">${bank.sortCode}</span></div>
      <div style="display:flex; justify-content:space-between; font-size:13px;"><span style="color:var(--gray);">Fee from Afri-Pay</span><span style="font-weight:700; color:var(--green);">${bank.fee}</span></div>
    </div>

    <div style="margin-bottom:16px;">
      <div style="font-family:'Montserrat',sans-serif; font-weight:700; font-size:12px; color:var(--gray); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:8px;">Supported Account Types</div>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        ${bank.supportedTypes.map(t => `<span style="background:var(--cream-dark); padding:6px 12px; border-radius:20px; font-size:12px; font-weight:600;">${t}</span>`).join('')}
      </div>
    </div>

    <div style="display:flex; gap:10px; margin-top:8px;">
      <button class="btn btn-primary btn-sm" style="flex:1;" onclick="closeModal('modal-bank-info'); selectBankAndProceed('${bankName}')">Select ${bankName} →</button>
      <button class="btn btn-outline btn-sm" onclick="closeModal('modal-bank-info')">Close</button>
    </div>
  `;

  showModal('modal-bank-info');
}

function selectBankAndProceed(bankName) {
  // Find and select the bank option in step 2
  document.querySelectorAll('[role="radio"]').forEach(opt => {
    opt.classList.remove('selected');
    opt.setAttribute('aria-checked', 'false');
  });
  const bankOpts = document.querySelectorAll('.bank-opt');
  bankOpts.forEach(opt => {
    if (opt.getAttribute('aria-label') && opt.getAttribute('aria-label').includes(bankName)) {
      opt.classList.add('selected');
      opt.setAttribute('aria-checked', 'true');
    }
  });
  selectedBank = bankName;
  selectedBankAccount = '••••' + Math.floor(1000 + Math.random() * 9000);
  const reviewBank = document.getElementById('rev-bank');
  if (reviewBank) reviewBank.textContent = `${bankName} ${selectedBankAccount}`;
  goTo('screen-send');
  setTimeout(() => sendStep(2), 100);
}

// ========================================================
// OTP HANDLING
// ========================================================
function otpKeydown(event, prevInputId, nextInputId) {
  if (event.key === 'Backspace') {
    const currentInput = event.target;
    if (currentInput.value.length === 0 && prevInputId) {
      const prevInput = document.getElementById(prevInputId);
      if (prevInput) { prevInput.value = ''; prevInput.classList.remove('filled'); prevInput.focus(); }
    }
  }
  if (event.key === 'ArrowLeft' && prevInputId) { event.preventDefault(); document.getElementById(prevInputId)?.focus(); }
  if (event.key === 'ArrowRight' && nextInputId) { event.preventDefault(); document.getElementById(nextInputId)?.focus(); }
}

function otpNext(currentInput, nextInputId) {
  currentInput.value = currentInput.value.replace(/[^0-9]/g, '');
  currentInput.classList.toggle('filled', currentInput.value.length > 0);
  currentInput.classList.remove('error');
  if (currentInput.value.length === 1) {
    const nextInput = document.getElementById(nextInputId);
    if (nextInput) nextInput.focus();
  }
}

function otpFill(currentInput) {
  currentInput.value = currentInput.value.replace(/[^0-9]/g, '');
  currentInput.classList.toggle('filled', currentInput.value.length > 0);
  currentInput.classList.remove('error');
}

function verifyOTP() {
  const otpIds = ['otp1', 'otp2', 'otp3', 'otp4', 'otp5', 'otp6'];
  let isValid = true;
  let otpCode = '';

  otpIds.forEach(id => {
    const input = document.getElementById(id);
    if (!input.value) { isValid = false; input.classList.add('error'); }
    else otpCode += input.value;
  });

  if (!isValid) { showNotif('Please enter all 6 digits', 'error'); document.getElementById('otp1').focus(); return; }

  if (otpCode === '123456') {
    showNotif('Verified! ✓', 'success');
    otpIds.forEach(id => {
      const input = document.getElementById(id);
      input.value = ''; input.classList.remove('filled', 'error');
    });
    setTimeout(() => goTo('screen-dashboard'), 700);
  } else {
    showNotif('Wrong code — try 123456', 'error');
    otpIds.forEach(id => {
      const input = document.getElementById(id);
      input.value = ''; input.classList.remove('filled'); input.classList.add('error');
    });
    document.getElementById('otp1').focus();
  }
}

function resendOTP() {
  startTimer();
  const deliveryMethod = registeredEmail ? `email (${registeredEmail})` : `SMS to +27 ${registeredPhone}`;
  showNotif(`New code sent to ${deliveryMethod}!`, 'success');
  ['otp1','otp2','otp3','otp4','otp5','otp6'].forEach(id => {
    const input = document.getElementById(id);
    if (input) { input.value = ''; input.classList.remove('filled', 'error'); }
  });
  document.getElementById('otp1')?.focus();
}

function startTimer() {
  let seconds = 299;
  clearInterval(timerInt);
  const timerElement = document.getElementById('otp-timer');
  if (!timerElement) return;

  timerInt = setInterval(() => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    timerElement.textContent = `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    timerElement.setAttribute('aria-label', `Code expires in ${minutes} minutes and ${remainingSeconds} seconds`);
    if (seconds <= 0) { clearInterval(timerInt); showNotif('Code expired. Please request a new one.', 'error'); }
    seconds--;
  }, 1000);
}

// ========================================================
// REGISTRATION HANDLING — now sends to email if provided
// ========================================================
function handleRegister() {
  const nameInput = document.getElementById('reg-name');
  const phoneInput = document.getElementById('reg-phone');
  const emailInput = document.getElementById('reg-email');
  const idInput = document.getElementById('reg-id');

  [nameInput, phoneInput, emailInput, idInput].forEach(input => {
    if (input) {
      input.classList.remove('error');
      const formGroup = input.closest('.form-group');
      if (formGroup) { const e = formGroup.querySelector('.error-message'); if (e) e.textContent = ''; }
    }
  });

  if (!nameInput.value.trim()) { showFieldError(nameInput, 'Please enter your full name'); return; }

  const phone = phoneInput.value.trim().replace(/\s/g, '');
  if (!phone) { showFieldError(phoneInput, 'Please enter your phone number'); return; }
  if (!/^[0-9]{9,10}$/.test(phone)) { showFieldError(phoneInput, 'Please enter a valid SA phone number (9–10 digits)'); return; }

  if (idInput && idInput.value.trim()) {
    if (!/^[0-9]{13}$/.test(idInput.value.trim())) { showFieldError(idInput, 'Please enter a valid 13-digit ID number'); return; }
  }

  const email = emailInput ? emailInput.value.trim() : '';
  if (email) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFieldError(emailInput, 'Please enter a valid email address'); return; }
    registeredEmail = email;
  }
  registeredPhone = phone;

  // Show what channel the OTP is being sent to
  const deliveryMsg = email
    ? `Code sent to ${email} and SMS to +27 ${phone}`
    : `Code sent to +27 ${phone} via SMS`;

  showNotif('Sending verification code...', 'info');

  setTimeout(() => {
    const otpSubtitle = document.getElementById('otp-subtitle');
    if (otpSubtitle) otpSubtitle.textContent = deliveryMsg;

    // Show email delivery indicator in OTP screen using CSS class (no inline style)
    const emailIndicator = document.getElementById('otp-email-indicator');
    if (emailIndicator) {
      if (email) {
        emailIndicator.classList.remove('otp-email-hidden');
        const emailText = document.getElementById('otp-email-text');
        if (emailText) emailText.textContent = `Also sent to ${email}`;
      } else {
        emailIndicator.classList.add('otp-email-hidden');
      }
    }

    goTo('screen-otp');
    startTimer();
  }, 700);
}

function showFieldError(inputElement, message) {
  inputElement.classList.add('error');
  inputElement.focus();
  showNotif(message, 'error');
  const formGroup = inputElement.closest('.form-group');
  if (formGroup) { const e = formGroup.querySelector('.error-message'); if (e) e.textContent = message; }
}

// ========================================================
// LOGIN HANDLING
// ========================================================
function handleLogin() {
  const phoneInput = document.getElementById('login-phone');
  const pinInput = document.getElementById('login-pin');

  if (!phoneInput.value.trim()) { showFieldError(phoneInput, 'Please enter your phone number'); return; }
  if (!pinInput.value || pinInput.value.length < 4) { showFieldError(pinInput, 'Please enter your PIN (4–6 digits)'); return; }

  showNotif('Welcome back, Thabo! 👋', 'success');
  goTo('screen-dashboard');
}

function handleBiometricLogin(type) {
  showNotif(type === 'face' ? 'Face ID authenticated ✓' : 'Fingerprint authenticated ✓', 'success');
  goTo('screen-dashboard');
}

// ========================================================
// SEND MONEY FUNCTIONS
// ========================================================
function updateConv() {
  const amountInput = document.getElementById('send-amount');
  let amount = parseFloat(amountInput.value) || 0;

  if (amount < MIN_TRANSFER && amount !== 0) { amount = MIN_TRANSFER; amountInput.value = MIN_TRANSFER; showNotif(`Minimum transfer is $${MIN_TRANSFER}`, 'warning'); }
  if (amount > MAX_TRANSFER) { amount = MAX_TRANSFER; amountInput.value = MAX_TRANSFER; showNotif(`Maximum transfer is $${MAX_TRANSFER.toLocaleString()}`, 'warning'); }

  const fee = amount * FEE_PCT;
  const feeTotal = fee + FEE_FIXED;
  const zarAmount = (amount - feeTotal) * RATE;

  updateElementText('cv-usd', formatUSD(amount));
  updateElementText('cv-zar', formatZAR(amount * RATE));
  updateElementText('f-amt', formatUSD(amount));
  updateElementText('f-fee', formatUSD(fee));
  updateElementText('f-zar', formatZAR(zarAmount > 0 ? zarAmount : 0));
  updateElementText('rev-amt', formatUSD(amount));
  updateElementText('rev-zar', formatZAR(zarAmount > 0 ? zarAmount : 0));
}

function updateElementText(id, text) { const el = document.getElementById(id); if (el) el.textContent = text; }
function formatUSD(amount) { return amount.toFixed(2); }
function formatZAR(amount) { return amount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

function sendStep(stepNumber) {
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`ss${i}`);
    if (!el) continue;
    // Use CSS class instead of inline style (fixes no-inline-styles lint error)
    if (i === stepNumber) {
      el.classList.remove('step-hidden');
      el.style.display = 'flex'; // flex needed to override CSS class correctly
    } else {
      el.classList.add('step-hidden');
      el.style.display = '';
    }
  }
  for (let i = 1; i <= 3; i++) {
    const dot = document.getElementById(`sd${i}`);
    if (!dot) continue;
    if (i < stepNumber) {
      dot.className = 'step-dot done'; dot.textContent = '✓';
      dot.setAttribute('aria-label', `Step ${i} completed`); dot.removeAttribute('aria-current');
    } else if (i === stepNumber) {
      dot.className = 'step-dot active'; dot.textContent = String(i);
      dot.setAttribute('aria-label', `Current step: ${i}`); dot.setAttribute('aria-current', 'step');
    } else {
      dot.className = 'step-dot todo'; dot.textContent = String(i);
      dot.setAttribute('aria-label', `Step ${i} pending`); dot.removeAttribute('aria-current');
    }
  }
  for (let i = 1; i <= 2; i++) {
    const line = document.getElementById(`sl${i}`);
    if (line) line.className = i < stepNumber ? 'step-line done' : 'step-line';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function pickBank(element, bankName, accountNumber) {
  document.querySelectorAll('[role="radio"]').forEach(opt => {
    opt.classList.remove('selected'); opt.setAttribute('aria-checked', 'false');
  });
  element.classList.add('selected'); element.setAttribute('aria-checked', 'true');
  selectedBank = bankName; selectedBankAccount = accountNumber;
  const reviewBank = document.getElementById('rev-bank');
  if (reviewBank) reviewBank.textContent = `${bankName} ${accountNumber}`;
}

// ========================================================
// TRANSACTION PROCESSING
// ========================================================
function startProcessing() {
  closeModal('modal-pin');
  goTo('screen-processing');

  let currentStep = 2;
  const dotIds = ['pd1', 'pd2', 'pd3', 'pd4'];
  const steps = document.querySelectorAll('.proc-step');

  const advanceStep = () => {
    if (currentStep <= 4) {
      const prevDot = document.getElementById(dotIds[currentStep - 2]);
      if (prevDot) { prevDot.className = 'proc-dot done'; prevDot.textContent = '✓'; prevDot.setAttribute('aria-label', 'Completed'); prevDot.removeAttribute('aria-current'); }
      const currentDot = document.getElementById(dotIds[currentStep - 1]);
      if (currentDot) { currentDot.className = 'proc-dot active'; currentDot.textContent = ''; currentDot.setAttribute('aria-label', 'In progress'); currentDot.setAttribute('aria-current', 'step'); }
      const stepEl = steps[currentStep - 1];
      if (stepEl) stepEl.style.opacity = '1';
      currentStep++;
      setTimeout(advanceStep, 1500);
    } else {
      setTimeout(() => goTo('screen-success'), 500);
    }
  };
  setTimeout(advanceStep, 1200);
}

function confirmTransfer() {
  if (currentPIN.length < 4) { showNotif('Please enter your PIN', 'error'); return; }
  startProcessing();
}

// ========================================================
// PIN HANDLING
// ========================================================
function enterPinDigit(digit) {
  if (currentPIN.length < 6) {
    currentPIN += digit; updatePinDots();
    if (currentPIN.length === 6) setTimeout(() => confirmTransfer(), 300);
  }
}

function deletePinDigit() { currentPIN = currentPIN.slice(0, -1); updatePinDots(); }

function updatePinDots() {
  const dots = document.querySelectorAll('#pin-dots .pin-dot');
  dots.forEach((dot, index) => dot.classList.toggle('filled', index < currentPIN.length));
  const container = document.getElementById('pin-dots');
  if (container) container.setAttribute('aria-label', `PIN entry: ${currentPIN.length} of 6 digits entered`);
}

// ========================================================
// FILTER TABS
// ========================================================
function filterTab(clickedTab) {
  document.querySelectorAll('.filter-tab').forEach(tab => { tab.classList.remove('active'); tab.setAttribute('aria-selected', 'false'); });
  clickedTab.classList.add('active'); clickedTab.setAttribute('aria-selected', 'true');
  showNotif(`Filtering by: ${clickedTab.textContent.trim()}`, 'info');
}

// ========================================================
// MODAL HANDLING
// ========================================================
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (modalId === 'modal-pin') { currentPIN = ''; updatePinDots(); }
  setTimeout(() => {
    const focusable = modal.querySelector('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusable) focusable.focus();
  }, 100);
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (modalId === 'modal-pin') { currentPIN = ''; updatePinDots(); }
}

function closeOutside(event, modalId) {
  if (event.target.classList.contains('modal-overlay')) closeModal(modalId);
}

// ========================================================
// ACCOUNT MANAGEMENT
// ========================================================
function selectBank(buttonElement, bankName) {
  document.querySelectorAll('.bank-option').forEach(opt => { opt.classList.remove('selected'); opt.setAttribute('aria-selected', 'false'); });
  buttonElement.classList.add('selected'); buttonElement.setAttribute('aria-selected', 'true');
}

function linkAccount() {
  const accountNumber = document.getElementById('account-number');
  if (!accountNumber.value.trim()) { showFieldError(accountNumber, 'Please enter your account number'); return; }
  if (!/^[0-9]{8,12}$/.test(accountNumber.value.trim())) { showFieldError(accountNumber, 'Please enter a valid account number (8–12 digits)'); return; }
  showNotif('Bank account linked! ✓', 'success');
  closeModal('modal-add-account');
  accountNumber.value = '';
  document.querySelectorAll('.bank-option').forEach(opt => { opt.classList.remove('selected'); opt.setAttribute('aria-selected', 'false'); });
}

function selectDestination(bank) { showNotif(`${bank} selected as destination`, 'success'); }
function refreshBalance() { showNotif('Balance refreshed ✓', 'success'); }
function downloadReceipt() { showNotif('Receipt downloaded! 📄', 'success'); }
function startKYC() { showNotif('KYC process started! Check your email.', 'success'); goTo('screen-kyc'); }
function handleLogout() { showNotif('Logged out successfully', 'success'); goTo('screen-landing'); }

// ========================================================
// AI CHATBOT
// ========================================================
const chatbotKnowledge = [
  { keywords: ['fee', 'fees', 'cost', 'charge', 'how much', 'price'],
    answer: `💰 **Our fees are simple and transparent:**\n\n• Afri-Pay service fee: **1.5%** of transfer amount\n• PayPal withdrawal fee: **$0.25** flat\n• No hidden charges — ever\n\nExample: Sending $250 → total fees ≈ $4.00 → you receive **R4,531 ZAR**` },
  { keywords: ['rate', 'exchange', 'zar', 'usd', 'rand', 'dollar', 'conversion'],
    answer: `💱 **Current exchange rate:** 1 USD = **18.42 ZAR**\n\nRates are live and updated every 2 minutes from market data. Your rate is **locked for 15 minutes** once you start a transfer — no surprises.` },
  { keywords: ['long', 'time', 'fast', 'quick', 'when', 'arrive', 'receive', 'hours'],
    answer: `⚡ **Transfer times:**\n\n• **PayShap** (FNB, Capitec, Nedbank): 30 min – 1 hour\n• **EFT** (all major banks): 1–3 hours\n• Weekend/public holiday: may take until next business day\n\nMost transfers complete in **under 2 hours**.` },
  { keywords: ['bank', 'banks', 'which', 'supported', 'fnb', 'capitec', 'absa', 'standard', 'nedbank', 'investec', 'discovery', 'tyme'],
    answer: `🏦 **We support 8 major South African banks:**\n\nFNB, Standard Bank, Absa, Nedbank, Capitec, Investec, Discovery Bank, TymeBank\n\nTap any bank pill on the home screen to see detailed info!` },
  { keywords: ['limit', 'maximum', 'minimum', 'how much', 'max', 'min', 'monthly'],
    answer: `📊 **Transfer limits by KYC level:**\n\n**Level 1 (Basic):**\n• Max per transfer: $500\n• Monthly limit: $1,000\n\n**Level 2 (Full KYC):**\n• Max per transfer: $2,000\n• Monthly limit: $5,000\n\nUpgrade KYC from your Profile page.` },
  { keywords: ['kyc', 'verify', 'verification', 'id', 'identity', 'document'],
    answer: `🪪 **KYC Verification:**\n\nLevel 1 requires: phone number + SA ID number\nLevel 2 requires: proof of address + selfie\n\nVerification takes **1–2 business days** and is powered by Home Affairs integration. Go to Profile → Upgrade KYC Level.` },
  { keywords: ['safe', 'secure', 'security', 'trust', 'hack', 'protect'],
    answer: `🛡️ **Your money is protected:**\n\n• AES-256 bank-grade encryption\n• PCI DSS Level 1 certified\n• SARB licensed & FICA compliant\n• Biometric authentication\n• 2FA on every transfer\n\nWe never store your full card/account numbers.` },
  { keywords: ['paypal', 'link', 'connect', 'oauth'],
    answer: `💙 **Connecting PayPal:**\n\n1. Go to Profile → PayPal Connection\n2. Tap "Connect PayPal"\n3. Log in securely via PayPal OAuth\n4. Authorize Afri-Pay Bridge\n\nYour PayPal credentials are **never stored** by us — OAuth tokens only.` },
  { keywords: ['refund', 'failed', 'cancel', 'reverse', 'error'],
    answer: `↩️ **Failed transfers:**\n\nIf a transfer fails, your funds are **automatically refunded** to your PayPal within 2–4 hours. You'll receive an SMS confirmation.\n\nFor disputes or delays, contact our support team at support@afri-pay.co.za` },
  { keywords: ['otp', 'sms', 'code', 'verification code', 'email'],
    answer: `📲 **OTP / Verification codes:**\n\nCodes are sent via **SMS** to your registered phone number. If you added an email during registration, it's also sent to your **email inbox**.\n\nCode expires in 5 minutes. Tap "Resend SMS" if needed. Demo code: **123456**` },
  { keywords: ['hello', 'hi', 'hey', 'help', 'start', 'what can'],
    answer: `👋 **Hi! I'm Afri-Bot, your Afri-Pay Bridge assistant.**\n\nI can help you with:\n• 💱 Exchange rates & fees\n• ⚡ Transfer times\n• 🏦 Supported banks\n• 🔒 Security questions\n• 📊 Transfer limits & KYC\n• 🔧 Technical support\n\nWhat would you like to know?` },
  { keywords: ['contact', 'support', 'human', 'agent', 'phone', 'email support'],
    answer: `📞 **Contact Support:**\n\n• **Live Chat:** Profile → Live Support (avg 3 min)\n• **Email:** support@afri-pay.co.za\n• **WhatsApp:** +27 10 123 4567\n• **Hours:** Mon–Fri 8am–8pm, Sat 9am–5pm` }
];

let chatHistory = [];
let chatOpen = false;

function toggleChat() {
  chatOpen = !chatOpen;
  const chatWindow = document.getElementById('chatbot-window');
  const chatFab = document.getElementById('chatbot-fab');
  chatWindow.classList.toggle('open', chatOpen);
  chatFab.setAttribute('aria-expanded', chatOpen);
  if (chatOpen && chatHistory.length === 0) {
    // Send greeting
    setTimeout(() => addBotMessage(`👋 **Hi! I'm Afri-Bot.**\n\nHow can I help you today? Ask me about fees, exchange rates, transfer times, or any other question about Afri-Pay Bridge.`), 400);
  }
  if (chatOpen) {
    setTimeout(() => document.getElementById('chat-input')?.focus(), 300);
  }
}

function addBotMessage(text) {
  chatHistory.push({ role: 'bot', text });
  renderChatMessage('bot', text);
}

function addUserMessage(text) {
  chatHistory.push({ role: 'user', text });
  renderChatMessage('user', text);
}

function renderChatMessage(role, text) {
  const messagesContainer = document.getElementById('chat-messages');
  if (!messagesContainer) return;

  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-msg chat-msg-${role}`;

  // Simple markdown: **bold**, \n newlines
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');

  if (role === 'bot') {
    msgDiv.innerHTML = `<div class="chat-avatar">🤖</div><div class="chat-bubble">${formatted}</div>`;
  } else {
    msgDiv.innerHTML = `<div class="chat-bubble">${formatted}</div>`;
  }

  messagesContainer.appendChild(msgDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
  const messagesContainer = document.getElementById('chat-messages');
  if (!messagesContainer) return;
  const typing = document.createElement('div');
  typing.className = 'chat-msg chat-msg-bot chat-typing';
  typing.id = 'chat-typing';
  typing.innerHTML = `<div class="chat-avatar">🤖</div><div class="chat-bubble typing-dots"><span></span><span></span><span></span></div>`;
  messagesContainer.appendChild(typing);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
  const typing = document.getElementById('chat-typing');
  if (typing) typing.remove();
}

function sendChatMessage() {
  const input = document.getElementById('chat-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  addUserMessage(text);
  input.value = '';
  input.focus();

  showTypingIndicator();

  setTimeout(() => {
    removeTypingIndicator();
    const response = getBotResponse(text);
    addBotMessage(response);
  }, 800 + Math.random() * 600);
}

function getBotResponse(userText) {
  const lower = userText.toLowerCase();

  // Find best matching knowledge entry
  let bestMatch = null;
  let bestScore = 0;

  chatbotKnowledge.forEach(entry => {
    const score = entry.keywords.filter(kw => lower.includes(kw)).length;
    if (score > bestScore) { bestScore = score; bestMatch = entry; }
  });

  if (bestMatch && bestScore > 0) return bestMatch.answer;

  // Fallback response
  return `🤔 I'm not sure about that specific question. Here are some topics I can help with:\n\n• Fees & exchange rates\n• Transfer times\n• Supported banks\n• Security & KYC\n• Account issues\n\nOr contact our team via **Profile → Live Support** for personal assistance.`;
}

function handleChatKeydown(event) {
  if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); sendChatMessage(); }
}

// ========================================================
// NOTIFICATION SYSTEM
// ========================================================
function showNotif(message, type = 'info') {
  document.querySelectorAll('.notification').forEach(n => n.remove());
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.setAttribute('role', 'alert');
  notification.setAttribute('aria-live', 'assertive');
  notification.setAttribute('aria-atomic', 'true');
  const icons = { success: '✓', error: '✗', warning: '⚠️', info: 'ℹ️' };
  notification.innerHTML = `${icons[type] || icons.info} ${message}`;
  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 3000);
}

// ========================================================
// KEYBOARD SUPPORT
// ========================================================
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(modal => closeModal(modal.id));
    if (chatOpen) toggleChat();
  }
  const pinModal = document.getElementById('modal-pin');
  if (pinModal && pinModal.classList.contains('open')) {
    const active = document.activeElement;
    const isTextInput = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA');
    if (!isTextInput) {
      if (/^[0-9]$/.test(event.key)) enterPinDigit(event.key);
      else if (event.key === 'Backspace') deletePinDigit();
    }
  }
});

// ========================================================
// TOUCH/SWIPE SUPPORT
// ========================================================
let touchStartX = 0, touchEndX = 0;
document.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
document.addEventListener('touchend', e => { touchEndX = e.changedTouches[0].screenX; handleSwipe(); }, { passive: true });

function handleSwipe() {
  if (Math.abs(touchEndX - touchStartX) > 50 && touchEndX - touchStartX > 0) {
    const backButton = document.querySelector('.screen.active .back-btn, .screen.active .back-circle-btn');
    if (backButton) backButton.click();
  }
}

// ========================================================
// INITIALIZATION
// ========================================================
document.addEventListener('DOMContentLoaded', () => {
  updateConv();

  // Initialize step display using CSS class (step-hidden) rather than inline styles.
  // ss1 is already visible (no step-hidden class); ss2 & ss3 have step-hidden from HTML.
  const ss1 = document.getElementById('ss1');
  if (ss1) { ss1.classList.remove('step-hidden'); ss1.style.display = 'flex'; }
  for (let i = 2; i <= 3; i++) {
    const el = document.getElementById(`ss${i}`);
    if (el) { el.classList.add('step-hidden'); el.style.display = ''; }
  }

  document.querySelectorAll('.screen').forEach((screen, index) => {
    screen.setAttribute('aria-hidden', index === 0 ? 'false' : 'true');
  });

  const reviewBank = document.getElementById('rev-bank');
  if (reviewBank) reviewBank.textContent = `${selectedBank} ${selectedBankAccount}`;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--animation-duration', '0.001ms');
  }
});

window.addEventListener('offline', () => showNotif('You are offline. Some features may be unavailable.', 'warning'));
window.addEventListener('online', () => showNotif('You are back online!', 'success'));

// openChat — used by Live Support button and FAQ "Chat with us" button
function openChat() {
  if (!chatOpen) toggleChat();
}

// quickReply — used by quick reply buttons in chatbot
function quickReply(text) {
  const input = document.getElementById('chat-input');
  if (input) input.value = text;
  sendChatMessage();
}
