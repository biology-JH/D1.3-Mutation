import { glossary, flashcards, quiz, crisprSteps, somaticScenarios } from './data.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const esc = (value = '') => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

/* ---------- Part tabs ---------- */
const partTabs = $$('.part-tab');
const partPanels = $$('.part-panel');
const partTabBar = $('.part-tabs');
function activatePart(id, options = {}) {
  const { scroll = true, updateHash = true, offset } = options;
  partTabs.forEach((tab) => {
    const active = tab.dataset.tab === id;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  partPanels.forEach((panel) => {
    const active = panel.id === id;
    panel.classList.toggle('is-active', active);
    panel.hidden = !active;
  });
  if (updateHash) history.replaceState(null, '', `#${id}`);
  if (scroll && partTabBar) {
    const headerOffset = offset ?? (document.documentElement.classList.contains('header-collapsed')
      ? 22
      : ($('.site-header')?.offsetHeight || 0) + 16);
    window.scrollTo({ top: partTabBar.getBoundingClientRect().top + window.scrollY - headerOffset, behavior: 'smooth' });
  }
}
partTabs.forEach((tab) => tab.addEventListener('click', () => {
  const inHeader = Boolean(tab.closest('.site-header'));
  if (inHeader) closeHeader({ returnFocus: false });
  activatePart(tab.dataset.tab, inHeader ? { offset: 22 } : {});
  $('#module-nav')?.classList.remove('is-open');
  $('#module-nav-toggle')?.setAttribute('aria-expanded', 'false');
}));
$$('[data-tab-jump]').forEach((trigger) => trigger.addEventListener('click', () => {
  const inHeader = Boolean(trigger.closest('.site-header'));
  if (inHeader) closeHeader({ returnFocus: false });
  activatePart(trigger.dataset.tabJump, inHeader ? { offset: 22 } : {});
}));
const hash = window.location.hash;
const initialPart = hash.startsWith('#part-2') || ['#hl', '#module-8', '#module-9', '#module-10', '#plenary', '#quiz', '#videos', '#ethics'].some((prefix) => hash.startsWith(prefix)) ? 'part-2' : 'part-1';
activatePart(initialPart, { scroll: false, updateHash: false });

/* ---------- Collapsible lesson menu ---------- */
const siteHeader = $('#site-header');
const headerOpenButton = $('#header-open');
const headerCloseButton = $('#header-close');
const headerScrim = $('#header-scrim');
function setHeader(open, { focus = true, returnFocus = false } = {}) {
  document.documentElement.classList.toggle('header-collapsed', !open);
  if (siteHeader) siteHeader.inert = !open;
  headerOpenButton?.setAttribute('aria-expanded', String(open));
  if (open && focus) headerCloseButton?.focus({ preventScroll: true });
  if (!open && returnFocus) headerOpenButton?.focus({ preventScroll: true });
}
function openHeader() {
  setHeader(true);
  if (window.matchMedia('(max-width: 860px)').matches) {
    $('#module-nav')?.classList.add('is-open');
    $('#module-nav-toggle')?.setAttribute('aria-expanded', 'true');
  }
}
function closeHeader(options = {}) {
  setHeader(false, options);
  $('#module-nav')?.classList.remove('is-open');
  $('#module-nav-toggle')?.setAttribute('aria-expanded', 'false');
  headerOpenButton?.classList.remove('is-hidden');
}
let lastHeaderScrollY = window.scrollY;
function updateHeaderTrigger() {
  const y = window.scrollY;
  headerOpenButton?.classList.toggle('is-compact', y > 140);
  if (y < 60) headerOpenButton?.classList.remove('is-hidden');
  else if (y > lastHeaderScrollY + 8) headerOpenButton?.classList.add('is-hidden');
  else if (y < lastHeaderScrollY - 8) headerOpenButton?.classList.remove('is-hidden');
  lastHeaderScrollY = y;
}
headerOpenButton?.addEventListener('click', openHeader);
headerCloseButton?.addEventListener('click', () => closeHeader({ returnFocus: true }));
headerScrim?.addEventListener('click', () => closeHeader({ returnFocus: true }));
$('.brand')?.addEventListener('click', () => closeHeader({ returnFocus: false }));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !document.documentElement.classList.contains('header-collapsed')) {
    closeHeader({ returnFocus: true });
  }
});
document.addEventListener('click', (event) => {
  if (document.documentElement.classList.contains('header-collapsed')) return;
  if (siteHeader?.contains(event.target) || headerOpenButton?.contains(event.target)) return;
  closeHeader({ returnFocus: false });
});
window.addEventListener('scroll', updateHeaderTrigger, { passive: true });
setHeader(false, { focus: false });
updateHeaderTrigger();

