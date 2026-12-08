// Life events with an unknown day keep their published precision. The internal
// representative date is used only to select the year, never to interpret a day.
const lifePeopleByKey = new Map(lifePeople.map(person => [person.key, person]));
const lifeViews = new Map();
const retiredLifeCases = new Set(["whitney","grace"]);

function lifeView(person) {
  if (!lifeViews.has(person.key)) {
    const episode = linkedLifeEpisode(person.key);
    const firstEvent = person.events[person.episodes[episode][0]];
    lifeViews.set(person.key, {episode, date:firstEvent.when, mode:'solar'});
  }
  return lifeViews.get(person.key);
}

function seedLifePeople() {
  const charts = loadCharts();
  const keys = new Set(charts.map(chart => chart.lifeKey));
  let changed = false;
  for (const p of lifePeople) {
    if (keys.has(p.key)) continue;
    let id = p.id;
    while (charts.some(c => c.id === id)) id++;
    charts.push({id, lifeKey:p.key, name:p.name, gender:p.gender, year:p.year, month:p.month,
      day:p.day, hour:p.hour, minute:p.minute, city:p.city});
    changed = true;
  }
  if (changed) persistCharts(charts);
}

function personPicker(host) {
  const label = document.createElement('label');
  label.className = 'person-picker';
  label.append('人物命例　');
  const select = document.createElement('select');
  for (const item of [{key:'jobs',name:'史蒂夫·乔布斯'},...lifePeople]) {
    select.add(new Option(item.name,item.key));
  }
  select.value = CURRENT_CHART.lifeKey;
  select.onchange = () => {
    const next = loadCharts().find(c=>c.lifeKey===select.value);
    setLifeLocation(select.value,select.value === 'jobs' ? jobsEpisode : lifeView(lifePeopleByKey.get(select.value)).episode);
    applyChart(next);
  };
  label.append(select);
  host.prepend(label);
  const person = lifePeopleByKey.get(CURRENT_CHART.lifeKey);
  const jump = document.createElement('button');
  jump.type = 'button';
  jump.className = 'life-date profile-jump';
  jump.textContent = person?.timePending ? '看出生资料核对' : '看基础命盘分析';
  jump.onclick = () => {
    const panel = document.getElementById('quiz-questions');
    if (person?.timePending) {
      const birth = panel.querySelector('.life-birth');
      birth.open = true;
      birth.querySelector('summary').focus();
      return;
    }
    if (!panel.querySelector('.life-profile')) panel.querySelector('[data-episode="0"]').click();
    const profile = panel.querySelector('.life-profile');
    profile.focus({preventScroll:true});
    profile.scrollIntoView({block:'start'});
  };
  host.append(jump);
}

function lifeTime(inputYear,inputMonth,inputDay,hour,minute,city) {
  const person = lifePeople.find(p=>p.city===city && p.year===inputYear && p.month===inputMonth && p.day===inputDay);
  if (!person || person.timePending) return null;
  const mode = lifeView(person).mode;
  if (person.alt && mode === 'alternative' && CURRENT_CHART?.lifeKey === person.key) {
    const alt = person.alt;
    const solarMinute = Math.round(alt.hour*60 + alt.minute + (alt.second || 0)/60 +
      4*(alt.lng - 15*person.offset) + person.eq);
    return {year:inputYear,month:inputMonth,day:inputDay,hour:Math.floor(solarMinute/60),minute:solarMinute%60};
  }
  const correction = mode==='civil' ? 0 : Math.round((person.lng-15*person.offset)*4+person.eq);
  const inputMinute = mode==='family' && person.key==='kurt' ? 20 : minute;
  const at = new Date(Date.UTC(inputYear,inputMonth-1,inputDay,hour,inputMinute+correction));
  return {year:at.getUTCFullYear(),month:at.getUTCMonth()+1,day:at.getUTCDate(),hour:at.getUTCHours(),minute:at.getUTCMinutes()};
}

