const STICKERS = Object.fromEntries(Array.from({length: 15}, (_, i) => [i + 1, `assets/stickers/sticker-${String(i + 1).padStart(2, '0')}.png`]));
const START_DATE = new Date('2026-08-02T00:00:00');
const state = JSON.parse(localStorage.getItem('gugaEnglishState') || '{"words":{},"sentences":{},"writing":{},"favorites":[]}');
const app = document.querySelector('#view-container');
const toast = document.querySelector('#toast');
let data = { words: [], sentences: [], writing: [], grammar: [] };
let activeView = 'today';
let wordPage = 1;
let writingPage = 1;

const save = () => localStorage.setItem('gugaEnglishState', JSON.stringify(state));
const flash = (message) => { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800); };
const daysSinceStart = () => Math.max(1, Math.floor((new Date().setHours(0, 0, 0, 0) - START_DATE) / 86400000) + 1);
const currentDay = () => daysSinceStart();
const todayWords = () => data.words.slice(((currentDay() - 1) % 55) * 100, ((currentDay() - 1) % 55) * 100 + 100);
const todaySentences = () => data.sentences.slice(((currentDay() - 1) % 40) * 5, ((currentDay() - 1) % 40) * 5 + 5);
const todayWriting = () => data.writing[(currentDay() - 1) % data.writing.length];
const sticker = (n) => `<img class="view-sticker" src="${STICKERS[n]}" alt="咕嘎英语企鹅贴图 ${n}" />`;
const titleBlock = (title, desc, stickerId) => `<div class="view-title"><div><div class="title-line">${sticker(stickerId)}<div><h2>${title}</h2><p>${desc}</p></div></div></div></div>`;
const markButton = (kind, id, marked) => `<button class="mark-btn ${marked ? 'checked' : ''}" data-mark-kind="${kind}" data-mark-id="${id}" aria-label="${marked ? '取消标记' : '标记已学习'}">${marked ? '✓' : '○'}</button>`;

function taskCard(id, icon, title, desc, meta, stickerId) {
  const done = state.taskDone?.includes(id);
  return `<article class="task-card ${done ? 'done' : ''}"><img class="task-sticker" src="${STICKERS[stickerId]}" alt="${title}企鹅" /><div class="task-icon">${icon}</div><h3>${title}</h3><p>${desc}</p><div class="task-meta"><span>${meta}</span><button class="check-btn ${done ? 'checked' : ''}" data-task="${id}">${done ? '✓' : '○'}</button></div></article>`;
}

function renderToday() {
  const day = currentDay(); const words = todayWords(); const sentences = todaySentences(); const writing = todayWriting();
  const doneWords = words.filter(w => state.words[w.id] === 'known').length;
  app.innerHTML = `<section class="view"><div class="overview"><article class="hero-card"><img class="mascot-hero" src="assets/guga-mascot.png" alt="咕嘎英语企鹅助手" /><span class="hero-label">GUGA ENGLISH · DAY ${String(day).padStart(2, '0')}</span><h2>今天也比昨天<br/>更接近目标一点。</h2><p>固定节奏：100 词 · 5 长难句 · 1 作文句。</p><div class="progress-wrap"><div class="progress-bar"><i style="width:${doneWords}%"></i></div><span>${doneWords}/100 WORDS</span></div></article><div class="task-grid">${taskCard('words','⌁','核心词汇','今日 100 个词，按“认识 → 辨析 → 运用”三步记忆。','100 WORDS', 6)}${taskCard('sentences','⌘','长难句精析','今日 5 句，训练主干、从句和翻译准确度。','5 SENTENCES', 9)}${taskCard('writing','✦','作文每日一句','今日 1 句，积累可迁移的高分表达。','1 SENTENCE', 12)}</div></div><div class="section-row"><h2>今日学习清单 · Day ${day}</h2><button class="link-btn" data-view="words">查看全部词汇 →</button></div><div class="daily-grid"><div class="panel"><div class="panel-head"><h3>今日 100 词</h3><span class="mini-label">${doneWords}/100 已掌握</span></div><div class="word-list">${words.slice(0, 12).map((w, i) => `<div class="word-row"><span>${w.word}<em>${w.partOfSpeech[0] || ''}</em></span><span>${w.coreMeaning}</span></div>`).join('')}</div><p class="panel-note">词汇库中可查看完整 ${data.words.length} 个词，并按状态复习。</p></div><div><div class="panel"><div class="panel-head"><h3>今日长难句</h3><button class="link-btn" data-view="sentences">全部 ${data.sentences.length} 句 →</button></div>${sentences.slice(0, 2).map(s => `<div class="sentence-teaser"><p>${s.sentence}</p><small>${s.translation}</small></div>`).join('')}</div><div class="panel writing-card" style="margin-top:15px"><div class="panel-head"><h3>今日作文满分句</h3><span class="mini-label">DAY ${day}</span></div><p>${writing.sentence}</p><div class="translation">${writing.translation}</div></div></div></div></section>`;
  bindActions();
}

