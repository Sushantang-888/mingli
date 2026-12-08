// Birth record uses local civil time. Longitude is east-positive.
const jobsCase = {id:195502241915, lifeKey:'jobs', name:'史蒂夫·乔布斯', gender:1,
  year:1955, month:2, day:24, hour:19, minute:15, city:'旧金山'};
const jobsLongitude = -(122 + 25 / 60);
const jobsUtcOffset = -8; // PST on 1955-02-24; DST began April 24.
let jobsClock = 'solar';
let jobsOpen = '2011-10-05';
let jobsEpisode = linkedLifeEpisode('jobs');
const jobsEpisodes = [
  {title:'总论 · 从离世回看，哪一段最不利？', dates:['2011-10-05','2004-08-01','2009-09-09','2011-08-24'], intro:'先看离世当天，再拿两次不同的结果来比：换肝后重新上台，同年八月尚能安排交班。初步判断是，壬申运的寅申冲提供长期背景；健康退至低点的那段，还要看短期刑冲是否集中、流月化忌是否同时落到本命疾厄宫。'},
  {title:'青年 · 被收养的孩子，后来怎样做父亲？', dates:['1972-10-15','1976-04-01','1978-05-17','2005-06-12'], intro:'养父母攒钱供他上大学，他一个学期就退学，和伙伴办起苹果。等自己的女儿出生，他却曾否认这段父女关系。学业、创业和当父亲，接连考验他怎样承担承诺。'},
  {title:'中年 · 被迫离场的人，凭什么回来？', dates:['1985-09-17','1991-03-18','1995-11-22','1996-12-20'], intro:'先看他失去苹果后把钱和时间投到了哪里。《玩具总动员》让一笔长期投资有了结果；另一家公司的软件技术，才是苹果请他回来的直接契机。'},
  {title:'晚年 · 事业登顶之后，身体给他多少时间？', dates:['2007-01-09','2009-09-09','2011-08-24','2011-10-05'], intro:'2004 年接受胰腺肿瘤手术后，他仍亲自推出了第一代 iPhone。沿着发布、换肝后复工、最终离世的顺序讲，这一次关注疾病怎样改变他还能做什么。'}
];
jobsOpen = jobsEpisodes[jobsEpisode].dates[0];

function seedJobsCase() {
  const records = loadCharts();
  if (!records.some(c => c.lifeKey === 'jobs')) {
    const entry = {...jobsCase};
    while (records.some(c => c.id === entry.id)) entry.id++;
    persistCharts(records.concat(entry));
  }
}
function jobsBirthInput(year, month, day, hour, minute, city) {
  const overseas = lifeTime(year,month,day,hour,minute,city);
  if (overseas) return overseas;
  if (city !== jobsCase.city || year !== 1955 || month !== 2 || day !== 24) return null;
  const correction = (jobsLongitude - jobsUtcOffset * 15) * 4 + equationOfTime(year, month, day);
  const delta = jobsClock === 'solar' ? Math.round(correction) : 0;
  const date = new Date(Date.UTC(year, month-1, day, hour, minute+delta));
  return {year:date.getUTCFullYear(), month:date.getUTCMonth()+1, day:date.getUTCDate(),
    hour:date.getUTCHours(), minute:date.getUTCMinutes()};
}
function jobsLink(url,label) {
  return '<a href="'+escapeHtml(url)+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(label)+'</a>';
}
let jobsSelectedDate = jobsOpen;

function jobsPeriod(e) {
  const [year, month, day] = e.when.split('-').map(Number);
  const lunar = Solar.fromYmdHms(year, month, day, 12, 0, 0).getLunar();
  const yearGz = lunar.getYearInGanZhiExact();
  // January and early February may belong to the preceding Li Chun year.
  for (const candidate of [year, year - 1]) {
    const info = getYunInfo(candidate, CURRENT_DATA);
    if (!info || info.liuNianIdx < 0) continue;
    const nian = CURRENT_DATA.daYunList[info.daYunIdx].liuNianList[info.liuNianIdx];
    if (nian.ganZhi !== yearGz) continue;
    const hasDate = e.date === e.when;
    const monthIndex = hasDate ? nian.liuYueList.findIndex(m => m.ganZhi === lunar.getMonthInGanZhiExact()) : -1;
    return {info, monthIndex, hasDate};
  }
  return null;
}

