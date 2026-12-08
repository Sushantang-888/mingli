// Editorial summaries link to the public publisher or transcript, never to a private disk.
const caseResearchSources = {
  "gettyOno": [
    "Getty《一处相遇的地方》· 录音与逐字稿",
    "https://www.getty.edu/podcasts/recording-artists/yoko-ono/"
  ],
  "exile": [
    "Founders #420《乔布斯的流亡岁月》 · 既有机器稿",
    "https://podcasts.opennash.com/shows/founders/420-steve-jobs-in-exile-2aa2b3/transcript.txt"
  ],
  "jobsOwn": [
    "Founders #398《乔布斯自述》 · 既有机器稿",
    "https://podcasts.opennash.com/shows/founders/398-steve-jobs-in-his-own-words-make-something-wonderful-a17bd3/transcript.txt"
  ],
  "ali": [
    "Blank on Blank · 1966 年阿里录音与节目文字",
    "https://blankonblank.org/interviews/muhammad-ali-the-lost-interview-1966/"
  ],
  "kurt": [
    "Blank on Blank · 柯本谈自我认同 · 访谈文字",
    "https://blankonblank.org/interviews/kurt-cobain-on-identity/"
  ],
  "monroe": [
    "志祺七七 · 梦露《最后的录音》 · 官网口白",
    "https://blog.simpleinfo.cc/shasha77/why-did-marilyn-monroe-die-suddenly-confidential-evidence-from-the-last-recording"
  ],
  "queen": [
    "志祺七七 · 回顾伊丽莎白二世的一生 · 官网口白",
    "https://blog.simpleinfo.cc/shasha77/elizabeth-ii-the-beloved-queen-or-symbol-of-colonialism"
  ],
  "bridge": [
    "志祺七七 · 伦敦桥行动 · 官网口白",
    "https://blog.simpleinfo.cc/shasha77/operation-london-bridge"
  ],
  "diana": [
    "志祺七七 · 黛安娜的人生 · 官网口白",
    "https://blog.simpleinfo.cc/shasha77/the-story-behind-princess-diana"
  ],
  "jeans": [
    "志祺七七 · 牛仔裤的流行史 · 官网口白",
    "https://blog.simpleinfo.cc/shasha77/the-history-of-jeans"
  ],
  "bruce": [
    "Founders #407 · 斯普林斯汀回忆第一次在电视上看到猫王",
    "https://podcasts.opennash.com/shows/founders/407-bruce-springsteen-repairs-the-hole-in-himself-ef7272/transcript.txt"
  ],
  "cash": [
    "Blank on Blank · 约翰尼·卡什谈福音音乐 · 访谈文字",
    "https://blankonblank.org/interviews/johnny-cash-gospel/"
  ],
  "diamond": [
    "志祺七七 · 钻石为何昂贵 · 官网口白",
    "https://blog.simpleinfo.cc/shasha77/the-history-of-diamond"
  ],
  "messi": [
    "志祺七七 · 梅西为什么离开巴萨 · 官网口白",
    "https://blog.simpleinfo.cc/shasha77/sports-heavyweight-lionel-messi-has-left-barcelona-where-he-was-raised-for-21-years-what-is-this-play"
  ],
  "salt": [
    "志祺七七 · 撒盐哥的故事 · 官网口白",
    "https://blog.simpleinfo.cc/shasha77/who-is-the-salt-bae-his-growth-story-is-super-inspiring"
  ],
  "sim1": [
    "Simon 老师 · 乔布斯上集 · 作者简介",
    "https://www.youtube.com/watch?v=mcb0B2rUG1U"
  ],
  "sim2": [
    "Simon 老师 · 乔布斯中集 · 作者简介",
    "https://www.youtube.com/watch?v=a1BSLKkGWM8"
  ],
  "sim3": [
    "Simon 老师 · 乔布斯下集 · 作者简介",
    "https://www.youtube.com/watch?v=fWV1G8mg_uo"
  ],
  "sim4": [
    "Simon 老师 · EP36 · 05:38 真太阳时原理",
    "https://www.youtube.com/watch?v=obeO43-s6BI&t=338s"
  ],
  "sim4calc": [
    "EP36 · 08:35 换算演示（乔布斯的结论见视频简介）",
    "https://www.youtube.com/watch?v=obeO43-s6BI&t=515s"
  ],
  "scent": [
    "志祺七七 · 香水专题的梦露轶事",
    "https://blog.simpleinfo.cc/shasha77/floral-notes-woody-notes-oriental-notes-how-do-you-know-which-type-ofp-erfume-you-fit-must-read-tips-before-buying"
  ],
  "patti": [
    "Blank on Blank · 帕蒂·史密斯访谈",
    "https://blankonblank.org/interviews/patti-smith-censorship-horses-bob-dylan-poetry/"
  ],
  "kobenews": [
    "志祺七七 · 新闻回顾 EP051 官网口白",
    "https://blog.simpleinfo.cc/shasha77/weekly-news-review-ep051"
  ],
  "lennonlove": [
    "Blank on Blank · 列侬与洋子谈爱",
    "https://blankonblank.org/interviews/john-lennon-love/"
  ],
  "k272": [
    "Founders #272 · 传记与北京奥运",
    "https://www.founderspodcast.com/episodes/272-kobe-bryant-the-life"
  ],
  "k273": [
    "Founders #273 · 科比自己的书",
    "https://www.founderspodcast.com/episodes/273-kobe-bryant-mamba-mentality"
  ],
  "k340": [
    "Founders #340 · 乔丹与科比",
    "https://www.founderspodcast.com/episodes/340-michael-jordan-and-kobe-bryant"
  ],
  "mjVoice": [
    "Blank on Blank · 迈克尔本人谈舞台与创作",
    "https://blankonblank.org/interviews/michael-jackson-godliness/"
  ]
};

