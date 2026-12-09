// ===== SCREEN NAVIGATION =====
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goToImport() {
  const sceneVideo = document.getElementById('scene-video');
  if (sceneVideo) sceneVideo.pause();
  if (isPlaying) togglePlay();
  obGo('import');
  showScreen('screen-import');
}

function goToEditor() {
  const sceneVideo = document.getElementById('scene-video');
  if (!sceneVideo.src || !sceneVideo.classList.contains('active')) {
    openProject('../assets/istockphoto-1715328586-640_adpp_is.mp4', 'Beach Vlog Edit');
    return;
  }
  showScreen('screen-editor');
}

function openProject(videoSrc, projectName) {
  const sceneVideo = document.getElementById('scene-video');
  const sceneBg = document.getElementById('scene-bg');
  sceneVideo.src = videoSrc;
  sceneVideo.classList.add('active');
  sceneBg.style.display = 'none';
  sceneVideo.pause();
  sceneVideo.currentTime = 0;
  // Update project name in editor
  const nameEl = document.querySelector('.project-name');
  if (nameEl) nameEl.textContent = projectName;
  goToEditor();
}

function goToExport() { showScreen('screen-export'); }

function goToAnalyze() {
  showScreen('screen-analyze');
  runAnalysis();
}

// ===== RECENT PROJECT VIDEO THUMBNAILS =====
document.querySelectorAll('.recent-card').forEach(card => {
  const video = card.querySelector('video');
  if (!video) return;
  card.addEventListener('mouseenter', () => { video.currentTime = 0; video.play(); });
  card.addEventListener('mouseleave', () => { video.pause(); });
});

// ===== ONBOARDING STEPS =====
let obCurrent = 'welcome';
// Track path for dot indicators
const obPaths = {
  clip:   ['welcome', 'choose', 'vibe', 'import'],
  record: ['welcome', 'choose', 'vibe', 'record'],
};
let obPath = obPaths.clip;

function obGo(name) {
  document.querySelectorAll('.ob-step').forEach(s => s.classList.remove('active'));
  const step = document.querySelector('[data-ob="' + name + '"]');
  if (step) { step.classList.add('active'); obCurrent = name; }
  updateObDots();
}

function updateObDots() {
  const dotsContainer = document.getElementById('ob-dots');
  const idx = obPath.indexOf(obCurrent);
  // Hide dots on auth screens
  if (['login', 'signup'].includes(obCurrent)) {
    dotsContainer.style.display = 'none';
    return;
  }
  dotsContainer.style.display = 'flex';
  dotsContainer.innerHTML = obPath.map((_, i) =>
    '<span class="ob-dot' + (i <= (idx >= 0 ? idx : 0)) + '"></span>'
  ).join('');
  // Simpler: just render dots with active state
  dotsContainer.innerHTML = '';
  obPath.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'ob-dot' + (i <= (idx >= 0 ? idx : 0) ? ' active' : '');
    dotsContainer.appendChild(dot);
  });
}

let obChoiceType = null;

function selectObChoice(btn, type) {
  const parent = btn.closest('.ob-choices');
  parent.querySelectorAll('.ob-choice').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  obChoiceType = type;

  // If on the "choose" step, auto-advance after a beat
  if (['clip', 'record'].includes(type)) {
    obPath = type === 'record' ? obPaths.record : obPaths.clip;
    setTimeout(() => obGo('vibe'), 300);
  }
}

updateObDots();

// ===== IMPORT =====
const dropzone = document.getElementById('dropzone');
dropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropzone.classList.add('drag-over');
});
dropzone.addEventListener('dragleave', () => {
  dropzone.classList.remove('drag-over');
});
dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('drag-over');
  goToAnalyze();
});

// Content type selection (toggleable chips)
function selectContentType(btn, type) {
  const wasSelected = btn.classList.contains('selected');
  document.querySelectorAll('.ob-type-chip').forEach(b => b.classList.remove('selected'));
  const brief = document.getElementById('ai-brief-input');
  const hints = {
    'talking-head': 'Talking to camera — zoom on my face when it gets hype, bold captions, under 60s',
    'montage': 'Best moments from my stream — beat-synced cuts, hard transitions, make it go crazy',
    'tutorial': 'Step-by-step walkthrough — zoom on the important parts, numbered captions, clean pacing',
    'vlog': 'Behind-the-scenes day in my life — chill music, smooth transitions, storytelling vibes'
  };
  if (!wasSelected) {
    btn.classList.add('selected');
    if (brief) {
      brief.value = hints[type] || '';
      brief.focus();
    }
  } else if (brief) {
    brief.value = '';
  }
}

