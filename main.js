const bedroomSelect = document.getElementById('bedrooms');
const checks = [...document.querySelectorAll('.check input')];
const summaryList = document.getElementById('summaryList');
const totalEl = document.getElementById('total');
const emailQuote = document.getElementById('emailQuote');
const bedroomNames = {'120':'1 Bedroom','150':'2 Bedrooms','200':'3 Bedrooms','quote':'4+ Bedrooms'};
function updateQuote(){
  const base = bedroomSelect.value;
  summaryList.innerHTML = '';
  let total = base === 'quote' ? null : Number(base);
  addRow(bedroomNames[base], base === 'quote' ? 'Custom' : `$${base}`);
  checks.filter(c=>c.checked).forEach(c=>{ addRow(c.dataset.name, `$${c.value}`); if(total!==null) total += Number(c.value); });
  totalEl.textContent = total === null ? 'Custom quote' : `$${total} AUD`;
  const extras = checks.filter(c=>c.checked).map(c=>c.dataset.name).join(', ') || 'No extras';
  const subject = encodeURIComponent('Nestora Cleaning quote request');
  const body = encodeURIComponent(`Hello Nestora Cleaning,\n\nI would like a quote.\n\nProperty: ${bedroomNames[base]}\nExtras: ${extras}\nEstimated total: ${total === null ? 'Custom quote' : '$' + total + ' AUD'}\n\nName:\nPhone:\nAddress:\nPreferred date:\n`);
  emailQuote.href = `mailto:hello.nestoracleaning@gmail.com?subject=${subject}&body=${body}`;
}
function addRow(name, price){ const li=document.createElement('li'); li.innerHTML=`<span>${name}</span><strong>${price}</strong>`; summaryList.appendChild(li); }
bedroomSelect.addEventListener('change', updateQuote); checks.forEach(c=>c.addEventListener('change', updateQuote)); updateQuote();
const observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