/* ---------- Theme ---------- */
const themeToggle = $('#theme-toggle');
const storedTheme = localStorage.getItem('bioatlas-d13-theme');
if (storedTheme === 'dark') {
  document.documentElement.dataset.theme = 'dark';
  themeToggle?.setAttribute('aria-pressed', 'true');
}
themeToggle?.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.querySelector('.theme-icon').textContent = dark ? '☀' : '◐';
  localStorage.setItem('bioatlas-d13-theme', dark ? 'dark' : 'light');
});

/* ---------- Module navigation and progress ---------- */
const navToggle = $('#module-nav-toggle');
const moduleNav = $('#module-nav');
const navLinks = $$('.module-nav a');
navToggle?.addEventListener('click', () => {
  const open = moduleNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(open));
});
navLinks.forEach((link) => link.addEventListener('click', () => {
  moduleNav.classList.remove('is-open');
  navToggle?.setAttribute('aria-expanded', 'false');
  navLinks.forEach((item) => item.classList.toggle('is-active', item === link));
}));

const moduleSections = $$('.module-section');
const visited = new Set();
const progressFill = $('#module-progress-fill');
const progressLabel = $('#module-progress-label');
function updateModuleProgress() {
  const total = moduleSections.length;
  const count = visited.size;
  if (progressFill) progressFill.style.width = `${total ? (count / total) * 100 : 0}%`;
  if (progressLabel) progressLabel.textContent = `${count} of ${total} modules explored`;
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        visited.add(entry.target.id);
        updateModuleProgress();
        navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-20% 0px -55% 0px', threshold: 0.01 });
  moduleSections.forEach((section) => observer.observe(section));
}

/* ---------- Starter ---------- */
$$('.starter-option').forEach((option) => {
  option.addEventListener('click', () => {
    const correct = option.dataset.starterAnswer === 'true';
    $$('.starter-option').forEach((button) => {
      button.classList.remove('is-correct', 'is-wrong');
      button.removeAttribute('aria-pressed');
    });
    option.classList.add(correct ? 'is-correct' : 'is-wrong');
    option.setAttribute('aria-pressed', 'true');
    const feedback = $('#starter-feedback');
    if (feedback) {
      feedback.textContent = correct
        ? 'Correct — a missense substitution changes one amino acid. That can alter folding, solubility and function.'
        : 'Not quite — this is a substitution, not a frameshift. Only one codon is affected.';
      feedback.dataset.result = correct ? 'correct' : 'wrong';
    }
  });
});

/* ---------- Glossary ---------- */
const glossaryHost = $('#glossary-list');
const glossarySearch = $('#glossary-search');
const glossaryCount = $('#glossary-count');
function renderGlossary(filter = '') {
  if (!glossaryHost) return;
  const needle = filter.trim().toLowerCase();
  const visible = glossary.filter((item) => {
    const haystack = `${item.term} ${item.zh} ${item.definition} ${item.definitionZh}`.toLowerCase();
    return !needle || haystack.includes(needle);
  });
  glossaryHost.innerHTML = visible.map((item) => `
    <div class="glossary-entry">
      <dt><span lang="en">${esc(item.term)}</span><span lang="zh-Hant">${esc(item.zh)}</span></dt>
      <dd><p lang="en">${esc(item.definition)}</p><p lang="zh-Hant">${esc(item.definitionZh)}</p></dd>
    </div>`).join('');
  if (glossaryCount) glossaryCount.textContent = `${visible.length} term${visible.length === 1 ? '' : 's'}`;
}
renderGlossary();
glossarySearch?.addEventListener('input', () => renderGlossary(glossarySearch.value));

