// === DATA ===
const mapPins = [
    { x: 28, y: 42, type: 'red', label: 'Broken streetlight', area: 'Dadar West', days: 67, votes: 142 },
    { x: 55, y: 38, type: 'red', label: 'Dead traffic signal', area: 'Bandra East', days: 43, votes: 89 },
    { x: 72, y: 60, type: 'amber', label: 'Road damage', area: 'Kurla', days: 22, votes: 54 },
    { x: 40, y: 68, type: 'amber', label: 'Public toilet closed', area: 'Worli', days: 18, votes: 37 },
    { x: 18, y: 55, type: 'amber', label: 'Water leakage', area: 'Prabhadevi', days: 14, votes: 23 },
    { x: 65, y: 22, type: 'green', label: 'Streetlight fixed ✓', area: 'Andheri West', days: 0, votes: 61 },
    { x: 82, y: 44, type: 'red', label: 'Broken footpath railing', area: 'Ghatkopar', days: 51, votes: 78 },
    { x: 48, y: 80, type: 'amber', label: 'Garbage overflow', area: 'Chembur', days: 9, votes: 19 },
    { x: 32, y: 25, type: 'green', label: 'Signal restored ✓', area: 'Lower Parel', days: 0, votes: 34 },
    { x: 90, y: 70, type: 'red', label: 'Dark road — no lights', area: 'Mankhurd', days: 78, votes: 203 },
];

const issues = [
    { title: 'Dark road — no streetlights for 400m stretch', location: 'SV Road near Mankhurd Station', cat: 'streetlight', sev: 'high', days: 78, votes: 203, status: 'open' },
    { title: 'Broken streetlight near school', location: 'Near Dadar West, Shivaji Park', cat: 'streetlight', sev: 'high', days: 67, votes: 142, status: 'open' },
    { title: 'Dead traffic signal causing accidents', location: 'Bandra-Kurla Complex Junction', cat: 'signal', sev: 'high', days: 43, votes: 89, status: 'open' },
    { title: 'Broken footpath railing', location: 'Ghatkopar East Metro Exit', cat: 'road', sev: 'high', days: 51, votes: 78, status: 'open' },
    { title: 'Overflowing garbage bins', location: 'Dadar TT Circle', cat: 'road', sev: 'medium', days: 22, votes: 54, status: 'in-progress' },
    { title: 'Public toilet locked — no maintenance', location: 'Worli Seaface near Garden', cat: 'signal', sev: 'medium', days: 18, votes: 37, status: 'open' },
    { title: 'Water pipeline leakage', location: 'Prabhadevi, Ranade Road', cat: 'road', sev: 'medium', days: 14, votes: 23, status: 'in-progress' },
    { title: 'Pothole at major intersection', location: 'Western Express Highway, Goregaon', cat: 'road', sev: 'low', days: 6, votes: 11, status: 'open' },
];

const feedItems = [
    { initials: 'RK', color: 'r', title: 'New report: Broken streetlight', loc: 'Dadar West · 2 min ago', cat: 'streetlight', catColor: 'amber' },
    { initials: 'AP', color: 'g', title: 'RESOLVED: Signal repaired', loc: 'Lower Parel · 14 min ago', cat: 'resolved', catColor: 'green' },
    { initials: 'SM', color: 'a', title: 'Upvoted: Dark road near Mankhurd', loc: 'Mankhurd · 23 min ago', cat: 'upvote', catColor: 'blue' },
    { initials: 'NK', color: 'b', title: 'New report: Garbage overflow', loc: 'Chembur · 41 min ago', cat: 'garbage', catColor: 'amber' },
    { initials: 'PD', color: 'r', title: 'New report: Dead traffic signal', loc: 'Bandra · 1hr ago', cat: 'signal', catColor: 'red' },
    { initials: 'RS', color: 'g', title: 'RESOLVED: Streetlight fixed', loc: 'Andheri West · 2hr ago', cat: 'resolved', catColor: 'green' },
];

const areas = [
    { name: 'Mankhurd', count: 47, pct: 100 },
    { name: 'Dadar West', count: 38, pct: 81 },
    { name: 'Ghatkopar East', count: 29, pct: 62 },
    { name: 'Bandra East', count: 22, pct: 47 },
    { name: 'Kurla', count: 17, pct: 36 },
    { name: 'Chembur', count: 11, pct: 23 },
];