function selectJobsDate(e, scroll) {
  const period = jobsPeriod(e);
  if (!period) return;
  if (CURRENT_CHART?.lifeKey === 'jobs') {jobsSelectedDate=e.when; jobsOpen=e.when;}
  CURRENT_DATA.curDaYunIdx = period.info.daYunIdx;
  CURRENT_DATA.curLiuNianIdx = period.info.liuNianIdx;
  CURRENT_DATA.curLiuYueIdx = period.monthIndex;
  closeYunDropdown();
  switchBaziView('liunian');
  HOROSCOPE = ASTROLABE.horoscope(e.when, 0);
  switchDim(period.hasDate ? 'monthly' : 'yearly');
  document.querySelectorAll('.life-date[data-date]').forEach(btn => {
    const selected = btn.dataset.date === e.when;
    btn.setAttribute('aria-pressed', String(selected));
    if (selected) btn.closest('details').open = true;
  });
  document.querySelectorAll('[data-script-date]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.scriptDate === e.when)));
  const board = document.querySelector('.life-layout .board-slot');
  let status = board.querySelector('.life-position');
  if (!status) {
    status = document.createElement('p');
    status.className = 'life-position';
    status.setAttribute('role','status');
    board.insertBefore(status,document.getElementById('bazi-board'));
  }
  status.textContent = e.date + ' · ' + e.title + (period.hasDate ? '' : '（仅定位流年）');
  if (scroll && matchMedia('(max-width:920px)').matches) board.scrollIntoView({block:'start'});
}

function jobsBaziFit(f) {
  return jobsClock === 'civil' ? (f.civilBazi ?? f.bazi) : f.bazi;
}
function jobsFitBadge(e) {
  const f = jobsFit[e.when];
  return '<span class="life-fit">匹配度 '+((jobsBaziFit(f)+f[jobsClock])*10)+'%</span>';
}
function jobsFitReason(e) {
  const f = jobsFit[e.when];
  return '<p><b>匹配度依据</b>　八字 '+jobsBaziFit(f)+'/5。'+(jobsClock === 'civil' && f.civilBaziReason || f.reason)+' 紫微 '+f[jobsClock]+'/5。'+f[jobsClock+'Reason']+'</p>';
}
function jobsDatedLuck(when) {
  const birth = jobsBirthInput(1955,2,24,19,15,jobsCase.city);
  const solar = Solar.fromYmdHms(birth.year,birth.month,birth.day,birth.hour,birth.minute,0);
  const first = solar.getLunar().getEightChar().getYun(1).getStartSolar();
  const transition = first.nextYear(50).toYmd();
  return (when < transition ? '仍在癸酉运' : '已入壬申运') + '，按当前盘约 '+transition+' 交运，左盘按年份列运';
}

function jobsReading(e) {
  const [y,m,d] = e.when.split('-').map(Number);
  const lunar = Solar.fromYmdHms(y,m,d,12,0,0).getLunar();
  const yearGz = lunar.getYearInGanZhiExact();
  const dayGan = CURRENT_DATA.pillars.day.gan;
  const relation = LunarUtil.SHI_SHEN[dayGan + yearGz[0]];
  const luck = jobsPeriod(e)?.info;
  const period = luck ? luck.label.split('运')[0]+'运' : '起运前';
  const datedLuck = yearGz === '辛卯' ? jobsDatedLuck(e.when) : '';
  const heading = datedLuck ? '<b>按日交运</b>　'+datedLuck+'。<br>' : '';
  const h = ASTROLABE.horoscope(e.when);
  const idx = h.yearly.palaceNames.indexOf(e.palace);
  const p = ASTROLABE.palaces[idx];
  const stars = p.majorStars.map(s=>s.name).join('、') || '无主星';
  const branch = yearGz[1], pillars = CURRENT_DATA.pillars;
  const clashes = {子:'午',午:'子',丑:'未',未:'丑',寅:'申',申:'寅',卯:'酉',酉:'卯',辰:'戌',戌:'辰',巳:'亥',亥:'巳'};
  const labels = {year:'年',month:'月',day:'日',time:'时'};
  const contacts = Object.entries(pillars).flatMap(([key,v]) => {
    if (clashes[branch] === v.zhi) return ['流年'+branch+'冲原局'+labels[key]+'支'+v.zhi];
    if (branch === v.zhi) return ['流年'+branch+'与原局'+labels[key]+'支同支'];
    return [];
  });
  const extra = contacts.length ? contacts.join('，')+'。' : '';
  return heading+'<b>八字</b>　'+(datedLuck?'年表列':'')+period+' · '+yearGz+'年。丙日遇'+yearGz[0]+'为'+relation+'。'+extra+'<br>'+escapeHtml(e.baziReading)+
    '<br><b>紫微</b>　流年'+e.palace+'宫落本命'+p.name.replace(/宫$/,'')+'宫（'+p.earthlyBranch+'），主星为'+stars+'；本年化权星为'+h.yearly.mutagen[1]+'。'+
    '<br><b>对读</b>　'+e.reading;
}
function jobsProfile() {
  const solar = jobsClock === 'solar';
  const isaacson = 'https://archive.computerhistory.org/resources/access/text/2014/02/102746848-05-01-acc.pdf#page=9';
  const lisa = 'https://www.vanityfair.com/news/2018/08/lisa-brennan-jobs-small-fry-steve-jobs-daughter';
  const topics = [
    ['格局', '有印生身，食神透出',
      '丙火生于寅月，寅中甲木为偏印，也藏丙火，日主有生有根。年干乙正印、月干戊食神都明透。按月令本气可从印格起读；按寅中藏干透出取格，又可取戊食神。两种取法共同提示的是：学到的东西，要经自己的表达才有出口。',
      solar ? '酉中辛为正财，戊土生辛金，可讨论“食神生财”的路径；时干丁劫财也透，成果如何在伙伴间分配，同样值得问。命、财、官三方见廉贞天相、紫微天府、武曲，组织资源与把想法做成东西是同一个问题的两面。' : '时干改为戊，年月时中有两戊透出；辛财藏于戌。食神的表达更显，财的线索更隐。紫微身宫移入财帛，紫微化科同破军，读法也转向在资源重组中确立自己的位置。',
      '他旁听书法时没有职业计划，十年后却把字体间距带进 Macintosh。这个例子能对上“学习—表达—产品”这条线；它无法判定该取哪一格，更不足以据此推算财富规模。',jobsSources.speech,'本人演讲 · 第一段'],
    ['性格','审美标准很硬，也愿意推翻旧办法',
      solar ? '命宫午坐廉贞、天相，传统上侧重取舍标准与秩序；身宫在迁移、坐破军，可读成换了环境便敢于拆旧重做。' : '命宫巳坐廉贞、贪狼，重心转向审美吸引力和尝试新体验；身宫转入财帛，不能再沿用“身在迁移”的判断。',
      '从八字看，印与食神同见，可讨论他既愿意吸收别处的好东西，又坚持用自己的方式呈现。这个组合本身判不出待人是否温和。',
      '他带传记作者去看小时候与养父做的围栏，连无人看见的背面也要做好。同一场访谈里，作者也谈到他的急躁如何磨损团队关系。“讲究”有证据，“因此擅长照顾他人感受”就对不上。',isaacson,'艾萨克森访谈 · 围栏与工作脾气'],
    ['父母','养父的手艺，为什么留在他后来的产品里',
      solar ? '父母宫天梁化权，可读为长辈的教导留下持久影响；子女宫太阴化忌，传统上会追问照料、情感回应中的欠缺。' : '父母宫换为巨门，子女宫无主星，太阴化忌移到兄弟宫。酉盘关于亲子照料的那条证据在这张盘上消失。',
      '八字年柱乙未透正印，传统上可把养育与支持列为观察题。单凭这个字无法识别收养，更不能把养父与生父替换成某个十神。',
      '养父教他做工；女儿丽莎却在回忆录里写到，父亲早年否认亲子关系，后来两人才逐渐靠近。同一人可以深受父爱，也可以让自己的孩子长期感到被拒绝。后半段应以女儿的证言来读。',lisa,'丽莎《小人物》节选'],
    ['事业','最值得检验的是失去控制权以后，他怎样重新组织人和技术',
      solar ? '官禄宫武曲，财帛宫紫微化科、天府，身宫破军在迁移。传统读法把执行、资源调度与换环境重建连起来。' : '官禄宫武曲与七杀同坐，身宫落财帛、同破军。对事业的侧重点变为承担决断和资本风险。',
      '月干戊食神把注意力引向作品和产品。若只凭“食神主创造”便认定创业会成功，NeXT 的经历就是反例。',
      '他在苹果失去管理权后做 NeXT，又投入皮克斯。NeXT 硬件没有复制 Macintosh 的商业成绩，软件却成了苹果收购它的重要原因。原局可以提出“会怎样重建”，产品成败还要看团队、市场和时间。',jobsSources.book,'乔布斯档案 · NeXT、皮克斯与回归'],
    ['婚姻','有建立伴侣关系的线索，婚姻质量只能谨慎对读',
      solar ? '男命传统以财星观察伴侣。丙日坐辰，日支为夫妻宫，时支酉藏辛正财，辰酉六合。可读为伴侣与后半生生活安排联系紧密；六合本身不能保证相处顺遂。紫微夫妻宫贪狼，给出的观察题是吸引与选择。' : '日支辰与时支戌相冲，辛正财藏戌，紫微夫妻宫改坐天府。可从家庭安排中的拉扯与维持稳定两方面观察。辰戌冲不能直接断离婚。',
      '检验重点是有没有关于相识、选择和长期相处的证言；他与长女的关系属于亲子史，不能拿来替代他与妻子的婚姻史。',
      '他曾回忆自己改变当晚的商务安排去邀请劳伦娜吃饭；两人于 1991 年结婚，此后相伴至他去世。两种时盘口径都能解释其中一部分，婚姻持续的年数分辨不了“合”与“冲”，也证明不了他们私下是否和睦。',jobsSources.book,'乔布斯档案 · 1991 年里德演讲及劳伦娜序言']
  ];
  const reed = 'https://www.reed.edu/reed-magazine/in-memoriam/obituaries/december2011/steve-jobs-1976.html';
  const eulogy = 'https://speakola.com/eulogy/for-steve-jobs-by-mona-simpson-2011';
  topics.push(
    ['喜用','春丙有根，最需要分清的是木火之力能走到哪里',
      '寅月木旺，丙得长生，乙印透年。按扶抑先看戊食神泄火、再看金财承接作品；早春若独以调候论，余寒又使木火有温养的一面。两种取法所解的问题不同，不能把木火永远判吉或判凶。',
      solar ? '酉中辛金有根，辰酉合，食神生财这条线较清楚。时干丁劫财同透，又把合伙、谁能作主带入这条线。' : '时柱戊戌，食神又透，辛金却藏在戌里，辰戌相冲。作品能否转成回报，在这一盘中少了一处明根，多了一层岗位安排的拉扯。',
      '推出 Macintosh 并没有保住他在苹果的管理权；后来 NeXT 的软件又成为他重返苹果的条件。同样有作品，收益与决策权却分属不同的人和时间。',jobsSources.book,'乔布斯档案 · 创业及回归'],
    ['手足','成年后认识的妹妹，不能按童年同住来读',
      '丙日论手足看丙丁同类，寅中藏丙、未中藏丁。八字可以提出同辈联系何时进入生活，却区分不出亲生、收养及共同长大这几种关系。',
      solar ? '兄弟宫巨门，若取言语沟通这一义，要问两人实际怎样相识、怎样说起彼此。' : '兄弟宫变为太阴化忌，不能因为见忌就改写兄妹关系，或断言妹妹给他带来不利。',
      '亲妹妹莫娜·辛普森在悼词中写到，两人直到成年才见面，此后成为彼此生活中的重要亲人。长大后相认的经历，要以她的叙述为准。',eulogy,'妹妹莫娜的悼词'],
    ['子女','女儿所记得的父亲，有一段和他的公众形象相距很远',
      '丙火男命传统参水官杀，辰中藏癸。父职的观察重点应是有没有承担照顾，而非从藏干个数计算孩子人数。原局的时柱一换，紫微亲子读法也要跟着换。',
      solar ? '子女宫太阴化忌，传统上会问照料、回应是否落空。这与丽莎早年的记忆有对应，但不能把她的经验推广给所有孩子。' : '子女宫无主星，借对宫田宅天同、天梁化权。着眼点改为家庭生活的安排，酉时盘的太阴化忌已经移位。',
      '里德学院讣告列出四名子女。丽莎的回忆录能核对他早年否认亲子关系及后来往来，却只能代表一位女儿的经验。',lisa,'丽莎《小人物》节选'],
    ['学业','退掉的是学籍，留下来学的是书法',
      '寅中甲偏印、年干乙正印给出学习的根，月干戊食神给出将所学做成作品的路。若只从印旺断高学历，他退学这个事实就足以推翻结论。',
      '看命财官三方时，真正要追踪的是课堂里学到的东西后来在哪里用上。两种时盘都有武曲在官禄，但关于字体的具体联系，是乔布斯自己多年后才指出来的。',
      '他从里德学院退学后，仍旁听书法，学到字母间距与不同字体的美感。做 Macintosh 时这门课派上用场。这是学习、学历、职业成果可以清楚拆开的一个例子。',reed,'里德学院 · 旁听经历'],
    ['健康','换肝后还能回来，同一大运不能只用离世解释',
      '壬申运的申冲月令寅，是跨多年的背景。2009 换肝后返场、2011 年八月交班、十月离世，是三种不同结果。退一步比较这些时段，比只在最后一天寻找刑冲更有区分力。',
      solar ? '离世流月丁酉与时柱丁酉伏吟，岁卯又冲酉。两时盘的流月天机化忌均落本命疾厄宫；时柱伏吟这一条仅在酉盘成立。' : '改取戌时，岁月卯酉冲仍在，丁酉流月与本命时柱伏吟的证据消失。紫微流月天机化忌入本命疾厄这一点仍在。',
      '他在 2009 年九月公开感谢器官捐献者，讲话发生在手术以后。2011 年八月他仍可安排交班；十月离世是另一种身体状态。台上致谢的日子不能代替手术日期。',jobsEvents.find(e=>e.when==='2009-09-09').media,'2009 年返场致谢影像']
  );
  const order = ['格局','喜用','性格','父母','手足','子女','学业','事业','婚姻','健康'];
  topics.sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]));
  return '<section class="life-profile" tabindex="-1"><h3>基础命盘分析 · '+(solar?'真太阳时酉盘':'钟表时戌盘')+'</h3>'+natalOverview()+
    topics.map(([topic,title,first,second,evidence,url,label],i)=>'<details '+(i===0?'open':'')+'><summary>'+topic+' · '+title+'</summary><p><b>本命紫微</b>　'+natalPalaceLine(topic)+'。</p><p>'+first+'</p><p>'+second+'</p><div class="readings"><b>生平对照</b><p>'+evidence+'</p><p>'+jobsLink(url,label)+(topic==='子女'?' · '+jobsLink(reed,'里德学院讣告 · 家人名单'):'')+'</p></div></details>').join('')+'</section>';
}