/* ---------- Flashcards ---------- */
const flashcardHost = $('#flashcard-grid');
if (flashcardHost) {
  flashcardHost.innerHTML = flashcards.map((card, index) => `
    <article class="flashcard" data-flashcard="${index}">
      <button type="button" class="flashcard-button" aria-pressed="false" aria-label="Reveal definition for ${esc(card.term)} — ${esc(card.zh)}">
        <span class="flashcard-face flashcard-front"><span class="flashcard-art${card.imageFit === 'cover' ? ' is-cover' : ''}${card.imageFocus === 'bottom' ? ' is-focus-bottom' : ''}"><img src="${esc(card.image)}" alt="${esc(card.imageAlt)}" loading="lazy" decoding="async"></span><strong>${esc(card.term)}</strong><span class="flashcard-zh" lang="zh-Hant">${esc(card.zh)}</span><small>Tap or press Enter to reveal</small></span>
        <span class="flashcard-face flashcard-back"><strong>${esc(card.term)} · <span lang="zh-Hant">${esc(card.zh)}</span></strong><span lang="en">${esc(card.answer)}</span><span class="flashcard-zh" lang="zh-Hant">${esc(card.answerZh)}</span><small>Tap to turn back</small></span>
      </button>
    </article>`).join('');
  flashcardHost.addEventListener('click', (event) => {
    const button = event.target.closest('.flashcard-button');
    if (!button) return;
    const card = button.closest('.flashcard');
    const flipped = card.classList.toggle('is-flipped');
    button.setAttribute('aria-pressed', String(flipped));
  });
}

/* ---------- Quiz ---------- */
const quizHost = $('#quiz-list');
const quizScore = $('#quiz-score');
const quizSummary = $('#quiz-summary');
const scoreLive = $('#score-live');
const quizTotal = $('#quiz-total');
if (quizTotal) quizTotal.textContent = String(quiz.length);
const answered = new Map();
function updateQuizScore() {
  const correct = Array.from(answered.values()).filter(Boolean).length;
  if (quizScore) quizScore.textContent = String(correct);
  if (scoreLive) scoreLive.textContent = `${correct} / ${quiz.length}`;
  if (quizSummary) quizSummary.textContent = answered.size === 0 ? 'Choose an answer to see feedback.' : `${answered.size} of ${quiz.length} answered · ${correct} correct.`;
}
function renderQuiz() {
  if (!quizHost) return;
  quizHost.innerHTML = quiz.map((question, qIndex) => `
    <article class="quiz-question" data-question="${esc(question.id)}">
      <h4><span class="command-term">${esc(question.command)}</span>${esc(question.prompt)}<span class="quiz-level level-badge ${question.level.toLowerCase()}">${esc(question.level)}</span></h4>
      <div class="quiz-options" role="group" aria-label="Answers for question ${qIndex + 1}">
        ${question.options.map((option, index) => `<button type="button" class="quiz-option" data-answer="${index}" aria-pressed="false">${esc(option)}</button>`).join('')}
      </div>
      <p class="quiz-feedback" aria-live="polite">Choose one answer.</p>
    </article>`).join('');
  updateQuizScore();
}
renderQuiz();
quizHost?.addEventListener('click', (event) => {
  const button = event.target.closest('.quiz-option');
  if (!button) return;
  const questionCard = button.closest('.quiz-question');
  const question = quiz.find((item) => item.id === questionCard?.dataset.question);
  if (!question || answered.has(question.id)) return;
  const chosen = Number(button.dataset.answer);
  const correct = chosen === question.answer;
  answered.set(question.id, correct);
  const feedback = $('.quiz-feedback', questionCard);
  $$('.quiz-option', questionCard).forEach((option, index) => {
    option.disabled = true;
    option.setAttribute('aria-pressed', String(index === chosen));
    if (index === question.answer) option.classList.add('is-correct');
    if (index === chosen && !correct) option.classList.add('is-wrong');
  });
  if (feedback) {
    feedback.textContent = `${correct ? 'Correct.' : 'Not quite.'} ${question.explanation}`;
    feedback.className = `quiz-feedback ${correct ? 'is-success' : 'is-error'}`;
  }
  updateQuizScore();
});
$('#reset-quiz')?.addEventListener('click', () => {
  answered.clear();
  renderQuiz();
  $$('.quiz-feedback').forEach((feedback) => { feedback.textContent = 'Choose one answer.'; feedback.className = 'quiz-feedback'; });
});