// ===== ANALYSIS ANIMATION =====
function runAnalysis() {
  const steps = [
    { id: 'step-1', delay: 0 },
    { id: 'step-2', delay: 1200 },
    { id: 'step-3', delay: 2400 },
    { id: 'step-4', delay: 3600 },
  ];

  // Reset all steps
  steps.forEach(s => {
    const el = document.getElementById(s.id);
    el.className = 'analyze-step';
    el.querySelector('div').className = 'step-dot';
  });

  // Step 1 starts active
  const step1 = document.getElementById('step-1');
  step1.className = 'analyze-step active';
  step1.querySelector('div').className = 'step-spinner-sm';

  let currentStep = 0;

  const interval = setInterval(() => {
    // Complete current step
    const current = document.getElementById(steps[currentStep].id);
    current.className = 'analyze-step done';
    current.querySelector('div').className = 'step-check';
    current.querySelector('div').textContent = '\u2713';

    currentStep++;

    if (currentStep < steps.length) {
      // Activate next step
      const next = document.getElementById(steps[currentStep].id);
      next.className = 'analyze-step active';
      next.querySelector('div').className = 'step-spinner-sm';
    } else {
      clearInterval(interval);
      // Update title
      document.getElementById('analyze-title').textContent = 'Analysis complete!';
      document.getElementById('analyze-subtitle').textContent = 'Opening your project...';
      setTimeout(() => goToEditor(), 800);
    }
  }, 1200);
}

// ===== TOOL SWITCHING =====
function switchTool(btn, tool) {
  document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.panel-content').forEach(p => p.style.display = 'none');
  const panel = document.getElementById('panel-' + tool);
  if (panel) panel.style.display = 'flex';
}

// ===== Panel AI Resize Handle =====
function startAIResize(e, handle) {
  e.preventDefault();
  const panelContent = handle.closest('.panel-content');
  const scrollArea = panelContent.querySelector('.panel-scroll');
  const aiAssist = panelContent.querySelector('.panel-ai-assist');
  const startY = e.clientY;
  const startScrollH = scrollArea.offsetHeight;
  const startAIH = aiAssist.offsetHeight;
  const totalH = startScrollH + startAIH;

  function onMove(ev) {
    const dy = ev.clientY - startY;
    const newScrollH = Math.max(60, Math.min(totalH - 100, startScrollH + dy));
    scrollArea.style.flex = 'none';
    scrollArea.style.height = newScrollH + 'px';
    aiAssist.style.flex = '1';
    aiAssist.style.overflowY = 'auto';
  }
  function onUp() {
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseup', onUp);
  }
  document.addEventListener('mousemove', onMove);
  document.addEventListener('mouseup', onUp);
}

// ===== Panel AI Assist =====
function panelAISuggest(btn, mode) {
  const card = btn.closest('.panel-ai-assist');
  const input = card.querySelector('.panel-ai-input');
  input.value = btn.textContent;
  sendPanelAI(input);
}

function sendPanelAI(input) {
  const val = input.value.trim();
  if (!val) return;
  // Simulate AI processing
  const card = input.closest('.panel-ai-assist');
  const chips = card.querySelectorAll('.panel-ai-chip');
  chips.forEach(c => c.style.opacity = '0.4');
  input.disabled = true;
  input.value = 'Processing...';
  setTimeout(() => {
    input.value = '';
    input.disabled = false;
    input.placeholder = 'Done! Ask for more changes...';
    chips.forEach(c => c.style.opacity = '1');
    setTimeout(() => {
      const defaults = {
        text: 'e.g. "Add a bold intro title that matches my vibe"',
        audio: 'e.g. "Add upbeat music that builds energy"',
        effects: 'e.g. "Give it a dreamy, warm sunset look"',
        captions: 'e.g. "Make captions more energetic with emoji"',
        crop: 'e.g. "Keep the speaker centered throughout"'
      };
      const panel = input.closest('.panel-content');
      const mode = panel ? panel.id.replace('panel-', '') : 'text';
      input.placeholder = defaults[mode] || 'Ask AI anything...';
    }, 2000);
  }, 1500);
}