function renderWords() {
  const query = (document.querySelector('#word-search')?.value || '').trim().toLowerCase();
  const filtered = data.words.filter(w => !query || `${w.word} ${w.coreMeaning} ${w.examMeaning}`.toLowerCase().includes(query));
  const size = 120; const pages = Math.max(1, Math.ceil(filtered.length / size)); wordPage = Math.min(wordPage, pages);
  const visible = filtered.slice((wordPage - 1) * size, wordPage * size);
  app.innerHTML = `<section class="view">${titleBlock('完整词汇库', `当前共 ${data.words.length} 个考研词汇 · 今日计划 100 词`, 2)}<div class="library-toolbar"><input id="word-search" value="${query.replaceAll('"', '&quot;')}" placeholder="搜索英文或中文释义" /><span class="result-count">显示 ${filtered.length} 个</span><button class="level-pill" id="reset-progress">重置进度</button></div><div class="filter-row"><button class="filter active">全部 ${data.words.length}</button><button class="filter">今日 ${todayWords().length}</button><button class="filter">已掌握 ${Object.values(state.words).filter(x => x === 'known').length}</button></div><div class="word-table">${visible.map((w, i) => `<article class="word-card"><span class="tag">Day ${w.day}</span><h3>${w.word}</h3><span class="phonetic">${w.partOfSpeech.join(' · ')}</span><p>${w.coreMeaning}<br/><span class="word-example">${w.example}</span></p>${markButton('word', w.id, state.words[w.id] === 'known')}</article>`).join('')}</div><div class="pagination"><button data-page="prev" ${wordPage === 1 ? 'disabled' : ''}>上一页</button><span>第 ${wordPage} / ${pages} 页</span><button data-page="next" ${wordPage === pages ? 'disabled' : ''}>下一页</button></div></section>`;
  bindActions();
  document.querySelector('#word-search')?.addEventListener('input', () => { wordPage = 1; renderWords(); document.querySelector('#word-search')?.focus(); });
}

function renderSentences() {
  const query = (document.querySelector('#sentence-search')?.value || '').trim().toLowerCase();
  const filtered = data.sentences.filter(s => !query || `${s.sentence} ${s.translation} ${s.topic} ${s.mainStructure}`.toLowerCase().includes(query));
  app.innerHTML = `<section class="view">${titleBlock('长难句精析', `完整训练库 ${data.sentences.length} 句 · 每日自动安排 5 句 · 首 40 天不重复`, 3)}<div class="library-toolbar"><input id="sentence-search" value="${query.replaceAll('"', '&quot;')}" placeholder="搜索句子、主题或语法结构" /><span class="result-count">显示 ${filtered.length} 句</span></div><div class="sentence-stack">${filtered.map((s, i) => `<article class="sentence-card"><div class="sentence-top"><span class="sentence-number">SENTENCE ${String(i + 1).padStart(3, '0')} · DAY ${s.day}</span>${markButton('sentence', s.id, state.sentences[s.id] === 'known')}</div><h3>${s.sentence}</h3><p class="zh">${s.translation}</p><div class="analysis"><div><strong>① 句子骨架</strong><span>${s.mainStructure}</span></div><div><strong>② 关键拆解</strong><span>${s.translationMethod}</span></div><div><strong>③ 重点词汇</strong><span>${s.keyWords.join(' · ')}</span></div><div><strong>④ 教学提示</strong><span>${s.explanation}</span></div></div></article>`).join('')}</div></section>`;
  bindActions();
  document.querySelector('#sentence-search')?.addEventListener('input', () => { renderSentences(); document.querySelector('#sentence-search')?.focus(); });
}

function renderGrammar() {
  app.innerHTML = `<section class="view">${titleBlock('语法模块', `${data.grammar.length} 个考研核心语法 · 规则、用法、例句、练习和答案`, 4)}<div class="grammar-grid">${data.grammar.map((g, i) => `<article class="grammar-card"><div class="grammar-top"><span class="sentence-number">MODULE ${String(i + 1).padStart(2, '0')}</span><img src="${STICKERS[(i % 10) + 1]}" alt="语法企鹅" /></div><h3>${g.title}</h3><p class="grammar-purpose">${g.purpose}</p><div class="formula">${g.rule}</div><div class="grammar-example"><strong>例句</strong><p>${g.examples[0].sentence}</p><small>${g.examples[0].translation}</small><span>${g.examples[0].analysis}</span></div><details><summary>查看教学与练习</summary><p><strong>常见错误：</strong>${g.commonMistakes.join('；')}</p><p><strong>考研提示：</strong>${g.examTips.join('；')}</p><p><strong>练习：</strong>${g.exercises[0].question}</p><p><strong>答案：</strong>${g.exercises[0].answer} ${g.exercises[0].explanation}</p></details></article>`).join('')}</div></section>`;
}