/* ---------- Codon table ---------- */
const CODONS = {
  TTT: 'Phe', TTC: 'Phe', TTA: 'Leu', TTG: 'Leu', CTT: 'Leu', CTC: 'Leu', CTA: 'Leu', CTG: 'Leu',
  ATT: 'Ile', ATC: 'Ile', ATA: 'Ile', ATG: 'Met', GTT: 'Val', GTC: 'Val', GTA: 'Val', GTG: 'Val',
  TCT: 'Ser', TCC: 'Ser', TCA: 'Ser', TCG: 'Ser', CCT: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro',
  ACT: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr', GCT: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala',
  TAT: 'Tyr', TAC: 'Tyr', TAA: 'Stop', TAG: 'Stop', CAT: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln',
  AAT: 'Asn', AAC: 'Asn', AAA: 'Lys', AAG: 'Lys', GAT: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu',
  TGT: 'Cys', TGC: 'Cys', TGA: 'Stop', TGG: 'Trp', CGT: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg',
  AGT: 'Ser', AGC: 'Ser', AGA: 'Arg', AGG: 'Arg', GGT: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly'
};
const translateCodon = (codon) => CODONS[codon] || '—';

/* ---------- Mutation lab ---------- */
const LAB_ORIGINAL = 'ATGGAGTTCACGGCATGCTAA';
let labSequence = LAB_ORIGINAL.split('');
let labMutation = null;
const labType = $('#lab-type');
const labPosition = $('#lab-position');
const labBase = $('#lab-base');
const labLength = $('#lab-length');
const labDna = $('#lab-dna');
const labMrna = $('#lab-mrna');
const labProtein = $('#lab-protein');
const labClass = $('#lab-class');
const labNote = $('#lab-note');