// ===== AI SUGGESTIONS (inline before/after) =====
function applySuggestion(type) {
  const baInline = document.getElementById('ba-inline');
  const title = document.getElementById('ba-inline-title');
  const desc = document.getElementById('ba-inline-desc');

  switch (type) {
    case 'trim':
      title.textContent = 'Smart Trim Applied';
      desc.textContent = 'Removed 12s of dead air · 0:35 remaining · +40% pacing';
      break;
    case 'captions':
      title.textContent = 'Captions Added';
      desc.textContent = '12 phrases detected · Bold style · 97% accuracy';
      document.getElementById('captions-track').style.display = 'flex';
      document.getElementById('caption-overlay').style.display = 'block';
      break;
    case 'music':
      title.textContent = 'Background Music Added';
      desc.textContent = 'Tropical Breeze · 30% volume · 4 beat-synced cuts';
      document.getElementById('music-track').style.display = 'flex';
      break;
    case 'hook':
      title.textContent = 'Hook Reordered';
      desc.textContent = 'Beach reveal → 0:00 · +25% estimated watch time';
      break;
  }

  // Reset divider to center
  const divider = document.getElementById('ba-inline-divider');
  const beforeSide = document.getElementById('ba-inline-before');
  const afterSide = document.getElementById('ba-inline-after');
  divider.style.left = '50%';
  beforeSide.style.width = '50%';
  afterSide.style.left = '50%';

  baInline.style.display = 'flex';
}

function closeBaInline() {
  document.getElementById('ba-inline').style.display = 'none';
}

// ===== BEFORE/AFTER DIVIDER DRAG =====
(function() {
  const divider = document.getElementById('ba-inline-divider');
  if (!divider) return;

  let dragging = false;

  divider.addEventListener('mousedown', (e) => {
    e.preventDefault();
    dragging = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  });

  document.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const scene = document.getElementById('video-scene');
    const rect = scene.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));

    divider.style.left = pct + '%';
    document.getElementById('ba-inline-before').style.width = pct + '%';
    document.getElementById('ba-inline-after').style.left = pct + '%';
  });

  document.addEventListener('mouseup', () => {
    if (dragging) {
      dragging = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
  });
})();

// ===== AI CHAT =====
const aiResponses = {
  'dramatic': 'I\'ll add more contrast, slow-mo on the reveal, and a bass drop at the key moment. Want me to apply this?',
  'shorter': 'I can cut this down to 15 seconds by keeping just the intro and beach reveal. The hook will be even stronger.',
  'funny': 'I\'ll add a zoom-in effect on the reaction shot and suggest some trending sound effects that could work here.',
  'default': 'I can help with that! I\'ll analyze your clip and suggest the best approach. Would you like me to show you a preview first?'
};

