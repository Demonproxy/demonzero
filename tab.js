let tabs = [];
let activeTabId = null;

// Create a new tab (default new.html)
function createTab(url = 'new.html', title = 'New Tab') {
  const id = Date.now() + Math.random();
  const tab = { id, url, title };
  tabs.push(tab);
  renderTabs();
  setActiveTab(id);
}

function closeTab(id) {
  tabs = tabs.filter(t => t.id !== id);
  if (activeTabId === id) {
    if (tabs.length > 0) setActiveTab(tabs[tabs.length - 1].id);
    else {
      activeTabId = null;
      document.getElementById('content').innerHTML = '';
      renderTabs();
    }
  } else {
    renderTabs();
  }
}

function setActiveTab(id) {
  activeTabId = id;
  const tab = tabs.find(t => t.id === id);
  if (tab) {
    loadTabContent(tab);
    updateAddressBar(tab.url);
  }
  highlightActiveTab();
}

function highlightActiveTab() {
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', parseFloat(t.dataset.id) === activeTabId);
  });
}

function renderTabs() {
  const container = document.getElementById('tabs');
  container.innerHTML = '';

  tabs.forEach(tab => {
    const tabEl = document.createElement('div');
    tabEl.className = 'tab';
    tabEl.dataset.id = tab.id;

    if (tab.id === activeTabId) tabEl.classList.add('active');

    const span = document.createElement('span');
    span.textContent = tab.title;
    tabEl.appendChild(span);

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.className = 'close-btn';
    closeBtn.onclick = (e) => { e.stopPropagation(); closeTab(tab.id); };
    tabEl.appendChild(closeBtn);

    tabEl.onclick = () => setActiveTab(tab.id);
    container.appendChild(tabEl);
  });

  const plusBtn = document.createElement('button');
  plusBtn.id = 'addTabBtn';
  plusBtn.innerHTML = '+';
  plusBtn.title = 'New Tab';
  plusBtn.onclick = () => createTab();
  container.appendChild(plusBtn);
}

// Load a tab: show loading.html first, then actual content
function loadTabContent(tab) {
  const container = document.getElementById('content');
  container.innerHTML = '';

  // Show loading first
  const loadingIframe = document.createElement('iframe');
  loadingIframe.src = 'loading.html';
  container.appendChild(loadingIframe);

  // After small delay, show actual content
  setTimeout(() => {
    container.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.src = tab.url;
    container.appendChild(iframe);

    // Update tab URL in address bar when iframe finishes loading
    iframe.onload = () => {
      tab.url = iframe.contentWindow.location.href;
      updateAddressBar(tab.url);
    };
  }, Math.random() * 1000);
}

function updateAddressBar(url) {
  const bar = document.getElementById('addressBar');
  if (!bar) return;
  bar.value = url;
}

// Navigate from main address bar
function navigateToAddress() {
  const input = document.getElementById('addressBar');
  const url = input.value.trim();
  if (!url) return;

  const tab = tabs.find(t => t.id === activeTabId);
  if (tab) {
    tab.url = url;
    tab.title = (() => { try { return new URL(url).hostname; } catch { return 'Search'; } })();
    loadTabContent(tab);
    renderTabs();
  }
}

// Initialize first tab
createTab();
