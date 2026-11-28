const field = document.getElementById('field');
const summary = document.getElementById('summary');
const buy = document.getElementById('buy');
const ROWS = 8, COLS = 16, MAX = 6;
const picked = new Map(); // key -> { label, price }

const rowLetter = r => String.fromCharCode(65 + r);
const priceFor = r => (r < 3 ? 180 : r < 6 ? 120 : 80);
// Demo availability: a fixed pattern, so the map looks the same every load.
const isTaken = (r, c) => (r * 7 + c * 3) % 5 === 0;

for (let r = 0; r < ROWS; r++) {
  const row = document.createElement('div');
  row.className = 'row';
  const label = document.createElement('span');
  label.className = 'label';
  label.textContent = rowLetter(r);
  row.appendChild(label);

  for (let c = 0; c < COLS; c++) {
    const seat = document.createElement('button');
    const key = `${r}-${c}`;
    const name = `${rowLetter(r)}${c + 1}`;
    seat.className = 'seat' + (isTaken(r, c) ? ' taken' : '');
    seat.disabled = isTaken(r, c);
    seat.title = `Row ${rowLetter(r)}, seat ${c + 1} · $${priceFor(r)}`;
    seat.setAttribute('aria-label', seat.title);
    seat.addEventListener('click', () => toggle(seat, key, name, priceFor(r)));
    row.appendChild(seat);
  }
  field.appendChild(row);
}

function toggle(seat, key, name, price) {
  if (picked.has(key)) {
    picked.delete(key);
    seat.classList.remove('sel');
  } else if (picked.size < MAX) {
    picked.set(key, { label: name, price });
    seat.classList.add('sel');
  }
  render();
}

function render() {
  const total = [...picked.values()].reduce((sum, s) => sum + s.price, 0);
  const names = [...picked.values()].map(s => s.label).join(', ');
  summary.textContent = picked.size
    ? `${picked.size} seat${picked.size > 1 ? 's' : ''}: ${names}`
    : 'No seats selected. Pick up to 6.';
  buy.disabled = picked.size === 0;
  buy.textContent = `Continue · $${total}`;
}

buy.addEventListener('click', () => {
  summary.textContent = 'Demo only: no payment was taken.';
});
