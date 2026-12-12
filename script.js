const form = document.querySelector('#diagnosticForm');
const urlInput = document.querySelector('#productUrl');
const urlField = document.querySelector('#urlField');
const formHint = document.querySelector('#formHint');
const formResult = document.querySelector('#formResult');
const marketIcon = document.querySelector('#marketIcon');

const marketplaces = [
  {
    name: 'Wildberries',
    hosts: ['wildberries.ru', 'www.wildberries.ru'],
    validPath: /\/catalog\/\d+\/detail\.aspx|\/catalog\/\d+/i,
    icon: 'WB'
  },
  {
    name: 'Ozon',
    hosts: ['ozon.ru', 'www.ozon.ru'],
    validPath: /\/product\//i,
    icon: 'O₃'
  }
];

function parseMarketplace(value) {
  try {
    const url = new URL(value.trim());
    const marketplace = marketplaces.find(item => item.hosts.includes(url.hostname.toLowerCase()));
    if (!marketplace || !marketplace.validPath.test(url.pathname)) return null;
    return { marketplace, url: url.href };
  } catch {
    return null;
  }
}

function setResult(type, message) {
  formResult.className = `form-result show ${type}`;
  formResult.textContent = message;
}

urlInput.addEventListener('input', () => {
  urlField.classList.remove('error');
  formResult.className = 'form-result';
  const parsed = parseMarketplace(urlInput.value);
  if (parsed) {
    marketIcon.textContent = parsed.marketplace.icon;
    formHint.textContent = `${parsed.marketplace.name}: ссылка распознана`;
  } else {
    marketIcon.textContent = '↗';
    formHint.textContent = 'Поддерживаются ссылки Wildberries и Ozon';
  }
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const parsed = parseMarketplace(urlInput.value);

  if (!parsed) {
    urlField.classList.add('error');
    setResult('failure', 'Проверьте ссылку. Нужна полная ссылка на товар Wildberries или Ozon.');
    urlInput.focus();
    return;
  }

  urlField.classList.remove('error');
  localStorage.setItem('card360:lastProductUrl', parsed.url);
  setResult(
    'success',
    `Ссылка ${parsed.marketplace.name} распознана. Форма готова — осталось подключить её к API диагностики или каналу получения заявок.`
  );
});

document.querySelector('#year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
