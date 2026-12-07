'use strict';

function qatariToday() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Qatar', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date());
}

function activatePage() {
  const language = document.documentElement.lang;
  const word = (ar, en) => language === 'ar' ? ar : en;
  const menu = document.querySelector('.mobile-menu');
  const navigation = document.getElementById('mobile-nav');
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    navigation.hidden = true;
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!open));
    navigation.hidden = open;
  });
  navigation.addEventListener('click', closeMenu);
  document.body.onkeydown = event => {
    if (event.key === 'Escape' && !navigation.hidden) { closeMenu(); menu.focus(); }
  };

  const form = document.forms['park-booking'];
  if (!form) return;
  const field = name => form.elements.namedItem(name);
  const date = field('visit-date');
  const pay = form.querySelector('.pay');
  const status = document.getElementById('form-status');
  let attempt;
  const total = () => Number(field('adults').value) + Number(field('children').value);
  const syncTickets = () => {
    document.getElementById('total').textContent = total().toLocaleString(language);
    const adultTickets = field('adults');
    const childTickets = field('children');
    const amount = adultTickets.valueAsNumber * Number(adultTickets.dataset.price)
      + childTickets.valueAsNumber * Number(childTickets.dataset.price);
    document.getElementById('amount').textContent = amount.toLocaleString(language, { maximumFractionDigits: 2 });
    form.querySelectorAll('[data-step="-1"]').forEach(button => {
      button.disabled = Number(field(button.dataset.for).value) <= 0;
    });
    pay.disabled = Boolean(form.dataset.sending) || !total();
  };
  const syncDate = () => {
    date.min = qatariToday();
    const chosen = new Date(date.value + 'T12:00:00Z');
    const valid = !Number.isNaN(chosen.getTime());
    document.getElementById('day').textContent = valid ? new Intl.DateTimeFormat(language === 'ar' ? 'ar-QA' : 'en-GB', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Qatar', calendar: 'gregory'
    }).format(chosen) : '';
    document.getElementById('tuesday').hidden = !valid || chosen.getUTCDay() !== 2;
  };

  form.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
    const count = field(button.dataset.for);
    count.value = Math.max(0, Number(count.value) + Number(button.dataset.step));
    syncTickets();
  }));
  date.addEventListener('input', syncDate);
  date.addEventListener('focus', syncDate);
  function unlockForm() {
    delete form.dataset.sending;
    form.querySelectorAll('fieldset').forEach(set => set.disabled = false);
    syncTickets();
  }
  window.onpageshow = event => {
    if (event.persisted && form.dataset.redirecting) {
      delete form.dataset.redirecting;
      attempt = undefined;
      status.textContent = '';
      unlockForm();
    }
    syncDate();
    syncTickets();
  };
  syncDate();
  syncTickets();

  // Keep the current form in memory when changing languages, including on shared devices.
  document.querySelectorAll('[data-language]').forEach(link => link.addEventListener('click', async event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (form.dataset.sending) return;
    try {
      const response = await fetch(link.href);
      if (!response.ok) throw new Error('Language page unavailable');
      const next = new DOMParser().parseFromString(await response.text(), 'text/html');
      if (form.dataset.sending) return;
      const nextForm = next.forms['park-booking'];
      for (const [key, value] of new FormData(form)) {
        if (nextForm.elements.namedItem(key)) nextForm.elements.namedItem(key).value = value;
      }
      history.pushState(null, '', link.href);
      document.documentElement.lang = next.documentElement.lang;
      document.documentElement.dir = next.documentElement.dir;
      document.title = next.title;
      document.body.replaceWith(next.body);
      activatePage();
    } catch {
      status.textContent = word('تعذّر تحميل اللغة الأخرى. حاول مرة أخرى.','Could not load the other language. Please try again.');
    }
  }));

  const phone = field('phone');
  const fullName = field('full-name');
  form.addEventListener('input', event => event.target.setCustomValidity?.(''));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (form.dataset.sending || field('bot-field').value) return;
    syncDate();
    const normalizedPhone = phone.value.replace(/[٠-٩]/g, n => n.charCodeAt(0) - 1632)
      .replace(/[۰-۹]/g, n => n.charCodeAt(0) - 1776).replace(/[\s().-]/g, '');
    phone.setCustomValidity(/^\+?\d{7,15}$/.test(normalizedPhone) ? '' :
      word('أدخل رقم جوال صحيحاً مع رمز الدولة إن لزم.','Enter a valid mobile number, including the country code if needed.'));
    fullName.setCustomValidity(fullName.value.trim() ? '' : word('أدخل الاسم كما يظهر في بطاقة التعريف.','Enter your name as shown on your ID.'));
    if (!form.reportValidity() || !total()) return;
    form.dataset.sending = 'true';
    pay.disabled = true;
    try {
      const booking = {
        fullName: fullName.value.trim(), email: field('email').value.trim(),
        adults: field('adults').valueAsNumber, children: field('children').valueAsNumber,
        visitDate: date.value, language
      };
      // A lost response can follow a successful payment creation. Retry the same order.
      const signature = JSON.stringify(booking);
      if (attempt?.signature !== signature) attempt = { signature, uuid: crypto.randomUUID() };
      status.textContent = word('جارٍ الانتقال إلى الدفع…','Opening checkout…');
      form.querySelectorAll('fieldset').forEach(set => set.disabled = true);
      const response = await fetch('/.netlify/functions/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...booking, uuid: attempt.uuid })
      });
      if (response.status !== 201) throw Error('Payment creation failed');
      const { checkout_url } = await response.json();
      form.dataset.redirecting = 'true';
      location.assign(checkout_url);
    } catch {
      delete form.dataset.redirecting;
      unlockForm();
      status.textContent = word('تعذّر الاتصال، حاول مرة أخرى','Could not connect. Please try again.');
    }
  });
}
window.addEventListener('popstate', () => location.reload());
activatePage();
