// Life events with an unknown day keep their published precision. The internal
// representative date is used only to select the year, never to interpret a day.
const lifePeopleByKey = new Map(lifePeople.map(person => [person.key, person]));
const lifeViews = new Map();

function lifeView(person) {
  if (!lifeViews.has(person.key)) lifeViews.set(person.key, {episode:0, date:null, mode:'solar'});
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
    history.replaceState(null,'','#'+select.value);
    applyChart(next);
  };
  label.append(select);
  host.prepend(label);
  const jump = document.createElement('button');
  jump.type = 'button';
  jump.className = 'life-date profile-jump';
  jump.textContent = '看基础命盘分析';
  jump.onclick = () => {
    const panel = document.getElementById('quiz-questions');
    if (!panel.querySelector('.life-profile')) panel.querySelector('[data-episode="0"]').click();
    const profile = panel.querySelector('.life-profile');
    profile.focus({preventScroll:true});
    profile.scrollIntoView({block:'start'});
  };
  host.append(jump);
}

function lifeTime(inputYear,inputMonth,inputDay,hour,minute,city) {
  const person = lifePeople.find(p=>p.city===city && p.year===inputYear && p.month===inputMonth && p.day===inputDay);
  if (!person) return null;
  const mode = lifeView(person).mode;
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
  const zi = alternate ? e.civilZi : e.scores[1];
  return {bazi:e.scores[0],zi,alternate,total:(e.scores[0]+zi)*10};
}

function lifeEventCard(p,e,notes) {
  const date = e.when.split('-').map(Number);
  const lunar = Solar.fromYmdHms(...date,12,0,0).getLunar();
  const gz = lunar.getEightChar();
  const exact = e.date === e.when;
  const period = jobsPeriod(e);
  const dy = period ? CURRENT_DATA.daYunList[period.info.daYunIdx].ganZhi+'运' : '起运前';
  const horoscope = ASTROLABE.horoscope(e.when,0);
  const annual = ASTROLABE.palaces[horoscope.yearly.palaceNames.indexOf(e.palace)];
  const score = variantScore(p,e);
  const m = exact ? ' · '+gz.getMonth()+'月 · '+gz.getDay()+'日' : ' · '+(e.date.length===4?'仅定位到年，以年中为参照':'月内日期未定，仅定位流年');
  const stars = lifeStars(annual);
  const dateCaption=e.date+(e.precision?'（'+e.precision+'）':'');
  const source=lifeLink(e.source,'史料 · '+e.source.title);
  const media=lifeLink(e.media,'影像或档案 · '+e.media.title);
  const selected = lifeView(p).date || p.events[p.episodes[lifeView(p).episode][0]].when;
  const reference = e.palace==='疾厄'&&exact ? ' 本命疾厄宫见'+lifeStars(lifePalace('疾厄'))+'；流月化忌为'+horoscope.monthly.mutagen[3]+'。' : '';
  const ziReason = score.alternate ? e.alternateReading : e.ziwei;
  const baziReason = score.alternate && e.alternateBazi ? e.alternateBazi : e.bazi;
  return '<details class="life-event" data-id="'+e.when+'" '+(selected===e.when?'open':'')+'><summary><button type="button" class="life-date" data-date="'+e.when+'" aria-pressed="false">'+dateCaption+'</button> '+escapeHtml(e.title)+' <span class="life-fit">匹配度 '+score.total+'%</span></summary>'+
    '<p>'+escapeHtml(e.fact)+'</p><p>'+source+'</p><p>'+media+'</p>'+(e.extra?'<p>'+lifeLink(e.extra)+'</p>':'')+
    (e.account?'<p><b>本人或亲历者材料</b>　'+escapeHtml(e.account)+' '+lifeLink(e.accountSource,'核对出处')+'</p>':'')+
    '<div class="readings"><p><b>八字　'+dy+' · '+gz.getYear()+'年'+m+'</b></p><p>'+escapeHtml(baziReason)+'</p>'+
    '<p><b>紫微</b>　流年'+e.palace+'叠本命'+annual.name+'（'+annual.earthlyBranch+'），'+stars+'。'+reference+'</p><p>'+escapeHtml(ziReason)+'</p>'+
    '<p>回顾性估分　八字 '+score.bazi+'/5 · 紫微 '+score.zi+'/5</p></div>'+
    '<label>我的批注（本机自动保存）<textarea data-note="'+e.when+'">'+escapeHtml(notes[e.when]||'')+'</textarea></label></details>';
}

