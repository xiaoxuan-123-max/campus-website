/* ==========================================================================
   校园综合网站 · 页面控制器与演示数据 pages.js
   ES6+ 原生 JavaScript｜依赖 common.js 暴露的 window.Campus
   数据层：CampusData（只读种子） + localStorage（campus.v1.lostFound / campus.v1.students）
   ========================================================================== */
(function (window, document) {
  'use strict';

  var Campus = window.Campus;
  var dom = Campus.dom;
  var format = Campus.format;
  var store = Campus.store;
  var ui = Campus.ui;
  var utils = Campus.utils;
  var qs = dom.qs;
  var qsa = dom.qsa;
  var esc = dom.escapeHtml;

  var STORAGE_KEYS = {
    lostFound: 'campus.v1.lostFound',
    students: 'campus.v1.students'
  };

  var CATEGORY_TONES = {
    '通知公告': 'blue',
    '活动资讯': 'orange',
    '学术讲座': 'violet',
    '校园生活': 'green',
    '学术科技': 'blue',
    '文化艺术': 'violet',
    '体育竞技': 'orange',
    '志愿公益': 'green'
  };

  function categoryTone(category) {
    return CATEGORY_TONES[category] || 'blue';
  }

  /* ======================================================================
     一、演示数据种子（全部为虚拟教学数据）
     ====================================================================== */
  var CampusData = window.CampusData = {
    carousel: [
      {
        tag: '公告头条 · 图文轮播',
        title: '校园文化艺术节 报名正式启动',
        summary: '以热爱为名，赴一场青春的艺术之约。歌唱、舞蹈、戏剧、书画与摄影，等待每一个发光的你。',
        cta: '查看活动详情',
        href: 'news.html?open=n02',
        art: 'images/hero-arts.svg'
      },
      {
        tag: '校园要闻 · 社团招新',
        title: '学生社团招新季 全面开启',
        summary: '六大社团齐聚校园，从开源技术到影像、排球、志愿与音乐，总有一个舞台属于你。',
        cta: '探索社团风采',
        href: 'clubs.html',
        art: 'images/hero-clubs.svg'
      },
      {
        tag: '学术讲座 · 本周预告',
        title: '“人工智能与未来教育”专题讲座',
        summary: '本周四 19:00，图书馆报告厅。与我们一起思考生成式人工智能如何改变学习与教育。',
        cta: '查看讲座预告',
        href: 'news.html?open=n03',
        art: 'images/hero-lecture.svg'
      }
    ],
    notices: [
      { type: '通知', title: '关于2026—2027学年第一学期期末考试安排的通知', date: '11-18', href: 'news.html?open=n01' },
      { type: '活动', title: '校园文化艺术节报名正式启动', date: '11-16', href: 'news.html?open=n02' },
      { type: '通知', title: '图书馆周末闭馆维护通知', date: '11-15', href: 'news.html?open=n04' },
      { type: '讲座', title: '人工智能与未来教育专题讲座预告', date: '11-13', href: 'news.html?open=n03' }
    ],
    news: [
      {
        id: 'n01', category: '通知公告', title: '关于2026—2027学年第一学期期末考试安排的通知',
        date: '2026-11-18', source: '教务处', cover: 'images/news-exam.svg', pinned: true,
        summary: '考试周时间安排、考场规则、准考证打印及缓考申请流程说明。',
        body: [
          '根据本学期教学安排，期末考试周定于第17周进行。各学院将通过教务系统发布具体考试时间与考场安排，请同学们及时登录查询，并提前熟悉考场位置。',
          '参加考试须携带学生证、身份证及准考证，开考15分钟后不得进入考场。除规定文具外，手机、智能手表等电子设备须按监考教师要求统一存放。',
          '因特殊情况无法按时参加考试的同学，请于考前向所在学院提交缓考申请并附相关证明，经审批通过后按学校统一安排参加缓考。'
        ]
      },
      {
        id: 'n02', category: '活动资讯', title: '校园文化艺术节报名正式启动，多项活动等你参加',
        date: '2026-11-16', source: '校团委', cover: 'images/news-arts.svg',
        summary: '本届艺术节涵盖歌唱、舞蹈、戏剧、书画与摄影等展示单元，报名截止11月25日。',
        body: [
          '“校园文化艺术节”将于本学期第14周正式开幕，涵盖歌唱、舞蹈、戏剧、书画与摄影等多个展演单元，为同学们提供展示青春风采的舞台。',
          '报名通道即日起开放至11月25日，个人与团队均可通过网络报名。各展演单元的初赛安排、作品提交要求将由承办社团在活动群内统一发布。',
          '活动期间还将设置社团风采展、艺术体验工作坊和优秀作品巡展，欢迎同学们到场观看、参与体验。'
        ]
      },
      {
        id: 'n03', category: '学术讲座', title: '“人工智能与未来教育”专题讲座预告',
        date: '2026-11-15', source: '信息工程学院', cover: 'images/news-ai.svg',
        summary: '本周四晚19:00，图书馆报告厅，探讨生成式人工智能与学习方式的变革。',
        body: [
          '为帮助同学们理解生成式人工智能的发展趋势与教育应用，信息工程学院将举办“人工智能与未来教育”专题讲座。',
          '讲座将围绕人工智能如何改变学习方式、如何理性使用生成式工具，以及未来教育对青年数字素养的新要求展开分享，并设置现场交流环节。',
          '时间：本周四19:00；地点：图书馆报告厅。欢迎全校师生参加，请提前十分钟入场并将手机调至静音状态。'
        ]
      },
      {
        id: 'n04', category: '校园生活', title: '图书馆周末闭馆维护通知：开放时间调整说明',
        date: '2026-11-13', source: '图书馆', cover: 'images/news-library.svg',
        summary: '因阅览区设备检修，本周六部分区域暂停开放，自助借还服务正常提供。',
        body: [
          '因图书馆设备检修与系统升级，本周末部分区域暂停开放，自助借还服务及部分线上数据库可能短时受到影响。',
          '闭馆维护期间，主借阅区同步进行图书整理，请同学们提前安排好借阅与自习计划，可选择教学楼公共自习区或其他开放区域学习。',
          '维护期间，在借图书到期日将自动顺延至恢复开放后的第一个工作日，不会产生逾期费用。由此带来的不便，敬请谅解。'
        ]
      },
      {
        id: 'n05', category: '通知公告', title: '关于开展2026年寒假社会实践活动的通知',
        date: '2026-11-12', source: '学生工作处', cover: 'images/news-practice.svg',
        summary: '鼓励同学们结合专业特色组队申报，在基层服务与社会调研中增长才干。',
        body: [
          '为引导青年学生走出课堂、了解社会，校团委将组织开展2026年寒假社会实践活动，鼓励同学们结合专业特色组建实践团队。',
          '实践选题可围绕基层服务、文化传播、环保科普与乡村调研等方向。立项团队须按要求制定实践方案，并在活动结束后提交调研报告与影像记录。',
          '有意申报的同学请于11月20日前完成组队并填写申报表，具体安排请关注学院团委通知。'
        ]
      },
      {
        id: 'n06', category: '活动资讯', title: '“青春歌会”校园歌手大赛决赛圆满落幕',
        date: '2026-11-10', source: '校团委', cover: 'images/news-chorus.svg',
        summary: '选手以多元曲风唱响青春舞台，现场评选出一、二、三等奖及最佳人气奖。',
        body: [
          '近日，“青春歌会”校园歌手大赛决赛在大学生活动中心举行。选手们以饱满的热情演绎了流行、民谣、美声等多种风格的作品，现场掌声不断。',
          '经过主题演唱与才艺展示两个环节的角逐，评委从音准节奏、情感表达和舞台表现等方面进行综合评价，最终评选出一等奖、二等奖及最佳人气奖。',
          '本次比赛由校团委主办、吉他音乐社协办，为热爱音乐的同学提供了展示自我的舞台，也进一步丰富了校园文化生活。'
        ]
      },
      {
        id: 'n07', category: '学术讲座', title: '“数字经济与青年成长”学术沙龙报名通知',
        date: '2026-11-08', source: '经济管理学院', cover: 'images/news-economy.svg',
        summary: '青年学者与同学们面对面，聊聊数字技术如何赋能产业与个人成长。',
        body: [
          '为帮助同学们把握数字经济发展趋势，提升学术素养与创新能力，学院将举办“数字经济与青年成长”学术沙龙。',
          '本期沙龙将邀请青年学者围绕数字技术如何赋能产业、大学生需要具备哪些数字技能等话题展开分享，参与者可现场提问并进行小组交流。',
          '活动面向全校学生开放，名额有限，报名截止时间为11月10日。请有意参加的同学关注学院活动通知并按要求报名。'
        ]
      },
      {
        id: 'n08', category: '校园生活', title: '“一站式”学生社区服务日：校园生活服务升级',
        date: '2026-11-06', source: '学生社区服务中心', cover: 'images/news-service.svg',
        summary: '校园卡咨询、报修受理、失物招领引导与意见征集，本周五相约学生社区广场。',
        body: [
          '为进一步提升校园生活服务品质，“一站式”学生社区服务日将于本周五在学生社区广场举行。',
          '现场将提供校园卡业务咨询、宿舍报修受理、失物招领引导、心理健康知识普及与反诈宣传等多项服务，并设置意见征集专区，倾听同学们的建议。',
          '学生社区服务中心将根据同学们反馈的意见持续优化服务流程，努力打造更便捷、更有温度的校园生活体验。'
        ]
      }
    ],
    clubs: [
      {
        id: 'c01', name: '开源技术社', category: '学术科技', status: 'recruiting', statusText: '招新中',
        cover: 'images/club-tech.svg',
        intro: '交流编程与开源文化，组织算法训练、项目共创与技术分享。',
        detail: '开源技术社是一支由热爱编程与技术分享的同学组成的学术科技类社团。社团以“开放、协作、共创”为理念，定期开展代码共读、算法训练、开源项目共创与技术沙龙，帮助零基础同学迈出第一步，也为有经验的同学提供项目实践与交流的舞台。',
        highlights: ['Web 开发体验', '算法训练打卡', '开源项目共创', '技术沙龙分享'],
        recruit: '每周五晚技术沙龙，零基础也可报名',
        gallery: [
          { src: 'images/club-tech-1.svg', caption: '技术沙龙 · 代码共读' },
          { src: 'images/club-tech-2.svg', caption: '项目共创 · 原型路演' },
          { src: 'images/club-tech-3.svg', caption: '校园开源文化节' }
        ]
      },
      {
        id: 'c02', name: '拾光摄影社', category: '文化艺术', status: 'recruiting', statusText: '招新中',
        cover: 'images/club-photo.svg',
        intro: '用镜头记录校园与生活，开展外拍采风、后期分享与主题影展。',
        detail: '拾光摄影社以“发现日常之美”为初衷，聚集了一群喜欢用影像记录生活的同学。社团每学期开展校园采风、主题外拍、摄影基础课堂与后期分享会，无论使用相机还是手机，都能在这里找到一起创作、一起成长的伙伴。',
        highlights: ['校园外拍采风', '人像与风光课堂', '后期调色分享', '主题作品影展'],
        recruit: '不限设备，手机摄影同样欢迎加入',
        gallery: [
          { src: 'images/club-photo-1.svg', caption: '校园采风 · 秋日光影' },
          { src: 'images/club-photo-2.svg', caption: '人像摄影基础课' },
          { src: 'images/club-photo-3.svg', caption: '夜景拍摄实践' },
          { src: 'images/club-photo-4.svg', caption: '学期作品分享会' }
        ]
      },
      {
        id: 'c03', name: '飞跃排球社', category: '体育竞技', status: 'recruiting', statusText: '招新中',
        cover: 'images/club-volley.svg',
        intro: '热爱排球的朋友在这里组队训练，定期举办院系友谊赛。',
        detail: '飞跃排球社致力于推广校园排球运动，为不同基础的同学提供循序渐进的技术训练与组队比赛机会。训练内容涵盖发球、垫球、传球与扣球配合，日常以兴趣小组为单位开展活动，在汗水中收获健康、默契与友谊。',
        highlights: ['基础技术训练', '小组对抗练习', '院系友谊赛', '体能素质提升'],
        recruit: '每周二、四傍晚体育馆训练，欢迎试训',
        gallery: [
          { src: 'images/club-volley-1.svg', caption: '体育馆基础训练' },
          { src: 'images/club-volley-2.svg', caption: '社团友谊交流赛' },
          { src: 'images/club-volley-3.svg', caption: '垫球与发球专项练习' }
        ]
      },
      {
        id: 'c04', name: '青禾志愿者协会', category: '志愿公益', status: 'recruiting', statusText: '招新中',
        cover: 'images/club-volunteer.svg',
        intro: '立足校园、服务社区，开展迎新引导、支教助学与环保公益。',
        detail: '青禾志愿者协会秉承“奉献、友爱、互助、进步”的志愿精神，长期开展校园引导、社区公益课堂、敬老陪伴与环保宣传等志愿服务。社团注重在真实服务场景中培养同学们的责任意识与协作能力，让每一份微小的善意汇聚成温暖的力量。',
        highlights: ['社区公益课堂', '校园环保行动', '敬老陪伴服务', '志愿技能培训'],
        recruit: '新成员可参与周末社区公益与校内志愿',
        gallery: [
          { src: 'images/club-volunteer-1.svg', caption: '社区公益课堂' },
          { src: 'images/club-volunteer-2.svg', caption: '校园环保志愿行' },
          { src: 'images/club-volunteer-3.svg', caption: '敬老院陪伴服务' },
          { src: 'images/club-volunteer-4.svg', caption: '迎新志愿服务' },
          { src: 'images/club-volunteer-5.svg', caption: '公益项目分享会' }
        ]
      },
      {
        id: 'c05', name: '思辨辩论社', category: '文化艺术', status: 'past', statusText: '活动回顾',
        cover: 'images/club-debate.svg',
        intro: '围绕校园与社会议题开展思辨训练，举办新生辩论赛与演讲活动。',
        detail: '思辨辩论社以“言之有据、辩之有理”为社团宗旨，围绕校园生活、科技发展与社会热点设置辩题，组织立论、驳论与自由辩论训练。社团已连续多年举办新生辩论赛，通过以赛促练的方式提升同学们的逻辑思维与语言表达能力。',
        highlights: ['立论与驳论训练', '逻辑表达提升', '新生辩论赛', '校际友谊交流'],
        recruit: '本学期新生赛筹备中，欢迎到场观赛',
        gallery: [
          { src: 'images/club-debate-1.svg', caption: '新生辩论赛决赛' },
          { src: 'images/club-debate-2.svg', caption: '辩题工作坊' },
          { src: 'images/club-debate-3.svg', caption: '校际友谊赛' },
          { src: 'images/club-debate-4.svg', caption: '赛后复盘分享' }
        ]
      },
      {
        id: 'c06', name: '吉他音乐社', category: '文化艺术', status: 'recruiting', statusText: '招新中',
        cover: 'images/club-guitar.svg',
        intro: '零基础和弦课堂与乐队排练，让每个人都能享受舞台。',
        detail: '吉他音乐社为热爱音乐的同学提供从零起步的学习平台。社团开设和弦入门、弹唱配合与乐队合奏等课程，也定期举办草坪音乐会和校园歌会。不论是想学会第一首歌，还是希望组建自己的乐队，这里都欢迎你的加入。',
        highlights: ['零基础和弦课堂', '弹唱与指弹练习', '乐队合奏排练', '草坪音乐分享会'],
        recruit: '每周三晚社团活动室开课，乐器可借用',
        gallery: [
          { src: 'images/club-guitar-1.svg', caption: '零基础吉他课堂' },
          { src: 'images/club-guitar-2.svg', caption: '草坪音乐分享会' },
          { src: 'images/club-guitar-3.svg', caption: '校园青春歌会' }
        ]
      }
    ],
    lostFound: [
      {
        id: 'lf-1001', type: 'lost', title: '丢失一把黑色雨伞（图书馆三楼）',
        description: '伞柄有银色刻字，10月18日下午遗落在三楼自习区靠窗位置。',
        location: '图书馆三楼自习区', occurredAt: '2026-10-18T15:40', contact: '13800000000',
        status: 'pending', createdAt: '2026-10-18 15:52',
        messages: [
          { id: 'msg-1001', author: '李同学', content: '三楼前台好像有人捡到一把黑伞，可以去看看。', createdAt: '2026-10-18 16:25', isOwner: false },
          { id: 'msg-1002', author: '王同学', content: '谢谢！我这就去认领。', createdAt: '2026-10-18 16:40', isOwner: true }
        ]
      },
      {
        id: 'lf-1002', type: 'found', title: '拾获一张校园一卡通（第二食堂）',
        description: '卡面姓名为张同学，请失主携带学生证到第二食堂一楼服务台认领。',
        location: '第二食堂一楼', occurredAt: '2026-10-19T12:10', contact: '13900000001',
        status: 'pending', createdAt: '2026-10-19 12:30',
        messages: [
          { id: 'msg-1003', author: '张同学', content: '是我的卡！请问服务台几点下班？我下课后去认领。', createdAt: '2026-10-19 13:05', isOwner: false }
        ]
      },
      {
        id: 'lf-1003', type: 'lost', title: '走失的蓝色水杯已找回',
        description: '感谢热心同学提供线索，水杯已归还原主，留言区的问题已解决。',
        location: '教学楼B座204', occurredAt: '2026-10-17T09:20', contact: '13700000002',
        status: 'resolved', createdAt: '2026-10-17 10:05',
        messages: [
          { id: 'msg-1004', author: '陈同学', content: '水杯已经找到啦，谢谢热心同学帮忙留意！', createdAt: '2026-10-17 18:20', isOwner: true }
        ]
      }
    ],
    students: [
      { id: 'stu-01', studentId: '2024010101', name: '张明', gender: '男', majorClass: '计科2401班', phone: '13800000101', createdAt: '2026-09-01 09:00', updatedAt: '2026-09-01 09:00' },
      { id: 'stu-02', studentId: '2024010102', name: '李思雨', gender: '女', majorClass: '软工2401班', phone: '13800000102', createdAt: '2026-09-01 09:00', updatedAt: '2026-09-01 09:00' },
      { id: 'stu-03', studentId: '2024010103', name: '王浩然', gender: '男', majorClass: '数据2401班', phone: '13800000103', createdAt: '2026-09-01 09:00', updatedAt: '2026-09-01 09:00' },
      { id: 'stu-04', studentId: '2024010104', name: '陈可欣', gender: '女', majorClass: '计科2401班', phone: '13800000104', createdAt: '2026-09-01 09:00', updatedAt: '2026-09-01 09:00' },
      { id: 'stu-05', studentId: '2024010105', name: '刘子涵', gender: '男', majorClass: '网工2401班', phone: '13800000105', createdAt: '2026-09-01 09:00', updatedAt: '2026-09-01 09:00' },
      { id: 'stu-06', studentId: '2024010106', name: '赵一诺', gender: '女', majorClass: '软工2402班', phone: '13900000106', createdAt: '2026-09-01 09:00', updatedAt: '2026-09-01 09:00' }
    ],
    members: [
      {
        id: 'huangdingchao', name: '黄定超', initial: '黄', tone: 'blue', className: '24计科1班',
        role: '组员 · 新闻资讯页负责人', pageName: '新闻资讯页', pageHref: '../news.html',
        publicTask: '代码命名与注释规范检查', tags: ['新闻资讯', '规范检查'],
        duty: '负责新闻资讯页的需求拆解与交互设计，同时牵头全组代码命名与注释规范检查，保障各成员交付的代码风格统一、结构清晰。',
        moduleDesc: '分类标签筛选、关键词实时搜索、资讯卡片详情展开与空状态反馈。'
      },
      {
        id: 'huangyuze', name: '黄宇泽', initial: '黄', tone: 'teal', className: '24计科1班',
        role: '组员 · 首页负责人', pageName: '首页 index.html', pageHref: '../index.html',
        publicTask: '整站联调检查', tags: ['首页', '整站联调'],
        duty: '负责首页整体规划、头条轮播与资讯预览等模块的装配实现，并承担整站联调检查，核对各页面之间的导航跳转、公共样式与交付完整性。',
        moduleDesc: '公告头条轮播、快捷服务入口、新闻与社团预览、响应式首页布局。'
      },
      {
        id: 'huangyuxuan', name: '黄钰宣', initial: '黄', tone: 'violet', className: '24计科1班',
        role: '组长 · 社团风采页负责人', pageName: '社团风采页', pageHref: '../clubs.html',
        publicTask: 'common.css（CSS 变量 / 公共导航 / 页脚）', tags: ['组长', '社团风采', '公共样式'],
        duty: '作为组长统筹项目进度、团队分工与交付整合；负责社团风采页的分类筛选、卡片网格与详情弹层实现，同时维护公共样式表 common.css，沉淀颜色、圆角、间距等设计令牌以及全站统一的页头、导航与页脚。',
        moduleDesc: '社团分类筛选、社团名片、活动照片展示、可访问的详情弹层。'
      },
      {
        id: 'liushaojie', name: '刘绍杰', initial: '刘', tone: 'orange', className: '24计科1班',
        role: '组员 · 失物招领页负责人', pageName: '互动交流 · 失物招领页', pageHref: '../lost-found.html',
        publicTask: 'common.js（汉堡菜单 / 导航高亮 / 返回顶部）', tags: ['失物招领', '公共脚本'],
        duty: '负责失物招领页的信息发布、状态筛选与留言互动实现，同时维护公共脚本 common.js，提供汉堡菜单、当前栏目高亮、返回顶部及全站复用的存储与反馈工具。',
        moduleDesc: '失物 / 招领信息发布与校验、状态筛选、留言互动、删除二次确认。'
      },
      {
        id: 'lanshengjie', name: '蓝圣杰', initial: '蓝', tone: 'green', className: '24计科1班',
        role: '组员 · 学生信息管理页负责人', pageName: '学生信息管理页', pageHref: '../students.html',
        publicTask: '响应式断点统一核对', tags: ['学生信息', '响应式核对'],
        duty: '负责学生信息管理页的录入校验、表格展示与本地增删改查实现，并承担全站响应式断点统一核对，确保桌面端多列布局与移动端单列布局过渡自然、不错位。',
        moduleDesc: '表单校验、动态表格、编辑回填、删除确认与 localStorage 持久化。'
      }
    ]
  };



  var CampusPages = window.CampusPages = window.CampusPages || {};

  /* ======================================================================
     二、首页控制器：头条轮播 / 公告列表 / 资讯与社团预览
     ====================================================================== */
  CampusPages.home = {
    init: function () {
      renderNotices();
      renderHomeNews();
      renderHomeClubs();
      initHomeCarousel();
      ui.reveal(document);
    }
  };

  function renderNotices() {
    var list = qs('#noticeList');
    if (!list) return;
    list.innerHTML = CampusData.notices.map(function (notice) {
      var typeClass = ['活动', '讲座'].indexOf(notice.type) > -1 ? ' notice-type--' + notice.type : '';
      return '<li class="notice-item">' +
        '<a href="' + esc(notice.href) + '">' +
          '<span class="notice-type' + typeClass + '">' + esc(notice.type) + '</span>' +
          '<span class="notice-title">' + esc(notice.title) + '</span>' +
          '<span class="notice-date">' + esc(notice.date) + '</span>' +
        '</a></li>';
    }).join('');
  }

  function renderHomeNews() {
    var grid = qs('#homeNewsGrid');
    if (!grid) return;
    grid.innerHTML = CampusData.news.slice(0, 3).map(function (item, index) {
      return '<a class="home-news-card reveal" style="--reveal-delay:' + (index * 70) + 'ms" href="news.html?open=' + encodeURIComponent(item.id) + '">' +
        '<div class="home-news-card__cover"><img src="' + esc(item.cover) + '" alt="' + esc(item.title) + '配图" loading="lazy"></div>' +
        '<div class="home-news-card__body">' +
          '<div class="home-news-card__meta"><span class="tag tag--' + categoryTone(item.category) + '">' + esc(item.category) + '</span><time datetime="' + esc(item.date) + '">' + esc(item.date) + '</time></div>' +
          '<h3>' + esc(item.title) + '</h3>' +
          '<p class="home-news-card__summary">' + esc(item.summary) + '</p>' +
          '<div class="home-news-card__foot"><span class="text-link">阅读全文 <span class="arrow" aria-hidden="true">→</span></span><span class="home-news-card__source">' + esc(item.source) + '</span></div>' +
        '</div>' +
      '</a>';
    }).join('');
  }

  function renderHomeClubs() {
    var grid = qs('#homeClubsGrid');
    if (!grid) return;
    grid.innerHTML = CampusData.clubs.slice(0, 3).map(function (club, index) {
      return '<a class="home-club-card reveal" style="--reveal-delay:' + (index * 70) + 'ms" href="clubs.html?open=' + encodeURIComponent(club.id) + '">' +
        '<span class="home-club-card__thumb"><img src="' + esc(club.cover) + '" alt="" loading="lazy"></span>' +
        '<span class="home-club-card__info"><h3>' + esc(club.name) + '</h3><p>' + esc(club.intro) + '</p></span>' +
        '<span class="home-club-card__arrow" aria-hidden="true">›</span>' +
      '</a>';
    }).join('');
  }

  function initHomeCarousel() {
    var root = qs('#homeCarousel');
    if (!root) return;
    var slidesData = CampusData.carousel;
    var viewport = qs('.carousel__viewport', root);
    var dotsBox = qs('.carousel__dots', root);
    var prevBtn = qs('[data-carousel-prev]', root);
    var nextBtn = qs('[data-carousel-next]', root);
    var toggleBtn = qs('[data-carousel-toggle]', root);
    if (!viewport || !slidesData.length) return;

    var ICON_PREV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>';
    var ICON_NEXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>';
    var ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1"/></svg>';
    var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 4.5v15l11.5-7.5z"/></svg>';

    viewport.innerHTML = slidesData.map(function (slide, index) {
      return '<article class="carousel__slide carousel__slide--' + (index + 1) + (index === 0 ? ' is-active' : '') + '" role="group" aria-roledescription="slide" aria-label="第 ' + (index + 1) + ' 条，共 ' + slidesData.length + ' 条"' + (index === 0 ? '' : ' aria-hidden="true"') + '>' +
        '<div class="slide__content">' +
          '<span class="slide__tag">' + esc(slide.tag) + '</span>' +
          '<h2 class="slide__title">' + esc(slide.title) + '</h2>' +
          '<p class="slide__summary">' + esc(slide.summary) + '</p>' +
          '<a class="slide__cta" href="' + esc(slide.href) + '">' + esc(slide.cta) + ' <span class="arrow" aria-hidden="true">→</span></a>' +
        '</div>' +
        '<div class="slide__art-wrap" aria-hidden="true"><img class="slide__art" src="' + esc(slide.art) + '" alt=""></div>' +
      '</article>';
    }).join('');
    dotsBox.innerHTML = slidesData.map(function (slide, index) {
      return '<button class="carousel__dot' + (index === 0 ? ' is-active' : '') + '" type="button" data-carousel-index="' + index + '" aria-label="切换到第 ' + (index + 1) + ' 条：' + esc(slide.title) + '"' + (index === 0 ? ' aria-current="true"' : '') + '></button>';
    }).join('');

    var slideNodes = qsa('.carousel__slide', viewport);
    var dotNodes = qsa('.carousel__dot', dotsBox);
    var current = 0;
    var timer = null;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var playing = !reduceMotion;
    var hovering = false;
    var focused = false;
    var INTERVAL = 5500;

    function updateToggle() {
      if (!toggleBtn) return;
      toggleBtn.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
      toggleBtn.setAttribute('aria-label', playing ? '暂停轮播' : '播放轮播');
      toggleBtn.setAttribute('title', playing ? '暂停轮播' : '播放轮播');
      toggleBtn.setAttribute('aria-pressed', String(!playing));
    }
    function show(index) {
      current = (index + slideNodes.length) % slideNodes.length;
      slideNodes.forEach(function (node, i) {
        var active = i === current;
        node.classList.toggle('is-active', active);
        if (active) node.removeAttribute('aria-hidden');
        else node.setAttribute('aria-hidden', 'true');
      });
      dotNodes.forEach(function (dot, i) {
        var active = i === current;
        dot.classList.toggle('is-active', active);
        if (active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }
    function stopTimer() {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    }
    function startTimer() {
      stopTimer();
      if (!playing || hovering || focused) return;
      timer = window.setInterval(function () { show(current + 1); }, INTERVAL);
    }
    function manualGo(index) {
      show(index);
      startTimer();
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { manualGo(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { manualGo(current + 1); });
    dotsBox.addEventListener('click', function (event) {
      var dot = event.target.closest('[data-carousel-index]');
      if (dot) manualGo(Number(dot.getAttribute('data-carousel-index')));
    });
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        playing = !playing;
        updateToggle();
        if (playing) startTimer(); else stopTimer();
      });
    }
    root.addEventListener('mouseenter', function () { hovering = true; stopTimer(); });
    root.addEventListener('mouseleave', function () { hovering = false; startTimer(); });
    root.addEventListener('focusin', function () { focused = true; stopTimer(); });
    root.addEventListener('focusout', function (event) {
      if (!root.contains(event.relatedTarget)) { focused = false; startTimer(); }
    });
    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); manualGo(current - 1); }
      else if (event.key === 'ArrowRight') { event.preventDefault(); manualGo(current + 1); }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopTimer(); else startTimer();
    });

    updateToggle();
    show(0);
    startTimer();
  }

  /* ======================================================================
     三、新闻资讯控制器：分类筛选 / 关键词搜索 / 卡片展开详情
     ====================================================================== */
  CampusPages.news = {
    init: function () {
      var tabsBox = qs('#newsTabs');
      var searchForm = qs('#newsSearchForm');
      var searchInput = qs('#newsInput');
      var searchClear = qs('#newsSearchClear');
      var grid = qs('#newsGrid');
      var empty = qs('#newsEmpty');
      var countNode = qs('#newsCount');
      var emptyReset = qs('#newsEmptyReset');
      if (!tabsBox || !grid) return;

      var categories = ['全部', '通知公告', '活动资讯', '学术讲座', '校园生活'];
      var params = new URLSearchParams(window.location.search);
      var activeCategory = categories.indexOf(params.get('category')) > -1 ? params.get('category') : '全部';
      var keyword = '';
      var openIds = new Set();
      var deepOpenId = params.get('open');
      if (deepOpenId && CampusData.news.some(function (item) { return item.id === deepOpenId; })) openIds.add(deepOpenId);
      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      tabsBox.innerHTML = categories.map(function (category) {
        return '<button class="filter-chip' + (category === activeCategory ? ' is-active' : '') + '" type="button" data-category="' + category + '" aria-pressed="' + (category === activeCategory) + '">' + category + '</button>';
      }).join('');

      function syncTabs() {
        qsa('.filter-chip', tabsBox).forEach(function (btn) {
          var active = btn.getAttribute('data-category') === activeCategory;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
      }

      function getFiltered() {
        var key = keyword.trim().toLowerCase();
        return CampusData.news.filter(function (item) {
          var matchCategory = activeCategory === '全部' || item.category === activeCategory;
          var haystack = (item.title + ' ' + item.summary).toLowerCase();
          var matchKeyword = !key || haystack.indexOf(key) > -1;
          return matchCategory && matchKeyword;
        }).sort(function (a, b) {
          if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
          return b.date.localeCompare(a.date);
        });
      }

      function cardHtml(item, index) {
        var open = openIds.has(item.id);
        var detailId = 'news-detail-' + item.id;
        var paragraphs = item.body.map(function (text) { return '<p>' + esc(text) + '</p>'; }).join('');
        return '<article class="news-card' + (open ? ' is-open' : '') + '" data-news-id="' + esc(item.id) + '" style="animation-delay:' + Math.min(index * 35, 180) + 'ms">' +
          '<div class="news-card__cover">' +
            (item.pinned ? '<span class="news-card__pin">置顶</span>' : '') +
            '<img src="' + esc(item.cover) + '" alt="' + esc(item.title) + '配图" loading="lazy">' +
          '</div>' +
          '<div class="news-card__body">' +
            '<div class="news-card__meta"><span class="tag tag--' + categoryTone(item.category) + '">' + esc(item.category) + '</span><time datetime="' + esc(item.date) + '">' + esc(item.date) + '</time></div>' +
            '<h3><button class="news-card__title-btn" type="button" data-toggle-news="' + esc(item.id) + '" aria-expanded="' + open + '" aria-controls="' + detailId + '">' + esc(item.title) + '</button></h3>' +
            '<p class="news-card__summary">' + esc(item.summary) + '</p>' +
            '<div class="news-card__foot"><span class="news-card__source">' + esc(item.source) + '</span><span class="news-card__more" aria-hidden="true"><span class="news-card__more-label">' + (open ? '收起详情' : '点击展开') + '</span> <span class="chev">▾</span></span></div>' +
            '<div class="news-card__detail" id="' + detailId + '"' + (open ? '' : ' hidden') + '>' +
              paragraphs +
              '<div class="news-card__detail-note"><span><strong>发布来源：</strong>' + esc(item.source) + '</span><span><strong>发布时间：</strong>' + esc(item.date) + '</span><span><strong>所属栏目：</strong>' + esc(item.category) + '</span></div>' +
            '</div>' +
          '</div>' +
        '</article>';
      }

      function render() {
        var list = getFiltered();
        grid.innerHTML = list.map(cardHtml).join('');
        grid.hidden = list.length === 0;
        if (empty) empty.hidden = list.length !== 0;
        if (countNode) {
          var text = '共找到 <strong>' + list.length + '</strong> 条资讯 · 当前分类：' + esc(activeCategory);
          if (keyword.trim()) text += ' · 关键词：“' + esc(keyword.trim()) + '”';
          countNode.innerHTML = text;
        }
        if (searchClear && searchInput) searchClear.hidden = searchInput.value.length === 0;
      }

      function toggleCard(id, shouldScroll) {
        var card = grid.querySelector('.news-card[data-news-id="' + id + '"]');
        if (!card) return;
        var willOpen = !openIds.has(id);
        if (willOpen) openIds.add(id); else openIds.delete(id);
        card.classList.toggle('is-open', willOpen);
        var detail = card.querySelector('.news-card__detail');
        if (detail) detail.hidden = !willOpen;
        qsa('[data-toggle-news]', card).forEach(function (btn) { btn.setAttribute('aria-expanded', String(willOpen)); });
        var label = card.querySelector('.news-card__more-label');
        if (label) label.textContent = willOpen ? '收起详情' : '点击展开';
        if (willOpen && shouldScroll && card.scrollIntoView) {
          card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
        }
      }

      tabsBox.addEventListener('click', function (event) {
        var btn = event.target.closest('[data-category]');
        if (!btn) return;
        activeCategory = btn.getAttribute('data-category');
        syncTabs();
        render();
      });

      grid.addEventListener('click', function (event) {
        var card = event.target.closest('.news-card');
        if (!card) return;
        var id = card.getAttribute('data-news-id');
        if (event.target.closest('.news-card__detail') && !event.target.closest('[data-toggle-news]')) return;
        toggleCard(id, false);
      });

      if (searchForm && searchInput) {
        var applyKeyword = utils.debounce(function () {
          keyword = searchInput.value;
          render();
        }, 120);
        searchInput.addEventListener('input', function () {
          if (searchClear) searchClear.hidden = searchInput.value.length === 0;
          applyKeyword();
        });
        searchForm.addEventListener('submit', function (event) {
          event.preventDefault();
          keyword = searchInput.value;
          render();
        });
        if (searchClear) {
          searchClear.addEventListener('click', function () {
            searchInput.value = '';
            keyword = '';
            searchClear.hidden = true;
            render();
            searchInput.focus();
          });
        }
      }

      if (emptyReset) {
        emptyReset.addEventListener('click', function () {
          activeCategory = '全部';
          keyword = '';
          if (searchInput) searchInput.value = '';
          syncTabs();
          render();
          if (searchInput) searchInput.focus();
        });
      }

      render();
      if (deepOpenId) {
        window.setTimeout(function () {
          var target = grid.querySelector('.news-card.is-open');
          if (target && target.scrollIntoView) {
            var top = target.getBoundingClientRect().top + window.pageYOffset - 92;
            window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
          }
        }, 80);
      }
    }
  };



  /* ======================================================================
     四、社团风采控制器：分类筛选 / 名片网格 / 详情弹层
     ====================================================================== */
  CampusPages.clubs = {
    init: function () {
      var tabsBox = qs('#clubTabs');
      var grid = qs('#clubsGrid');
      var countNode = qs('#clubCount');
      var empty = qs('#clubsEmpty');
      var dialog = qs('#clubDialog');
      var dialogBody = qs('#clubDialogBody');
      if (!tabsBox || !grid) return;

      var categories = ['全部', '学术科技', '文化艺术', '体育竞技', '志愿公益'];
      var activeCategory = '全部';
      var opener = null;
      var params = new URLSearchParams(window.location.search);
      var deepClubId = params.get('open');

      tabsBox.innerHTML = categories.map(function (category) {
        return '<button class="filter-chip' + (category === '全部' ? ' is-active' : '') + '" type="button" data-club-category="' + category + '" aria-pressed="' + (category === '全部') + '">' + category + '</button>';
      }).join('');

      function filtered() {
        return CampusData.clubs.filter(function (club) {
          return activeCategory === '全部' || club.category === activeCategory;
        });
      }

      var PHOTO_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="15" rx="2.5"/><circle cx="8.5" cy="10" r="1.6"/><path d="M4 17l5-4.5 4 3.2 3-2.4 4 3.7"/></svg>';

      function cardHtml(club, index) {
        var past = club.status === 'past';
        var label = past ? '近期动态' : '招新信息';
        return '<article class="club-card' + (past ? ' club-card--past' : '') + '" data-club-id="' + esc(club.id) + '" style="animation-delay:' + Math.min(index * 45, 200) + 'ms">' +
          '<div class="club-card__cover">' +
            '<img src="' + esc(club.cover) + '" alt="' + esc(club.name) + '封面插画" loading="lazy">' +
            '<span class="club-card__status club-card__status--' + club.status + '">' + esc(club.statusText) + '</span>' +
          '</div>' +
          '<div class="club-card__body">' +
            '<div class="club-card__top"><h3>' + esc(club.name) + '</h3><span class="tag tag--' + categoryTone(club.category) + '">' + esc(club.category) + '</span></div>' +
            '<p class="club-card__intro">' + esc(club.intro) + '</p>' +
            '<div class="club-card__recruit"><strong>' + label + '</strong><span>' + esc(club.recruit) + '</span></div>' +
            '<div class="club-card__foot">' +
              '<span class="club-card__photos">' + PHOTO_ICON + '活动照片 ' + club.gallery.length + ' 张</span>' +
              '<button class="club-card__link" type="button" data-club-open="' + esc(club.id) + '" aria-haspopup="dialog" aria-label="查看' + esc(club.name) + '详情">查看详情 <span class="arrow" aria-hidden="true">→</span></button>' +
            '</div>' +
          '</div>' +
        '</article>';
      }

      function render() {
        var list = filtered();
        grid.innerHTML = list.map(cardHtml).join('');
        if (empty) empty.hidden = list.length !== 0;
        if (countNode) countNode.innerHTML = '共展示 <strong>' + list.length + '</strong> 个社团';
      }

      function openClub(id) {
        if (!dialog || !dialogBody) return;
        var club = CampusData.clubs.filter(function (item) { return item.id === id; })[0];
        if (!club) return;
        var past = club.status === 'past';
        var label = past ? '近期动态' : '招新信息';
        opener = document.activeElement;
        var highlights = club.highlights.map(function (text) { return '<span class="club-modal__highlight">' + esc(text) + '</span>'; }).join('');
        var gallery = club.gallery.map(function (photo) {
          return '<figure class="club-gallery__item"><img src="' + esc(photo.src) + '" alt="' + esc(club.name) + '：' + esc(photo.caption) + '" loading="lazy"><figcaption>' + esc(photo.caption) + '</figcaption></figure>';
        }).join('');
        dialogBody.innerHTML =
          '<button class="modal__close" type="button" data-close-dialog aria-label="关闭社团详情">&times;</button>' +
          '<div class="club-modal__banner"><img src="' + esc(club.cover) + '" alt="' + esc(club.name) + '封面插画"></div>' +
          '<div class="club-modal__content">' +
            '<div class="club-modal__meta"><span class="tag tag--' + categoryTone(club.category) + '">' + esc(club.category) + '</span><span class="tag ' + (past ? 'tag--gray' : 'tag--orange') + '">' + esc(club.statusText) + '</span></div>' +
            '<h2 class="club-modal__title" id="clubDialogTitle">' + esc(club.name) + '</h2>' +
            '<p class="club-modal__lead">' + esc(club.intro) + '</p>' +
            '<section class="club-modal__section"><h3>社团简介</h3><p>' + esc(club.detail) + '</p><div class="club-modal__highlights">' + highlights + '</div></section>' +
            '<div class="club-modal__recruit' + (past ? ' club-modal__recruit--past' : '') + '"><h3>' + label + '</h3><p>' + esc(club.recruit) + '</p></div>' +
            '<section class="club-modal__section"><h3>活动掠影 <small>共 ' + club.gallery.length + ' 张</small></h3><div class="club-gallery">' + gallery + '</div></section>' +
          '</div>';
        document.body.classList.add('modal-open');
        if (typeof dialog.showModal === 'function') {
          if (!dialog.open) dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
        var closeBtn = qs('.modal__close', dialog);
        if (closeBtn) closeBtn.focus();
      }

      function closeClub() {
        if (!dialog) return;
        if (dialog.open) dialog.close();
        else dialog.removeAttribute('open');
      }

      tabsBox.addEventListener('click', function (event) {
        var btn = event.target.closest('[data-club-category]');
        if (!btn) return;
        activeCategory = btn.getAttribute('data-club-category');
        qsa('.filter-chip', tabsBox).forEach(function (chip) {
          var active = chip === btn;
          chip.classList.toggle('is-active', active);
          chip.setAttribute('aria-pressed', String(active));
        });
        render();
      });

      grid.addEventListener('click', function (event) {
        var card = event.target.closest('.club-card');
        if (!card) return;
        openClub(card.getAttribute('data-club-id'));
      });

      if (dialog) {
        dialog.addEventListener('click', function (event) {
          if (event.target === dialog || event.target.closest('[data-close-dialog]')) closeClub();
        });
        dialog.addEventListener('close', function () {
          document.body.classList.remove('modal-open');
          if (opener && typeof opener.focus === 'function' && document.body.contains(opener)) opener.focus({ preventScroll: true });
        });
        dialog.addEventListener('cancel', function () {
          document.body.classList.remove('modal-open');
        });
      }

      render();
      if (deepClubId && CampusData.clubs.some(function (item) { return item.id === deepClubId; })) {
        window.setTimeout(function () { openClub(deepClubId); }, 160);
      }
    }
  };

  /* ======================================================================
     五、失物招领控制器：发布 / 筛选 / 留言 / 状态 / 删除（localStorage）
     ====================================================================== */
  CampusPages.lostFound = {
    init: function () {
      var form = qs('#lostForm');
      var listEl = qs('#lostList');
      var empty = qs('#lostEmpty');
      var emptyTitle = qs('#lostEmptyTitle');
      var emptyDesc = qs('#lostEmptyDesc');
      var emptyReset = qs('#lostEmptyReset');
      var tabs = qsa('[data-lost-filter]');
      var totalNode = qs('#lostTotal');
      var visibleNode = qs('#lostVisible');
      if (!form || !listEl) return;

      var records = store.read(STORAGE_KEYS.lostFound, function () { return utils.clone(CampusData.lostFound); });
      var activeFilter = 'all';
      var openMessages = new Set();
      var STATUS_TEXT = { pending: '待处理', resolved: '已找到' };
      var FILTER_TEXT = { all: '全部', pending: '待处理', resolved: '已找到' };

      if (store.consumeRecovery()) {
        ui.toast('检测到本机缓存异常，失物招领已恢复为演示数据。', 'warning');
      }

      function persist() {
        return store.write(STORAGE_KEYS.lostFound, records);
      }

      function findRecord(id) {
        return records.filter(function (item) { return item.id === id; })[0] || null;
      }

      function counts() {
        var pending = records.filter(function (item) { return item.status !== 'resolved'; }).length;
        return { all: records.length, pending: pending, resolved: records.length - pending };
      }

      function updateStats() {
        var c = counts();
        tabs.forEach(function (tab) {
          var key = tab.getAttribute('data-lost-filter');
          var countEl = tab.querySelector('.filter-chip__count');
          if (countEl) countEl.textContent = String(c[key]);
          var active = key === activeFilter;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-pressed', String(active));
        });
        if (totalNode) totalNode.textContent = '共 ' + records.length + ' 条';
        var visible = records.filter(function (item) { return activeFilter === 'all' || item.status === activeFilter; }).length;
        if (visibleNode) visibleNode.innerHTML = '当前筛选：' + FILTER_TEXT[activeFilter] + ' · 显示 <strong>' + visible + '</strong> 条';
      }

      function messageHtml(msg) {
        return '<li class="msg-item' + (msg.isOwner ? ' msg-item--owner' : '') + '">' +
          '<div class="msg-item__head"><span class="msg-author">' + esc(msg.author) + '</span>' +
          (msg.isOwner ? '<span class="msg-owner-badge">发布者</span>' : '') +
          '<span class="msg-time">' + esc(format.dateTime(msg.createdAt)) + '</span></div>' +
          '<p class="msg-text">' + esc(msg.content) + '</p>' +
        '</li>';
      }

      function cardHtml(record) {
        var resolved = record.status === 'resolved';
        var isOpen = openMessages.has(record.id);
        var messages = Array.isArray(record.messages) ? record.messages : [];
        var isLost = record.type === 'lost';
        var panelId = 'msg-panel-' + record.id;
        var msgList = messages.length ? messages.map(messageHtml).join('') : '<li class="msg-empty">还没有留言，来说说你知道的线索吧。</li>';
        return '<article class="lost-card' + (resolved ? ' lost-card--resolved' : '') + '" data-lost-id="' + esc(record.id) + '">' +
          '<div class="lost-card__head">' +
            '<span class="lost-card__icon' + (isLost ? '' : ' lost-card__icon--found') + '" aria-hidden="true">' + (isLost ? '寻' : '招') + '</span>' +
            '<div class="lost-card__main">' +
              '<div class="lost-card__title-row"><h3 class="lost-card__title">' + esc(record.title) + '</h3><span class="tag ' + (resolved ? 'tag--green' : 'tag--orange') + '">' + STATUS_TEXT[resolved ? 'resolved' : 'pending'] + '</span>' + (resolved ? '' : '<span class="tag tag--gray">' + (isLost ? '寻物启事' : '招领启事') + '</span>') + '</div>' +
              '<p class="lost-card__desc">' + esc(record.description) + '</p>' +
              '<div class="lost-meta">' +
                '<span class="lost-meta__item"><span class="lost-meta__label">' + (isLost ? '丢失地点' : '拾获地点') + '</span>' + esc(record.location) + '</span>' +
                '<span class="lost-meta__item"><span class="lost-meta__label">' + (isLost ? '丢失时间' : '拾获时间') + '</span>' + esc(format.dateTime(record.occurredAt)) + '</span>' +
                '<span class="lost-meta__item"><span class="lost-meta__label">联系电话</span>' + esc(format.maskPhone(record.contact)) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          (isOpen ? '<div class="msg-panel" id="' + esc(panelId) + '">' +
            '<ul class="msg-list" aria-label="留言列表">' + msgList + '</ul>' +
            '<form class="msg-form" data-msg-form="' + esc(record.id) + '" novalidate>' +
              '<label class="sr-only" for="msg-author-' + esc(record.id) + '">你的昵称</label>' +
              '<input class="input" id="msg-author-' + esc(record.id) + '" name="author" type="text" maxlength="12" placeholder="你的昵称" autocomplete="off">' +
              '<label class="sr-only" for="msg-content-' + esc(record.id) + '">留言内容</label>' +
              '<input class="input" id="msg-content-' + esc(record.id) + '" name="content" type="text" maxlength="120" placeholder="留言，提供线索或补充说明…" autocomplete="off">' +
              '<button class="btn btn--primary" type="submit">发送</button>' +
            '</form>' +
            '<p class="msg-error" role="alert" aria-live="polite"></p>' +
          '</div>' : '') +
          '<div class="lost-card__foot">' +
            '<div class="lost-card__actions">' +
              '<button class="link-btn" type="button" data-lost-action="toggle-messages" aria-expanded="' + isOpen + '"' + (isOpen ? ' aria-controls="' + esc(panelId) + '"' : '') + '>' + (isOpen ? '收起留言' : '展开留言') + '（' + messages.length + '）</button>' +
              '<button class="link-btn" type="button" data-lost-action="toggle-status">' + (resolved ? '恢复待处理' : '标记已找到') + '</button>' +
              '<button class="link-btn link-btn--danger" type="button" data-lost-action="delete">删除</button>' +
            '</div>' +
            '<time class="lost-card__time">发布于 ' + esc(format.dateTime(record.createdAt)) + '</time>' +
          '</div>' +
        '</article>';
      }

      function render() {
        var list = records.filter(function (item) { return activeFilter === 'all' || item.status === activeFilter; });
        listEl.innerHTML = list.map(cardHtml).join('');
        listEl.hidden = list.length === 0;
        if (empty) {
          empty.hidden = list.length !== 0;
          if (emptyTitle) emptyTitle.textContent = records.length === 0 ? '还没有失物招领信息' : '暂无符合条件的记录';
          if (emptyDesc) emptyDesc.textContent = records.length === 0 ? '成为第一个发布信息的人，让遗失的物品早日回到主人身边。' : '可以切换其他状态查看，或发布一条新的失物 / 招领信息。';
          if (emptyReset) emptyReset.hidden = records.length === 0 || activeFilter === 'all';
        }
        updateStats();
      }

      function focusCard(id, selector) {
        var card = listEl.querySelector('.lost-card[data-lost-id="' + id + '"]');
        if (!card) return;
        var target = selector ? card.querySelector(selector) : null;
        if (target && typeof target.focus === 'function') target.focus({ preventScroll: false });
      }

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          activeFilter = tab.getAttribute('data-lost-filter') || 'all';
          render();
        });
      });

      if (emptyReset) {
        emptyReset.addEventListener('click', function () {
          activeFilter = 'all';
          render();
        });
      }

      /* ----- 发布表单：校验与提交 ----- */
      var FIELD_NAMES = ['type', 'title', 'description', 'location', 'occurredAt', 'contact'];

      function setLostErrors(errors) {
        FIELD_NAMES.forEach(function (name) {
          var errorNode = form.querySelector('[data-error-for="' + name + '"]');
          if (errorNode) errorNode.textContent = errors[name] || '';
        });
        ['title', 'description', 'location', 'occurredAt', 'contact'].forEach(function (name) {
          var field = form.elements[name];
          if (field) field.classList.toggle('is-invalid', Boolean(errors[name]));
          if (field) field.setAttribute('aria-invalid', errors[name] ? 'true' : 'false');
        });
        var segmented = form.querySelector('.segmented');
        if (segmented) segmented.classList.toggle('has-error', Boolean(errors.type));
        qsa('input[name="type"]', form).forEach(function (radio) { radio.setAttribute('aria-invalid', errors.type ? 'true' : 'false'); });
      }

      function clearFieldError(name) {
        if (!name) return;
        var errorNode = form.querySelector('[data-error-for="' + name + '"]');
        if (errorNode) errorNode.textContent = '';
        var field = form.elements[name];
        if (field && field.classList) {
          field.classList.remove('is-invalid');
          if (field.setAttribute) field.setAttribute('aria-invalid', 'false');
        }
        if (name === 'type') {
          var segmented = form.querySelector('.segmented');
          if (segmented) segmented.classList.remove('has-error');
          qsa('input[name="type"]', form).forEach(function (radio) { radio.setAttribute('aria-invalid', 'false'); });
        }
      }

      function validateLost(values) {
        var errors = {};
        if (values.type !== 'lost' && values.type !== 'found') errors.type = '请选择信息类型（寻物启事或招领启事）。';
        if (values.title.length < 2 || values.title.length > 40) errors.title = '请输入 2—40 个字的标题，说清楚物品与特征。';
        if (values.description.length < 5 || values.description.length > 300) errors.description = '请填写 5—300 个字的详细描述。';
        if (values.location.length < 2 || values.location.length > 40) errors.location = '请填写 2—40 个字的地点。';
        if (!values.occurredAt) {
          errors.occurredAt = '请选择丢失或拾获的时间。';
        } else {
          var when = new Date(values.occurredAt);
          if (isNaN(when.getTime())) errors.occurredAt = '时间格式不正确，请重新选择。';
          else if (when.getTime() > Date.now() + 5 * 60 * 1000) errors.occurredAt = '时间不能晚于当前时间。';
        }
        if (!/^1[3-9]\d{9}$/.test(values.contact)) errors.contact = '请输入正确的 11 位手机号码。';
        return errors;
      }

      form.addEventListener('input', function (event) { clearFieldError(event.target.name); });
      form.addEventListener('change', function (event) { clearFieldError(event.target.name); });

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var typeInput = form.querySelector('input[name="type"]:checked');
        var values = {
          type: typeInput ? typeInput.value : '',
          title: form.elements.title.value.trim(),
          description: form.elements.description.value.trim(),
          location: form.elements.location.value.trim(),
          occurredAt: form.elements.occurredAt.value,
          contact: form.elements.contact.value.trim()
        };
        var errors = validateLost(values);
        setLostErrors(errors);
        var errorKeys = Object.keys(errors);
        if (errorKeys.length) {
          var first = errorKeys[0];
          var focusTarget = first === 'type' ? form.querySelector('input[name="type"]') : form.elements[first];
          if (focusTarget && focusTarget.focus) focusTarget.focus();
          return;
        }
        var record = {
          id: utils.uid('lf'), type: values.type, title: values.title, description: values.description,
          location: values.location, occurredAt: values.occurredAt, contact: values.contact,
          status: 'pending', createdAt: format.dateTime(new Date()), messages: []
        };
        records.unshift(record);
        var saved = persist();
        form.reset();
        setLostErrors({});
        activeFilter = 'all';
        openMessages.delete(record.id);
        render();
        ui.toast(saved ? '信息发布成功，已加入待处理列表。' : '信息已发布到当前页面；本机存储不可用，刷新后将恢复演示数据。', saved ? 'success' : 'warning');
        focusCard(record.id, '[data-lost-action="toggle-messages"]');
      });

      /* ----- 卡片操作：展开留言 / 标记状态 / 删除 ----- */
      listEl.addEventListener('click', function (event) {
        var btn = event.target.closest('[data-lost-action]');
        if (!btn) return;
        var card = btn.closest('.lost-card');
        if (!card) return;
        var id = card.getAttribute('data-lost-id');
        var action = btn.getAttribute('data-lost-action');
        var record = findRecord(id);
        if (!record) return;

        if (action === 'toggle-messages') {
          var willOpen = !openMessages.has(id);
          if (willOpen) openMessages.add(id); else openMessages.delete(id);
          render();
          var selector = willOpen ? '.msg-form input[name="content"]' : '[data-lost-action="toggle-messages"]';
          focusCard(id, selector);
        } else if (action === 'toggle-status') {
          var markResolved = record.status !== 'resolved';
          record.status = markResolved ? 'resolved' : 'pending';
          var saved = persist();
          render();
          ui.toast(saved ? (markResolved ? '已标记为“已找到”，状态统计已更新。' : '已恢复为“待处理”，状态统计已更新。') : '状态已在当前页面更新；本机存储不可用，刷新后将恢复演示数据。', saved ? 'success' : 'warning');
          if (listEl.querySelector('.lost-card[data-lost-id="' + id + '"]')) focusCard(id, '[data-lost-action="toggle-messages"]');
        } else if (action === 'delete') {
          btn.disabled = true;
          ui.confirm({
            title: '确认删除这条记录？',
            message: '将永久删除「' + record.title + '」及其 ' + (record.messages ? record.messages.length : 0) + ' 条留言，本地数据无法恢复。',
            confirmText: '确认删除'
          }).then(function (ok) {
            if (!ok) { btn.disabled = false; return; }
            records = records.filter(function (item) { return item.id !== id; });
            openMessages.delete(id);
            var saved = persist();
            render();
            ui.toast(saved ? '记录已删除，相关留言已一并移除。' : '记录已从当前页面删除；本机存储不可用，刷新后将恢复演示数据。', saved ? 'success' : 'warning');
          });
        }
      });

      listEl.addEventListener('submit', function (event) {
        var msgForm = event.target.closest('[data-msg-form]');
        if (!msgForm) return;
        event.preventDefault();
        var id = msgForm.getAttribute('data-msg-form');
        var record = findRecord(id);
        if (!record) return;
        var authorInput = msgForm.elements.author;
        var contentInput = msgForm.elements.content;
        var errorNode = msgForm.parentNode.querySelector('.msg-error');
        var author = authorInput.value.trim();
        var content = contentInput.value.trim();
        var errors = [];
        authorInput.classList.remove('is-invalid');
        contentInput.classList.remove('is-invalid');
        if (!author) { errors.push('请填写昵称'); authorInput.classList.add('is-invalid'); }
        else if (author.length > 12) { errors.push('昵称最多 12 个字'); authorInput.classList.add('is-invalid'); }
        if (!content) { errors.push('请填写留言内容'); contentInput.classList.add('is-invalid'); }
        else if (content.length > 120) { errors.push('留言最多 120 个字'); contentInput.classList.add('is-invalid'); }
        if (errors.length) {
          if (errorNode) errorNode.textContent = errors.join('；') + '。';
          (authorInput.classList.contains('is-invalid') ? authorInput : contentInput).focus();
          return;
        }
        if (!Array.isArray(record.messages)) record.messages = [];
        record.messages.push({ id: utils.uid('msg'), author: author, content: content, createdAt: format.dateTime(new Date()), isOwner: false });
        var saved = persist();
        openMessages.add(id);
        render();
        ui.toast(saved ? '留言已发布。' : '留言已显示在当前页面；本机存储不可用，刷新后将恢复演示数据。', saved ? 'success' : 'warning');
        focusCard(id, '.msg-form input[name="content"]');
      });

      render();
    }
  };



  /* ======================================================================
     六、学生信息管理控制器：本地表单录入 / 表格展示 / 增删改查
     ====================================================================== */
  CampusPages.students = {
    init: function () {
      var form = qs('#studentForm');
      var tbody = qs('#studentBody');
      var countNode = qs('#studentCount');
      var footInfo = qs('#studentFootInfo');
      var footHint = qs('#studentFootHint');
      var submitBtn = qs('#studentSubmitBtn');
      var cancelBtn = qs('[data-student-cancel]');
      var resetBtn = qs('[data-student-reset]');
      if (!form || !tbody) return;

      var records = store.read(STORAGE_KEYS.students, function () { return utils.clone(CampusData.students); });
      var editingId = null;
      var flashId = null;
      var FIELDS = ['studentId', 'name', 'gender', 'majorClass', 'phone'];

      if (store.consumeRecovery()) {
        ui.toast('检测到本机缓存异常，学生信息已恢复为演示数据。', 'warning');
      }

      function sortRecords() {
        records.sort(function (a, b) {
          return String(a.studentId).localeCompare(String(b.studentId), 'zh-CN', { numeric: true });
        });
      }

      function persist() {
        return store.write(STORAGE_KEYS.students, records);
      }

      function findRecord(id) {
        return records.filter(function (item) { return item.id === id; })[0] || null;
      }

      function rowHtml(student) {
        var editing = student.id === editingId;
        var isFlash = student.id === flashId;
        return '<tr class="' + (editing ? 'is-editing ' : '') + (isFlash ? 'is-flash' : '') + '" data-student-row="' + esc(student.id) + '">' +
          '<td class="cell-id">' + esc(student.studentId) + '</td>' +
          '<td class="cell-name">' + esc(student.name) + '</td>' +
          '<td>' + esc(student.gender) + '</td>' +
          '<td>' + esc(student.majorClass) + '</td>' +
          '<td>' + esc(format.maskPhone(student.phone)) + '</td>' +
          '<td><div class="cell-actions">' +
            '<button class="table-action table-action--edit" type="button" data-student-action="edit" data-student-id="' + esc(student.id) + '" aria-label="编辑 ' + esc(student.name) + ' 的信息">编辑</button>' +
            '<button class="table-action table-action--delete" type="button" data-student-action="delete" data-student-id="' + esc(student.id) + '" aria-label="删除 ' + esc(student.name) + ' 的信息">删除</button>' +
          '</div></td>' +
        '</tr>';
      }

      function render() {
        sortRecords();
        if (!records.length) {
          tbody.innerHTML = '<tr class="table-empty"><td colspan="6">暂无学生信息，请在左侧表单录入第一位学生。</td></tr>';
        } else {
          tbody.innerHTML = records.map(rowHtml).join('');
        }
        flashId = null;
        if (countNode) countNode.textContent = '共 ' + records.length + ' 人 · 本地演示数据';
        if (footInfo) footInfo.textContent = records.length ? '显示全部 ' + records.length + ' 条记录 · 按学号升序' : '当前暂无记录';
        if (footHint) {
          var editing = editingId ? findRecord(editingId) : null;
          footHint.textContent = editing ? '正在编辑：' + editing.name + '（' + editing.studentId + '）' : '增 / 删 / 改后即时刷新';
        }
      }

      /* ----- 表单错误提示与编辑状态 ----- */
      function setErrors(errors) {
        FIELDS.forEach(function (name) {
          var field = form.elements[name];
          var node = form.querySelector('[data-error-for="' + name + '"]');
          if (node) node.textContent = errors[name] || '';
          if (field) {
            field.classList.toggle('is-invalid', Boolean(errors[name]));
            field.setAttribute('aria-invalid', errors[name] ? 'true' : 'false');
          }
        });
      }

      function clearError(name) {
        if (!name || FIELDS.indexOf(name) === -1) return;
        var field = form.elements[name];
        var node = form.querySelector('[data-error-for="' + name + '"]');
        if (node) node.textContent = '';
        if (field) {
          field.classList.remove('is-invalid');
          field.setAttribute('aria-invalid', 'false');
        }
      }

      function updateMode() {
        var editing = editingId ? findRecord(editingId) : null;
        if (submitBtn) submitBtn.textContent = editing ? '保存修改' : '保存录入';
        if (cancelBtn) cancelBtn.hidden = !editing;
        var panel = form.closest('.student-form-panel');
        var modeHint = qs('#studentModeHint');
        if (panel) panel.classList.toggle('is-editing', Boolean(editing));
        if (modeHint) modeHint.textContent = editing ? '正在编辑：' + editing.name + '（' + editing.studentId + '）' : '学号录入后不可重复，所有字段均为必填项。';
        if (footHint) footHint.textContent = editing ? '正在编辑：' + editing.name + '（' + editing.studentId + '）' : '增 / 删 / 改后即时刷新';
      }

      function resetEditing(shouldRender) {
        editingId = null;
        form.reset();
        setErrors({});
        updateMode();
        if (shouldRender) render();
      }

      function validateStudent(values, excludeId) {
        var errors = {};
        if (!/^\d{8,12}$/.test(values.studentId)) errors.studentId = '学号须为 8—12 位数字。';
        else if (records.some(function (item) { return item.id !== excludeId && item.studentId === values.studentId; })) errors.studentId = '该学号已存在，请核对后再录入。';
        if (values.name.length < 2 || values.name.length > 20) errors.name = '姓名长度须为 2—20 个字符。';
        if (values.gender !== '男' && values.gender !== '女') errors.gender = '请选择性别。';
        if (values.majorClass.length < 2 || values.majorClass.length > 30) errors.majorClass = '请填写 2—30 个字符的专业班级。';
        if (!/^1[3-9]\d{9}$/.test(values.phone)) errors.phone = '请输入正确的 11 位手机号码。';
        return errors;
      }

      function readValues() {
        return {
          studentId: form.elements.studentId.value.trim(),
          name: form.elements.name.value.trim(),
          gender: form.elements.gender.value,
          majorClass: form.elements.majorClass.value.trim(),
          phone: form.elements.phone.value.trim()
        };
      }

      form.addEventListener('input', function (event) { clearError(event.target.name); });
      form.addEventListener('change', function (event) { clearError(event.target.name); });

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var values = readValues();
        var currentId = editingId;
        var errors = validateStudent(values, currentId);
        setErrors(errors);
        var errorKeys = Object.keys(errors);
        if (errorKeys.length) {
          var firstField = form.elements[errorKeys[0]];
          if (firstField && firstField.focus) firstField.focus();
          return;
        }
        var now = format.dateTime(new Date());
        var saved;
        var message;
        if (currentId && findRecord(currentId)) {
          var target = findRecord(currentId);
          target.studentId = values.studentId;
          target.name = values.name;
          target.gender = values.gender;
          target.majorClass = values.majorClass;
          target.phone = values.phone;
          target.updatedAt = now;
          saved = persist();
          flashId = target.id;
          resetEditing(false);
          render();
          message = saved ? '学生信息修改成功，已原位更新并保存到本机。' : '学生信息已在当前页面更新；本机存储不可用，刷新后将恢复演示数据。';
          ui.toast(message, saved ? 'success' : 'warning');
        } else {
          var record = {
            id: utils.uid('stu'), studentId: values.studentId, name: values.name, gender: values.gender,
            majorClass: values.majorClass, phone: values.phone, createdAt: now, updatedAt: now
          };
          records.push(record);
          saved = persist();
          flashId = record.id;
          resetEditing(false);
          render();
          message = saved ? '已新增学生「' + record.name + '」，名单按学号升序排列。' : '学生已添加到当前页面；本机存储不可用，刷新后将恢复演示数据。';
          ui.toast(message, saved ? 'success' : 'warning');
        }
        form.elements.studentId.focus();
      });

      if (resetBtn) resetBtn.addEventListener('click', function () { resetEditing(true); });
      if (cancelBtn) cancelBtn.addEventListener('click', function () {
        resetEditing(true);
        if (form.elements.studentId) form.elements.studentId.focus();
      });

      tbody.addEventListener('click', function (event) {
        var btn = event.target.closest('[data-student-action]');
        if (!btn) return;
        var id = btn.getAttribute('data-student-id');
        var action = btn.getAttribute('data-student-action');
        var record = findRecord(id);
        if (!record) return;

        if (action === 'edit') {
          editingId = id;
          FIELDS.forEach(function (name) { form.elements[name].value = record[name]; });
          setErrors({});
          render();
          updateMode();
          var panel = form.closest('.student-form-panel');
          var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (panel && typeof panel.scrollIntoView === 'function') panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
          form.elements.studentId.focus({ preventScroll: true });
          form.elements.studentId.select();
        } else if (action === 'delete') {
          btn.disabled = true;
          ui.confirm({
            title: '确认删除该学生信息？',
            message: '将删除「' + record.name + '（' + record.studentId + '）」的全部信息，本地数据无法恢复。',
            confirmText: '确认删除'
          }).then(function (ok) {
            if (!ok) { btn.disabled = false; return; }
            var wasEditing = editingId === id;
            records = records.filter(function (item) { return item.id !== id; });
            if (wasEditing) resetEditing(false);
            var saved = persist();
            render();
            ui.toast(saved ? '已删除「' + record.name + '」的学生信息。' : '记录已从当前页面删除；本机存储不可用，刷新后将恢复演示数据。', saved ? 'success' : 'warning');
          });
        }
      });

      resetEditing(false);
      render();
    }
  };

  /* ======================================================================
     七、个人中心：团队成员互链 + 成员个人主页
     ====================================================================== */
  CampusPages.personal = {
    init: function () {
      var grid = qs('#teamGrid');
      if (!grid) return;
      grid.innerHTML = CampusData.members.map(function (member, index) {
        return '<article class="team-card tone-' + esc(member.tone) + ' reveal" style="transition-delay:' + (index * 70) + 'ms">' +
          '<span class="team-card__avatar" aria-hidden="true">' + esc(member.initial) + '</span>' +
          '<h3>' + esc(member.name) + '</h3>' +
          '<p class="team-card__role">' + esc(member.role) + '</p>' +
          '<p class="team-card__class">' + esc(member.className) + '</p>' +
          '<div class="team-card__tags">' + member.tags.map(function (tag) { return '<span class="team-card__tag">' + esc(tag) + '</span>'; }).join('') + '</div>' +
          '<a class="btn btn--secondary btn--sm" href="member.html?id=' + encodeURIComponent(member.id) + '" aria-label="查看' + esc(member.name) + '的个人主页">查看个人页 <span class="arrow" aria-hidden="true">→</span></a>' +
        '</article>';
      }).join('');
      ui.reveal(grid);
    }
  };

  CampusPages.member = {
    init: function () {
      var card = qs('#memberCard');
      if (!card) return;
      var params = new URLSearchParams(window.location.search);
      var id = params.get('id');
      var member = CampusData.members.filter(function (item) { return item.id === id; })[0] || null;
      if (!member) {
        card.className = 'member-card';
        card.innerHTML = '<div class="member-body"><h1>未找到这位成员</h1><p>请从团队列表选择成员，查看其项目分工与负责模块。</p><p class="member-back"><a class="btn btn--primary" href="index.html">返回团队列表</a></p></div>';
        return;
      }
      document.title = member.name + ' · 个人主页 | 校园综合网站';
      card.className = 'member-card tone-' + member.tone;
      card.innerHTML =
        '<header class="member-hero">' +
          '<span class="member-hero__avatar" aria-hidden="true">' + esc(member.initial) + '</span>' +
          '<div class="member-hero__info"><span class="member-hero__label">校园综合网站 · 项目成员</span><h1>' + esc(member.name) + '</h1><p>' + esc(member.role) + ' · ' + esc(member.className) + '</p></div>' +
        '</header>' +
        '<div class="member-body">' +
          '<div class="member-facts">' +
            '<div class="member-fact"><span class="member-fact__label">所属班级</span><span class="member-fact__value">' + esc(member.className) + '</span></div>' +
            '<div class="member-fact"><span class="member-fact__label">项目角色</span><span class="member-fact__value">' + esc(member.role) + '</span></div>' +
            '<div class="member-fact"><span class="member-fact__label">负责页面</span><span class="member-fact__value"><a class="text-link" href="' + esc(member.pageHref) + '">' + esc(member.pageName) + ' →</a></span></div>' +
            '<div class="member-fact"><span class="member-fact__label">公共任务</span><span class="member-fact__value">' + esc(member.publicTask) + '</span></div>' +
          '</div>' +
          '<section class="member-section"><h2>项目职责</h2><p>' + esc(member.duty) + '</p></section>' +
          '<section class="member-section"><h2>负责模块</h2><a class="member-module" href="' + esc(member.pageHref) + '"><div><strong>' + esc(member.pageName) + '</strong><span>' + esc(member.moduleDesc) + '</span></div><span class="arrow" aria-hidden="true">→</span></a></section>' +
          '<div class="member-back"><a class="btn btn--ghost" href="index.html"><span class="arrow arrow--back" aria-hidden="true">←</span> 返回个人中心</a></div>' +
        '</div>';
    }
  };

  /* ======================================================================
     启动：按 body[data-page] 初始化对应页面控制器
     ====================================================================== */
  var PAGE_CONTROLLERS = {
    'home': 'home',
    'news': 'news',
    'clubs': 'clubs',
    'lost-found': 'lostFound',
    'students': 'students',
    'personal': 'personal',
    'member': 'member'
  };

  function bootPages() {
    var page = document.body ? document.body.getAttribute('data-page') : '';
    var key = PAGE_CONTROLLERS[page];
    var controller = key ? CampusPages[key] : null;
    if (controller && typeof controller.init === 'function') {
      controller.init();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPages);
  } else {
    bootPages();
  }

})(window, document);
