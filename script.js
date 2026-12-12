const translations = {
  en: {
    brand:'Sales Laboratory', navAnalysis:'What we check', navResult:'What you get', navProcess:'How it works', navFaq:'FAQ', navCta:'Check your listing',
    eyebrow:'Listing 360° for Wildberries and Ozon', heroTitle:'Find out why your listing <em>loses buyers</em>', heroLead:'We check images, copy, specifications, reviews and positioning. You get a clear diagnosis and an action plan to strengthen the listing.', heroCta:'Start diagnostics', sampleCta:'View sample PDF', proof1:'Verified facts only', proof2:'Specific corrections', proof3:'No generic advice',
    reportName:'LISTING 360°', reportMode:'DIAGNOSTICS', reportStatusLabel:'Listing status', reportStatus:'Needs improvement', lossLabel:'Main loss', lossText:'The first image is overloaded', signalLabel:'Strong signal', signalText:'Buyers confirm product quality', actionLabel:'First action', actionText:'Rebuild the image sequence',
    formKicker:'Start with a link', formTitle:'Check your product listing', formText:'Paste a product link. We will identify the marketplace and check whether enough public data is available for a full diagnosis.', urlLabel:'Wildberries or Ozon product link', urlPlaceholder:'https://www.wildberries.ru/catalog/...', checkLink:'Check link', supported:'Wildberries and Ozon links are supported', private:'Your data is not published', nameLabel:'Your name', namePlaceholder:'How should we address you?', contactLabel:'Telegram, WeChat, email or phone', contactPlaceholder:'Best contact for a reply', consent:'I agree to the <a href="privacy.html" target="_blank">data processing policy</a>', sendRequest:'Send request', changeUrl:'Change link',
    trustImages:'Images', trustReviews:'Reviews', trustTexts:'Copy', trustSpecs:'Specifications', trustPosition:'Positioning',
    factPublicTitle:'Public data only', factPublicText:'No password or seller-account access required.', factFormatTitle:'Clear format', factFormatText:'PDF report, recommendations and action order.', factTimeTitle:'Timing in advance', factTimeText:'We confirm the deadline before work starts after checking the data volume.', factSafeTitle:'No changes without approval', factSafeText:'We never edit your listing on our own.',
    insideKicker:'The full picture', insideTitle:'What exactly we check', insideText:'We review the listing through a buyer’s eyes and verify every promise against specifications and real reviews.', cardVisualTitle:'Image sequence', cardVisualText:'We check the main image, sequence, visual overload, readability and the role of every image.', visualTag1:'What to remove', visualTag2:'What to enlarge', visualTag3:'How to order images', cardReviewsTitle:'Voice of the customer', cardReviewsText:'We identify proven strengths, causes of dissatisfaction and real doubts before purchase.', cardLanguageTitle:'Copy and language', cardLanguageText:'We find unclear phrases, localization errors, SEO stuffing and unsupported claims.', cardPositionTitle:'Positioning', cardPositionText:'We define who needs the product, which value to show first and what should persuade the buyer.', cardEvidenceTitle:'Evidence', cardEvidenceText:'We separate verified facts from advertising claims that can reduce trust.',
    resultKicker:'Result', resultTitle:'More than an audit.<br><em>A plan for a stronger listing.</em>', resultText:'You receive a practical document you can use yourself or pass to a designer, copywriter or marketplace manager.', resultCta:'Get diagnostics', result1Title:'Honest diagnosis', result1Text:'What already works, where attention is lost and which problems should be fixed first.', result2Title:'Review of every image', result2Text:'Thumbnail, purpose, what helps, what hurts and the exact change required.', result3Title:'New image logic', result3Text:'A buyer-focused sequence from the first product contact to the removal of final doubts.', result4Title:'Reviews and reputation', result4Text:'Strong signals, problem themes, response examples and limits on advertising promises.', result5Title:'Priority plan', result5Text:'A clear order: what to fix now, what to strengthen next and what not to claim without evidence.', resultPdfTitle:'Sample Card 360° report', resultPdfText:'Open a real demonstration PDF with findings, evidence and specific solutions.', openPdf:'Open',
    processKicker:'Simple process', processTitle:'From a link to an action plan', step1Title:'You provide a link', step1Text:'Wildberries or Ozon. No spreadsheets or long forms.', step2Title:'We collect facts', step2Text:'Images, specifications, reviews and listing data.', step3Title:'We find losses', step3Text:'We compare the seller’s promises with what the buyer actually sees.', step4Title:'You receive the report', step4Text:'Diagnosis, recommendations and a plan to strengthen the listing.',
    audienceKicker:'For sellers from any country', audienceTitle:'Russian localization buyers can trust', audienceText:'We check grammar, natural phrasing, machine translation and compatibility with Russian buyer expectations. Especially useful for Chinese sellers entering Wildberries and Ozon.', exampleLabel:'CORRECTION EXAMPLE', before:'Before', after:'After', badExample:'Main image are overloaded', goodExample:'The main image is overloaded', languageNote:'We correct not only individual words, but the meaning of the whole recommendation.',
    faqKicker:'Frequently asked questions', faqTitle:'Before diagnostics begins', faq1Q:'Do you need access to the seller account?', faq1A:'No. The initial diagnosis uses only public listing data.', faq2Q:'What will I receive?', faq2A:'A PDF report: diagnosis, image and review analysis, positioning, a new image sequence and a priority plan.', faq3Q:'How long does it take?', faq3A:'We confirm the deadline before work begins after checking the listing and the available data volume.', faq4Q:'Do you edit the listing yourselves?', faq4A:'No. First you receive the diagnosis and make the decision. Building the new listing is a separate next stage.',
    nextKicker:'Next stage', nextTitle:'Diagnosis first.<br>Then — a new listing.', nextText:'After diagnostics, we can prepare the copy, technical brief and a new image sequence. First, however, we determine what really needs to change.', finalTitle:'Find out what stops<br>your listing from selling', finalCta:'Paste a link', footerText:'Listing 360° · Product listing diagnostics and improvement', footerSample:'Sample report', footerPrivacy:'Data policy'
  },
  zh: {
    brand:'销售实验室', navAnalysis:'检查内容', navResult:'您将获得', navProcess:'工作流程', navFaq:'常见问题', navCta:'检查商品卡',
    eyebrow:'Wildberries 与 Ozon 商品卡 360°诊断', heroTitle:'找出商品卡为何<em>流失买家</em>', heroLead:'我们检查图片、文案、参数、评论和定位，找出影响转化的问题，并提供清晰的优化计划。', heroCta:'开始诊断', sampleCta:'查看 PDF 示例', proof1:'只使用可验证事实', proof2:'给出具体修改方案', proof3:'拒绝模板化建议',
    reportName:'商品卡 360°', reportMode:'诊断', reportStatusLabel:'商品卡状态', reportStatus:'需要优化', lossLabel:'主要问题', lossText:'首图信息过载', signalLabel:'积极信号', signalText:'买家评论认可产品质量', actionLabel:'第一步', actionText:'重新设计图片顺序',
    formKicker:'从商品链接开始', formTitle:'检查您的商品卡', formText:'粘贴商品链接。我们会识别平台，并检查公开数据是否足以完成全面诊断。', urlLabel:'Wildberries 或 Ozon 商品链接', urlPlaceholder:'https://www.wildberries.ru/catalog/...', checkLink:'检查链接', supported:'支持 Wildberries 与 Ozon 链接', private:'您的数据不会公开', nameLabel:'您的姓名', namePlaceholder:'我们该如何称呼您？', contactLabel:'Telegram、微信、邮箱或电话', contactPlaceholder:'方便接收回复的联系方式', consent:'我同意<a href="privacy.html" target="_blank">个人数据处理政策</a>', sendRequest:'提交申请', changeUrl:'更换链接',
    trustImages:'图片', trustReviews:'评论', trustTexts:'文案', trustSpecs:'商品参数', trustPosition:'市场定位',
    factPublicTitle:'只使用公开数据', factPublicText:'无需密码，也无需卖家后台权限。', factFormatTitle:'结果清晰易用', factFormatText:'PDF 报告、具体建议和执行顺序。', factTimeTitle:'提前确认时间', factTimeText:'检查数据量后，在开始工作前确认交付时间。', factSafeTitle:'未经同意不做修改', factSafeText:'我们不会自行更改您的商品卡。',
    insideKicker:'完整视角', insideTitle:'我们具体检查什么', insideText:'我们从俄罗斯买家的角度分析商品卡，并用参数和真实评论验证每一个卖点。', cardVisualTitle:'图片系列', cardVisualText:'检查首图、图片顺序、信息过载、可读性以及每张图片的作用。', visualTag1:'需要删除什么', visualTag2:'需要放大什么', visualTag3:'图片如何排序', cardReviewsTitle:'买家声音', cardReviewsText:'找出已被评论证实的优势、不满意原因和购买前的真实疑虑。', cardLanguageTitle:'文案与语言', cardLanguageText:'发现不自然表达、本地化错误、SEO 堆砌和缺乏证据的承诺。', cardPositionTitle:'市场定位', cardPositionText:'明确目标买家、首要价值以及最能说服买家的信息。', cardEvidenceTitle:'证据', cardEvidenceText:'区分可验证事实与可能降低信任的广告说法。',
    resultKicker:'最终结果', resultTitle:'不只是审核。<br><em>而是一份商品卡提升计划。</em>', resultText:'您会获得可直接执行的文档，也可以交给设计师、文案人员或平台招商运营。', resultCta:'获取诊断', result1Title:'真实诊断', result1Text:'哪些内容已经有效、买家注意力在哪里流失、哪些问题应优先修改。', result2Title:'逐张图片分析', result2Text:'缩略图、图片任务、有效内容、阻碍因素和具体修改方案。', result3Title:'新的图片逻辑', result3Text:'按照买家决策路径，从首次看到商品到消除最后疑虑。', result4Title:'评论与口碑', result4Text:'积极信号、问题主题、回复示例以及广告承诺的边界。', result5Title:'优先级计划', result5Text:'清晰说明现在修改什么、之后加强什么、没有证据时不能承诺什么。', resultPdfTitle:'Card 360° 报告示例', resultPdfText:'打开真实的演示 PDF，查看结论、证据和具体解决方案。', openPdf:'打开',
    processKicker:'简单流程', processTitle:'从链接到行动计划', step1Title:'您提供链接', step1Text:'Wildberries 或 Ozon，无需表格或长问卷。', step2Title:'我们收集事实', step2Text:'图片、参数、评论和商品卡公开数据。', step3Title:'我们查找损失点', step3Text:'比较卖家的承诺与买家实际看到的内容。', step4Title:'您收到报告', step4Text:'诊断、建议和商品卡提升计划。',
    audienceKicker:'面向全球卖家', audienceTitle:'让俄罗斯买家信任的俄语本地化', audienceText:'我们检查语法、自然表达、机器翻译问题，以及是否符合俄罗斯消费者的理解习惯。尤其适合准备进入 Wildberries 与 Ozon 的中国卖家。', exampleLabel:'修改示例', before:'修改前', after:'修改后', badExample:'Главный изображение перегружен', goodExample:'Главное изображение перегружено', languageNote:'我们不仅修改单词，也修正整条建议的表达与含义。',
    faqKicker:'常见问题', faqTitle:'开始诊断之前', faq1Q:'需要卖家后台权限吗？', faq1A:'不需要。初步诊断只使用商品卡公开数据。', faq2Q:'我会获得什么？', faq2A:'一份 PDF 报告：诊断、图片和评论分析、定位、新图片顺序以及优先级计划。', faq3Q:'需要多长时间？', faq3A:'检查商品卡和可用数据量后，我们会在开始工作前确认交付时间。', faq4Q:'你们会直接修改商品卡吗？', faq4A:'不会。您先收到诊断并决定是否执行。制作新商品卡属于下一阶段服务。',
    nextKicker:'下一阶段', nextTitle:'先诊断。<br>再制作新的商品卡。', nextText:'诊断完成后，可以继续制作文案、技术任务书和新的图片系列。但首先要明确真正需要修改的内容。', finalTitle:'找出影响商品卡<br>销售的问题', finalCta:'粘贴链接', footerText:'商品卡 360° · 商品卡诊断与优化', footerSample:'报告示例', footerPrivacy:'数据政策'
  }
};

