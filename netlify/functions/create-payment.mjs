import { ticketPrices } from '../../src/ticket-prices.mjs';

const uuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const qatarDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Qatar', year: 'numeric', month: '2-digit', day: '2-digit'
});

function validVisitDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T12:00:00Z');
  return Number.isFinite(date.getTime()) && qatarDate.format(date) === value
    && value >= qatarDate.format(new Date());
}

export default async function createPayment(request) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return new Response(null, { status: 415 });
  }
  let booking;
  try {
    booking = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  const { uuid, fullName, email, visitDate, adults, children, language } = booking ?? {};
  if (typeof uuid !== 'string' || !uuidV4.test(uuid)
    || typeof fullName !== 'string' || !fullName.trim() || fullName.length > 160
    || typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+$/.test(email)
    || !['ar', 'en'].includes(language) || !validVisitDate(visitDate)
    || ![adults, children].every(n => Number.isSafeInteger(n) && n >= 0)) {
    return new Response(null, { status: 400 });
  }
  const adultAmount = adults * ticketPrices.adults;
  const childAmount = children * ticketPrices.children;
  const amount = adultAmount + childAmount;
  if (!Number.isSafeInteger(amount) || amount <= 0) return new Response(null, { status: 400 });

  const apiKey = Netlify.env.get('CHECKOUT_API_KEY');
  if (!apiKey) return new Response(null, { status: 503 });
  try {
    const response = await fetch('https://checkout-sa.com/api/v1/payments', {
      method: 'POST',
      redirect: 'error',
      headers: { authorization: 'Bearer ' + apiKey, 'content-type': 'application/json' },
      body: JSON.stringify({
        store_order_id: uuid,
        amount,
        currency: 'QAR',
        customer: { name: fullName.trim(), email },
        items: [
          { label: 'الكبار × ' + adults, value: adultAmount + ' QAR' },
          { label: 'الصغار دون سن 10 × ' + children, value: childAmount + ' QAR' },
          { label: 'موعد الزيارة', value: visitDate }
        ],
        idempotency_key: uuid,
        return_url: 'https://al-khor-park.com' + (language === 'en' ? '/en/booking/' : '/booking/')
      })
    });
    if (response.status !== 201) return new Response(null, { status: 502 });
    const { checkout_url } = await response.json();
    const checkout = new URL(checkout_url);
    if (checkout.protocol !== 'https:' || checkout.username || checkout.password) {
      return new Response(null, { status: 502 });
    }
    checkout.searchParams.set('l', language);
    return Response.json({ checkout_url: checkout.href }, {
      status: 201, headers: { 'Cache-Control': 'no-store' }
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