function lifeLink(source,label) {
  return jobsLink(source.url,label || source.title);
}
function lifePalace(name) {
  return ASTROLABE.palaces.find(p=>p.name===name);
}
function lifeStars(palace) {
  const names = palace.majorStars.map(s=>s.name+(s.mutagen?'化'+s.mutagen:''));
  return names.join('、') || '无主星，需参看对宫';
}
function variantScore(p,e) {
  const view = lifeView(p);
  const alternate = view.mode==='family' || (view.mode==='civil' && ['maradona','hepburn'].includes(p.key));
  if (view.mode === 'alternative' && e.altScores) {
    const [bazi, zi] = e.altScores;
    return {bazi,zi,alternate:false,total:(bazi+zi)*10};
  }
  const zi = alternate ? e.civilZi : e.scores[1];
  return {bazi:e.scores[0],zi,alternate,total:(e.scores[0]+zi)*10};
}

function eventFiles(e) {
  return '<p>'+lifeLink(e.source,'史料 · '+e.source.title)+'</p><p>'+lifeLink(e.media,'影像或档案 · '+e.media.title)+'</p>'+
    (e.extra?'<p>'+lifeLink(e.extra)+'</p>':'')+
    (e.account?'<p><b>本人或亲历者材料</b>　'+escapeHtml(e.account)+' '+lifeLink(e.accountSource,'核对出处')+'</p>':'');
}

function lifeEventNotes(when, notes) {
  return '<label>我的批注（本机自动保存）<textarea data-note="'+when+'">'+escapeHtml(notes[when]||'')+'</textarea></label>';
}

function lifeEventCard(p,e,notes) {
  const dateCaption=e.date+(e.precision?'（'+e.precision+'）':'');
  const selected = lifeView(p).date === e.when;
  const summary = '<details class="life-event" data-id="'+e.when+'" '+(selected?'open':'')+'><summary>'+
    '<button type="button" class="life-date" data-date="'+e.when+'" aria-pressed="false">'+dateCaption+'</button> ';
  if (p.timePending) return summary+'史料与批注</summary><p>'+escapeHtml(e.fact)+'</p>'+
    eventFiles(e)+lifeEventNotes(e.when,notes)+'</details>';
  const date = e.when.split('-').map(Number);
  const lunar = Solar.fromYmdHms(...date,12,0,0).getLunar();
  const gz = lunar.getEightChar();
  const exact = e.date === e.when;
  const period = jobsPeriod(e);
  const dy = period ? CURRENT_DATA.daYunList[period.info.daYunIdx].ganZhi+'运' : '起运前';
  const horoscope = ASTROLABE.horoscope(e.when,0);
  const annual = ASTROLABE.palaces[horoscope.yearly.palaceNames.indexOf(e.palace)];
  const score = variantScore(p,e);
  const m = exact ? ' · '+gz.getMonth()+'月 · '+gz.getDay()+'日' : ' · '+(e.date.length===4?'仅定位到年，以年中为参照':'日期只确定到范围，仅定位流年');
  const stars = lifeStars(annual);
  const reference = e.palace==='疾厄'&&exact ? ' 本命疾厄宫见'+lifeStars(lifePalace('疾厄'))+'；流月化忌为'+horoscope.monthly.mutagen[3]+'。' : '';
  const ziReason = score.alternate ? e.alternateReading : e.ziwei;
  const baziReason = score.alternate && e.alternateBazi ? e.alternateBazi : e.bazi;
  return summary+'本站双盘对读与批注 <span class="life-fit">匹配度 '+score.total+'%</span></summary>'+
    '<p>'+escapeHtml(e.fact)+'</p>'+eventFiles(e)+
    '<div class="readings"><p><b>八字　'+dy+' · '+gz.getYear()+'年'+m+'</b></p><p>'+escapeHtml(baziReason)+'</p>'+
    '<p><b>紫微</b>　流年'+e.palace+'叠本命'+annual.name+'（'+annual.earthlyBranch+'），'+stars+'。'+reference+'</p><p>'+escapeHtml(ziReason)+'</p>'+
    '<p>回顾性估分　八字 '+score.bazi+'/5 · 紫微 '+score.zi+'/5</p></div>'+
    lifeEventNotes(e.when,notes)+'</details>';
}

