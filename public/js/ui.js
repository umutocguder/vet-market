// Created by 11Hopem
const seen = (element, threshold, work) => new IntersectionObserver((entries, observer) => {
  if (!entries.some((entry) => entry.isIntersecting)) return;
  observer.disconnect();
  work();
}, { threshold }).observe(element);

for (const logo of document.querySelectorAll('[data-signature]')) {
  const file = logo.getAttribute('src');
  const show = () => { logo.style.visibility = ''; };
  logo.style.visibility = 'hidden';
  seen(logo, 0.9, () => {
    logo.addEventListener('load', show, { once: true });
    logo.addEventListener('error', () => { logo.src = file; show(); }, { once: true });
    logo.src = `${file}?play`;
  });
}

const story = document.querySelector('.mark.big');
if (story && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  story.classList.add('waiting');
  seen(story, 0.6, () => story.classList.replace('waiting', 'turn'));
}

const hex = (buffer) => [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
async function solve(field) {
  const { puzzle } = field.dataset;
  for (let answer = 0; ; answer++) {
    const digest = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${puzzle}:${answer}`)));
    if (digest.startsWith('000')) return `${puzzle}:${answer}`;
  }
}

for (const form of document.querySelectorAll('form')) {
  const field = form.querySelector('[data-puzzle]');
  let answer;
  if (field) form.addEventListener('focusin', () => { answer ??= solve(field); }, { once: true });
  form.addEventListener('submit', async (event) => {
    if (form.dataset.confirm && !confirm(form.dataset.confirm)) return event.preventDefault();
    const button = event.submitter ?? form.querySelector('button');
    button?.setAttribute('aria-busy', 'true');
    if (field && !field.value) {
      event.preventDefault();
      field.value = await (answer ??= solve(field));
      form.submit();
    }
  });
}
// Photos are shrunk here, so phone pictures fit the limit and lose their location data.
for (const input of document.querySelectorAll('[data-image]')) {
  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;
    try {
      const picture = await createImageBitmap(file);
      const scale = Math.min(1, input.dataset.image / Math.max(picture.width, picture.height));
      const canvas = Object.assign(document.createElement('canvas'), { width: Math.round(picture.width * scale), height: Math.round(picture.height * scale) });
      canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);
      const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      const blob = await new Promise((done) => { canvas.toBlob(done, type, 0.85); });
      const files = new DataTransfer();
      files.items.add(new File([blob], 'image', { type }));
      input.files = files.files;
    } catch { /* the server checks the file and explains what is wrong */ }
  });
}
addEventListener('pageshow', () => document.querySelectorAll('[aria-busy]').forEach((button) => button.removeAttribute('aria-busy')));

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-copy], [data-back], [data-print]');
  if (!button) return;
  if ('back' in button.dataset) history.back();
  else if ('print' in button.dataset) print();
  else {
    const label = button.textContent;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Kopyalandı';
    } catch {
      button.textContent = 'Kopyalanamadı';
    }
    setTimeout(() => { button.textContent = label; }, 1600);
  }
});