function lifeBirth(p) {
  const original = [p.hour,p.minute].map(v=>String(v).padStart(2,'0')).join(':');
  const signs=p.lng<0?'西经':'东经';
  const fmt=n=>(n>0?'+':'')+n;
  return '<details><summary>出生记录与真太阳时复核</summary><p>'+p.name+' · '+[p.year,p.month,p.day].join('-')+' '+original+'，'+p.city+'，'+signs+Math.abs(p.lng).toFixed(4)+'°。'+p.birthNote+'</p>'+
    '<p>历史时区 '+p.zone+'，当地实际 UTC'+fmt(p.offset)+'，其中夏令时 '+p.dst+' 小时。先从钟表时间扣夏令时，再按标准子午线 '+15*(p.offset-p.dst)+'° 计算经度修正 '+fmt(p.lonAdj)+' 分钟，加均时差 '+fmt(p.eq)+' 分钟。</p>'+
    '<p>原站近似式按分钟取整得 <b>'+p.solar+'</b>；NOAA 年角近似交叉计算约 '+p.check+'。出生地采用城市坐标。'+jobsLink(p.birth,'出生资料 · Rodden AA')+' · '+jobsLink('https://www.iana.org/time-zones','历史时区数据库')+' · '+jobsLink('https://gml.noaa.gov/grad/solcalc/solareqns.PDF','NOAA 算式')+'</p></details>';
}

function researchLinks(sourceIds) {
  return sourceIds.map(id => {
    const [label, url] = caseResearchSources[id];
    return jobsLink(url, label);
  }).join(' · ');
}

function renderCaseResearch(key, events) {
  const research = caseResearch[key];
  function note(entry, matchedEvents) {
    const dates = matchedEvents.map(e => '<button type="button" class="script-date" data-script-date="' +
      escapeHtml(e.when) + '">' + escapeHtml(e.date) + ' · 对照此节点</button>').join(' ');
    return '<div class="research-note"><h4>' + escapeHtml(entry.heading) + '</h4><small>' +
      escapeHtml(entry.depth) + '</small><p>' + escapeHtml(entry.story) + '</p><p class="research-links">' +
      researchLinks(entry.sources) + '</p>' + dates + '</div>';
  }
  const current = [];
  const others = [];
  for (const entry of research.notes) {
    const matched = events.filter(e => entry.dates.includes(e.date));
    if (matched.length) current.push(note(entry, matched));
    else others.push(note(entry, []));
  }
  const uncovered = events.filter(e => !research.notes.some(entry => entry.dates.includes(e.date)));
  const gaps = uncovered.length ? '<p class="research-gap">本期尚无可核对的对标段落：' +
    uncovered.map(e => escapeHtml(e.date + ' ' + e.title)).join('；') + '。</p>' : '';
  const method = research.method ? research.method.map(m => '<h4>' + escapeHtml(m.heading) +
    '</h4><p>' + escapeHtml(m.text) + '</p><p class="research-links">' + researchLinks(m.sources) + '</p>').join('') :
    '<p>' + (research.notes.length ? '已核对的节目文字讲述人物经历，未见作者用八字或紫微解释这些节点。' :
    '现有材料不足以确认这四组作者怎样用八字或紫微解释此人。') + '下方双盘解读由本站撰写。</p>';
  return '<details class="case-research" open><summary>对标节目讲了什么 · 有没有讲命理</summary><p>' +
    escapeHtml(research.overview) + '</p>' + current.join('') + gaps +
    (research.gap ? '<p>' + escapeHtml(research.gap) + '</p>' : '') +
    (others.length ? '<details class="research-more"><summary>这个人物的其他对标段落（' + others.length +
      '）</summary>' + others.join('') + '</details>' : '') +
    '<h3>博主怎样解盘</h3>' + method + '</details>';
}

