// Builds the detail "page" content for a project / internship / leadership item.
// Ported 1:1 from the vanilla renderer — same classes, same markup.

function ppSec(title, bodyHTML){
  return '<div class="pp-sec glass"><h3>' + title + '</h3>' + bodyHTML + '</div>';
}

export function buildDetail(item, kind){
  const folderMap = { project: 'operations', internship: 'internships', leadership: 'leadership' };
  const backMap = {
    project:    ['projects',   '← back to all projects'],
    internship: ['experience', '← back to experience'],
    leadership: ['leadership', '← back to volunteering']
  };
  const bk = backMap[kind] || backMap.project;
  const title = item.title || item.role;
  const titleHTML = '<span class="grad">' + title + '</span>';

  const org = kind !== 'project'
    ? [item.org, item.when, item.dur].filter(Boolean).join(' · ')
    : (item.tagline || '');

  let meta = (item.tags || []).map(t => '<span class="chip">' + t + '</span>').join('');
  if (item.wip) meta = '<span class="wip-pill" style="font-size:.68rem;padding:5px 12px">● IN DEVELOPMENT — CREATING MODEL</span>' + meta;

  let body = '';
  if (kind !== 'project'){
    if (item.overview) body += ppSec('Overview', '<p>' + item.overview + '</p>');
    if (item.work && item.work.length){
      body += ppSec('What I Worked On', "<ul style='padding-left:20px;color:var(--muted)'>" + item.work.map(s => '<li>' + s + '</li>').join('') + '</ul>');
    }
    if (item.tools && item.tools.length){
      body += ppSec('Skills &amp; Impact', '<div class="chips">' + item.tools.map(t => '<span class="chip">' + t + '</span>').join('') + '</div>');
    }
    if (item.learnings) body += ppSec('What I Learned', '<p>' + item.learnings + '</p>');
  } else {
    if (item.overview)  body += ppSec('Overview', '<p>' + item.overview + '</p>');
    if (item.problem)   body += ppSec('The Problem', '<p>' + item.problem + '</p>');
    if (item.decisions && item.decisions.length){
      body += ppSec('Key Design Decisions', "<ul style='padding-left:20px;color:var(--muted)'>" + item.decisions.map(s => '<li>' + s + '</li>').join('') + '</ul>');
    }
    if (item.approach && item.approach.length){
      body += ppSec('How I Built It', '<ol>' + item.approach.map(s => '<li>' + s + '</li>').join('') + '</ol>');
    }
    if (item.keep || item.redesign){
      let rl = '';
      if (item.keep) rl += "<b style='color:var(--ok)'>Keep:</b><ul style='padding-left:20px;color:var(--muted)'>" + item.keep.map(s => '<li>' + s + '</li>').join('') + '</ul>';
      if (item.redesign) rl += "<b style='color:var(--warn)'>Redesign:</b><ul style='padding-left:20px;color:var(--muted)'>" + item.redesign.map(s => '<li>' + s + '</li>').join('') + '</ul>';
      body += ppSec('Changes From Version 1', rl);
    }
    if (item.challenges && item.challenges.length){
      const cl = item.challenges.map(ch =>
        '<li style="margin-bottom:16px;list-style:none">' +
          '<b style="color:var(--text)">' + ch.name + '</b> ' +
          '<span class="mono" style="color:var(--teal);font-size:.7rem;letter-spacing:.08em">· ' + ch.kind + '</span><br>' +
          '<span style="font-size:.88rem">' + ch.desc + '</span><br>' +
          '<a class="link" href="' + ch.url + '" target="_blank" rel="noopener" style="font-size:.74rem">' + ch.url.replace('https://github.com/', 'github.com/') + ' →</a>' +
        '</li>'
      ).join('');
      body += ppSec('The ' + item.challenges.length + ' Challenges', '<ul style="padding-left:0;margin:0">' + cl + '</ul>');
    }
    if (item.status)    body += ppSec('Current Status', '<p>' + item.status + '</p>');
    if (item.outcome)   body += ppSec('Outcome', '<p>' + item.outcome + '</p>');
    if (item.next && item.next.length){
      body += ppSec('Next Steps', '<ol>' + item.next.map(s => '<li>' + s + '</li>').join('') + '</ol>');
    }
    if (item.learnings) body += ppSec('What I Learned', '<p>' + item.learnings + '</p>');
    if (item.github){
      body += '<div class="pp-links">' +
        '<a class="btn btn-ghost" href="' + item.github + '" target="_blank" rel="noopener">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 19c-4 1.3-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V19"/></svg>' +
        'View on GitHub</a></div>';
    }
  }

  return {
    kicker: '$ cat ~/' + folderMap[kind] + '/' + item._slug + '.md',
    titleHTML, org, meta, body,
    backTo: bk[0], backLabel: bk[1]
  };
}