function buildPositionOptions() {
  if (!labPosition) return;
  labPosition.innerHTML = Array.from({ length: LAB_ORIGINAL.length }, (_, i) => {
    const codon = Math.floor(i / 3) + 1;
    const within = (i % 3) + 1;
    return `<option value="${i}">base ${i + 1} · codon ${codon}.${within}</option>`;
  }).join('');
  labPosition.value = '5';
}
function labCodonBlocks(sequence, compareTo = null) {
  const blocks = [];
  for (let i = 0; i < sequence.length; i += 3) {
    const bases = sequence.slice(i, i + 3);
    const codon = bases.join('');
    const originalCodon = compareTo ? compareTo.slice(i, i + 3).join('') : null;
    const changed = compareTo && codon !== originalCodon;
    blocks.push(`<span class="codon-block ${changed ? 'is-changed' : ''}">${bases.map((base, j) => {
      const absolute = i + j;
      const mutated = labMutation && labMutation.type === 'substitution' && absolute === labMutation.index;
      const inserted = labMutation && labMutation.type === 'insertion' && absolute >= labMutation.index && absolute < labMutation.index + labMutation.length;
      return `<span class="base ${mutated ? 'is-mut' : ''} ${inserted ? 'is-ins' : ''}">${esc(base)}</span>`;
    }).join('')}</span>`);
  }
  return blocks.join('');
}
function renderLab() {
  if (!labDna || !labMrna || !labProtein) return;
  const original = LAB_ORIGINAL.split('');
  const sequence = labSequence;
  labDna.innerHTML = labCodonBlocks(sequence, original);
  const mrna = sequence.map((base) => base === 'T' ? 'U' : base);
  labMrna.innerHTML = labCodonBlocks(mrna, original.map((base) => base === 'T' ? 'U' : base));
  const originalProtein = [];
  for (let i = 0; i < original.length; i += 3) {
    const aa = translateCodon(original.slice(i, i + 3).join(''));
    originalProtein.push(aa);
    if (aa === 'Stop') break;
  }
  const protein = [];
  let stopIndex = -1;
  for (let i = 0; i < sequence.length; i += 3) {
    const codon = sequence.slice(i, i + 3).join('');
    const aa = translateCodon(codon);
    protein.push(aa);
    if (aa === 'Stop') { stopIndex = protein.length - 1; break; }
  }
  labProtein.innerHTML = protein.map((aa, i) => `<span class="aa-chip ${aa === 'Stop' ? 'stop' : ''} ${originalProtein[i] && originalProtein[i] !== aa ? 'is-changed' : ''}">${esc(aa)}</span>`).join('');

  if (!labMutation) {
    labClass.textContent = 'Original sequence';
    labClass.className = 'lab-class';
    labNote.textContent = 'Choose a preset or build your own mutation. The original protein is Met–Glu–Phe–Thr–Ala–Cys–Stop.';
    return;
  }
  if (labMutation.type === 'substitution') {
    const codonIndex = Math.floor(labMutation.index / 3);
    const originalAA = translateCodon(original.slice(codonIndex * 3, codonIndex * 3 + 3).join(''));
    const newAA = translateCodon(sequence.slice(codonIndex * 3, codonIndex * 3 + 3).join(''));
    if (originalAA === newAA) {
      labClass.textContent = 'Silent / same-sense';
      labClass.className = 'lab-class';
      labNote.textContent = `Codon ${codonIndex + 1} changed from ${original.slice(codonIndex * 3, codonIndex * 3 + 3).join('')} to ${sequence.slice(codonIndex * 3, codonIndex * 3 + 3).join('')}, but both code for ${originalAA}. The protein sequence is unchanged.`;
    } else if (newAA === 'Stop') {
      labClass.textContent = 'Nonsense';
      labClass.className = 'lab-class is-bad';
      labNote.textContent = `Codon ${codonIndex + 1} became a stop codon. Translation stops early, so the polypeptide is truncated.`;
    } else {
      labClass.textContent = 'Missense';
      labClass.className = 'lab-class is-warn';
      labNote.textContent = `Codon ${codonIndex + 1} changed from ${original.slice(codonIndex * 3, codonIndex * 3 + 3).join('')} (${originalAA}) to ${sequence.slice(codonIndex * 3, codonIndex * 3 + 3).join('')} (${newAA}). One amino acid is different; the effect depends on its position and chemistry.`;
    }
    return;
  }
  const inFrame = labMutation.length % 3 === 0;
  labClass.textContent = inFrame ? 'In-frame indel' : 'Frameshift';
  labClass.className = `lab-class ${inFrame ? '' : 'is-bad'}`;
  const stopText = stopIndex >= 0 && stopIndex < originalProtein.length - 1 ? ` A stop codon now appears at position ${stopIndex + 1}, so the polypeptide is truncated.` : '';
  labNote.textContent = inFrame
    ? `${labMutation.length} base${labMutation.length === 1 ? '' : 's'} ${labMutation.type === 'insertion' ? 'inserted' : 'deleted'} — a multiple of three, so whole codons are added or removed and the reading frame is preserved.${stopText}`
    : `${labMutation.length} base${labMutation.length === 1 ? '' : 's'} ${labMutation.type === 'insertion' ? 'inserted' : 'deleted'} — not a multiple of three, so every codon downstream is read differently.${stopText}`;
}
function applyLabMutation() {
  const type = labType?.value || 'substitution';
  const index = Number(labPosition?.value || 0);
  const base = labBase?.value || 'A';
  const length = Number(labLength?.value || 1);
  labSequence = LAB_ORIGINAL.split('');
  if (type === 'substitution') {
    labMutation = { type, index, base, length: 1 };
    labSequence[index] = base;
  } else if (type === 'insertion') {
    labMutation = { type, index, base, length };
    labSequence.splice(index, 0, ...Array(length).fill(base));
  } else {
    labMutation = { type, index, base, length };
    labSequence.splice(index, length);
  }
  renderLab();
}
function setLabControlsForType() {
  const type = labType?.value;
  if (!labType) return;
  if (labBase) labBase.disabled = type === 'deletion';
  if (labLength) labLength.disabled = type === 'substitution';
}
buildPositionOptions();
setLabControlsForType();
renderLab();
labType?.addEventListener('change', () => { setLabControlsForType(); });
$('#lab-apply')?.addEventListener('click', applyLabMutation);
$('#lab-reset')?.addEventListener('click', () => {
  labSequence = LAB_ORIGINAL.split('');
  labMutation = null;
  $$('.lab-preset').forEach((button) => button.classList.remove('is-active'));
  renderLab();
});
$$('.lab-preset').forEach((button) => {
  button.addEventListener('click', () => {
    const preset = button.dataset.labPreset;
    $$('.lab-preset').forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    labSequence = LAB_ORIGINAL.split('');
    labMutation = null;
    if (preset === 'silent') {
      labMutation = { type: 'substitution', index: 5, base: 'A', length: 1 };
      labSequence[5] = 'A';
    } else if (preset === 'missense') {
      labMutation = { type: 'substitution', index: 5, base: 'T', length: 1 };
      labSequence[5] = 'T';
    } else if (preset === 'nonsense') {
      labMutation = { type: 'substitution', index: 3, base: 'T', length: 1 };
      labSequence[3] = 'T';
    } else if (preset === 'frameshift') {
      labMutation = { type: 'insertion', index: 6, base: 'A', length: 1 };
      labSequence.splice(6, 0, 'A');
    } else if (preset === 'inframe') {
      labMutation = { type: 'deletion', index: 3, base: 'A', length: 3 };
      labSequence.splice(3, 3);
    }
    renderLab();
  });
});