function sendAIMessage() {
  const input = document.getElementById('ai-input');
  const text = input.value.trim();
  if (!text) return;

  const messages = document.getElementById('ai-chat-messages');

  // Add user message
  const userMsg = document.createElement('div');
  userMsg.className = 'ai-msg user-msg';
  userMsg.innerHTML = `
    <div class="ai-avatar user-avatar">U</div>
    <div class="msg-bubble">${escapeHtml(text)}</div>
  `;
  messages.appendChild(userMsg);
  input.value = '';

  // AI typing indicator
  const typingMsg = document.createElement('div');
  typingMsg.className = 'ai-msg system-msg';
  typingMsg.innerHTML = `
    <div class="ai-avatar">AI</div>
    <div class="msg-bubble" style="color:var(--text-muted)">Thinking...</div>
  `;
  messages.appendChild(typingMsg);
  messages.scrollTop = messages.scrollHeight;

  // Simulate AI response
  setTimeout(() => {
    let response = aiResponses.default;
    const lowerText = text.toLowerCase();
    if (lowerText.includes('dramatic') || lowerText.includes('intense') || lowerText.includes('cinematic')) {
      response = aiResponses.dramatic;
    } else if (lowerText.includes('short') || lowerText.includes('cut') || lowerText.includes('trim') || lowerText.includes('15')) {
      response = aiResponses.shorter;
    } else if (lowerText.includes('funny') || lowerText.includes('fun') || lowerText.includes('meme')) {
      response = aiResponses.funny;
    } else if (lowerText.includes('caption') || lowerText.includes('subtitle') || lowerText.includes('text')) {
      response = 'I\'ll generate captions from the speech in your clip. You can customize the style, position, and timing after.';
      document.getElementById('captions-track').style.display = 'flex';
      document.getElementById('caption-overlay').style.display = 'block';
    } else if (lowerText.includes('music') || lowerText.includes('song') || lowerText.includes('sound')) {
      response = 'Based on your clip\'s mood, I recommend "Tropical Breeze" (lo-fi chill). I\'ve set it to 30% volume with smart ducking so your voice stays clear.';
      document.getElementById('music-track').style.display = 'flex';
    } else if (lowerText.includes('color') || lowerText.includes('filter') || lowerText.includes('warm') || lowerText.includes('cool')) {
      response = 'I\'ll apply a warm color grade to enhance the golden hour feel. You can adjust the intensity with the slider in the Effects panel.';
      document.getElementById('effect-overlay').className = 'effect-overlay warm';
    }

    typingMsg.querySelector('.msg-bubble').textContent = response;
    typingMsg.querySelector('.msg-bubble').style.color = '';
    messages.scrollTop = messages.scrollHeight;
  }, 1000);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ===== PLAYBACK SIMULATION =====
let isPlaying = false;
let playInterval;

function togglePlay() {
  isPlaying = !isPlaying;
  const btn = document.getElementById('play-btn');
  const sceneVideo = document.getElementById('scene-video');

  if (isPlaying) {
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="4" y="3" width="3" height="12" fill="currentColor"/><rect x="11" y="3" width="3" height="12" fill="currentColor"/></svg>';
    if (sceneVideo.classList.contains('active')) sceneVideo.play();
    animatePlayhead();
  } else {
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M5 3L15 9L5 15V3Z" fill="currentColor"/></svg>';
    if (sceneVideo.classList.contains('active')) sceneVideo.pause();
    clearInterval(playInterval);
  }
}

function animatePlayhead() {
  const playhead = document.getElementById('playhead');
  let pos = parseFloat(playhead.style.left) || 15;

  playInterval = setInterval(() => {
    pos += 0.3;
    if (pos > 98) {
      pos = 2;
      togglePlay();
      return;
    }
    playhead.style.left = pos + '%';

    // Update timecode
    const totalSec = 47;
    const currentSec = Math.floor((pos / 100) * totalSec);
    const min = Math.floor(currentSec / 60);
    const sec = currentSec % 60;
    document.getElementById('timecode').textContent =
      `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')} / 00:47`;
  }, 50);
}

// ===== FILTERS =====
function selectFilter(btn, filter) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active-filter'));
  btn.classList.add('active-filter');
  document.getElementById('effect-overlay').className = 'effect-overlay ' + (filter === 'none' ? '' : filter);
}

// ===== STYLE TRANSFER =====
function generateStyle() {
  const prompt = document.getElementById('style-prompt').value;
  if (!prompt) return;
  const el = document.getElementById('generated-style');
  el.style.display = 'block';
  el.querySelector('span').textContent = prompt.charAt(0).toUpperCase() + prompt.slice(1);
}