const original = {};
document.querySelectorAll('[data-i18n]').forEach((el) => { original[el.dataset.i18n] ??= el.textContent; });
document.querySelectorAll('[data-i18n-html]').forEach((el) => { original[el.dataset.i18nHtml] ??= el.innerHTML; });
document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { original[el.dataset.i18nPlaceholder] ??= el.placeholder; });

let currentLanguage = localStorage.getItem('card360:lang') || 'ru';
let currentParsed = null;

const runtime = {
  ru: {invalid:'Проверьте ссылку. Нужна полная ссылка на товар Wildberries или Ozon.', recognized:(name)=>`${name}: ссылка распознана. Оставьте контакт для ответа.`, contact:'Укажите контакт для ответа.', consent:'Подтвердите согласие с политикой обработки данных.', sent:'Заявка отправлена. Мы свяжемся с вами после проверки карточки.', failed:'Не удалось отправить заявку. Попробуйте ещё раз.', missing:'Заявка подготовлена, но канал автоматической отправки ещё не подключён.'},
  en: {invalid:'Check the link. A full Wildberries or Ozon product URL is required.', recognized:(name)=>`${name} link recognized. Leave your contact details for a reply.`, contact:'Please enter a contact for our reply.', consent:'Please accept the data processing policy.', sent:'Your request has been sent. We will contact you after checking the listing.', failed:'The request could not be sent. Please try again.', missing:'The request is ready, but the automatic submission channel is not connected yet.'},
  zh: {invalid:'请检查链接。需要完整的 Wildberries 或 Ozon 商品链接。', recognized:(name)=>`已识别 ${name} 链接。请留下联系方式。`, contact:'请填写用于接收回复的联系方式。', consent:'请同意个人数据处理政策。', sent:'申请已提交。检查商品卡后，我们会与您联系。', failed:'申请提交失败，请重试。', missing:'申请已准备好，但自动提交渠道尚未连接。'}
};