const catColors = { streetlight: 'amber', signal: 'red', road: 'amber', toilet: 'blue', water: 'blue', garbage: 'amber' };

// === RENDER MAP PINS ===
function renderMapPins() {
    const container = document.getElementById('map-pins');
    container.innerHTML = '';
    mapPins.forEach((pin, i) => {
        const el = document.createElement('div');
        el.className = 'map-pin';
        el.style.left = pin.x + '%';
        el.style.top = pin.y + '%';
        el.innerHTML = `
      <div class="pin-body ${pin.type}">
        <div class="pin-inner"></div>
      </div>
      <div class="pin-tooltip">
        <div class="tooltip-title">${pin.label}</div>
        <div class="tooltip-meta">${pin.area} ${pin.days > 0 ? '· ' + pin.days + ' days open' : '· Fixed'}</div>
      </div>`;
        container.appendChild(el);
    });
}

// === RENDER ISSUE TABLE ===
let activeFilter = 'all';
let votedIssues = new Set();

function renderIssues() {
    const table = document.getElementById('issue-table');
    const header = table.querySelector('.table-header');
    table.innerHTML = '';
    table.appendChild(header);

    issues
        .filter(issue => activeFilter === 'all' || issue.cat === activeFilter)
        .forEach((issue, i) => {
            const dayClass = issue.days > 50 ? 'critical' : issue.days > 20 ? 'warn' : 'ok';
            const isVoted = votedIssues.has(i);
            const row = document.createElement('div');
            row.className = 'issue-row';
            row.innerHTML = `
        <div class="issue-title-area">
          <div class="issue-title">${issue.title}</div>
          <div class="issue-location">📍 ${issue.location}</div>
        </div>
        <div><span class="severity-badge ${issue.sev}">${issue.sev}</span></div>
        <div class="days-count ${dayClass}">${issue.days > 0 ? issue.days + 'd' : '—'}</div>
        <div class="upvote-cell">
          <button class="upvote-btn ${isVoted ? 'voted' : ''}" onclick="upvote(event, ${i})" data-idx="${i}">▲</button>
          <span id="vote-count-${i}">${issue.votes + (isVoted ? 1 : 0)}</span>
        </div>
        <div><span class="status-badge ${issue.status.replace('-', '-')}">${issue.status === 'in-progress' ? 'In progress' : issue.status.charAt(0).toUpperCase() + issue.status.slice(1)}</span></div>`;
            table.appendChild(row);
        });
}

function upvote(e, idx) {
    e.stopPropagation();
    const btn = e.currentTarget;
    const countEl = document.getElementById('vote-count-' + idx);
    if (votedIssues.has(idx)) {
        votedIssues.delete(idx);
        btn.classList.remove('voted');
        countEl.textContent = issues[idx].votes;
    } else {
        votedIssues.add(idx);
        btn.classList.add('voted');
        countEl.textContent = issues[idx].votes + 1;
        showNotification('✓', 'Upvoted!', 'Your vote boosts this issue\'s priority');
    }
}