// ===== TEXT PRESETS =====
function selectTextPreset(btn) {
  document.querySelectorAll('.text-preset').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ===== CAPTION STYLES =====
function selectCaptionStyle(btn) {
  document.querySelectorAll('.caption-style-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function regenerateCaptions() {
  const lines = document.querySelectorAll('.transcript-line');
  lines.forEach(l => {
    l.style.opacity = '0.5';
    setTimeout(() => { l.style.opacity = '1'; }, 800);
  });
}

// ===== EXPORT =====
function selectPlatform(btn) {
  document.querySelectorAll('.platform-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function generateMetaAI(field) {
  if (field === 'title') {
    const input = document.getElementById('meta-title');
    input.style.borderColor = 'rgba(128,245,210,0.4)';
    input.value = 'Generating...';
    setTimeout(() => {
      input.value = 'Paradise Found 🌊 The Most Insane Hidden Beach!';
      setTimeout(() => input.style.borderColor = '', 500);
    }, 1000);
  } else if (field === 'description') {
    const input = document.getElementById('meta-description');
    input.style.borderColor = 'rgba(128,245,210,0.4)';
    input.value = 'Generating...';
    setTimeout(() => {
      input.value = 'You won\'t believe this hidden beach exists! Crystal clear water, golden sand, and the most epic sunset I\'ve ever seen. Full exploration in this clip 🏖️✨ #travel #beach #sunset';
      setTimeout(() => input.style.borderColor = '', 500);
    }, 1000);
  } else if (field === 'tags') {
    const container = document.getElementById('meta-tags');
    const addBtn = container.querySelector('.add-tag');
    const newTags = ['#paradise', '#hiddenbeach', '#goldenhour', '#travelgram', '#explore'];
    newTags.forEach((t, i) => {
      setTimeout(() => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = t;
        container.insertBefore(span, addBtn);
      }, i * 200);
    });
  }
}

function startExport() {
  const btn = document.getElementById('btn-export');
  const progress = document.getElementById('export-progress');
  const complete = document.getElementById('export-complete');

  btn.style.display = 'none';
  progress.style.display = 'block';
  complete.style.display = 'none';

  const bar = document.getElementById('progress-bar');
  const label = document.getElementById('progress-label');
  let pct = 0;

  const steps = progress.querySelectorAll('.prog-step');

  const interval = setInterval(() => {
    pct += 2;
    bar.style.width = pct + '%';
    label.textContent = 'Rendering... ' + pct + '%';

    // Update step states
    if (pct >= 25) { steps[0].className = 'prog-step done'; steps[1].className = 'prog-step active'; }
    if (pct >= 60) { steps[1].className = 'prog-step done'; steps[2].className = 'prog-step active'; }
    if (pct >= 85) { steps[2].className = 'prog-step done'; steps[3].className = 'prog-step active'; }

    if (pct >= 100) {
      clearInterval(interval);
      steps[3].className = 'prog-step done';
      label.textContent = 'Complete!';
      setTimeout(() => {
        progress.style.display = 'none';
        complete.style.display = 'block';
      }, 500);
    }
  }, 60);
}

// ===== ASPECT RATIO TOGGLE =====
document.querySelectorAll('.aspect-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.aspect-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const ratio = btn.dataset.ratio;
    const container = document.getElementById('preview-container');
    switch (ratio) {
      case '9:16': container.style.aspectRatio = '9/16'; break;
      case '1:1': container.style.aspectRatio = '1/1'; break;
      case '16:9': container.style.aspectRatio = '16/9'; break;
    }
  });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;

  switch (e.code) {
    case 'Space':
      e.preventDefault();
      if (document.getElementById('screen-editor').classList.contains('active')) togglePlay();
      break;
    case 'Escape':
      closeBaInline();
      break;
  }
});

// ===== SLIDER FILL =====
function updateSliderFill(slider) {
  const min = parseFloat(slider.min) || 0;
  const max = parseFloat(slider.max) || 100;
  const val = parseFloat(slider.value);
  const pct = ((val - min) / (max - min)) * 100;
  slider.style.background = `linear-gradient(to right, var(--accent) ${pct}%, rgba(255,255,255,0.08) ${pct}%)`;
}

document.querySelectorAll('.slider').forEach(slider => {
  updateSliderFill(slider);
  slider.addEventListener('input', (e) => {
    updateSliderFill(e.target);
    const row = e.target.closest('.volume-slider-row');
    if (row) {
      const valSpan = row.querySelector('span:last-child');
      if (valSpan) valSpan.textContent = Math.round(e.target.value) + '%';
    }
  });
});