/* ---------- Reading frame explorer ---------- */
const FRAME_ORIGINAL = 'CTGATGCCTGTACAC';
const frameSlider = $('#frame-slider');
const frameValue = $('#frame-value');
const frameSeq = $('#frame-seq');
const frameProtein = $('#frame-protein');
const frameStatus = $('#frame-status');
const frameNote = $('#frame-note');
function frameBlocks(sequence, insertedCount = 0) {
  let html = '';
  for (let i = 0; i < sequence.length; i += 3) {
    const bases = sequence.slice(i, i + 3).split('');
    const changed = i >= 3 && (insertedCount > 0 || Number(frameSlider?.value || 0) < 0);
    html += `<span class="codon-block ${changed ? 'is-changed' : ''}">${bases.map((base, j) => {
      const absolute = i + j;
      const inserted = insertedCount > 0 && absolute >= 3 && absolute < 3 + insertedCount;
      return `<span class="base ${inserted ? 'is-inserted' : ''}">${esc(base)}</span>`;
    }).join('')}</span>`;
  }
  return html;
}
function renderFrame() {
  if (!frameSlider) return;
  const value = Number(frameSlider.value);
  let sequence = FRAME_ORIGINAL;
  let note = 'No bases inserted or deleted.';
  if (value > 0) {
    sequence = `${FRAME_ORIGINAL.slice(0, 3)}${'A'.repeat(value)}${FRAME_ORIGINAL.slice(3)}`;
    note = `${value} base${value === 1 ? '' : 's'} inserted after codon 1 (${'A'.repeat(value)}).`;
  } else if (value < 0) {
    const count = Math.abs(value);
    const removed = FRAME_ORIGINAL.slice(3, 3 + count);
    sequence = `${FRAME_ORIGINAL.slice(0, 3)}${FRAME_ORIGINAL.slice(3 + count)}`;
    note = `${count} base${count === 1 ? '' : 's'} deleted after codon 1 (${removed}).`;
  }
  if (frameValue) frameValue.textContent = value > 0 ? `+${value}` : String(value);
  if (frameSeq) frameSeq.innerHTML = frameBlocks(sequence, Math.max(value, 0));
  const protein = [];
  for (let i = 0; i < sequence.length; i += 3) {
    const codon = sequence.slice(i, i + 3);
    if (codon.length < 3) break;
    const aa = translateCodon(codon);
    protein.push(aa);
    if (aa === 'Stop') break;
  }
  if (frameProtein) frameProtein.innerHTML = protein.map((aa, i) => `<span class="aa-chip ${aa === 'Stop' ? 'stop' : ''} ${i >= 1 ? 'is-changed' : ''}">${esc(aa)}</span>`).join('');
  const inFrame = value % 3 === 0;
  if (frameStatus) {
    frameStatus.textContent = value === 0 ? 'Original sequence' : (inFrame ? 'In-frame' : 'Frameshift');
    frameStatus.className = `lab-class ${value !== 0 && !inFrame ? 'is-bad' : ''}`;
  }
  if (frameNote) frameNote.textContent = `${note} ${value === 0 ? 'The reading frame is unchanged.' : (inFrame ? 'A multiple of three keeps the reading frame; whole codons are added or removed.' : 'The reading frame shifts from the change onwards, so every downstream codon is different.')}`;
}
frameSlider?.addEventListener('input', renderFrame);
renderFrame();

