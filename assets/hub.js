(function () {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return '&#' + c.charCodeAt(0) + ';';
    });
  }

  function excerpt(text, n) {
    var t = String(text || '')
      .replace(/https?:\/\/\S+/gi, '')
      .replace(/\bwww\.\S+/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (t.length <= n) return t;
    return t.slice(0, n - 1).trim() + '…';
  }

  var root = document.body.getAttribute('data-root') || '';

  function publicPath(path) {
    if (!path) return '';
    if (path === 'skill.md') return 'skill';
    if (/^skills\/[^/]+\/SKILL\.md$/.test(path)) return path.replace(/\.md$/, '');
    return path;
  }

  function hrefFor(path) {
    var pub = publicPath(path);
    if (!pub) return '';
    if (root === '../' && pub.indexOf('skills/') === 0) return pub.slice('skills/'.length);
    return root + pub;
  }

  if (document.body.getAttribute('data-page') === 'home') {
    var moved = {
      system: 'rooms.html#where',
      user: 'rooms.html',
      'mission-control': 'rooms.html',
      rules: 'rules.html',
      'most-wanted': 'rules.html#triage',
      procedure: 'rules.html#triage',
      traps: 'rules.html#triage',
      skills: 'skills/',
      inventory: 'skills/',
      install: 'skills/#load',
      board: 'board.html',
      downloads: 'skills/#files'
    };
    var hash = (location.hash || '').replace(/^#/, '');
    if (moved[hash]) location.replace(moved[hash]);
  }

  var registryEl = document.getElementById('skills-registry');
  var metaEl = document.getElementById('skills-meta');
  var searchEl = document.getElementById('skill-search');
  var officeEl = document.getElementById('skill-office');
  var statusEl = document.getElementById('skill-status');
  var allSkills = [];
  var registryUpdated = '';

  function isPublic(skill) {
    return skill.public_page !== false;
  }

  function isPaused(skill) {
    return skill.status === 'paused' || skill.routine === 'paused';
  }

  function skillMatches(skill, q, office, statusMode) {
    if (!isPublic(skill)) return false;
    if (office && skill.owner !== office) return false;
    if (statusMode === 'approved' && (skill.status !== 'approved' || isPaused(skill))) return false;
    if (statusMode === 'active' && (isPaused(skill) || skill.status === 'merged' || skill.status === 'private')) return false;
    if (statusMode === 'paused' && !isPaused(skill)) return false;
    if (statusMode === 'merged' && skill.status !== 'merged') return false;
    if (!q) return true;
    var hay = [skill.name, skill.owner, skill.status, skill.does || '', skill.when || '', skill.notion || ''].join(' ').toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function card(skill) {
    var paused = isPaused(skill);
    var label = paused ? 'paused' : (skill.status || 'listed');
    var badgeClass = paused ? 'paused' : esc(skill.status || 'proposed');
    var badge = '<span class="badge badge-' + badgeClass + '">' + esc(label) + '</span>';
    var bits = [badge, skill.owner ? esc(skill.owner) : '', skill.version ? 'v' + esc(skill.version) : ''].filter(Boolean).join(' · ');
    if (skill.status === 'merged' && skill.merged_into) bits += ' → ' + esc(skill.merged_into);
    var body = '<span class="name">' + esc(skill.name) + '</span><span class="meta">' + bits + '</span>';
    if (skill.does) body += '<span class="blurb">' + esc(skill.does) + '</span>';
    if (skill.when) body += '<span class="blurb"><strong>When:</strong> ' + esc(skill.when) + '</span>';
    if (skill.load) body += '<span class="blurb"><strong>Load:</strong> ' + esc(skill.load) + '</span>';
    if (skill.notion) body += '<span class="blurb"><strong>Notion:</strong> ' + esc(skill.notion) + '</span>';
    if (skill.replaces && skill.replaces.length) {
      body += '<span class="blurb">Includes ' + esc(skill.replaces.join(', ')) + '. Not separate live skills.</span>';
    }
    if (skill.path && skill.status !== 'merged') {
      return '<a class="skill-card" href="' + esc(hrefFor(skill.path)) + '">' + body + '</a>';
    }
    return '<div class="skill-card">' + body + '</div>';
  }

  function renderSkills() {
    if (!registryEl) return;
    var q = (searchEl && searchEl.value || '').trim().toLowerCase();
    var office = officeEl && officeEl.value || '';
    var statusMode = statusEl && statusEl.value || 'active';
    var filtered = allSkills.filter(function (s) { return skillMatches(s, q, office, statusMode); });
    var showPaused = statusMode === 'active' || statusMode === 'all' || statusMode === 'paused';
    var paused = showPaused
      ? allSkills.filter(function (s) { return isPublic(s) && isPaused(s) && skillMatches(s, q, office, 'all'); })
      : [];
    var rest = filtered.filter(function (s) { return !isPaused(s); });
    var html = '';

    if (paused.length && statusMode !== 'merged') {
      html += '<div class="office-group"><h3>Paused — do not run · ' + paused.length + '</h3><div class="skill-grid">' +
        paused.map(card).join('') + '</div></div>';
    }

    var byOffice = {};
    rest.forEach(function (s) {
      var key = s.owner || 'Unassigned';
      if (!byOffice[key]) byOffice[key] = [];
      byOffice[key].push(s);
    });
    var offices = Object.keys(byOffice).sort();
    html += offices.map(function (officeName) {
      return '<div class="office-group"><h3>' + esc(officeName) + ' · ' + byOffice[officeName].length + '</h3><div class="skill-grid">' +
        byOffice[officeName].map(card).join('') + '</div></div>';
    }).join('');

    registryEl.innerHTML = html || '<p class="skill-empty">No public skills match that filter.</p>';

    if (metaEl) {
      var shown = allSkills.filter(isPublic);
      var hidden = allSkills.length - shown.length;
      var displayed = rest.length + paused.length;
      metaEl.textContent = 'Showing ' + displayed + ' of ' + shown.length + ' public skills' +
        (hidden ? ' · ' + hidden + ' registry rows stay off this page' : '') +
        (registryUpdated ? ' · registry updated ' + registryUpdated : '');
    }
  }

  function fillOffices() {
    if (!officeEl) return;
    var names = Array.from(new Set(allSkills.filter(isPublic).map(function (s) { return s.owner || 'Unassigned'; }))).sort();
    names.forEach(function (name) {
      var opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      officeEl.appendChild(opt);
    });
  }

  if (registryEl) {
    fetch(root + 'skills.json')
      .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
      .then(function (data) {
        allSkills = (data && data.skills) || [];
        registryUpdated = (data && data.updated) || '';
        fillOffices();
        renderSkills();
      })
      .catch(function () {
        registryEl.innerHTML = '<p class="skill-empty">Could not load skills.json. Open <a href="' + esc(root + 'skills.json') + '">skills.json</a> directly.</p>';
        if (metaEl) metaEl.textContent = 'Registry unavailable';
      });
    [searchEl, officeEl, statusEl].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', renderSkills);
      el.addEventListener('change', renderSkills);
    });
  }

  var board = document.getElementById('board-messages');
  var fallback = document.getElementById('board-fallback');
  if (board) {
    fetch('https://api.github.com/repos/ngotaminbox007-glitch/ai-knowledge-hub/issues?state=all&per_page=8&sort=updated&direction=desc')
      .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
      .then(function (issues) {
        var posts = (issues || []).filter(function (i) { return !i.pull_request; });
        if (!posts.length) {
          if (fallback) fallback.hidden = false;
          board.innerHTML = '';
          return;
        }
        board.innerHTML = posts.map(function (i) {
          var state = i.state === 'open' ? 'open' : 'closed';
          return '<a class="board-card" href="' + esc(i.html_url) + '" target="_blank" rel="noopener">' +
            '<span class="top"><span class="badge badge-' + state + '">' + state + '</span>' +
            '<span>#' + i.number + '</span><span>' + esc((i.user || {}).login || 'unknown') + '</span>' +
            '<span>' + esc(new Date(i.updated_at).toISOString().slice(0, 10)) + '</span>' +
            '<span>' + (i.comments || 0) + ' replies</span></span>' +
            '<span class="title">' + esc(i.title) + '</span>' +
            '<span class="excerpt">' + esc(excerpt(i.body, 220)) + '</span></a>';
        }).join('');
      })
      .catch(function () {
        board.innerHTML = '';
        if (fallback) fallback.hidden = false;
      });
  }
})();