function renderWriting() {
  const query = (document.querySelector('#writing-search')?.value || '').trim().toLowerCase();
  const filtered = data.writing.filter(w => !query || `${w.sentence} ${w.topic} ${w.pattern}`.toLowerCase().includes(query));
  const size = 50; const pages = Math.max(1, Math.ceil(filtered.length / size)); writingPage = Math.min(writingPage, pages); const visible = filtered.slice((writingPage - 1) * size, writingPage * size);
  app.innerHTML = `<section class="view">${titleBlock('作文表达', `完整句库 ${data.writing.length} 句 · 每天 1 句 · 前 200 天不重复`, 5)}<div class="library-toolbar"><input id="writing-search" value="${query.replaceAll('"', '&quot;')}" placeholder="搜索主题、句子或句型" /><span class="result-count">显示 ${filtered.length} 句</span></div><div class="writing-stack">${visible.map((w, i) => `<article class="writing-row"><div><span class="sentence-number">DAY ${w.day}</span><h3>${w.sentence}</h3><p>${w.translation}</p><div class="writing-meta"><span>${w.topic}</span><span>${w.pattern}</span></div></div><div class="writing-actions">${markButton('writing', w.id, state.writing[w.id] === 'known')}<button class="copy-btn" data-copy="${encodeURIComponent(w.sentence)}">复制</button></div></article>`).join('')}</div><div class="pagination"><button data-writing-page="prev" ${writingPage === 1 ? 'disabled' : ''}>上一页</button><span>第 ${writingPage} / ${pages} 页</span><button data-writing-page="next" ${writingPage === pages ? 'disabled' : ''}>下一页</button></div></section>`;
  bindActions();
  document.querySelector('#writing-search')?.addEventListener('input', () => { writingPage = 1; renderWriting(); document.querySelector('#writing-search')?.focus(); });
}

function bindActions() {
  document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.view)));
  document.querySelectorAll('[data-task]').forEach(button => button.addEventListener('click', () => { state.taskDone = state.taskDone || []; const id = button.dataset.task; state.taskDone = state.taskDone.includes(id) ? state.taskDone.filter(x => x !== id) : [...state.taskDone, id]; save(); renderToday(); flash('今日任务状态已更新'); }));
  document.querySelectorAll('[data-mark-kind]').forEach(button => button.addEventListener('click', () => { const kind = button.dataset.markKind; const id = button.dataset.markId; state[kind === 'word' ? 'words' : kind === 'sentence' ? 'sentences' : 'writing'][id] = state[kind === 'word' ? 'words' : kind === 'sentence' ? 'sentences' : 'writing'][id] === 'known' ? 'new' : 'known'; save(); ({words: renderWords, sentences: renderSentences, writing: renderWriting}[activeView] || renderToday)(); flash('学习进度已保存'); }));
  document.querySelectorAll('[data-page]').forEach(button => button.addEventListener('click', () => { wordPage += button.dataset.page === 'next' ? 1 : -1; renderWords(); }));
  document.querySelectorAll('[data-writing-page]').forEach(button => button.addEventListener('click', () => { writingPage += button.dataset.writingPage === 'next' ? 1 : -1; renderWriting(); }));
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => { await navigator.clipboard?.writeText(decodeURIComponent(button.dataset.copy)); flash('作文句已复制'); }));
  document.querySelector('#reset-progress')?.addEventListener('click', () => { state.words = {}; save(); renderWords(); flash('词汇进度已重置'); });
}

function navigate(view) { activeView = view; document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === view)); ({today: renderToday, words: renderWords, sentences: renderSentences, grammar: renderGrammar, writing: renderWriting}[view] || renderToday)(); window.scrollTo({top: 0, behavior: 'smooth'}); }

async function loadData() {
  const embedded = window.gugaData;
  if (embedded) return embedded;
  const [words, sentences, writing, grammar] = await Promise.all(['words', 'sentences', 'writing', 'grammar'].map(name => fetch(`data/${name}.json`).then(r => r.json())));
  return {words: words.words, sentences: sentences.sentences, writing: writing.writing, grammar: grammar.modules};
}

document.querySelectorAll('.nav-item').forEach(b => b.addEventListener('click', () => navigate(b.dataset.view)));
if ('serviceWorker' in navigator) navigator.serviceWorker.register('service-worker.js').catch(() => {});
loadData().then(loaded => { data = loaded; document.querySelector('.nav-item[data-view="words"] small').textContent = data.words.length; navigate('today'); }).catch(error => { app.innerHTML = `<div class="empty">内容加载失败：${error.message}</div>`; });
