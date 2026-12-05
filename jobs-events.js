const jobsSources = {
  "book": "https://book.stevejobsarchive.com/",
  "speech": "https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says",
  "film": "https://www.youtube.com/watch?v=UF8uR6Z6KLc",
  "birth": "https://www.astro.com/astro-databank/Jobs,_Steve"
};
const jobsEvents = [
  {
    "date": "1972 秋",
    "when": "1972-10-15",
    "baziReading": "壬水克丙火，称七杀。若把它读成求学压力，就要问压力究竟来自哪里。他自己提到的是学费昂贵、又看不清读学位的用处；退学后仍去旁听，说明他放下的是学位要求，学习兴趣还在。",
    "title": "养父母为他攒了大学学费，他读了一学期就退学",
    "fact": "他在里德学院读了一学期后退学，却留下旁听书法等课。他在斯坦福演讲里回忆，养父母把积蓄花在学费上，而自己当时连想做什么都说不清。日期标记的是入学学期。",
    "voice": "2005 年回顾时，他把这个决定与养父母负担的学费联系起来；字体设计的价值，是做 Macintosh 时才看清的。",
    "palace": "福德",
    "reading": "传统上可从福德宫看兴趣取舍；放弃学籍和继续学习应分别讨论。",
    "source": "https://www.reed.edu/about/steve-jobs.html",
    "media": "https://www.youtube.com/watch?v=UF8uR6Z6KLc",
    "caption": "本人回顾录像 · 第一段",
    "account": "https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says"
  },
  {
    "date": "1976-04-01",
    "when": "1976-04-01",
    "baziReading": "流年丙辰与日柱丙辰相同。两个丙在十神里称比肩，可借来谈平辈怎样一起做事。合伙协议能查到三位创办人；沃兹做出电脑、乔布斯找销路，这种具体分工得从创业史里找。",
    "title": "与伙伴创办苹果",
    "fact": "与沃兹尼亚克、罗纳德·韦恩签订合伙协议，将爱好者制作的电脑带向市场。",
    "voice": "乔布斯口述中，沃兹负责设计，两人从为同好制作电路板开始。",
    "palace": "仆役",
    "reading": "这里考察合伙关系。个人能动性要与沃兹的工程贡献并读。",
    "source": "https://computerhistory.org/apple-timeline/",
    "media": "https://commons.wikimedia.org/wiki/File%3AApple-1%2C_Apple%2C_US%2C_1976.jpg",
    "caption": "Apple I 实物照片",
    "account": "https://book.stevejobsarchive.com/"
  },
  {
    "date": "1978-05-17",
    "when": "1978-05-17",
    "baziReading": "戊与原局月干的戊相同，都是丙火所生的食神。这个重复本身看不出长女出生，更解释不了他后来为什么否认亲子关系。关于父女如何相处，女儿的回忆比这个流年字有更多可说的。",
    "title": "女儿丽莎出生，他却曾否认自己是父亲",
    "fact": "丽莎在回忆录《小人物》中记录了父亲早年的否认，以及两人后来怎样靠近。多年里，她还有一个很小却一直想问的问题：苹果那台叫 Lisa 的电脑，名字和她有没有关系？此处定位出生日期，否认与后来谈及命名是后续经历。",
    "voice": "女儿在《小人物》中回忆自己如何理解父亲的否认。此处采用女儿的视角。",
    "palace": "子女",
    "reading": "读子女宫时区分出生与多年后的相认，不能用一个年份概括整段关系。",
    "source": "https://www.vanityfair.com/news/2018/08/lisa-brennan-jobs-small-fry-steve-jobs-daughter",
    "media": "https://www.theguardian.com/global/2018/sep/01/daughter-steve-jobs-denied-lisa-brennan-jobs",
    "caption": "女儿访谈与照片",
    "account": "https://www.vanityfair.com/news/2018/08/lisa-brennan-jobs-small-fry-steve-jobs-daughter"
  },
  {
    "when": "1980-12-12",
    "date": "1980-12-12",
    "title": "25 岁的亿万富翁，五年后却会失去自己的公司",
    "fact": "苹果上市时乔布斯 25 岁。他后来回忆，自己 25 岁时身家已超过一亿美元。这里的身家包括持股价值；上市与随后失去管理权相隔约五年。",
    "voice": "他在 1995 年采访里说，钱让他可以投资短期内看不到回报的想法，而他当时更在意一起做事的人和产品。",
    "source": "https://www.computerhistory.org/tdih/december/12/",
    "account": "https://allaboutstevejobs.com/videos/misc/triumph_of_the_nerds_interview_1995",
    "media": "https://allaboutstevejobs.com/videos/misc/triumph_of_the_nerds_interview_1995",
    "caption": "本人录像访谈 · 搜寻 a hundred million",
    "palace": "财帛",
    "reading": "此处有可查的股份与身家变化，再问财帛宫如何读。",
    "baziReading": "庚金对丙日为偏财；庚又在流年地支申中有根。这个年份确实出现了能指认的财产变化：公司上市，股份有了公开价格。至于财富的具体数额，取自乔布斯本人的回忆。"
  },
  {
    "date": "1985-09-17",
    "when": "1985-09-17",
    "baziReading": "乙为正印，但仅凭“印”很难读出离职。更值得对看的是丑与原局未相冲：若把冲读作原有安排发生变动，能对上的只是他与苹果的关系改变。管理权在春季已失，九月才递辞呈，两件事不能合断为一天。",
    "title": "30 岁，离开自己一手创办的苹果",
    "fact": "春季的管理权冲突延续到秋天。9 月的辞呈才是这张卡所取的事件。",
    "voice": "2005 年回忆中，他说当时一度想离开硅谷；仍然喜欢做产品，让他愿意重新开始。",
    "palace": "官禄",
    "reading": "同看职位与决策权。失去管理权、递交辞呈、重新创业有不同日期。",
    "source": "https://maryacfallon.com/wp-content/uploads/2020/07/Jobs-Submits-His-Resignation-as-Apple-Chairman.pdf#page=3",
    "media": "https://maryacfallon.com/wp-content/uploads/2020/07/Jobs-Submits-His-Resignation-as-Apple-Chairman.pdf#page=3",
    "caption": "同期报纸扫描",
    "account": "https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says"
  },
  {
    "date": "1991-03-18",
    "when": "1991-03-18",
    "baziReading": "丙日男命传统上以财星看伴侣，辛为正财，流年辛又与日干丙有丙辛合。这是本例谈婚礼最直接的一条取象。婚礼日期可以核对，不能用这一合断定两人私下如何相处。",
    "title": "与劳伦娜在优胜美地结婚",
    "fact": "在优胜美地的阿瓦尼酒店举行婚礼。这是离开苹果、经营 NeXT 和皮克斯期间的家庭转折。",
    "voice": "他在 1991 年里德学院演讲中回忆：本来安排了商务晚餐，却回头邀请刚认识的劳伦娜吃饭。婚礼发生在一年半后。",
    "palace": "夫妻",
    "reading": "婚礼是可确定的仪式日期。相识与决定共度一生发生在更早的时候。",
    "source": "https://book.stevejobsarchive.com/",
    "media": "https://book.stevejobsarchive.com/",
    "caption": "家庭档案图文 · 查找 Laurene",
    "account": "https://book.stevejobsarchive.com/"
  },
  {
    "date": "1995-11-22",
    "when": "1995-11-22",
    "baziReading": "乙为正印；亥与原局月支寅有六合。可以拿“合”来讨论长期合作终于交付作品，但影片上映、票房和随后上市是三件事。只知道寅亥合，推不出电影的收入。",
    "title": "离开苹果十年后，他投资的团队拍出了《玩具总动员》",
    "fact": "离开苹果后，乔布斯买下卢卡斯影业旗下的电脑图形团队，持续投入资金。近十年后，《玩具总动员》成为首部在影院上映的全电脑动画长片。影片由约翰·拉塞特执导，乔布斯承担的是经营和投资风险。",
    "voice": "乔布斯给皮克斯员工的邮件里把票房进展分享给团队。可在档案书中查找 To $175M and beyond。",
    "palace": "财帛",
    "reading": "电影上映是作品交付，上市是资本事件；本卡取上映日。",
    "source": "https://thewaltdisneycompany.com/news/toy-story-pixar-history/",
    "media": "https://www.pixar.com/our-story",
    "caption": "皮克斯官方影片图史 · 1995",
    "account": "https://book.stevejobsarchive.com/"
  },
  {
    "date": "1996-12-20",
    "when": "1996-12-20",
    "baziReading": "丙与日干同为比肩。若把比肩一律讲成竞争，这次就说不通：苹果买下的是 NeXT，乔布斯先以顾问身份回归。这里能核实的是他重新进入原来的公司，当天并未重任 CEO。",
    "title": "离开十一年，苹果收购他另创的公司，请他回来",
    "fact": "他离开苹果后办了一家新公司 NeXT。它的电脑生意没能复制苹果的成功，软件技术却被苹果看中。苹果宣布收购时，他以顾问身份回归，次年才接掌公司。",
    "voice": "他当天写信给皮克斯员工，专门说明交易对自己在皮克斯的职责意味着什么。",
    "palace": "迁移",
    "reading": "从迁移宫观察角色转换，特别留意回归与掌权相隔数月。",
    "source": "https://book.stevejobsarchive.com/",
    "media": "https://book.stevejobsarchive.com/",
    "caption": "乔布斯档案 · 回归照片及员工信",
    "account": "https://book.stevejobsarchive.com/"
  },
  {
    "date": "2004-08-01",
    "when": "2004-08-01",
    "baziReading": "流年申与原局月支寅相冲。当天能够核实的是他在手术后给员工发信；把寅申冲直接对应到胰腺、手术日或预后，都超出了这条盘面信息。",
    "title": "手术后向员工说明病情",
    "fact": "邮件告诉员工自己已接受胰腺肿瘤手术。本卡取公开告知日。",
    "voice": "次年的斯坦福演讲里，他说诊断使死亡第一次从抽象概念变成眼前的事。",
    "palace": "疾厄",
    "reading": "将疾厄宫作为当事人如何面对身体限制的研究题；病型、手术和预后以医疗史料为据。",
    "source": "https://www.macrumors.com/2004/08/01/jobs-undergoes-cancer-surgery/",
    "media": "https://www.youtube.com/watch?v=UF8uR6Z6KLc",
    "caption": "本人翌年回顾 · 第三段",
    "account": "https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says"
  },
  {
    "date": "2005-06-12",
    "when": "2005-06-12",
    "baziReading": "乙木生丙火，为正印。对照演讲的第一段，真正贴近“印”的是他怎样学会看字体：退学后旁听书法，后来把字体间距带进 Macintosh。这个学习过程发生在早年，2005 年是他公开重新讲述它的年份。",
    "title": "面对毕业生，他从自己出生后被收养讲起",
    "fact": "在斯坦福毕业典礼上，他从出生家庭如何安排收养、养父母如何答应送他上大学讲起，然后才讲退学、失去工作和患病。此卡取演讲日，影像保留了他亲口讲述这段家事的现场。",
    "voice": "这是他本人把三段经历编排成一段人生叙述的现场。可对读 1985 年的辞呈，区分当时感受与二十年后的理解。",
    "palace": "福德",
    "reading": "比较公开叙事与私人经验。与上一卡共用的演讲，在这里是事件本身。",
    "source": "https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says",
    "media": "https://www.youtube.com/watch?v=UF8uR6Z6KLc",
    "caption": "斯坦福官方完整录像",
    "account": "https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says"
  },
  {
    "date": "2007-01-09",
    "when": "2007-01-09",
    "baziReading": "发布在立春前，仍是丙戌流年。戌冲原局日支辰，传统读法可以提出“什么发生了变化”。史实里变化很具体：一家卖电脑和音乐播放器的公司第一次公开演示自己的手机。冲本身指不出手机，也指不出上市日期。",
    "title": "乔布斯第一次把 iPhone 拿到世人面前",
    "fact": "旧金山 Macworld 上发布 iPhone，把电话、音乐和互联网功能合并进同一台设备。",
    "voice": "他先让观众以为要发布三件产品，再揭晓三者其实是同一台设备。",
    "palace": "官禄",
    "reading": "关注职业角色中的公开表达；一月发布与六月开售应分别取时。",
    "source": "https://abcnews.com/video/44657559/",
    "media": "https://abcnews.com/video/44657559/",
    "caption": "ABC 发布会影像",
    "account": "https://www.youtube.com/watch?v=VKpaK670U7s"
  },
  {
    "when": "2009-09-09",
    "date": "2009-09-09",
    "title": "换肝后重返舞台，他先感谢一位在车祸中去世的年轻人",
    "fact": "2009 年春，他接受肝移植，六月回苹果工作。九月九日再次走上发布会舞台，他仍显消瘦，现场观众起立鼓掌。他说手术已过去五个月，自己很享受回苹果工作的每一天。这一天能看见的是他已经可以主持活动。",
    "voice": "他在台上说，正因为对方选择捐献，他才能站在这里。录像开头就是这段话。",
    "source": "https://abcnews.com/Technology/apple-ceo-steve-jobs-back-spotlight/story?id=8528411",
    "media": "https://thinkersarchive.com/steve-jobs/return-after-liver-transplant-apple-2009/",
    "account": "https://thinkersarchive.com/steve-jobs/return-after-liver-transplant-apple-2009/",
    "caption": "返场录像与逐字稿 · 开场",
    "palace": "疾厄",
    "reading": "史料可定位的是术后返场和致谢；手术与器官捐献发生在更早的时候。",
    "baziReading": "己丑年的丑与原局年支未相冲。同一组字贯穿手术、休养、返场。把日期定在九月九日的证据是他亲自上台致谢的录像，无法凭丑未冲辨出手术或捐献者的遭遇。"
  },
  {
    "date": "2011-08-24",
    "when": "2011-08-24",
    "baziReading": "辛为正财，丙辛有合。若按财星讲，应先找收入、持股或交易的变化；这封信讲的却是辞去 CEO、推荐库克、愿任董事长。它能证明经营职责交接，单凭正财讲不出谁接班，也讲不出他为何此时离任。",
    "title": "交出 CEO 职务",
    "fact": "1 月 17 日，他已请病假，把日常经营交给库克，当时仍任 CEO。到 8 月 24 日，他才正式辞任并推荐库克继任，提出留任董事长。",
    "voice": "信中他重申，若有一天无法履行职责就会告知大家，并表示相信公司最有创造力的日子还在前面。",
    "palace": "官禄",
    "reading": "可与 1985 年辞职对读。这一次他主动提出接班人，权责转换的方式完全不同。",
    "source": "https://www.apple.com/newsroom/2011/08/24Steve-Jobs-Resigns-as-CEO-of-Apple/",
    "media": "https://www.cbsnews.com/news/steve-jobs-remembered-in-emotional-apple-video/?intcid=CNI-00-10aaa3a",
    "caption": "身后影像回顾 · 非辞职现场",
    "account": "https://www.apple.com/newsroom/2011/08/24Letter-from-Steve-Jobs/"
  },
  {
    "date": "2011-10-05",
    "when": "2011-10-05",
    "baziReading": "壬申大运，申冲原局月支寅；辛卯年，至十月五日仍在丁酉节月，流年卯与流月酉正冲。当天癸巳，巳、运支申、原局寅齐见，按寅巳申三刑的读法，又添一层动象。八月辞任日为丙申月辛亥日，虽同样在寅申冲的大运中，却没有这一组月、日叠加。",
    "title": "家人陪伴下走完一生",
    "fact": "苹果董事会发布悼念声明。妹妹莫娜·辛普森随后发表悼词，回忆最后的家人相处。",
    "voice": "妹妹的见证提供亲属视角；本人最后阶段的内心感受只保留到有据可查的文字。",
    "palace": "疾厄",
    "reading": "按事件性质查本命疾厄宫。本站紫微盘中，十月五日流月天机化忌，天机恰守本命疾厄宫；八月二十四日流月化忌在廉贞。两日的健康主题确有强弱之别。判读的精度止于严重健康变动，具体结局由病史与家人见证确认。",
    "source": "https://www.apple.com/newsroom/2011/10/05Statement-by-Apples-Board-of-Directors/",
    "media": "https://www.cbsnews.com/news/steve-jobs-remembered-in-emotional-apple-video/?intcid=CNI-00-10aaa3a",
    "caption": "苹果纪念影像报道",
    "account": "https://www.latimes.com/archives/blogs/jacket-copy/story/2011-10-31/mona-simpsons-memorial-to-brother-steve-jobs"
  }
];
const jobsBackground = [
  {
    "date": "1984-01-24",
    "when": "1984-01-24",
    "baziReading": "癸对丙为正官，传统上可以追问他当时承担什么职务。这一天可见的是他代表团队在股东大会演示 Macintosh。电脑如何开口、观众为何激动，都要回到现场录像。",
    "title": "让 Macintosh 在台上开口",
    "fact": "在苹果股东大会上，乔布斯从包里取出 Macintosh，让机器向观众自我介绍。",
    "voice": "他在当时及后来的采访里谈到，团队在意的是普通人能否亲自使用电脑。",
    "palace": "官禄",
    "reading": "看产品第一次被公众看见的节点；一月尚在立春之前，不能直接取公历年的干支。",
    "source": "https://computerhistory.org/apple-timeline/",
    "media": "https://www.youtube.com/watch?v=1tQ5XwvjPmA",
    "caption": "股东大会现场录像",
    "account": "https://book.stevejobsarchive.com/"
  },
  {
    "date": "1986-02-03",
    "when": "1986-02-03",
    "baziReading": "按本站立春换年，此日仍属乙丑，和上年九月辞去苹果职务是同一流年。这一次却是出资接下一个团队。上一张卡是放手，这一张是接手；相同的丑未冲无法告诉我们交易的方向。",
    "title": "买下卢卡斯影业的电脑团队",
    "fact": "图形部门成为独立的皮克斯，乔布斯出资承担早期经营风险。",
    "voice": "乔布斯后来回顾，他先看到了团队的技术，动画长片的商业路径是慢慢摸出来的。",
    "palace": "财帛",
    "reading": "关注持续投入与持股；后来票房成功不可倒填为这次投资的既定结果。",
    "source": "https://www.pixar.com/our-story",
    "media": "https://www.pixar.com/our-story",
    "caption": "皮克斯官方图史 · 1986",
    "account": "https://book.stevejobsarchive.com/"
  },
  {
    "date": "1988-10-12",
    "when": "1988-10-12",
    "baziReading": "戊食神透出，原局月干也是戊。食神传统上可取“做出来的作品”：这里能指认的作品就是他当众揭晓的 NeXT 工作站。机器做出来是一件事，客户愿不愿买又是另一件事。",
    "title": "发布 NeXT 电脑",
    "fact": "离开苹果三年，他带着面向高等教育的黑色工作站重返发布会舞台。",
    "voice": "发布会上，他把大学里的计算需求作为设计这台机器的出发点。",
    "palace": "官禄",
    "reading": "将技术理想的公开亮相与后来的实际销量分开判断。",
    "source": "https://thinkersarchive.com/steve-jobs/next-computer-next-1988/",
    "media": "https://www.youtube.com/watch?v=92NNyd3m79I",
    "caption": "NeXT 发布会录像",
    "account": "https://thinkersarchive.com/steve-jobs/next-computer-next-1988/"
  },
  {
    "date": "1997-08-06",
    "when": "1997-08-06",
    "baziReading": "丁为劫财。若按字面断为破财，会与当天公开的交易相反：微软宣布投资苹果，并承诺继续支持 Mac 软件。可讨论的是昔日对手因共同利益达成协议；这笔钱的来向要看双方公告。",
    "title": "与微软同台宣布合作",
    "fact": "在波士顿 Macworld 上，盖茨通过屏幕出现，合作方案包含微软投资与软件支持。",
    "voice": "面对台下嘘声，他在台上要求听众重新考虑苹果必须靠微软失败才能成功的想法。",
    "palace": "仆役",
    "reading": "昔日对手成为合作伙伴，仆役宫在此只作为分析合作关系的入口。",
    "source": "https://news.microsoft.com/source/1997/08/06/microsoft-and-apple-affirm-commitment-to-build-next-generation-software-for-macintosh/",
    "media": "https://www.youtube.com/watch?v=lq2-NZDQes8",
    "caption": "现场档案片段",
    "account": "https://thinkersarchive.com/steve-jobs/apples-turnaround-macworld-boston-1997/"
  },
  {
    "date": "2001-10-23",
    "when": "2001-10-23",
    "baziReading": "辛金为丙日的正财。若从财看这场发布，可以问一个具体问题：苹果准备靠什么新商品取得收入？当天给出的答案是可随身携带音乐库的 iPod；发布会还不能证明后来会卖出多少台。",
    "title": "把苹果带进随身听市场",
    "fact": "他从口袋掏出第一代 iPod，把音乐库的容量变成一个观众能当场看懂的动作。",
    "voice": "在现场演示中，他把随身携带整个音乐收藏描述为产品的理由。",
    "palace": "财帛",
    "reading": "研究商业方向的扩展；发布日与销量兑现属于不同阶段。",
    "source": "https://www.history.com/this-day-in-history/october-23/first-ipod",
    "media": "https://www.youtube.com/watch?v=nW3SYbN6IU4",
    "caption": "iPod 发布会录像",
    "account": "https://thinkersarchive.com/steve-jobs/ipod-apple-campus-2001/"
  },
  {
    "date": "2010-01-27",
    "when": "2010-01-27",
    "baziReading": "己土由丙火所生，阴阳相异，称伤官。传统上可从“把自己的想法展示给人看”来读。他当天坐在沙发上用 iPad 翻网页，示范手机与电脑之间还可以怎样使用一块屏幕。这段演示能对上“展示”，现场材料没有显示他在挑战哪条规则。",
    "title": "坐在沙发上演示 iPad",
    "fact": "他在舞台上用平板浏览网页、照片和邮件，解释介于手机与笔记本之间的使用场景。",
    "voice": "苹果当日新闻稿保留了他对触控使用体验的描述。",
    "palace": "官禄",
    "reading": "与 iPhone 的同类发布作对照，同一宫位可以容纳多种产品和结果。",
    "source": "https://www.apple.com/newsroom/2010/01/27Apple-Launches-iPad/",
    "media": "https://commons.wikimedia.org/wiki/File%3ASteve_Jobs_with_the_Apple_iPad_no_logo.jpg",
    "caption": "发布现场照片 · 文件页载明许可",
    "account": "https://www.apple.com/newsroom/2010/01/27Apple-Launches-iPad/"
  }
];