function applyLanguage(lang) {
  currentLanguage = translations[lang] ? lang : 'ru';
  const dict = translations[currentLanguage] || {};
  document.documentElement.lang = currentLanguage === 'zh' ? 'zh-CN' : currentLanguage;
  document.querySelectorAll('[data-i18n]').forEach((el) => { const key = el.dataset.i18n; el.textContent = currentLanguage === 'ru' ? original[key] : (dict[key] || original[key]); });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { const key = el.dataset.i18nHtml; el.innerHTML = currentLanguage === 'ru' ? original[key] : (dict[key] || original[key]); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { const key = el.dataset.i18nPlaceholder; el.placeholder = currentLanguage === 'ru' ? original[key] : (dict[key] || original[key]); });
  document.querySelectorAll('.lang-button').forEach((button) => button.classList.toggle('active', button.dataset.lang === currentLanguage));
  document.title = currentLanguage === 'zh' ? '销售实验室 — 商品卡 360°诊断' : currentLanguage === 'en' ? 'Sales Laboratory — Listing 360° Diagnostics' : 'Лаборатория продаж — диагностика карточки 360°';
  localStorage.setItem('card360:lang', currentLanguage);
}

document.querySelectorAll('.lang-button').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));

const form = document.querySelector('#diagnosticForm');
const urlInput = document.querySelector('#productUrl');
const urlStep = document.querySelector('#urlStep');
const contactStep = document.querySelector('#contactStep');
const urlField = document.querySelector('#urlField');
const formHint = document.querySelector('#formHint');
const formResult = document.querySelector('#formResult');
const marketIcon = document.querySelector('#marketIcon');
const recognizedPlatform = document.querySelector('#recognizedPlatform');
const sendButton = document.querySelector('#sendRequest');
const changeButton = document.querySelector('#changeUrl');
const manualEmail = document.querySelector('#manualRequestEmail');
const emailMessages = {
  ru: ['Письмо ещё не отправлено. Откройте черновик и нажмите «Отправить» в вашей почте.', 'Открыть черновик письма', 'Отправляем заявку…'],
  en: ['No email has been sent yet. Open the draft and send it from your email app.', 'Open email draft', 'Submitting your request…'],
  zh: ['邮件尚未发送。请打开邮件草稿，并在邮件应用中点击发送。', '打开邮件草稿', '正在提交申请…']
};
try { localStorage.removeItem('card360:lastRequest'); } catch { /* Storage may be unavailable. */ }