/* ---------- Replica plating ---------- */
const replicaOriginal = $('#replica-original');
const replicaAntibiotic = $('#replica-antibiotic');
const replicaBtn = $('#replica-btn');
const replicaReset = $('#replica-reset');
const replicaNote = $('#replica-note');
const colonyPositions = [
  [1, 2], [1, 7], [2, 4], [2, 9], [3, 1], [3, 6], [4, 3], [4, 8], [5, 5], [5, 10],
  [6, 2], [6, 7], [7, 4], [7, 9], [8, 1], [8, 6], [9, 3], [9, 8], [1, 5], [2, 1],
  [3, 9], [4, 5], [5, 2], [6, 8], [7, 2], [8, 9], [9, 6], [1, 10], [2, 6], [3, 3],
  [4, 10], [5, 7], [6, 4], [7, 6], [8, 3], [9, 10]
];
const resistantPositions = new Set(['2,4', '4,8', '6,2', '8,6', '9,3', '1,7']);
function buildPlate(host, replica = false) {
  if (!host) return;
  host.classList.toggle('replica', replica);
  host.innerHTML = `<div class="plate-grid">${Array.from({ length: 99 }, (_, i) => {
    const row = Math.floor(i / 11) + 1;
    const col = (i % 11) + 1;
    const key = `${row},${col}`;
    const hasColony = colonyPositions.some(([r, c]) => r === row && c === col);
    const resistant = resistantPositions.has(key);
    return `<span class="colony ${resistant ? 'is-resistant' : ''}" data-colony="${hasColony ? '1' : '0'}" data-resistant="${resistant ? '1' : '0'}"></span>`;
  }).join('')}</div>`;
}
buildPlate(replicaOriginal);
buildPlate(replicaAntibiotic, true);
replicaBtn?.addEventListener('click', () => {
  replicaAntibiotic?.classList.add('is-stamped');
  if (replicaNote) {
    replicaNote.textContent = 'Resistant colonies grew in exactly the same positions. They were already present before the antibiotic was applied — the antibiotic selected them.';
    replicaNote.className = 'replica-note is-success';
  }
});
replicaReset?.addEventListener('click', () => {
  replicaAntibiotic?.classList.remove('is-stamped');
  if (replicaNote) {
    replicaNote.textContent = 'Press “Stamp the replica” to transfer the colonies.';
    replicaNote.className = 'replica-note';
  }
});

/* ---------- Somatic vs germline sorter ---------- */
const somaticHost = $('#somatic-list');
const somaticFeedback = $('#somatic-feedback');
if (somaticHost) {
  somaticHost.innerHTML = somaticScenarios.map((scenario) => `
    <div class="somatic-item" data-scenario="${esc(scenario.id)}">
      <p>${esc(scenario.label)}</p>
      <div class="somatic-buttons" role="group" aria-label="Choose the lineage for: ${esc(scenario.label)}">
        <button type="button" data-somatic-answer="somatic">Somatic</button>
        <button type="button" data-somatic-answer="germ">Germline</button>
      </div>
      <p class="somatic-explain">${esc(scenario.explanation)}</p>
    </div>`).join('');
  somaticHost.addEventListener('click', (event) => {
    const button = event.target.closest('[data-somatic-answer]');
    if (!button) return;
    const item = button.closest('.somatic-item');
    const scenario = somaticScenarios.find((entry) => entry.id === item?.dataset.scenario);
    if (!scenario) return;
    const chosen = button.dataset.somaticAnswer;
    const correct = chosen === scenario.answer;
    $$('[data-somatic-answer]', item).forEach((option) => {
      option.classList.remove('is-correct', 'is-wrong');
      if (option.dataset.somaticAnswer === scenario.answer) option.classList.add('is-correct');
      if (option === button && !correct) option.classList.add('is-wrong');
    });
    item.classList.add('is-answered');
    if (somaticFeedback) {
      somaticFeedback.textContent = correct
        ? `Correct — this is a ${scenario.answer === 'germ' ? 'germline' : 'somatic'} mutation. ${scenario.explanation}`
        : `Not quite. This is a ${scenario.answer === 'germ' ? 'germline' : 'somatic'} mutation. ${scenario.explanation}`;
      somaticFeedback.dataset.result = correct ? 'correct' : 'wrong';
    }
  });
}