const jobsFit = {
  "1972-10-15": {
    "bazi": 1,
    "solar": 1,
    "civil": 1,
    "reason": "壬七杀只提示压力，学费与退学依赖本人回忆。",
    "solarReason": "福德叠财帛可讨论学费取舍。",
    "civilReason": "福德叠子女，对求学选择线索很少。"
  },
  "1976-04-01": {
    "bazi": 3,
    "solar": 2,
    "civil": 3,
    "reason": "丙辰与日柱伏吟，比肩可对照同辈合伙。",
    "solarReason": "仆役叠田宅，对创业合作仅有主题联系。",
    "civilReason": "仆役叠官禄，伙伴与事业同处一宫。"
  },
  "1978-05-17": {
    "bazi": 1,
    "solar": 3,
    "civil": 1,
    "reason": "戊食神重现，对女儿出生和否认亲子关系都缺少区分力。",
    "solarReason": "流年子女叠本命子女且见太阴生年忌，可讨论亲子回应；否认发生在后续。",
    "civilReason": "子女叠夫妻、见天府，难落到父女疏离。"
  },
  "1980-12-12": {
    "bazi": 4,
    "solar": 1,
    "civil": 2,
    "reason": "庚偏财透干且通根申，上市使持股公开定价，财产变化明确。",
    "solarReason": "财帛叠夫妻，难指向持股上市。",
    "civilReason": "财帛叠兄弟，能联系创办人持股，仍难识别上市。"
  },
  "1985-09-17": {
    "bazi": 2,
    "solar": 3,
    "civil": 2,
    "reason": "丑未冲提示变动，无法区分离任或上任。",
    "solarReason": "官禄叠兄弟见巨门，能对照同僚之间公开的权责争执。",
    "civilReason": "官禄叠命宫可读职位牵动身份，辞职方向仍靠史料。"
  },
  "1991-03-18": {
    "bazi": 4,
    "solar": 2,
    "civil": 2,
    "reason": "辛正财透干与日干丙合，男命传统配偶取象与成婚直接相关，难细定婚期。",
    "solarReason": "流年夫妻见巨门，与举办婚礼的对应较泛。",
    "civilReason": "夫妻叠命宫见廉贞贪狼，可谈吸引与选择，也可对应相识。"
  },
  "1995-11-22": {
    "bazi": 2,
    "solar": 1,
    "civil": 1,
    "reason": "寅亥合能谈合作交付，无法指认电影上映或票房。",
    "solarReason": "财帛见天梁，与动画上映联系较弱。",
    "civilReason": "财帛见天相，亦难指向作品交付。"
  },
  "1996-12-20": {
    "bazi": 1,
    "solar": 3,
    "civil": 1,
    "reason": "丙比肩不能区分合作、竞争及重返原公司。",
    "solarReason": "迁移叠命宫，外部角色变动直接牵动个人身份。",
    "civilReason": "迁移叠父母见巨门，回归线索较弱。"
  },
  "2004-08-01": {
    "bazi": 2,
    "solar": 1,
    "civil": 1,
    "reason": "申冲月支寅只能读到变动，无法识别手术或告知员工。",
    "solarReason": "疾厄叠子女，即使见太阴忌也无法指出术后公开病情。",
    "civilReason": "疾厄叠夫妻，缺少指向公开病情的线索。"
  },
  "2005-06-12": {
    "bazi": 2,
    "solar": 2,
    "civil": 1,
    "reason": "乙正印可联系回顾求学、养育，经历发生在早年。",
    "solarReason": "福德叠仆役见太阳，可联系把个人感悟讲给公众。",
    "civilReason": "福德叠迁移仅泛指向外表达。"
  },
  "2007-01-09": {
    "bazi": 1,
    "solar": 2,
    "civil": 1,
    "reason": "辰戌冲可泛指变化，无法指认手机发布。",
    "solarReason": "官禄叠财帛可谈事业向新市场扩展。",
    "civilReason": "官禄叠子女，对公开发布的指向很弱。"
  },
  "2009-09-09": {
    "bazi": 1,
    "solar": 1,
    "civil": 1,
    "reason": "丑未冲贯穿手术、休养与复工，对术后恢复及返场方向辨识度低。",
    "solarReason": "疾厄叠福德见七杀，无法从中辨出恢复程度或返场时间。",
    "civilReason": "疾厄叠田宅，缺少指向复工的具体依据。"
  },
  "2011-08-24": {
    "bazi": 1,
    "solar": 2,
    "civil": 1,
    "reason": "辛正财、丙辛合与职位交接联系弱，同年亦包含离世。",
    "solarReason": "官禄见天梁生年权，可谈权责，难判断是交班。",
    "civilReason": "官禄叠福德，交接职务缺少佐证。"
  },
  "2011-10-05": {
    "bazi": 4,
    "civilBazi": 3,
    "solar": 3,
    "civil": 3,
    "reason": "丁酉流月与本命丁酉时柱伏吟，流年卯又冲酉；叠加寅申冲与当日三刑，动象集中。伏吟与卯酉冲共用一个酉，合起来只作一组依据。",
    "civilBaziReason": "戌时盘无丁酉时柱伏吟。岁月卯酉冲、大运寅申冲及当日寅巳申齐见仍成立，对照力度比酉盘低一档。",
    "solarReason": "本命疾厄宫在丑，天机坐守。该流月天机化忌，直接引动健康主题；同月多日共享，故不给满分。",
    "civilReason": "本命疾厄宫改在子，仍由天机坐守，流月忌仍落疾厄。此项对时辰的变化较稳定。"
  },
  "1984-01-24": {
    "bazi": 1,
    "solar": 1,
    "civil": 1,
    "reason": "癸正官可泛指正式职务，难对应产品演示。",
    "solarReason": "官禄叠子女仅可泛读为作品。",
    "civilReason": "官禄叠夫妻，与演示关系弱。"
  },
  "1986-02-03": {
    "bazi": 1,
    "solar": 2,
    "civil": 2,
    "reason": "乙丑与辞职时同年，却从退出转为投资。",
    "solarReason": "财帛叠田宅可泛读为购入资产。",
    "civilReason": "财帛叠官禄可对应投资与经营相连。"
  },
  "1988-10-12": {
    "bazi": 3,
    "solar": 1,
    "civil": 1,
    "reason": "戊食神透出可对照公开交付作品，难分作品种类。",
    "solarReason": "官禄见七杀，难以识别新品亮相。",
    "civilReason": "官禄叠田宅，对公开演示联系弱。"
  },
  "1997-08-06": {
    "bazi": 1,
    "solar": 2,
    "civil": 2,
    "reason": "丁劫财无法区分竞争、合作和得到投资。",
    "solarReason": "仆役见天相可泛指协调。",
    "civilReason": "仆役见巨门可联系谈判，缺少交易方向。"
  },
  "2001-10-23": {
    "bazi": 2,
    "solar": 1,
    "civil": 3,
    "reason": "辛正财可谈商品收入，但当天只发布、尚待验证销量。",
    "solarReason": "财帛叠疾厄，产品发布联系弱。",
    "civilReason": "财帛叠财帛见破军，可读商业方向改变。"
  },
  "2010-01-27": {
    "bazi": 2,
    "solar": 2,
    "civil": 1,
    "reason": "己伤官与亲自展示想法有宽泛对应。",
    "solarReason": "官禄见巨门可谈面向公众讲解。",
    "civilReason": "官禄叠命宫可泛指本人亮相。"
  }
};
