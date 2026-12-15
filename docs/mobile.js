// The mobile presentation shares the web presentation's actions and saved data.
const MOBILE_MODE_KEY = 'wheelsafe-display-mode';
const mobileHome = document.createElement('main');
mobileHome.id = 'mobileHome';
mobileHome.className = 'mobile-home hidden';
mobileHome.setAttribute('aria-label', 'WheelSafe mobile view');
document.body.insertBefore(mobileHome, flow);

function mobileIcon(name) {
  if (name === 'history') return '<svg class="ws-icon ws-icon-history" width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="30" stroke="currentColor" stroke-width="4"/><path d="M30.4333 24.3792L30.4167 24.5128C30.3276 24.9501 30.069 25.3342 29.6976 25.5806C29.3262 25.827 28.8724 25.9157 28.4359 25.827L20.232 24.1838C19.9562 24.126 19.6992 24 19.4844 23.8174C19.2695 23.6347 19.1037 23.4012 19.0019 23.1379C18.9001 22.8747 18.8656 22.5901 18.9015 22.31C18.9374 22.0299 19.0425 21.7632 19.2074 21.5341L24.4305 14.3918C24.6939 14.0458 25.08 13.8145 25.5087 13.7458C25.9375 13.677 26.3761 13.7762 26.7338 14.0226C27.0837 14.2828 27.318 14.67 27.3867 15.1012C27.4553 15.5325 27.3528 15.9736 27.1012 16.3303L23.4793 21.3986L29.095 22.5274C29.5098 22.6104 29.8781 22.8472 30.1262 23.1905C30.3743 23.5338 30.484 23.9583 30.4333 24.3792Z" fill="currentColor" stroke="currentColor"/><path d="M48.1862 37.2285C47.1385 41.1672 44.6809 44.578 41.298 46.7882C37.915 48.9983 33.8524 49.8475 29.9112 49.1681C25.9701 48.4888 22.4364 46.3303 20.0071 43.1183C17.5777 39.9063 16.4291 35.8739 16.7876 31.8163C16.8279 31.3714 17.0402 30.9593 17.3778 30.6706C17.7154 30.3819 18.1507 30.2404 18.588 30.277C19.0253 30.3137 19.4286 30.5256 19.7094 30.8661C19.9901 31.2066 20.1252 31.6479 20.085 32.0928C19.8478 34.9617 20.5562 37.8202 22.0984 40.2172C23.6407 42.6142 25.929 44.4132 28.6024 45.3305C31.2757 46.2477 34.1818 46.2309 36.8623 45.2828C39.5427 44.3346 41.8448 42.5091 43.4054 40.0942C44.9659 37.6793 45.6961 34.8125 45.4806 31.9462C45.2652 29.0798 44.1164 26.3771 42.2156 24.2645C40.3148 22.1519 37.77 20.7496 34.983 20.2788C32.1959 19.8081 29.3252 20.2958 26.8237 21.6649C26.6331 21.8064 26.4152 21.9046 26.1848 21.9529C25.9543 22.0012 25.7168 21.9984 25.4885 21.9447C25.2602 21.891 25.0464 21.7877 24.8619 21.6418C24.6773 21.4959 24.5264 21.3109 24.4193 21.0995C24.3122 20.888 24.2515 20.6551 24.2414 20.4167C24.2313 20.1782 24.272 19.9399 24.3608 19.718C24.4495 19.4961 24.5842 19.2958 24.7556 19.1309C24.9269 18.966 25.131 18.8403 25.3538 18.7625C28.1119 17.2751 31.2289 16.633 34.3237 16.9147C37.4184 17.1965 40.3567 18.39 42.7791 20.3491C45.2016 22.3083 47.0031 24.9482 47.9634 27.946C48.9237 30.9438 49.0011 34.1694 48.1862 37.2285Z" fill="currentColor" stroke="currentColor"/></svg>';
  if (name === 'team') return '<svg class="ws-icon ws-icon-team" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M22 32C22.5304 32 23.0391 32.2107 23.4142 32.5858C23.7893 32.9608 24 33.4695 24 34C24 34.5304 23.7893 35.0391 23.4142 35.4142C23.0391 35.7893 22.5304 36 22 36C17.2261 36 12.6477 37.8964 9.27208 41.272C5.89642 44.6477 4 49.2261 4 54C4 54.5304 3.78929 55.0391 3.41421 55.4142C3.03914 55.7893 2.53043 56 2 56C1.46957 56 0.960859 55.7893 0.585787 55.4142C0.210714 55.0391 5.18799e-08 54.5304 5.18799e-08 54C-0.000304089 49.5694 1.33664 45.2419 3.83595 41.5836C6.33525 37.9253 9.88053 35.1065 14.008 33.496C11.3569 31.6563 9.42273 28.9573 8.53267 25.8556C7.64262 22.7539 7.85136 19.44 9.12356 16.4745C10.3958 13.509 12.6533 11.074 15.5143 9.58152C18.3753 8.08903 21.664 7.63066 24.824 8.28397C25.3438 8.39005 25.8002 8.69829 26.0928 9.14088C26.3853 9.58347 26.4901 10.1241 26.384 10.644C26.2779 11.1638 25.9697 11.6202 25.5271 11.9127C25.0845 12.2053 24.5438 12.3101 24.024 12.204C22.6547 11.9231 21.2418 11.9324 19.8763 12.2312C18.5109 12.5301 17.2232 13.1119 16.0965 13.9391C14.9698 14.7663 14.029 15.8206 13.3348 17.0338C12.6406 18.247 12.2085 19.5923 12.0663 20.9829C11.9242 22.3734 12.0751 23.7783 12.5094 25.1069C12.9436 26.4355 13.6516 27.6583 14.5877 28.6964C15.5237 29.7345 16.6669 30.5649 17.9437 31.1339C19.2204 31.7029 20.6022 31.9979 22 32ZM28 22C28.0002 19.5923 28.6214 17.2254 29.8034 15.1279C30.9855 13.0304 32.6885 11.2732 34.7479 10.026C36.8074 8.77881 39.1537 8.08383 41.5602 8.00819C43.9666 7.93254 46.3519 8.47879 48.4856 9.59416C50.6194 10.7095 52.4294 12.3563 53.7408 14.3755C55.0523 16.3946 55.8208 18.7178 55.9723 21.1207C56.1237 23.5236 55.6529 25.9249 54.6053 28.0927C53.5577 30.2605 51.9688 32.1215 49.992 33.496C54.1195 35.1065 57.6648 37.9253 60.1641 41.5836C62.6634 45.2419 64.0003 49.5694 64 54C64 54.5304 63.7893 55.0391 63.4142 55.4142C63.0391 55.7893 62.5304 56 62 56C61.4696 56 60.9609 55.7893 60.5858 55.4142C60.2107 55.0391 60 54.5304 60 54C60 51.6362 59.5344 49.2955 58.6298 47.1117C57.7252 44.9278 56.3994 42.9435 54.7279 41.272C53.0565 39.6006 51.0722 38.2747 48.8883 37.3701C46.7044 36.4655 44.3638 36 42 36C39.6362 36 37.2956 36.4655 35.1117 37.3701C32.9278 38.2747 30.9435 39.6006 29.2721 41.272C27.6006 42.9435 26.2748 44.9278 25.3702 47.1117C24.4656 49.2955 24 51.6362 24 54C24 54.5304 23.7893 55.0391 23.4142 55.4142C23.0391 55.7893 22.5304 56 22 56C21.4696 56 20.9609 55.7893 20.5858 55.4142C20.2107 55.0391 20 54.5304 20 54C19.9997 49.5694 21.3366 45.2419 23.8359 41.5836C26.3353 37.9253 29.8805 35.1065 34.008 33.496C32.1525 32.2075 30.6368 30.4888 29.5905 28.4867C28.5442 26.4847 27.9984 24.2589 28 22ZM42 32C44.6522 32 47.1957 30.9464 49.0711 29.071C50.9464 27.1957 52 24.6521 52 22C52 19.3478 50.9464 16.8043 49.0711 14.9289C47.1957 13.0535 44.6522 12 42 12C39.3478 12 36.8043 13.0535 34.9289 14.9289C33.0536 16.8043 32 19.3478 32 22C32 24.6521 33.0536 27.1957 34.9289 29.071C36.8043 30.9464 39.3478 32 42 32Z"/></svg>';
  return wheelSafeIcon(name);
}
function mobileStatusText() {
  const records = historyRecords().sort((a,b) => historyDate(b) - historyDate(a));
  if (!records.length) return '<strong>No falls</strong><span>recorded yet</span>';
  const now = new Date(), last = historyDate(records[0]);
  const days = Math.max(0, Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()) - Date.UTC(last.getFullYear(),last.getMonth(),last.getDate())) / 86400000));
  return `<strong>${days}</strong><span>${days === 1 ? 'day' : 'days'} since<br>your last fall!</span>`;
}
function mobileCalendarCount() {
  const records = historyRecords().sort((a,b) => historyDate(b) - historyDate(a));
  if (!records.length) return 0;
  const now = new Date(), last = historyDate(records[0]);
  return Math.max(0, Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()) - Date.UTC(last.getFullYear(),last.getMonth(),last.getDate())) / 86400000));
}
function mobileRenderHome() {
  const time = new Date().toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
  mobileHome.innerHTML = `
    <div class="mobile-statusbar"><span>${time}</span><span class="mobile-system-icons">${mobileIcon('signal')}${mobileIcon('wifi')}${mobileIcon('battery')}</span></div>
    <button class="mobile-web-switch" onclick="setWheelSafeMode('web')">Web version ${mobileIcon('external')}</button>
    <div class="mobile-status-summary"><div class="mobile-calendar-icon">${mobileIcon('calendar')}<span>${mobileCalendarCount()}</span></div><div class="mobile-status-copy">${mobileStatusText()}</div></div>
    <div class="mobile-content">
      <button class="mobile-theme-button" onclick="openTheme()">${mobileIcon('palette')}<span>Change Theme</span></button>
      <h2 class="mobile-section-heading">${mobileIcon('message')}Quick Actions</h2>
      <div class="mobile-actions">
        <button onclick="openHistory('calendar')">${mobileIcon('history')}<span>View Fall<br>History</span></button>
        <button onclick="openTeam()">${mobileIcon('team')}<span>View My<br>Team</span></button>
        <button class="mobile-emergency-action" onclick="openEmergency()"><small>Emergency</small>${mobileIcon('warning')}<span>I Just Fell</span></button>
        <button onclick="openMethod()">${mobileIcon('document')}<span>Log a Fall</span></button>
      </div>
      <h2 class="mobile-section-heading mobile-articles-heading">${mobileIcon('book')}Articles &amp; Info</h2>
      <div class="mobile-articles">
        <a href="https://techsage.ahs.illinois.edu/d2/" target="_blank" rel="noopener noreferrer"><strong>10 Tips for Fall Prevention</strong><span>Written by Dr. F, MD</span></a>
        <a href="https://techsage.ahs.illinois.edu/d2/" target="_blank" rel="noopener noreferrer"><strong>How Our Algorithm Detects Your Falls</strong><span>Written by Dr. R, PhD</span></a>
      </div>
    </div>`;
}
function setWheelSafeMode(mode) {
  const isMobile = mode === 'mobile';
  localStorage.setItem(MOBILE_MODE_KEY, isMobile ? 'mobile' : 'web');
  document.body.classList.toggle('mobile-view', isMobile);
  home.classList.toggle('hidden', isMobile);
  mobileHome.classList.toggle('hidden', !isMobile);
  flow.classList.add('hidden');
  if (isMobile) mobileRenderHome();
  scrollTo(0,0);
}
const webProfile = document.querySelector('#home header .profile');
webProfile.insertAdjacentHTML('afterend', '<button class="web-mobile-switch" onclick="setWheelSafeMode(\'mobile\')" aria-label="Switch to mobile app view">Mobile app view ↗</button>');
const originalShow = window.show;
window.show = function() { originalShow(); mobileHome.classList.add('hidden'); };
const originalCloseFlow = window.closeFlow;
window.closeFlow = function() {
  originalCloseFlow();
  if (document.body.classList.contains('mobile-view')) {
    home.classList.add('hidden');
    mobileHome.classList.remove('hidden');
    mobileRenderHome();
  }
};
const originalHistoryRefreshHome = window.historyRefreshHome;
window.historyRefreshHome = function() {
  originalHistoryRefreshHome();
  if (document.body.classList.contains('mobile-view')) mobileRenderHome();
};
const originalHistoryTop = window.historyTop;
window.historyTop = function() {
  if (!document.body.classList.contains('mobile-view')) return originalHistoryTop();
  return `<div class="flow-top"><button class="back" aria-label="Back" onclick="historyBack()">${mobileIcon('left')}</button><div class="flow-brand">My Fall History</div><span></span></div>`;
};
const originalRenderHistory = window.renderHistory;
window.renderHistory = function() {
  originalRenderHistory();
  if (!document.body.classList.contains('mobile-view') || historyState.view !== 'graph' || historyState.graph !== 'frequency') return;
  const chart = flow.querySelector('.chart');
  if (!chart) return;
  const buckets = historyBuckets(historyFiltered());
  const max = Math.max(...buckets.map(bucket => bucket.count),1);
  const points = buckets.map((bucket,index) => ({
    x: buckets.length === 1 ? 180 : 24 + index * 312 / (buckets.length - 1),
    y: 205 - bucket.count / max * 175,
    count: bucket.count,
    label: bucket.label
  }));
  chart.outerHTML = `<div class="mobile-line-chart" role="img" aria-label="Fall frequency over time"><svg viewBox="0 0 360 230" preserveAspectRatio="none"><path class="mobile-gridline" d="M24 30H336M24 118H336M24 205H336"/><path class="mobile-axis" d="M24 28V205H336"/><polyline class="mobile-frequency-line" points="${points.map(p=>`${p.x},${p.y}`).join(' ')}"/>${points.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="5" fill="var(--blue)"><title>${historyEscape(p.label)}: ${p.count} ${p.count===1?'fall':'falls'}</title></circle>`).join('')}</svg><div class="mobile-axis-labels">${buckets.map(bucket=>`<span>${historyEscape(bucket.label)}</span>`).join('')}</div></div>`;
};
const originalEnterApp = window.enterApp;
window.enterApp = function() {
  originalEnterApp();
  if (localStorage.getItem(MOBILE_MODE_KEY) === 'mobile') setWheelSafeMode('mobile');
};
if (localStorage.getItem(MOBILE_MODE_KEY) === 'mobile') setWheelSafeMode('mobile');

// Match the app's calendar step while retaining the existing 13-step form.
let mobileDateMonth = null;
let mobileChosenDate = null;
function mobileDateValue() {
  const value = answers.date ? new Date(answers.date) : new Date();
  return Number.isNaN(value.getTime()) ? new Date() : value;
}
function mobileDateCalendar() {
  const month = mobileDateMonth, first = new Date(month.getFullYear(),month.getMonth(),1);
  const count = new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  const todayKey = historyDayKey(new Date());
  let cells = ['SUN','MON','TUE','WED','THU','FRI','SAT'].map(day => `<span class="mobile-weekday">${day}</span>`).join('');
  for (let i=0;i<first.getDay();i++) cells += '<span></span>';
  for (let day=1;day<=count;day++) {
    const dateKey = historyDayKey(new Date(month.getFullYear(),month.getMonth(),day));
    cells += `<button type="button" class="${dateKey === mobileChosenDate ? 'chosen' : ''}" ${dateKey>todayKey?'disabled':''} onclick="mobileSelectDate('${dateKey}')">${day}</button>`;
  }
  return cells;
}
function mobileDateField() {
  const value = mobileDateValue();
  if (!mobileDateMonth) mobileDateMonth = new Date(value.getFullYear(),value.getMonth(),1);
  if (!mobileChosenDate) mobileChosenDate = historyDayKey(value);
  const time = `${String(value.getHours()).padStart(2,'0')}:${String(value.getMinutes()).padStart(2,'0')}`;
  const stamp = `${mobileChosenDate}T${time}`;
  return `<div class="mobile-date-picker"><div class="mobile-month-heading"><strong id="mobileMonthName">${mobileDateMonth.toLocaleString(undefined,{month:'long',year:'numeric'})}</strong><div><button type="button" aria-label="Previous month" onclick="mobileShiftDateMonth(-1)">${mobileIcon('left')}</button><button type="button" aria-label="Next month" onclick="mobileShiftDateMonth(1)">${mobileIcon('right')}</button></div></div><div class="mobile-date-grid" id="mobileDateGrid">${mobileDateCalendar()}</div><label class="mobile-time-row"><strong>Time</strong><input id="mobileTime" type="time" value="${time}" oninput="mobileUpdateDateValue()"></label><p class="mobile-daypart" id="mobileDaypart">${value.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})}</p><input id="answer" type="hidden" value="${stamp}"></div>`;
}
function mobileUpdateDateValue() {
  const time = document.querySelector('#mobileTime')?.value || '12:00';
  const answer = document.querySelector('#answer');
  if (answer) answer.value = `${mobileChosenDate}T${time}`;
  const label = document.querySelector('#mobileDaypart');
  if (label) label.textContent = new Date(`${mobileChosenDate}T${time}`).toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
}
function mobileSelectDate(key) {
  mobileChosenDate = key;
  document.querySelector('#mobileDateGrid').innerHTML = mobileDateCalendar();
  mobileUpdateDateValue();
}
function mobileShiftDateMonth(direction) {
  const next = new Date(mobileDateMonth.getFullYear(),mobileDateMonth.getMonth()+direction,1);
  const now = new Date();
  if (next > new Date(now.getFullYear(),now.getMonth(),1)) return;
  mobileDateMonth = next;
  document.querySelector('#mobileMonthName').textContent = next.toLocaleString(undefined,{month:'long',year:'numeric'});
  document.querySelector('#mobileDateGrid').innerHTML = mobileDateCalendar();
}
const originalField = window.field;
window.field = function(q) {
  if (document.body.classList.contains('mobile-view') && q.type === 'date') return mobileDateField();
  return originalField(q);
};
const originalOpenMethod = window.openMethod;
window.openMethod = function() {
  mobileDateMonth = null;
  mobileChosenDate = null;
  mobileVoiceText = '';
  originalOpenMethod();
};
const originalHistoryEditRecord = window.historyEditRecord;
window.historyEditRecord = function(id) {
  mobileDateMonth = null;
  mobileChosenDate = null;
  originalHistoryEditRecord(id);
};
const originalOpenEmergency = window.openEmergency;
window.openEmergency = function() {
  if (!document.body.classList.contains('mobile-view')) return originalOpenEmergency();
  show();
  flow.innerHTML = `<div class="flow-top"><button class="back" aria-label="Back" onclick="closeFlow()">${mobileIcon('left')}</button><div class="flow-brand">Your Recent Fall</div><span></span></div><section class="flow-panel mobile-emergency-screen"><h1>Your Recent Fall</h1><div class="mobile-emergency-buttons"><a class="wide red" href="tel:911">Call 911</a><button class="wide outline-red" onclick="mobileCallFallContact()">Call Emergency Contact</button><button class="wide" onclick="openMethod()">I'm Okay</button></div></section>`;
};
const originalOpenVoice = window.openVoice;
window.openVoice = function() {
  if (!document.body.classList.contains('mobile-view')) return originalOpenVoice();
  show();
  flow.innerHTML = `${flowTop()}<section class="flow-panel voice"><h1>Tell us what happened</h1><p class="lead">Describe where you were, what happened, whether you were hurt, and how you got up. You can review every answer before saving.</p><button class="mic" id="mobileMic" onclick="mobileStartVoice()" aria-label="Start voice recording">${mobileIcon('microphone')}</button><div class="voice-note" id="voiceNote">Tap to start</div><p class="lead" id="mobileTranscript"></p><button class="voice-link" onclick="mobileContinueVoice()">Continue to the form</button><br><button class="voice-link" onclick="startManual()">I'd rather fill it in myself</button></section>`;
};
let mobileVoiceText = '';
function mobileStartVoice() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    document.querySelector('#voiceNote').textContent = 'Voice recognition is unavailable in this browser. You can use your keyboard microphone or fill in the form.';
    return;
  }
  const recognition = new Recognition();
  recognition.lang = navigator.language || 'en-US';
  recognition.continuous = false;
  recognition.interimResults = false;
  document.querySelector('#voiceNote').textContent = 'Listening…';
  recognition.onresult = event => {
    mobileVoiceText = event.results[0][0].transcript;
    document.querySelector('#voiceNote').textContent = 'Voice note captured';
    document.querySelector('#mobileTranscript').textContent = mobileVoiceText;
  };
  recognition.onerror = () => { document.querySelector('#voiceNote').textContent = 'Could not record. Please try again or fill in the form.'; };
  recognition.onend = () => {
    if (!mobileVoiceText && document.querySelector('#voiceNote')?.textContent === 'Listening…') document.querySelector('#voiceNote').textContent = 'No speech detected. Tap to try again.';
  };
  recognition.start();
}
function mobileContinueVoice() {
  if (mobileVoiceText) answers.notes = mobileVoiceText;
  startManual();
}
function mobileContact(index) {
  const member = getTeam()[index];
  if (!member) return;
  const contact = String(member.contact || '').trim();
  if (!contact) return toast('No phone number or email is saved for this person.');
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
    location.href = 'mailto:' + encodeURIComponent(contact);
  } else if (/^[+()\d.\s-]{7,}$/.test(contact)) {
    location.href = 'tel:' + contact.replace(/[^+\d]/g,'');
  } else {
    toast('Add a valid phone number or email for this person.');
  }
}
function mobileCallFallContact() {
  const index = getTeam().findIndex(member => member.fall && member.contact);
  if (index < 0) return toast('Add a care team member with “Contact on Fall” enabled first.');
  mobileContact(index);
}
const originalOpenTeam = window.openTeam;
window.openTeam = function() {
  if (!document.body.classList.contains('mobile-view')) return originalOpenTeam();
  const team = getTeam();
  const section = (title, members) => `<div class="team-group"><h2>${title}</h2>${members.length ? members.map(({member,index}) => `<div class="member"><strong>${historyEscape(member.name)}</strong><span>${historyEscape(member.role)}${member.contact ? ' · '+historyEscape(member.contact) : ''}</span><div class="member-actions"><button onclick="editMember(${index})">Edit</button><button onclick="mobileContact(${index})">Contact</button></div></div>`).join('') : `<p class="empty">No ${title.toLowerCase()} to display</p>`}</div>`;
  const providers = team.map((member,index)=>({member,index})).filter(item=>item.member.provider);
  const partners = team.map((member,index)=>({member,index})).filter(item=>!item.member.provider);
  show();
  flow.innerHTML = `<div class="flow-top"><button class="back" aria-label="Back" onclick="closeFlow()">${mobileIcon('left')}</button><div class="flow-brand">My Care Team</div><span></span></div><section class="flow-panel team-panel"><h1>My Care Team</h1>${section('Healthcare Providers',providers)}${section('Care Partners',partners)}<button class="add-member" onclick="editMember()">Add a New Team Member</button></section>`;
};
