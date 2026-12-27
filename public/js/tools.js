// Created by 11Hopem
// Methylxanthine per gram and the dose limits follow the Merck Veterinary Manual; dark assumes a 65% bar.
const CHOCOLATE = { white: 0.04, milk: 2.3, dark: 10.1, baking: 15.5, cocoa: 28.5 };
const ENERGY = { cat: { neutered: 1.2, intact: 1.4, slim: 0.8, young: 2.5 }, dog: { neutered: 1.6, intact: 1.8, slim: 1, young: 2 } };

export function chocolate({ weight, grams, type }) {
  const dose = (grams * CHOCOLATE[type]) / weight;
  if (dose >= 40) return { dose, level: 'bad', text: 'Kalp ritmi bozulabilir, nöbet gelişebilir. Hemen kliniğe git.' };
  if (dose >= 15) return { dose, level: 'bad', text: 'Kusma, ishal ve huzursuzluk beklenebilir. Belirti beklemeden kliniği ara.' };
  return { dose, level: 'warn', text: 'Bu miktar belirti eşiğinin altında görünüyor, ama yaşlı, hasta ya da yavru hayvanda risk artar. Kliniği ara ve ne yediğini söyle.' };
}
export const calories = ({ weight, species, state }) => Math.round((70 * weight ** 0.75 * ENERGY[species][state]) / 5) * 5;

/** The sample is taken at least 30 days after the vaccine, travel starts three months after the sample. */
export function travel(vaccine) {
  const sample = new Date(`${vaccine}T00:00:00Z`);
  sample.setUTCDate(sample.getUTCDate() + 30);
  const leave = new Date(sample);
  leave.setUTCMonth(leave.getUTCMonth() + 3);
  // 30 November plus three months has no 30 February and rolls into March, which only makes the wait longer.
  return [sample, leave].map((day) => day.toISOString().slice(0, 10));
}

const number = (value) => (/^\d+([.,]\d+)?$/.test(value.trim()) ? Number(value.replace(',', '.')) : NaN);
const plain = (value) => value.toLocaleString('tr-TR', { maximumFractionDigits: 0 });
const day = (value) => new Date(`${value}T00:00:00Z`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const TOOLS = {
  chocolate({ weight, grams, type }) {
    const { dose, level, text } = chocolate({ weight, grams, type });
    return [level === 'bad' ? 'Risk var' : 'Yine de ara', text, `Kilo başına yaklaşık ${plain(dose)} mg teobromin ve kafein.`];
  },
  calories(input) {
    return [`Günde yaklaşık ${plain(calories(input))} kcal`, 'Aynı kilodaki iki hayvanın ihtiyacı yarı yarıya değişebilir. Mama miktarını ve kilo hedefini hekiminle belirle.'];
  },
  travel({ vaccine }) {
    const [sample, leave] = travel(vaccine);
    return [`En erken yolculuk: ${day(leave)}`, `Kan örneği en erken ${day(sample)} günü alınır ve AB'nin onayladığı bir laboratuvara gider. Sonuç en az 0,5 IU/ml olmalı.`, 'Yolculuk, kan alındıktan en az üç ay sonra başlar. Kuduz aşısının süresi dolmamalı. Kurallar değişebilir, bilet almadan önce hekimine ve gideceğin ülkeye sor.'];
  },
};

if (typeof document !== 'undefined') {
  for (const form of document.querySelectorAll('[data-tool]')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      form.querySelector('button').removeAttribute('aria-busy');
      const input = Object.fromEntries(new FormData(form));
      for (const key of ['weight', 'grams']) if (key in input) input[key] = number(input[key]);
      const wrong = !(input.weight === undefined || (input.weight > 0 && input.weight <= 120)) || !(input.grams === undefined || (input.grams > 0 && input.grams <= 5000));
      const [title, ...lines] = wrong ? ['Sayıları kontrol et', 'Kilo 0 ile 120 arasında, miktar gram olarak yazılmalı.'] : TOOLS[form.dataset.tool](input);
      const paragraphs = [title, ...lines].map((line, i) => {
        const p = document.createElement('p');
        p.append(i ? line : Object.assign(document.createElement('strong'), { textContent: line }));
        return p;
      });
      form.querySelector('output').replaceChildren(...paragraphs);
    });
  }
}