/* ---------- CRISPR stepper ---------- */
const crisprVisual = $('#crispr-visual');
const crisprStage = $('#crispr-stage');
const crisprText = $('#crispr-text');
const crisprCount = $('#crispr-count');
const crisprVisualTag = $('#crispr-visual-tag');
const crisprProgressFill = $('#crispr-progress-fill');
const crisprPlay = $('#crispr-play');
const crisprPlayLabel = crisprPlay ? $('.crispr-play-label', crisprPlay) : null;
const crisprPlayIcon = crisprPlay ? $('.crispr-play-icon', crisprPlay) : null;
const crisprPrev = $('#crispr-prev');
const crisprNext = $('#crispr-next');
const crisprStepButtons = $$('.crispr-step');
let crisprIndex = 0;
let crisprTimer = null;
function setCrisprPlayState(playing, finished = false) {
  if (crisprPlay) {
    crisprPlay.setAttribute('aria-pressed', String(playing));
    if (crisprPlayLabel) crisprPlayLabel.textContent = playing ? 'Pause' : (finished ? 'Replay' : 'Play all');
    if (crisprPlayIcon) crisprPlayIcon.textContent = playing ? '❚❚' : '▶';
  }
}
function stopCrisprPlay(finished = false) {
  if (crisprTimer) window.clearInterval(crisprTimer);
  crisprTimer = null;
  setCrisprPlayState(false, finished);
}
function renderCrisprStep(index) {
  crisprIndex = Math.max(0, Math.min(crisprSteps.length - 1, index));
  const step = crisprSteps[crisprIndex];
  if (crisprStage) crisprStage.textContent = step.title;
  if (crisprText) crisprText.textContent = step.text;
  if (crisprCount) crisprCount.textContent = `${step.n} / 08`;
  if (crisprVisualTag) crisprVisualTag.textContent = step.short;
  if (crisprVisual) crisprVisual.dataset.stage = String(crisprIndex);
  if (crisprProgressFill) crisprProgressFill.style.width = `${((crisprIndex + 1) / crisprSteps.length) * 100}%`;
  crisprStepButtons.forEach((button, i) => {
    const active = i === crisprIndex;
    button.classList.toggle('is-active', active);
    button.classList.toggle('is-complete', i < crisprIndex);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  if (crisprPrev) crisprPrev.disabled = crisprIndex === 0;
  if (crisprNext) {
    crisprNext.disabled = crisprIndex === crisprSteps.length - 1;
    crisprNext.textContent = crisprIndex === crisprSteps.length - 1 ? 'Cycle complete' : 'Next stage →';
  }
}
crisprStepButtons.forEach((button, index) => button.addEventListener('click', () => {
  stopCrisprPlay();
  renderCrisprStep(index);
}));
crisprPrev?.addEventListener('click', () => {
  stopCrisprPlay();
  renderCrisprStep(crisprIndex - 1);
});
crisprNext?.addEventListener('click', () => {
  stopCrisprPlay();
  renderCrisprStep(crisprIndex + 1);
});
crisprPlay?.addEventListener('click', () => {
  if (crisprTimer) {
    stopCrisprPlay();
    return;
  }
  if (crisprIndex === crisprSteps.length - 1) renderCrisprStep(0);
  setCrisprPlayState(true);
  crisprTimer = window.setInterval(() => {
    if (crisprIndex >= crisprSteps.length - 1) {
      stopCrisprPlay(true);
      return;
    }
    renderCrisprStep(crisprIndex + 1);
  }, 2600);
});
renderCrisprStep(0);

/* ---------- Videos ---------- */
$$('.video-card').forEach((card) => {
  const play = $('.video-play', card);
  play?.addEventListener('click', () => {
    const id = card.dataset.video;
    const title = card.dataset.videoTitle || 'Lesson video';
    card.classList.add('is-playing');
    card.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${esc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;
  });
});