function lifeBirth(p) {
  const timezoneSource = jobsLink('https://www.iana.org/time-zones','历史时区数据库');
  const equationSource = jobsLink('https://gml.noaa.gov/grad/solcalc/solareqns.PDF','NOAA 算式');
  if (p.timePending) return '<details class="life-birth"><summary>出生记录与真太阳时复核</summary><p>'+
    p.year+'-'+p.month+'-'+p.day+'，'+escapeHtml(p.birthNote)+'</p><p>'+
    jobsLink(p.birth,p.birthLabel)+' · '+lifeLink(p.voice)+' · '+timezoneSource+' · '+equationSource+'</p></details>';
  const original = [p.hour,p.minute].map(v=>String(v).padStart(2,'0')).join(':');
  const signs=p.lng<0?'西经':'东经';
  const fmt=n=>(n>0?'+':'')+n;
  return '<details><summary>出生记录与真太阳时复核</summary><p>'+p.name+' · '+[p.year,p.month,p.day].join('-')+' '+original+'，'+p.city+'，'+signs+Math.abs(p.lng).toFixed(4)+'°。'+p.birthNote+'</p>'+
    '<p>历史时区 '+p.zone+'，当地实际 UTC'+fmt(p.offset)+'，其中夏令时 '+p.dst+' 小时。先从钟表时间扣夏令时，再按标准子午线 '+15*(p.offset-p.dst)+'° 计算经度修正 '+fmt(p.lonAdj)+' 分钟，加均时差 '+fmt(p.eq)+' 分钟。</p>'+
    '<p>原站近似式按分钟取整得 <b>'+p.solar+'</b>；NOAA 年角近似交叉计算约 '+p.check+'。出生地采用城市坐标。'+jobsLink(p.birth,p.birthLabel || (p.alt ? '出生时刻 · 查看出处' : '出生资料 · Rodden AA'))+' · '+timezoneSource+' · '+equationSource+'</p></details>';
}

function researchLinks(sourceIds) {
  return sourceIds.map(id => {
    const [label, url] = caseResearchSources[id];
    return jobsLink(url, label);
  }).join(' · ');
}

function eventProgramNote(entry) {
  return '<div class="research-note"><b>' + escapeHtml(entry.heading) + '</b><small>' +
    escapeHtml(entry.depth) + '</small><p>' + escapeHtml(entry.story) + '</p>' + researchLinks(entry.sources) + '</div>';
}

function renderCaseResearch(research) {
  return '<details class="case-research"><summary>查看这个人物的全部对标节目与取材范围</summary><p>' +
    escapeHtml(research.overview) + '</p>' + research.notes.map(eventProgramNote).join('') +
    (research.gap ? '<p>' + escapeHtml(research.gap) + '</p>' : '') +
    (research.method || []).map(m => '<p><b>' + escapeHtml(m.heading) + '</b>　' + escapeHtml(m.text) +
      '</p>' + researchLinks(m.sources)).join('') + '</details>';
}