const marketplaces = [
  {name:'Wildberries', hosts:['wildberries.ru','www.wildberries.ru'], validPath:/\/catalog\/\d+\/detail\.aspx|\/catalog\/\d+/i, icon:'WB'},
  {name:'Ozon', hosts:['ozon.ru','www.ozon.ru'], validPath:/\/product\//i, icon:'O₃'}
];

function parseMarketplace(value) {
  try { const url = new URL(value.trim()); const marketplace = marketplaces.find((item) => item.hosts.includes(url.hostname.toLowerCase())); if (!marketplace || !marketplace.validPath.test(url.pathname)) return null; return {marketplace, url:url.href}; } catch { return null; }
}

function clearResult() {
  formResult.className = 'form-result';
  formResult.textContent = '';
  manualEmail.hidden = true;
  manualEmail.removeAttribute('href');
}
function setResult(type, message) {
  clearResult();
  formResult.className = `form-result show ${type}`;
  formResult.textContent = message;
}

function resetRequest() {
  form.reset();
  currentParsed = null;
  recognizedPlatform.textContent = '';
  contactStep.hidden = true;
  urlStep.hidden = false;
  urlField.classList.remove('error');
  marketIcon.textContent = '↗';
  applyLanguage(currentLanguage);
}

urlInput.addEventListener('input', () => {
  urlField.classList.remove('error'); clearResult();
  const parsed = parseMarketplace(urlInput.value);
  marketIcon.textContent = parsed ? parsed.marketplace.icon : '↗';
  if (parsed) formHint.textContent = currentLanguage === 'zh' ? `已识别 ${parsed.marketplace.name}` : currentLanguage === 'en' ? `${parsed.marketplace.name} link recognized` : `${parsed.marketplace.name}: ссылка распознана`;
  else applyLanguage(currentLanguage);
});

form.addEventListener('submit', (event) => {
  event.preventDefault(); currentParsed = parseMarketplace(urlInput.value);
  if (!currentParsed) { urlField.classList.add('error'); setResult('failure', runtime[currentLanguage].invalid); urlInput.focus(); return; }
  urlField.classList.remove('error'); urlStep.hidden = true; contactStep.hidden = false; clearResult();
  recognizedPlatform.textContent = runtime[currentLanguage].recognized(currentParsed.marketplace.name);
  document.querySelector('#customerName').focus();
});

changeButton.addEventListener('click', () => { contactStep.hidden = true; urlStep.hidden = false; clearResult(); urlInput.focus(); });
contactStep.addEventListener('input', () => { if (!sendButton.disabled) clearResult(); });

sendButton.addEventListener('click', async () => {
  if (sendButton.disabled || !currentParsed) return;
  const contact = document.querySelector('#customerContact').value.trim();
  if (!contact) { setResult('failure', runtime[currentLanguage].contact); document.querySelector('#customerContact').focus(); return; }
  if (!document.querySelector('#consent').checked) { setResult('failure', runtime[currentLanguage].consent); return; }
  const payload = {productUrl:currentParsed.url, marketplace:currentParsed.marketplace.name, name:document.querySelector('#customerName').value.trim(), contact, language:currentLanguage, createdAt:new Date().toISOString()};
  const config = window.SITE_CONFIG || {};
  const endpoint = config.formEndpoint?.trim();
  if (!endpoint) {
    if (!config.email) { setResult('pending', runtime[currentLanguage].missing); return; }
    const body = encodeURIComponent(`Card 360°\n${payload.marketplace}: ${payload.productUrl}\nName: ${payload.name}\nContact: ${payload.contact}\nLanguage: ${payload.language}`);
    setResult('pending', emailMessages[currentLanguage][0]);
    manualEmail.href = `mailto:${config.email}?subject=Card%20360%C2%B0&body=${body}`;
    manualEmail.textContent = emailMessages[currentLanguage][1];
    manualEmail.hidden = false;
    return;
  }
  sendButton.disabled = true;
  changeButton.disabled = true;
  setResult('pending', emailMessages[currentLanguage][2]);
  try {
    const response = await fetch(endpoint, {method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'}, body:JSON.stringify(payload)});
    if (!response.ok || (await response.json()).ok !== true) throw new Error('Request not confirmed');
    resetRequest();
    setResult('success', runtime[currentLanguage].sent);
  } catch {
    setResult('failure', runtime[currentLanguage].failed);
  } finally {
    sendButton.disabled = false;
    changeButton.disabled = false;
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
applyLanguage(currentLanguage);

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.12});
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