const caseResearch = {
  "yoko": {
    "overview": "Getty 用 1990 年访谈原声穿插策展人与两位创作者的讨论，有官方逐字稿。Blank on Blank 则剪辑两人的两段广播访谈，其中一段来自 1969 年蒙特利尔。取材时记下节目讲到了哪一步，然后把时间点交回史料和本站的双盘。",
    "notes": [
      {
        "dates": [
          "1945"
        ],
        "heading": "Getty · 疏散与想象中的晚饭",
        "depth": "本人回忆加战时背景",
        "story": "节目从饥饿、姐弟报菜单和战后粮食短缺讲到她后来怎样使用想象。播客可以沿用那个场景作为开头。本站用乙卯运与乙酉年的对应来提问家庭生活为何同时动，战争与疏散是档案事实。",
        "sources": [
          "gettyOno"
        ]
      },
      {
        "dates": [
          "1960-12-18",
          "1964-07-20"
        ],
        "heading": "Getty · 阁楼、作品指令与《切片》",
        "depth": "讲到合作方式、两次场地及观众动作",
        "story": "节目说明阁楼如何聚集创作者，接着比较《葡萄柚》和《切片》怎样请读者、观众实际参与。1965 年纽约录像被用来细看剪切动作。访谈嘉宾分别讨论和平、性别或战争记忆。本站从丁巳运的食伤、甲辰冲原时支和事业宫同位提出另一组问题。",
        "sources": [
          "gettyOno"
        ]
      },
      {
        "dates": [
          "1966-11",
          "1969-03-25"
        ],
        "heading": "Getty 与 Blank on Blank · 成名前后谁在说话",
        "depth": "婚姻对作品评价的影响、两人各自的口述",
        "story": "Getty 请她回看婚姻怎样影响别人看她的工作。节目配的和平行动照片来自蒙特利尔。Blank on Blank 留住两人谈相识和感情的声音。阿姆斯特丹的日期另查官方资料，双盘再对读己酉年、丁卯月同时牵动原来的卯酉两端。",
        "sources": [
          "gettyOno",
          "lennonlove"
        ]
      },
      {
        "dates": [
          "1971",
          "1973 秋",
          "1980-12-08",
          "1981-06-12"
        ],
        "heading": "用同时代材料补足家庭与丧偶章节",
        "depth": "Getty 与 1969 年访谈均无完整经过",
        "story": "京子的监护、分居当事人、RKO 最后一天与唱片封面由各节点史料补足。对标节目所用的做法，是让当事人先开口，再让后来的解释入场。站内用四个时期检查日支受动时分别发生了哪种改变。",
        "sources": [
          "gettyOno",
          "lennonlove"
        ]
      }
    ],
    "gap": "上述节目提供艺术、家庭史或访谈剪辑的角度。各段八字与紫微是本站据自己的排盘口径所作的回顾读法，保留与同年不同结局的对照。"
  },
  "jobs": {
    "overview": "David Senra 在两集 Founders 里用不同材料讲同一个转折。第 398 集读乔布斯留下的文字，第 420 集追问他离开苹果的那些年，失败的产品后来去了哪里。Simon 老师另有三集紫微个案和一期时辰复盘。这两份 Founders 文字用经营经历和书信解释转折，均未使用八字或紫微。",
    "notes": [
      {
        "dates": [
          "1972 秋"
        ],
        "heading": "退学后为什么还留在学校",
        "depth": "本人回顾",
        "story": "第 398 集读到收养时关于上大学的承诺，再讲乔布斯退学后自己选课。主持人追到书法课和后来设计字体的联系。原料是一个成年人回看自己的选择，无法替当年的养父母说出他们的感受。",
        "sources": [
          "jobsOwn"
        ]
      },
      {
        "dates": [
          "1976-04-01"
        ],
        "heading": "从电路板做到第一批交货",
        "depth": "创业过程",
        "story": "第 398 集追问的是零件钱从哪里来、机器怎样交给买家，读到团队做出并交付五十台的回忆。它能补足创办苹果那一段的现金压力；合伙协议的签署日仍见本节点史料。",
        "sources": [
          "jobsOwn"
        ]
      },
      {
        "dates": [
          "1985-09-17"
        ],
        "heading": "离开苹果以后，他反复犯了什么错",
        "depth": "整集主线",
        "story": "第 420 集用“能不能讲一次失败”开场。它追踪 NeXT 把心思花在外形和硬件上时，软件进度、售价和买家需求怎样拖住产品。第 398 集从乔布斯本人的回顾切入，讲支撑他继续工作的动力。两种讲法分别回答经营哪里出错，以及人为什么留下。",
        "sources": [
          "exile",
          "jobsOwn"
        ]
      },
      {
        "dates": [
          "1995-11-22"
        ],
        "heading": "《玩具总动员》上映前的那些年",
        "depth": "跨年追踪",
        "story": "第 398 集把皮克斯经费紧张的时期和长片成功连起来讲。听众先知道团队怎样勉强维持，再看到电影上映的分量。该段适合讲投资者承受的等待，导演和动画师的创作贡献仍应署给团队。",
        "sources": [
          "jobsOwn"
        ]
      },
      {
        "dates": [
          "1996-12-20"
        ],
        "heading": "NeXT 为何成了返回苹果的门票",
        "depth": "谈判经过",
        "story": "第 420 集走进收购谈判，双方的出价有距离，苹果负责人还要考虑董事会愿意接受的条件。这个细节把“乔布斯回来了”拆成一桩必须先谈成的交易。第 398 集还从两家团队的角度回顾了合并。",
        "sources": [
          "exile",
          "jobsOwn"
        ]
      },
      {
        "dates": [
          "2011-08-24",
          "2011-10-05"
        ],
        "heading": "辞呈里安排了什么，节目在哪里收住",
        "depth": "读原信，简述身后时间",
        "story": "第 398 集接近结尾时，主持人读乔布斯给董事会和苹果员工的辞职信。他提出交出首席执行官职务、希望继续担任董事长，并推荐库克继任。主持人提及这封信写于离世前几周，能核到的是交班安排；该段没有重建病床前的情景。",
        "sources": [
          "jobsOwn"
        ]
      }
    ],
    "method": [
      {
        "heading": "上集怎样定盘",
        "text": "Simon 在作者简介里把课分成两段。前半先定位夫妻宫和官禄宫，后半才用乔布斯从小被收养、后来事业成功的人生跨度来谈定盘。简介能核到这个先后次序，未列出哪颗星对应哪一次离职或婚姻。",
        "sources": [
          "sim1"
        ]
      },
      {
        "heading": "中、下集怎样用时间",
        "text": "中集以本命、大限、流年为题，作者说明他按各个大限回看生平，也就是先看人生阶段，再讨论其中的年份。下集专讲排出的命盘与实际出生时间的差别。三集尚无可核读的完整文字，具体哪一宫、哪一化被他用来解释 1985 年离职或 2011 年离世，仍待核。",
        "sources": [
          "sim2",
          "sim3"
        ]
      },
      {
        "heading": "他复盘时辰，本站怎样复算",
        "text": "EP36 简介里，Simon 回顾自己曾用人生经历定为酉时，画面上的钟表时间 19:15 属戌时；他在同一简介又将真太阳时写成戌时。本站采用旧金山出生记录，当天为 UTC−8、无夏令时，经度约减 9 分 40 秒，均时差约减 13 分 51 秒，结果约 18:51，落酉时。分歧发生在进入命盘之前。可切换页面上的两种时间，看哪些解释依赖时柱。",
        "sources": [
          "sim4",
          "sim4calc"
        ]
      }
    ]
  },
  "ali": {
    "overview": "Blank on Blank 把一盘 1966 年高中广播采访剪成短节目。采访发生时阿里 24 岁，学生主持迈克尔·艾斯纳能追问他怎样拿到第一次拳王挑战机会。",
    "notes": [
      {
        "dates": [
          "1964-02-25"
        ],
        "heading": "谁肯先让他挑战利斯顿",
        "depth": "当事人解释选择",
        "story": "艾斯纳问他为什么赛前要拼命造势。阿里解释，排名在自己前面的拳手太多，不可能挨个打过去；能吸引观众，推广人才愿意先选他。开场那段去火星挑战拳王的即兴广播，恰好让听众听到他怎样制造话题。这是一段赛后回忆，访谈没有逐回合复述夺冠之战。",
        "sources": [
          "ali"
        ]
      },
      {
        "dates": [],
        "heading": "帕蒂·史密斯口中的阿里",
        "depth": "另一期访谈的一句比喻",
        "story": "史密斯谈自己出了错怎样重新站起来，顺口举了阿里的例子。这里可以听出一个拳手的名字怎样进入音乐人的日常用语，不能由此认定她说的是霍姆斯那一战。",
        "sources": [
          "patti"
        ]
      }
    ],
    "gap": "阿里输给霍姆斯、泰森在 1988 年赢下霍姆斯，都晚于这盘录音。泰森履约的说法请看第四期该节点下的比赛记录和回忆出处。",
    "publishedReadings": [
      {
        "dates": [
          "1960-09-05"
        ],
        "label": "Xiang Yi · 紫微文章（2016）",
        "url": "https://hongsui.net/2016/06/09/muhammad-ali/",
        "text": "作者先取 18:35 酉时，按大限找少年身体天赋被带动的阶段，再把 1960 子年对宫的巨门化禄与奥运夺金相连。文章读到夺冠这一年，未细分罗马决赛的那一日或哪一回合。原文第 3、4 点可连续核对。"
      },
      {
        "dates": [
          "1967-04-28"
        ],
        "label": "Xiang Yi · 紫微文章（2016）",
        "url": "https://hongsui.net/2016/06/09/muhammad-ali/",
        "text": "原文第 6 点从甲干引出的太阳化忌讲起，把太阳由权转忌对照拒绝入伍引发的刑事判决。4 月 28 日先发生的是拒绝入伍，判刑和撤判各有日期。作者也没有把丁未年的年干写成甲。此处能借鉴的是他怎样从权力转成约束，追问一件事的后果。"
      },
      {
        "dates": [
          "1967-04-28",
          "1974-10-30"
        ],
        "label": "知命八字 · 网站标注 AI 生成",
        "url": "https://knowyourbazi.com/mingren/muhammad-ali",
        "text": "这篇文章取庚金身强、土金为忌，把戊戌大运与 1967 年禁赛的消耗相对照。它也列了一个会让粗略判断失效的反例：1974 年仍在同一步运，他却夺回了拳王头衔。作者再转看甲寅流年的木，区分这两个年份。"
      },
      {
        "dates": [
          "1984"
        ],
        "label": "Xiang Yi · 紫微文章（2016）",
        "url": "https://hongsui.net/2016/06/09/muhammad-ali/",
        "text": "原文第 8 点先排大运疾厄宫，看紫微、破军与昌曲的四化，再落到 1984 甲子年，对读已经公开的确诊年份。这是作者由十年缩到一年的步骤。医学诊断的依据见阿里家人的访谈和健康资料。"
      }
    ]
  },
  "kurt": {
    "overview": "Blank on Blank 采用记者乔恩·萨维奇 1993 年的采访。录音能回答柯本当时怎样谈家、身体和音乐，时间截止在他生前。",
    "notes": [
      {
        "dates": [
          "1976"
        ],
        "heading": "父母离婚后，他最难面对谁",
        "depth": "本人回忆",
        "story": "记者从高中生活问起，柯本说起家庭分开后连学校里的一些朋友也不敢面对，自己很想拥有父母都在的家。接下来他才讲朋克音乐为什么能表达那种疏离。访谈保留了选择这些音乐的个人理由，具体离婚年份要看传记。",
        "sources": [
          "kurt"
        ]
      },
      {
        "dates": [
          "1992-02-24",
          "1992-08-18"
        ],
        "heading": "婚后有了女儿，他怎样形容那一年",
        "depth": "当时的自述",
        "story": "在访谈末尾，记者问他近来是不是好了一些。柯本主动提到结婚、有了孩子，并说自己很久没有这样乐观。这里能听到一位年轻父亲在 1993 年的感受。婚礼日期、分娩经过以及次年的危机都超出这段回答。",
        "sources": [
          "kurt"
        ]
      },
      {
        "dates": [],
        "heading": "疼痛和唱歌的关系",
        "depth": "当事人的感受",
        "story": "谈到唱法，柯本说他能感到胃和背的疼痛，也觉得这些身体感受进入了音乐。这段可以让听众听见他的经验。1994 年罗马住院的日期与经过，另见第三方当年报道。",
        "sources": [
          "kurt"
        ]
      }
    ]
  },
  "monroe": {
    "overview": "志祺七七这期评述纪录片《玛丽莲·梦露：最后的录音》。节目里既有对亲历者录音的转述，也有调查者对材料的推断。",
    "notes": [
      {
        "dates": [
          "1942-06-19"
        ],
        "heading": "十六岁的婚姻给了她什么选择",
        "depth": "专段回顾",
        "story": "节目从梦露辗转寄养家庭讲到她十六岁结婚，以当时可能再次被送进孤儿院的处境解释她为什么想要一个自己的家。此处能讲的是她面对的选择，以及受访者后来怎样理解她。",
        "sources": [
          "monroe"
        ]
      },
      {
        "dates": [
          "1954-01-14",
          "1956-06-29"
        ],
        "heading": "两段婚姻在纪录片里怎样被回顾",
        "depth": "转述受访者",
        "story": "口白把与迪马乔、米勒的关系放在她渴望家庭的背景下，转述亲友和调查者对受伤经历的理解。讲述重点落在婚后的关系，婚礼当天的对白和心理活动都没有给出。",
        "sources": [
          "monroe"
        ]
      },
      {
        "dates": [
          "1962-08-05"
        ],
        "heading": "最后一夜，哪些时刻能核实",
        "depth": "整集主线",
        "story": "节目先交代管家发现异常、医生获知消息及报警的公开时间线，再转述纪录片用多年后访问拼出的另一种时间线。两条叙述的证据分量不同。关于肯尼迪兄弟和死因的猜测应作为片中争议保留，本站死亡节点以调查记录为据。",
        "sources": [
          "monroe"
        ]
      },
      {
        "dates": [],
        "heading": "香水节目开场为什么用她的名字",
        "depth": "产品史引子",
        "story": "志祺七七借她谈睡觉时用香奈儿五号的著名回答开场，随后讲香调和选购。它说明公众怎样记住梦露的一句话。节目没有在这里交代采访的完整场合，也没有把它与她的婚姻或求医相连。",
        "sources": [
          "scent"
        ]
      }
    ],
    "publishedReadings": [
      {
        "dates": [
          "1954-01-14"
        ],
        "label": "百岁命书 · 网站年度命例",
        "url": "https://fortunenotice.com/celeb/zh-tw/marilyn-monroe/",
        "text": "原文把 1954 年甲午的财星与夫星联系起来，又以流年夫妻宫化忌入流年命宫来谈关系的压力。两条放在一起，能容纳同年结婚又分开。它给的是年度读法，无法据此单独挑出一月的婚礼或十月的分居。"
      },
      {
        "dates": [
          "1956-06-29"
        ],
        "label": "百岁命书 · 网站年度命例",
        "url": "https://fortunenotice.com/celeb/zh-tw/marilyn-monroe/",
        "text": "这篇命例把庚寅大运对上丙申流年，先看寅申冲带来的变化，再看流年申与原局巳相合。它把结婚与同年《巴士站》的事业进展列在一起，文中也承认方向只能部分吻合。单凭这个冲，读不出结婚对象是米勒。"
      }
    ]
  },
  "queen": {
    "overview": "志祺七七用三种篇幅讲女王：一集回顾她怎样成为君主，一集从黛安娜和悼念人群看王室，另一集专讲女王辞世后英国怎样运作。",
    "notes": [
      {
        "dates": [
          "1936-12-11"
        ],
        "heading": "一次退位怎样改变十岁孩子的前程",
        "depth": "交代因果",
        "story": "生平篇先讲伯父决定退位，再把王位传到她父亲这一环说清。听众由此明白，女孩原本并不需要把自己的一生安排成君主的一生。",
        "sources": [
          "queen"
        ]
      },
      {
        "dates": [
          "1952-02-06",
          "1953-06-02"
        ],
        "heading": "继承王位和让全国看见新君主",
        "depth": "简述继位，展开加冕",
        "story": "节目简述父亲在 1952 年过世、她在二十五岁继位。镜头随后转向电视机前看加冕礼的人群，并把典礼和战后英国的处境放在一起。继位与次年的加冕分属两个节点。",
        "sources": [
          "queen"
        ]
      },
      {
        "dates": [
          "1997-09-05"
        ],
        "heading": "为什么全国等着她开口",
        "depth": "专段解释",
        "story": "女王篇先讲公众对迟迟未见公开哀悼的不满，再讲她如何以女王和祖母的双重身份在电视上讲话。黛安娜篇补的是白金汉宫门外的鲜花与送行人群；两集从王室和街头各讲了一面。",
        "sources": [
          "queen",
          "diana"
        ]
      },
      {
        "dates": [
          "2022-09-08"
        ],
        "heading": "王室宣布死讯之后，谁接着行动",
        "depth": "流程专题",
        "story": "《伦敦桥行动》从公布死讯讲到王室、政府和媒体如何启动安排，直到国葬。生平篇则从民众排队送别追问她为何受爱戴、又为何引起殖民历史争议。两篇能解释身后反应，关于临终病情则要看正式记录。",
        "sources": [
          "bridge",
          "queen"
        ]
      }
    ]
  },
  "elvis": {
    "overview": "资料库里最值得借用的，是别人第一次看见猫王、与他同台时留下的细节。它们分别能说明镜头前后的猫王给人什么印象。",
    "notes": [
      {
        "dates": [
          "1956-09-09"
        ],
        "heading": "电视前的孩子看见了什么",
        "depth": "旁观者回忆与时代背景",
        "story": "Founders 第 407 集讲斯普林斯汀第一次在电视上看到猫王，如何记住那种震动。志祺七七从牛仔裤和舞台动作讲到大人的反感、年轻人的模仿。两篇都能解释那一代观众的反应，没有把这段观看经验定在本站所选的 9 月 9 日。",
        "sources": [
          "bruce",
          "jeans"
        ]
      },
      {
        "dates": [],
        "heading": "演出散场后，两人在后台唱什么",
        "depth": "同台者回忆",
        "story": "约翰尼·卡什在访谈中回忆，他和猫王在许多演出的更衣室里一起唱福音歌曲。这个细节能讲出舞台形象之外的音乐来处；卡什没有把它指定为 1968 年复出演出的后台。",
        "sources": [
          "cash"
        ]
      }
    ]
  },
  "hepburn": {
    "overview": "志祺七七在钻石营销史中点到赫本。可核到的是一部电影怎样进入大众对珠宝的想象。",
    "notes": [
      {
        "dates": [
          "1961"
        ],
        "heading": "《蒂凡尼的早餐》怎样成为一个消费符号",
        "depth": "一句举例",
        "story": "节目以赫本和这部电影为例，说明银幕形象怎样给蒂凡尼添上浪漫联想。该段没有讲她怎么得到角色、怎样唱《月亮河》，也没有讨论她的命盘。影片创作经过仍须看本节点的电影档案。",
        "sources": [
          "diamond"
        ]
      }
    ]
  },
  "maradona": {
    "overview": "志祺七七在梅西和撒盐哥的节目里都提到马拉多纳。这两处能说明这个名字在流行文化中的分量。",
    "notes": [
      {
        "dates": [],
        "heading": "为什么说梅西是他的接班人",
        "depth": "人物类比",
        "story": "梅西离开巴萨那期把梅西称为前一代阿根廷球王的接班人，随后讲的是梅西的职业经历。撒盐哥那期则把马拉多纳列在名人合影中。两处都没有复盘 1986 年对英格兰的两粒进球，也没有讨论那不勒斯夺冠。",
        "sources": [
          "messi",
          "salt"
        ]
      }
    ]
  },
  "kobe": {
    "overview": "志祺七七新闻回顾 EP051 用一段讲父女遇难，又用两段追问悼念时旧案为何重回公共讨论。 Founders 第272集另用美国男篮的合练和第四节指令讲他的竞争方式。",
    "notes": [
      {
        "dates": [
          "2020-01-26",
          "2004-09-01"
        ],
        "heading": "新闻节目怎样从事故讲到争议",
        "depth": "新闻回顾专段；撤诉日另核当日报道",
        "story": "先说明九人遇难及父女去比赛的行程，再回顾2003年指控，最后讲记者转发旧报道引起的争论。该段落侧重悼念与媒体伦理，没有逐项梳理庭审，也没有拿命盘解释事故。",
        "sources": [
          "kobenews"
        ]
      },
      {
        "dates": [
          "2008-08-24"
        ],
        "heading": "队友什么时候开始跟着他练",
        "depth": "Founders #272 · 主持人公开节目笔记",
        "story": "主持人先用训练中扑抢地板球和清晨练球交代他如何影响队友，再讲美国队进入第四节时，科比如何提醒大家把注意力放到眼前一个回合。这里可核的是主持人公开列出的片段，决赛各球的顺序另查全场录像。",
        "sources": [
          "k272"
        ]
      },
      {
        "dates": [],
        "heading": "他怎样看前辈的比赛录像",
        "depth": "Founders #272、#273、#340 · 节目索引与公开笔记",
        "story": "第272集笔记约31分钟讲家中收藏乔丹比赛录像，第273集借科比自己的书谈如何向前辈学习。第340集把两人并讲。库内这三集均缺完整逐字稿，时间标注来自第272集作者的公开笔记。",
        "sources": [
          "k272",
          "k273",
          "k340"
        ]
      }
    ]
  },
  "lennon": {
    "overview": "Blank on Blank 保留了列侬和洋子共同受访的声音。两人讲如何相处，也把富有主见的伙伴和披头士早期创作联系起来。",
    "notes": [
      {
        "dates": [
          "1969-03-20"
        ],
        "heading": "他怎样形容共同生活与共同创作",
        "depth": "两人访谈原声 · 婚后回顾",
        "story": "节目让列侬和洋子分别解释感情怎样改变自己。列侬提到乐队早年伙伴的交流，洋子说到自己曾对感情灰心。这一段照亮的是他们当时怎样谈共同生活。1969年离队会议和1973年分居另查当事人的回忆。",
        "sources": [
          "lennonlove"
        ]
      }
    ]
  },
  "diana": {
    "overview": "志祺七七有官网口白，按成婚、婚姻裂痕、死讯与群众反应推进；法律节点从王室及报道复核。",
    "notes": [
      {
        "dates": [
          "1981-07-29",
          "1995-11-20",
          "1997-08-31"
        ],
        "heading": "节目怎样讲婚姻与死讯",
        "depth": "官网逐字稿",
        "story": "节目串联婚礼、访谈及去世后群众的反应，适合看观众已经知道哪些情节。正文另跟随戴安娜当时亲自做过的事情。",
        "sources": [
          "diana"
        ]
      }
    ]
  },
  "mj": {
    "overview": "档案里有 Blank on Blank 发布的表演者本人访谈。",
    "notes": [
      {
        "dates": [
          "1982-11-30",
          "1983-03-25"
        ],
        "heading": "从歌手本人听他怎样谈创作",
        "depth": "本人访谈节选",
        "story": "原声可以确认他怎样谈自己的工作和舞台。专辑发行日、节目何时录制与播出需查各自的档案。",
        "sources": [
          "mjVoice"
        ]
      }
    ]
  },
  "jfk": {
    "overview": "节目库里的 Founders 第4集从父亲约瑟夫·肯尼迪切入，现有目录缺逐字稿。本站时间线主要用肯尼迪图书馆与国家档案馆。",
    "notes": []
  },
  "turing": {
    "overview": "图灵数字档案提供原论文与通信。以同年代记录和传记对读，避免用剧情电影补动机。",
    "notes": []
  },
  "hawking": {
    "overview": "霍金留下谈确诊与语音辅助的演讲。剑桥档案能核对手稿、研究与生活，出生钟点仍缺。",
    "notes": []
  },
  "warhol": {
    "overview": "沃霍尔博物馆的工作室与枪伤档案、MoMA 的作品记录能和 PBS 纪录片入口对读。",
    "notes": []
  }
};