function episodeScript(key, episodeIndex, events) {
  const script = podcastEpisodes[key][episodeIndex];
  const passages = events.map((event, i) =>
    '<section class="spoken-passage"><button type="button" class="script-date" data-script-date="' +
    event.when + '" aria-label="对照命盘与史料，' + escapeHtml(event.date) + '">' +
    escapeHtml(event.date) + ' · 对照命盘与史料</button><p>' +
    script.sections[i].split('\n\n').map(escapeHtml).join('</p><p>') + '</p>' +
    (script.references?.[i] ? '<small>'+jobsLink(script.references[i][1],script.references[i][0])+'</small>' : '')+
    '</section>'
  ).join('');
  return renderCaseResearch(key, events) + '<details class="episode-script" open><summary>本期口播稿</summary>' +
    passages + '<p class="spoken-reading"><b>本站读盘</b>　' + escapeHtml(script.reading) + '</p></details>';
}

function bindScriptDates(panel) {
  panel.querySelectorAll('[data-script-date]').forEach(button => {
    button.onclick = () => {
      const date = panel.querySelector('.life-event button[data-date="' + button.dataset.scriptDate + '"]');
      date.click();
      date.focus({preventScroll:true});
      date.scrollIntoView({block:'center'});
    };
  });
}

function renderLifePerson(el,chart,p) {
  const view=lifeView(p);
  const episode=p.episodes[view.episode];
  const options=[['solar','真太阳时 · '+p.solar],['civil','当地出生钟表时']];
  if(p.key==='kurt') options.push(['family','母亲回忆 19:20 · 校正约 18:50']);
  el.innerHTML='<header class="life-head"><small>人物命例 / '+p.year+'—'+p.events[p.events.length - 1].when.slice(0,4)+'</small><h2>'+p.name+'</h2><label>双盘口径　<select class="person-clock">'+options.map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('')+'</select></label></header>'+
    lifeBirth(p)+'<h3>四期选题 · '+p.events.length+' 个独立事件</h3><nav aria-label="选择分期">'+p.episodes.map((ep,i)=>'<button type="button" class="life-date" data-episode="'+i+'" aria-pressed="'+(i===view.episode)+'">第'+'一二三四'[i]+'期</button>').join('')+'</nav>'+
    '<h3>'+p.episodeTitles[view.episode]+'</h3>'+(view.episode===0?'<p>'+p.conclusion+'</p>':'')+
    episodeScript(p.key,view.episode,episode.map(i=>p.events[i]))+
    '<details><summary>匹配度怎么算</summary><p>八字、紫微各 0–5 分。0 无具体对应，1 泛指，2 主题相关，3 有盘上直接对应，4 多项依据指向同类变化，5 可区分方向与时段。合计乘 10 为主观回顾分。年份或月份不详时不推断具体日期。影像只作资料入口，使用权逐件核实。</p></details>'+
    episode.map(i=>lifeEventCard(p,p.events[i],chart.lifeNotes||{})).join('')+(view.episode===0?renderNatalProfile(p):'');
  bindScriptDates(el);
  personPicker(el.querySelector('header'));
  const clock=el.querySelector('.person-clock');
  clock.value=view.mode;
  clock.onchange=()=>{view.mode=clock.value;applyChart(chart);};
  el.querySelectorAll('[data-episode]').forEach(btn=>btn.onclick=()=>{
    view.episode=Number(btn.dataset.episode);
    view.date=p.events[p.episodes[view.episode][0]].when;
    renderLifePerson(el,chart,p);
  });
  el.querySelectorAll('button[data-date]').forEach(btn=>btn.onclick=ev=>{
    ev.preventDefault();ev.stopPropagation();
    view.date=btn.dataset.date;
    selectJobsDate(p.events.find(e=>e.when===view.date),true);
  });
  el.querySelectorAll('[data-note]').forEach(field=>field.oninput=()=>{
    const all=loadCharts(),saved=all.find(c=>c.id===chart.id);
    if (!saved) return;
    saved.lifeNotes={...saved.lifeNotes,[field.dataset.note]:field.value};
    chart.lifeNotes=saved.lifeNotes;
    persistCharts(all);
  });
  if(view.date) selectJobsDate(p.events.find(e=>e.when===view.date),false);
}

// Direct episode-library links also work when the site is already open.
window.addEventListener('hashchange', () => {
  const key = location.hash.slice(1);
  if (key !== 'jobs' && !lifePeopleByKey.has(key)) return;
  const chart = loadCharts().find(c=>c.lifeKey===key);
  if (chart) applyChart(chart);
});