// ===== PANEL RESIZE & DOCKING =====
(function() {
  const editorBody = document.getElementById('editor-body');
  const timelineArea = document.getElementById('timeline-area');
  const rightPanel = document.getElementById('right-panel');
  const timelineHandle = document.getElementById('timeline-resize-handle');
  const rightPanelHandle = document.getElementById('right-panel-resize-handle');
  const dragHandle = document.getElementById('panel-drag-handle');
  const dropIndicator = document.getElementById('drop-indicator');

  if (!editorBody || !timelineArea || !rightPanel) return;

  let isDocked = false; // right panel docked to bottom
  let bottomDock = null; // container when docked
  let bottomDividerHandle = null;

  // ── Timeline height resize ──
  let timelineResizing = false;
  let timelineStartY = 0;
  let timelineStartH = 0;

  timelineHandle.addEventListener('mousedown', (e) => {
    e.preventDefault();
    timelineResizing = true;
    timelineStartY = e.clientY;
    timelineStartH = timelineArea.offsetHeight;
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';
  });

  // ── Right panel width resize ──
  let rpResizing = false;
  let rpStartX = 0;
  let rpStartW = 0;

  rightPanelHandle.addEventListener('mousedown', (e) => {
    if (isDocked) return;
    e.preventDefault();
    rpResizing = true;
    rpStartX = e.clientX;
    rpStartW = rightPanel.offsetWidth;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  });

  document.addEventListener('mousemove', (e) => {
    if (timelineResizing) {
      const delta = timelineStartY - e.clientY;
      const newH = Math.max(100, Math.min(400, timelineStartH + delta));
      timelineArea.style.height = newH + 'px';
    }
    if (rpResizing) {
      const delta = rpStartX - e.clientX;
      const newW = Math.max(220, Math.min(500, rpStartW + delta));
      rightPanel.style.width = newW + 'px';
    }
    if (bottomDividerResizing) {
      handleBottomDividerMove(e);
    }
  });

  document.addEventListener('mouseup', () => {
    if (timelineResizing || rpResizing || bottomDividerResizing) {
      timelineResizing = false;
      rpResizing = false;
      bottomDividerResizing = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
  });

  // ── Drag panel to dock/undock ──
  let dragging = false;
  let dragGhost = null;
  let dragStartX = 0;
  let dragStartY = 0;

  dragHandle.addEventListener('mousedown', (e) => {
    e.preventDefault();
    dragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;

    // Create ghost
    dragGhost = document.createElement('div');
    dragGhost.style.cssText = `
      position: fixed; width: 200px; height: 80px;
      background: var(--bg-secondary); border: 1px solid var(--accent);
      border-radius: 12px; opacity: 0.85; z-index: 200;
      pointer-events: none; display: flex; align-items: center;
      justify-content: center; font-size: 11px; color: var(--accent);
      font-weight: 500; box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      backdrop-filter: blur(8px);
    `;
    dragGhost.textContent = isDocked ? 'Properties Panel' : 'Properties Panel';
    document.body.appendChild(dragGhost);
    document.body.style.userSelect = 'none';
  });

  document.addEventListener('mousemove', (e) => {
    if (!dragging) return;

    dragGhost.style.left = (e.clientX - 100) + 'px';
    dragGhost.style.top = (e.clientY - 40) + 'px';

    // Determine drop zone
    const editorRect = editorBody.getBoundingClientRect();
    const relY = e.clientY - editorRect.top;
    const relX = e.clientX - editorRect.left;
    const pctY = relY / editorRect.height;
    const pctX = relX / editorRect.width;

    if (!isDocked && pctY > 0.65) {
      // Show drop indicator at bottom
      dropIndicator.style.left = editorRect.left + 52 + 'px';
      dropIndicator.style.top = (editorRect.bottom - editorRect.height * 0.35) + 'px';
      dropIndicator.style.width = (editorRect.width - 52) + 'px';
      dropIndicator.style.height = (editorRect.height * 0.35) + 'px';
      dropIndicator.classList.add('visible');
    } else if (isDocked && pctX > 0.7) {
      // Show drop indicator on right
      dropIndicator.style.left = (editorRect.right - 300) + 'px';
      dropIndicator.style.top = editorRect.top + 'px';
      dropIndicator.style.width = '300px';
      dropIndicator.style.height = editorRect.height + 'px';
      dropIndicator.classList.add('visible');
    } else {
      dropIndicator.classList.remove('visible');
    }
  });

  document.addEventListener('mouseup', (e) => {
    if (!dragging) return;
    dragging = false;

    if (dragGhost) {
      dragGhost.remove();
      dragGhost = null;
    }
    dropIndicator.classList.remove('visible');
    document.body.style.userSelect = '';

    const editorRect = editorBody.getBoundingClientRect();
    const relY = e.clientY - editorRect.top;
    const relX = e.clientX - editorRect.left;
    const pctY = relY / editorRect.height;
    const pctX = relX / editorRect.width;

    if (!isDocked && pctY > 0.65) {
      dockToBottom();
    } else if (isDocked && pctX > 0.7) {
      undockToRight();
    }
  });

  function dockToBottom() {
    if (isDocked) return;
    isDocked = true;

    // Remove resize handle from side position
    rightPanelHandle.style.display = 'none';

    // Remove timeline from editor-center
    const editorCenter = document.querySelector('.editor-center');
    const resizeH = document.getElementById('timeline-resize-handle');

    // Create bottom dock container
    bottomDock = document.createElement('div');
    bottomDock.className = 'bottom-dock';
    bottomDock.id = 'bottom-dock';

    // Create the resize handle for the top of bottom dock
    const bottomResizeH = document.createElement('div');
    bottomResizeH.className = 'resize-handle-h';
    bottomResizeH.id = 'bottom-dock-resize-handle';

    // Move timeline into bottom dock
    bottomDock.appendChild(timelineArea);

    // Create vertical divider
    bottomDividerHandle = document.createElement('div');
    bottomDividerHandle.className = 'resize-handle-v';
    bottomDividerHandle.id = 'bottom-divider-handle';
    bottomDock.appendChild(bottomDividerHandle);

    // Move right panel into bottom dock
    rightPanel.style.width = '';
    rightPanel.style.flex = '1';
    bottomDock.appendChild(rightPanel);

    // Remove old resize handle from center
    if (resizeH) resizeH.style.display = 'none';

    // Set bottom dock height
    bottomDock.style.height = '220px';
    bottomDock.style.flexShrink = '0';

    // Add resize handle + dock to editor body
    editorBody.appendChild(bottomResizeH);
    editorBody.appendChild(bottomDock);
    editorBody.classList.add('panel-docked-bottom');

    // Setup bottom dock top-resize
    let bdResizing = false;
    let bdStartY = 0;
    let bdStartH = 0;

    bottomResizeH.addEventListener('mousedown', (e) => {
      e.preventDefault();
      bdResizing = true;
      bdStartY = e.clientY;
      bdStartH = bottomDock.offsetHeight;
      document.body.style.cursor = 'row-resize';
      document.body.style.userSelect = 'none';

      const onMove = (e) => {
        if (!bdResizing) return;
        const delta = bdStartY - e.clientY;
        const newH = Math.max(120, Math.min(500, bdStartH + delta));
        bottomDock.style.height = newH + 'px';
      };
      const onUp = () => {
        bdResizing = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
      };
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });

    // Setup bottom horizontal divider
    setupBottomDivider();

    // Timeline no longer needs fixed height
    timelineArea.style.height = '100%';
    timelineArea.style.borderTop = 'none';
  }

  let bottomDividerResizing = false;
  let bdStartX = 0;
  let timelineStartW = 0;

  function setupBottomDivider() {
    if (!bottomDividerHandle) return;
    bottomDividerHandle.addEventListener('mousedown', (e) => {
      e.preventDefault();
      bottomDividerResizing = true;
      bdStartX = e.clientX;
      timelineStartW = timelineArea.offsetWidth;
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    });
  }

  function handleBottomDividerMove(e) {
    if (!bottomDividerResizing || !bottomDock) return;
    const dockW = bottomDock.offsetWidth;
    const delta = e.clientX - bdStartX;
    const newW = Math.max(200, Math.min(dockW - 220, timelineStartW + delta));
    const pct = (newW / dockW) * 100;
    timelineArea.style.flex = 'none';
    timelineArea.style.width = pct + '%';
    rightPanel.style.flex = '1';
  }

  function undockToRight() {
    if (!isDocked) return;
    isDocked = false;

    const editorCenter = document.querySelector('.editor-center');
    const resizeH = document.getElementById('timeline-resize-handle');

    // Move timeline resize handle + timeline back to editor-center
    resizeH.style.display = '';
    editorCenter.appendChild(resizeH);
    timelineArea.style.height = '180px';
    timelineArea.style.flex = '';
    timelineArea.style.width = '';
    timelineArea.style.borderTop = '1px solid rgba(255,255,255,0.03)';
    editorCenter.appendChild(timelineArea);

    // Move right panel back to side
    rightPanel.style.flex = '';
    rightPanel.style.width = '300px';
    rightPanelHandle.style.display = '';
    editorBody.insertBefore(rightPanelHandle, null);
    editorBody.appendChild(rightPanel);

    // Remove bottom dock
    const bottomResizeH = document.getElementById('bottom-dock-resize-handle');
    if (bottomResizeH) bottomResizeH.remove();
    if (bottomDock) bottomDock.remove();
    bottomDock = null;
    bottomDividerHandle = null;

    editorBody.classList.remove('panel-docked-bottom');
  }
})();