function episodeScript(key, episodeIndex, events, eventCard) {
  const script = podcastEpisodes[key][episodeIndex];
  const research = caseResearch[key];
  const firstEpisode = episodeIndex === 0;
  const person = lifePeopleByKey.get(key);
  const overviewTitle = person?.living ? '从原局看人生转折' : '从原局读到离世';
  const readingTitle = person?.timePending ? '核到的时间与史料' : firstEpisode ? overviewTitle : '把四个节点放回命盘';
  const reading = '<section class="spoken-reading"><h4>' + readingTitle + '</h4><p>' +
    script.reading.split('\n\n').map(escapeHtml).join('</p><p>') + '</p></section>';
  const episodeNav = events.map(e =>
    '<button class="passage-jump" type="button" data-jump="' + e.when + '"><time>' + escapeHtml(e.date) +
    '</time><span>' + escapeHtml(e.title) + '</span>' + (person?.timePending ? '' : key === 'jobs' ? jobsFitBadge(e) : '<span class="life-fit">匹配度 ' + variantScore(person,e).total + '%</span>') + '</button>'
  ).join('');
  const passages = events.map((e, i) => {
    const notes = research.notes.filter(n => n.dates.includes(e.date));
    const published = (research.publishedReadings || []).filter(n => n.dates.includes(e.date));
    const program = notes.length ? '<div class="event-sources"><h5>对标节目讲到哪一步</h5>' +
      notes.map(eventProgramNote).join('') + '</div>' : '';
    const methods = published.map(n => '<div class="event-method"><h5>补充命理文章如何解这件事</h5><p>' +
      escapeHtml(n.text) + '</p>' + jobsLink(n.url,n.label) + '</div>').join('');
    const simon = key === 'jobs' && i === 0 ? research.method[[2,0,1,2][episodeIndex]] : null;
    const author = simon ? '<div class="event-method"><h5>Simon 老师的紫微课 · 作者简介可核的部分</h5><p>' +
      escapeHtml(simon.text) + '</p>' + researchLinks(simon.sources) + '</div>' : '';
    const evidence = script.references?.[i] ||
      (e.accountSource ? [e.accountSource.title,e.accountSource.url] : null);
    const documentLink = typeof e.source === 'string' ? jobsLink(e.source,'事件史料') : lifeLink(e.source,'事件史料');
    return '<section class="spoken-passage" id="passage-' + e.when + '" tabindex="-1"><h4>' +
      escapeHtml(e.title) + '</h4><button type="button" class="script-date" data-script-date="' + e.when +
      '" aria-pressed="false">' + escapeHtml(e.date) + (person?.timePending ? ' · 查看史料' : ' · 定位左侧命盘') + '</button><div class="passage-text"><p>' +
      script.sections[i].split('\n\n').map(escapeHtml).join('</p><p>') + '</p></div>' +
      '<div class="passage-citations">' + documentLink + (evidence ? ' · '+jobsLink(evidence[1],evidence[0]) : '') +
      '</div>' + (firstEpisode && i === 0 ? reading : '') + program + methods + author + eventCard(e) + '</section>';
  }).join('');
  const matches = events.filter(e=>research.notes.some(n=>n.dates.includes(e.date))).length;
  const coverage = matches ? '本期四个节点中，有 '+matches+' 个可对照已收节目文字。' :
    '本期尚无直接对应的已收节目段落。';
  const attribution = key === 'jobs' ? 'Founders 讲传记与书信，Simon 老师另有紫微课。' :
    matches ? '这些节目用访谈或史料讲经历；所核段落未以八字、紫微推演。' : research.overview;
  return '<div class="episode-index" aria-label="本期事件">'+episodeNav+'</div>' +
    '<p class="episode-coverage">' + escapeHtml(coverage + attribution) + '</p><article class="episode-script">' +
    passages + (firstEpisode ? '' : reading) + '</article>' + renderCaseResearch(research);
}

function bindScriptDates(panel) {
  panel.querySelectorAll('[data-script-date]').forEach(button => {
    button.onclick = () => panel.querySelector('.life-event button[data-date="' + button.dataset.scriptDate + '"]').click();
  });
  panel.querySelectorAll('[data-jump]').forEach(button => {
    button.onclick = () => {
      const passage = panel.querySelector('#passage-' + button.dataset.jump);
      const date = passage.querySelector('[data-date]');
      const key = CURRENT_CHART.lifeKey;
      const person = lifePeopleByKey.get(key);
      const record = (person ? person.events : jobsEvents).find(e=>e.when === date.dataset.date);
      if (person) selectPersonEvent(panel,person,record,false);
      else selectJobsDate(record,false);
      passage.focus({preventScroll:true});
      passage.scrollIntoView({block:'start'});
    };
  });
}

function linkedLifeEpisode(key) {
  const value = new URLSearchParams(location.search).get('episode');
  return location.hash === '#' + key && /^[1-4]$/.test(value) ? Number(value)-1 : 0;
}

function setLifeLocation(key, episode) {
  const url = new URL(location.href);
  url.hash = key;
  if (episode) url.searchParams.set('episode',String(episode+1));
  else url.searchParams.delete('episode');
  history.replaceState(null,'',url);
}

function selectPersonEvent(panel,person,event,scroll) {
  lifeView(person).date = event.when;
  if (!person.timePending) {
    selectJobsDate(event,scroll);
    return;
  }
  panel.querySelectorAll('[data-script-date],[data-date]').forEach(button => {
    const active = (button.dataset.scriptDate || button.dataset.date) === event.when;
    button.setAttribute('aria-pressed',String(active));
    if (active && button.dataset.date) button.closest('details').open = true;
  });
  panel.querySelector('.life-position').textContent = event.date+' · '+event.title;
}