function renderJobsCase(el) {
  document.getElementById('quiz-layout').classList.remove('is-quiz');
  const episode = jobsEpisodes[jobsEpisode];
  const events = episode.dates.map(date => jobsEvents.find(e => e.when === date));
  const selectedStoryCount = new Set(jobsEpisodes.flatMap(item => item.dates)).size;
  const record = CURRENT_CHART;
  const notes = record.lifeNotes || {};
  const links = jobsLink(jobsSources.birth,'出生证出处与城市坐标')+' · '+
    jobsLink('https://fraser.stlouisfed.org/files/docs/historical/frbdal/circulars/frbdallas_circ_19550422a.pdf','1955 年夏令时公告')+' · '+
    jobsLink('https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF','NOAA 复算公式');
  const eventCard = e => '<details class="life-event" data-id="'+e.when+'" '+(e.when===jobsOpen?'open':'')+'><summary><button type="button" class="life-date" data-date="'+e.when+'" aria-label="定位命盘到'+e.date+'" aria-pressed="false">'+e.date+'</button> 本站双盘对读与批注 '+jobsFitBadge(e)+'</summary><p>'+e.fact+'</p><p>'+jobsLink(e.source,'史料')+' · '+jobsLink(e.media,e.caption)+'</p>'+
    '<p><b>当事人叙述</b>　'+e.voice+' '+jobsLink(e.account,'出处')+'</p><div class="readings"><p>'+jobsReading(e)+'</p>'+jobsFitReason(e)+'</div>'+
    '<label>我的批注（本机自动保存）<textarea data-note="'+e.when+'">'+escapeHtml(notes[e.when]||'')+'</textarea></label></details>';
  el.innerHTML = '<header class="life-head"><small>人物命例 / 1955—2011</small><h2>史蒂夫·乔布斯</h2><p>从退学旁听书法，到离开苹果，再以另一家公司的创办人身份回来。</p>'+
    '<label>双盘口径　<select id="life-clock"><option value="solar">真太阳时 · 酉时</option><option value="civil">出生钟表时 · 戌时</option></select></label></header>'+
    '<details><summary>出生记录与真太阳时复核</summary><p>1955-02-24 19:15，旧金山。Astro-Databank 引用州出生证，AA。用条目城市经度西经 122°25′，未取得产房坐标。</p>'+
    '<p>当天为 PST（UTC−8），未实行夏令时。对应 UTC 为 2 月 25 日 03:15。当地标准子午线西经 120°，经度修正 −9 分 40 秒，地方平太阳时 19:05:20。</p>'+
    '<p>原站均时差近似 −13 分 51 秒，得 18:51:29；NOAA 独立近似得 18:51:44。两式均落酉时，距 19:00 约 8 分半。若原始钟表记录偏晚或偏早，应重新计算。</p>'+
    '<p>默认两盘同用真太阳时。四柱为乙未、戊寅、丙辰、丁酉；切回钟表时，时柱变为戊戌，紫微亦按戌时重排。</p><p>'+links+'</p></details>'+
    '<h3>四期选题 · '+selectedStoryCount+' 个独立事件</h3><nav aria-label="选择分期">'+jobsEpisodes.map((item,i)=>'<button type="button" class="life-date" data-episode="'+i+'" aria-pressed="'+(i===jobsEpisode)+'">第'+['一','二','三','四'][i]+'期</button>').join('')+'</nav><h3>'+episode.title+'</h3>'+
    episodeScript('jobs',jobsEpisode,events,eventCard)+
    '<details><summary>匹配度怎么算</summary><p>已知史实后的主观估分。八字、紫微各占一半，各按 0–5 分：0 无区分力，1 仅泛指，2 主题相关，3 有具体对应，4 多项依据指向同一变化，5 还可区分方向和时段。两项相加乘 10 得到百分比。分数只评价当前时盘解释该节点的程度。</p></details><p>影像链接供查阅；剪入节目须核对各来源的授权。盘面读法为传统命理的回顾性解释。</p>';
  el.querySelectorAll('[data-episode]').forEach(btn => btn.onclick = () => {
    jobsEpisode = Number(btn.dataset.episode);
    setLifeLocation('jobs',jobsEpisode);
    jobsSelectedDate = jobsEpisodes[jobsEpisode].dates[0];
    jobsOpen = jobsSelectedDate;
    renderJobsCase(el);
    el.querySelector('[data-episode="'+jobsEpisode+'"]').focus({preventScroll:true});
  });
  el.querySelectorAll('[data-date]').forEach(btn => btn.onclick = event => {
    event.preventDefault();
    event.stopPropagation();
    selectJobsDate(jobsEvents.find(e => e.when === btn.dataset.date), true);
  });
  if (jobsSelectedDate) selectJobsDate(jobsEvents.find(e => e.when === jobsSelectedDate), false);
  if (jobsEpisode===0) el.insertAdjacentHTML('beforeend', jobsProfile());
  const selectedDates = new Set(jobsEpisodes.flatMap(item => item.dates));
  const backgroundEvents = jobsBackground.concat(jobsEvents.filter(e => !selectedDates.has(e.when)));
  const background = document.createElement('details');
  background.innerHTML = '<summary>背景资料 · 已移出主线的事件</summary>' + backgroundEvents.map(e =>
    '<p><b>'+e.date+'　'+e.title+'</b> '+jobsFitBadge(e)+'<br>'+e.fact+' '+jobsLink(e.source,'史料')+' · '+jobsLink(e.media,e.caption)+'</p>'+jobsFitReason(e)+
    (notes[e.when] ? '<p>我的批注　'+escapeHtml(notes[e.when])+'</p>' : '')
  ).join('');
  el.appendChild(background);
  bindScriptDates(el);
  personPicker(el.querySelector('header'));
  const picker=el.querySelector('#life-clock');
  picker.value=jobsClock;
  picker.onchange=()=>{jobsClock=picker.value;applyChart(record);};
  el.querySelectorAll('.life-event').forEach(box=>box.ontoggle=()=>{if(box.open)jobsOpen=box.dataset.id;});
  el.querySelectorAll('[data-note]').forEach(field=>field.oninput=()=>{
    const records=loadCharts(), saved=records.find(c=>c.id===record.id);
    if(!saved)return;
    saved.lifeNotes={...saved.lifeNotes,[field.dataset.note]:field.value};
    record.lifeNotes=saved.lifeNotes;
    persistCharts(records);
  });
}