function filterIssues(btn, cat) {
    document.querySelectorAll('#shame-filters .filter-chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = cat;
    renderIssues();
}

// === RENDER FEED ===
function renderFeed() {
    const container = document.getElementById('feed-items');
    container.innerHTML = '';
    feedItems.forEach(item => {
        const el = document.createElement('div');
        el.className = 'feed-item';
        const tagStyle = item.catColor === 'green'
            ? 'background:var(--green-dim); color:var(--green)'
            : item.catColor === 'red'
                ? 'background:var(--red-dim); color:var(--red)'
                : item.catColor === 'blue'
                    ? 'background:var(--blue-dim); color:var(--blue)'
                    : 'background:var(--amber-dim); color:var(--amber)';
        el.innerHTML = `
      <div class="feed-avatar ${item.color}">${item.initials}</div>
      <div class="feed-content">
        <div class="feed-content-title">${item.title}</div>
        <div class="feed-content-meta">${item.loc}</div>
        <span class="feed-tag" style="${tagStyle}">${item.cat}</span>
      </div>`;
        container.appendChild(el);
    });
}

// === RENDER AREAS ===
function renderAreas() {
    const container = document.getElementById('area-list');
    areas.forEach((area, i) => {
        const countClass = i === 0 ? 'high' : i < 3 ? 'med' : 'low';
        const barColor = i === 0 ? 'var(--red)' : i < 3 ? 'var(--amber)' : 'var(--text-muted)';
        const el = document.createElement('div');
        el.className = 'area-item';
        el.innerHTML = `
      <div class="area-rank">${i + 1}</div>
      <div class="area-name">${area.name}</div>
      <div class="area-bar-wrap"><div class="area-bar" style="width:${area.pct}%; background:${barColor};"></div></div>
      <div class="area-count ${countClass}">${area.count}</div>`;
        container.appendChild(el);
    });
}

// === FORM LOGIC ===
let selectedCat = null;
let selectedSev = null;
let selectedDur = null;
let uploadDone = false;
let currentStep = 1;

function selectCat(btn) {
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedCat = btn.dataset.cat;
}

function selectSev(btn) {
    document.querySelectorAll('#severity-row .severity-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSev = btn.dataset.sev;
}

function selectDur(btn) {
    document.querySelectorAll('#duration-row .severity-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedDur = btn.dataset.dur;
}

function goStep(n) {
    if (n === 2 && currentStep === 1) {
        if (!selectedCat) {
            showNotification('⚠️', 'Missing Info', 'Please select a category first.');
            return;
        }
        if (!selectedSev) {
            showNotification('⚠️', 'Missing Info', 'Please select severity.');
            return;
        }
        if (!selectedDur) {
            showNotification('⚠️', 'Missing Info', 'Please select how long it has been broken.');
            return;
        }
    }
    if (n === 3 && currentStep === 2) {
        const desc = document.getElementById('issue-desc').value.trim();
        if (!desc) {
            showNotification('⚠️', 'Missing Info', 'Please provide a brief description.');
            return;
        }
        if (!uploadDone) {
            showNotification('⚠️', 'Missing Photo', 'Please upload a photo of the issue.');
            return;
        }
    }

    document.getElementById('form-step-' + currentStep).style.display = 'none';
    if (n <= 3) {
        document.getElementById('form-step-' + n).style.display = 'block';
        for (let i = 1; i <= 3; i++) {
            const dot = document.getElementById('dot-' + i);
            dot.className = 'step-dot' + (i < n ? ' done' : i === n ? ' active' : '');
        }
        if (n === 3) fetchLocation();
    }
    currentStep = n;
}

function simulateUpload(el) {
    document.getElementById('upload-icon').textContent = '⏳';
    document.getElementById('upload-text').innerHTML = '<strong>Uploading...</strong>';
    el.style.borderStyle = 'solid';
    setTimeout(() => {
        document.getElementById('upload-icon').textContent = '✅';
        document.getElementById('upload-text').innerHTML = '<strong>photo_issue_20250425.jpg</strong> added';
        el.style.borderColor = 'rgba(74,171,122,0.4)';
        el.style.background = 'var(--green-dim)';
        uploadDone = true;
    }, 1200);
}

function fetchLocation() {
    const loc = document.getElementById('location-text');
    loc.textContent = 'Locating…';
    setTimeout(() => {
        loc.textContent = 'Mumbai, Maharashtra · 18.9750° N, 72.8258° E';
    }, 1000);
}

function refreshLocation() { fetchLocation(); }

function submitReport() {
    const desc = document.getElementById('issue-desc').value.trim();
    let landmark = document.getElementById('landmark-input').value.trim() || 'Mumbai';
    const ward = document.getElementById('ward-select').value;
    const isRisk = document.getElementById('safety-risk').checked;

    if (ward) {
        landmark += ' (' + ward + ')';
    }

    document.getElementById('form-step-3').style.display = 'none';
    document.getElementById('success-state').style.display = 'block';

    const refId = 'REF #MUM-2025-0' + (248 + Math.floor(Math.random() * 100));
    document.getElementById('report-id').textContent = refId;

    showNotification('✓', 'Report submitted!', 'Routed to BMC Ward Office. Reference ID saved.');

    const catLabels = {
        'streetlight': 'Broken Streetlight',
        'signal': 'Dead Traffic Signal',
        'toilet': 'Public Toilet',
        'road': 'Road Damage',
        'water': 'Water Leakage',
        'garbage': 'Garbage Overflow'
    };

    // Add to live feed
    const newFeed = {
        initials: 'YOU',
        color: 'b',
        title: 'New report: ' + (catLabels[selectedCat] || 'Issue'),
        loc: 'Just now',
        cat: selectedCat || 'report',
        catColor: 'blue'
    };
    feedItems.unshift(newFeed);

    // Add to map pins
    const newPin = {
        x: 45 + Math.random() * 10,
        y: 45 + Math.random() * 10,
        type: (selectedSev === 'high' || isRisk) ? 'red' : 'amber',
        label: catLabels[selectedCat] || 'Reported Issue',
        area: landmark,
        days: 0,
        votes: 1
    };
    mapPins.push(newPin);

    // Add to issues dashboard
    const newIssue = {
        title: desc || (catLabels[selectedCat] + ' reported'),
        location: landmark,
        cat: selectedCat,
        sev: isRisk ? 'high' : (selectedSev || 'low'),
        days: selectedDur === 'months' ? 60 : (selectedDur === 'weeks' ? 14 : 2),
        votes: 1,
        status: 'open'
    };
    issues.unshift(newIssue);

    // Re-render
    renderFeed();
    renderMapPins();
    renderIssues();

    // Update stats
    const openStatEl = document.getElementById('stat-open');
    let currentOpen = parseInt(openStatEl.textContent.replace(/,/g, '')) || 247;
    openStatEl.textContent = (currentOpen + 1).toString();
}

function resetForm() {
    document.getElementById('success-state').style.display = 'none';
    document.getElementById('form-step-1').style.display = 'block';
    currentStep = 1;
    selectedCat = null; selectedSev = null; selectedDur = null; uploadDone = false;
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.severity-btn').forEach(b => b.classList.remove('active'));
    for (let i = 1; i <= 3; i++) {
        document.getElementById('dot-' + i).className = 'step-dot' + (i === 1 ? ' active' : '');
    }
    document.getElementById('issue-desc').value = '';
    document.getElementById('landmark-input').value = '';
    document.getElementById('ward-select').value = '';
    document.getElementById('contact-input').value = '';
    document.getElementById('safety-risk').checked = false;
    const uploadEl = document.querySelector('.photo-upload');
    if (uploadEl) {
        uploadEl.style.background = '';
        uploadEl.style.borderColor = '';
        uploadEl.style.borderStyle = 'dashed';
    }
    document.getElementById('upload-icon').textContent = '📷';
    document.getElementById('upload-text').innerHTML = '<strong>Tap to add photo</strong> or drag here';
}

// === MAP FILTER ===
function filterMap(btn, type) {
    document.querySelectorAll('.map-filter-row .filter-chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// === NOTIFICATION ===
function showNotification(icon, title, sub) {
    const el = document.getElementById('notification');
    document.getElementById('notif-icon').textContent = icon;
    document.getElementById('notif-title').textContent = title;
    document.getElementById('notif-sub').textContent = sub;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 3500);
}

// === NAV SCROLL ===
function scrollTo(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// === ANIMATE COUNTER ===
function animateCount(el, target, suffix = '') {
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current.toLocaleString() + suffix;
        if (current >= target) clearInterval(timer);
    }, 16);
}

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('map-pins')) {
        renderMapPins();
        renderIssues();
        renderFeed();
        renderAreas();

        // Animate hero stats
        setTimeout(() => {
            animateCount(document.getElementById('stat-open'), 247);
            animateCount(document.getElementById('stat-ignored'), 89);
            animateCount(document.getElementById('stat-resolved'), 1204);
        }, 500);

        // Live feed simulation
        const liveNotifs = [
            ['💡', 'New report filed', 'Broken streetlight in Andheri West'],
            ['🗳️', '15 citizens upvoted', 'Dark road in Mankhurd now #1'],
            ['✅', 'BMC marked resolved', 'Signal at Lower Parel fixed'],
            ['🚦', 'New report filed', 'Dead signal in Borivali West'],
        ];
        let notifIdx = 0;
        setInterval(() => {
            const n = liveNotifs[notifIdx % liveNotifs.length];
            showNotification(n[0], n[1], n[2]);
            notifIdx++;
        }, 12000);
    }
});

// === LOGIN MODAL ===
function openLoginModal(e) {
    if (e) e.preventDefault();
    document.getElementById('login-modal').classList.add('show');
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.remove('show');
}

function handleLogin(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Authenticating...';

    setTimeout(() => {
        btn.innerHTML = 'Success ✓';
        btn.style.background = 'var(--green)';
        btn.style.color = 'var(--black)';

        setTimeout(() => {
            closeLoginModal();
            showNotification('🔓', 'Access Granted', 'Welcome back, Official.');
            // Reset button
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.color = '';
                e.target.reset();
            }, 500);
        }, 800);
    }, 1200);
}