function renderLifePerson(el,chart,p) {
  const view=lifeView(p);
  const episode=p.episodes[view.episode];
  const options=p.alt ? [['solar',p.scenario],['alternative',p.alt.label]] : [['solar','真太阳时 · '+p.solar],['civil','当地出生钟表时']];
  if(p.key==='kurt') options.push(['family','母亲回忆 19:20 · 校正约 18:50']);
  const years = p.living ? p.year + ' 年生' : p.year + '—' + p.events[p.events.length - 1].when.slice(0,4);
  el.innerHTML='<header class="life-head"><small>人物命例 / '+years+'</small><h2>'+p.name+'</h2>'+(p.timePending ? '<p>出生钟点待考 · 史料命例</p>' : '<label>双盘口径　<select class="person-clock">'+options.map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('')+'</select></label>')+'</header>'+
    (p.clockNote ? '<p><b>出生时刻存疑</b>　'+escapeHtml(p.clockNote)+' 匹配度仅评价所选假设下的传统解读。顶部出生栏列示第一种说法，双盘按此处选项计算。</p>' : '')+
    lifeBirth(p)+'<h3>四期选题 · '+p.events.length+' 个独立事件</h3><nav aria-label="选择分期">'+p.episodes.map((ep,i)=>'<button type="button" class="life-date" data-episode="'+i+'" aria-pressed="'+(i===view.episode)+'">第'+'一二三四'[i]+'期</button>').join('')+'</nav>'+
    '<h3>'+p.episodeTitles[view.episode]+'</h3>'+(p.timePending ? '<p class="life-position" role="status"></p>' : '')+
    episodeScript(p.key,view.episode,episode.map(i=>p.events[i]),e=>lifeEventCard(p,e,chart.lifeNotes||{}))+
    (p.timePending ? '' : '<details><summary>匹配度怎么算</summary><p>八字、紫微各 0–5 分。0 无具体对应，1 泛指，2 主题相关，3 有盘上直接对应，4 多项依据指向同类变化，5 可区分方向与时段。合计乘 10 为主观回顾分。年份或月份不详时不推断具体日期。影像只作资料入口，使用权逐件核实。</p></details>')+
    (view.episode===0 && !p.timePending ? renderNatalProfile(p) : '');
  bindScriptDates(el);
  personPicker(el.querySelector('header'));
  const clock=el.querySelector('.person-clock');
  if (clock) {
    clock.value=view.mode;
    clock.onchange=()=>{view.mode=clock.value;applyChart(chart);};
  }
  el.querySelectorAll('[data-episode]').forEach(btn=>btn.onclick=()=>{
    view.episode=Number(btn.dataset.episode);
    setLifeLocation(p.key,view.episode);
    view.date=p.events[p.episodes[view.episode][0]].when;
    renderLifePerson(el,chart,p);
  });
  el.querySelectorAll('button[data-date]').forEach(btn=>btn.onclick=ev=>{
    ev.preventDefault();ev.stopPropagation();
    selectPersonEvent(el,p,p.events.find(e=>e.when===btn.dataset.date),true);
  });
  el.querySelectorAll('[data-note]').forEach(field=>field.oninput=()=>{
    const all=loadCharts(),saved=all.find(c=>c.id===chart.id);
    if (!saved) return;
    saved.lifeNotes={...saved.lifeNotes,[field.dataset.note]:field.value};
    chart.lifeNotes=saved.lifeNotes;
    persistCharts(all);
  });
  if(view.date) selectPersonEvent(el,p,p.events.find(e=>e.when===view.date),false);
}

function openRetiredLifeLink() {
  if (!retiredLifeCases.has(location.hash.slice(1))) return false;
  const url = new URL(location.href);
  url.hash = '';
  url.searchParams.delete('episode');
  history.replaceState(null, '', url);
  return true;
}

// Direct episode-library links also work when the site is already open.
window.addEventListener('hashchange', () => {
  if (openRetiredLifeLink()) {
    renderChartList();
    document.getElementById('chart-list-panel').style.display = 'block';
    return;
  }
  const key = location.hash.slice(1);
  if (key !== 'jobs' && !lifePeopleByKey.has(key)) return;
  const chart = loadCharts().find(c=>c.lifeKey===key);
  if (!chart) return;
  const episode = linkedLifeEpisode(key);
  if (key === 'jobs') {
    jobsEpisode = episode;
    jobsOpen = jobsSelectedDate = jobsEpisodes[episode].dates[0];
  } else {
    const person = lifePeopleByKey.get(key);
    const view = lifeView(person);
    view.episode = episode;
    view.date = person.events[person.episodes[episode][0]].when;
  }
  applyChart(chart);
});
