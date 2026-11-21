const translatedHeadlines = [
  'PS5 玩家开玩前需更新系统至 26.07-14.23.00',
  '《GTA 6》获 2026 年 TGA 八项提名，名单列出 Lucia 配音演员',
  '迈阿密推出 Vice City Cubano 与 Spice City 主题三明治',
  '天气频道公开六张《GTA 6》天气截图并介绍天气系统',
  'Twitch 推出《GTA 6》直播徽章，并将赠送 1 万份终极版',
  '《NBA 2K27》第三赛季将开启 Vice City 主题活动',
  '《GTA 6》出现第二个发售前更新，Rockstar 尚未发布说明',
  '玩家称部分提前拿到的盒装版缺少下载码或兑换码已被使用',
  'Rockstar 高管称《GTA 6》首次尝试通过机制鼓励玩家共情',
  '媒体称《GTA 6》内将有动画节目《Macca & Friends》',
  '彭博纪录片提及线上模式或晚一年推出，Jason Schreier 澄清这不是内幕消息',
  '迈阿密账号 Only in Dade 发布两段疑似游戏画面，媒体称 Rockstar 转发过其中一段',
  'Pocketpair 给员工五天假期玩《GTA 6》，Logitech 也安排游戏日',
  'Openreach 称《GTA 6》预载令英国网络流量增长约 33%',
  'Rockstar North 负责人谈《GTA》系列走出美国：未来“永远别说不可能”',
  'Take-Two CEO 称公司无需出售，也未排除《GTA》影视改编',
  'Take-Two 称将继续支持《GTA Online》，但尚未公布《GTA 6》线上模式',
  '英国唱片店计划在发售前举办《GTA 6》原声试听活动',
  'YouTube 将在发售日举办 24 小时《GTA 6》直播，并提前安排节目',
  '韩国分级委员会以 3 比 3 投票后，将《GTA 6》评为仅限成人',
  '日本商店页面显示《GTA 6》容量更小，且分级标识未列性与毒品内容',
  '索尼与微软称《GTA 6》分别是自家商店预购量最高游戏，未披露数字',
  '《GTA 6》已开放预载：Rockstar 确认 30 帧目标及主机功能',
  'Selfridges 伦敦开设 Vice City 主题店，陈列标价百万英镑的 Grotti 跑车',
  'Take-Two 称《GTA 6》预购表现远超预期，但未公开具体数量',
  'Rockstar 迈阿密音乐节公布阵容并开启抽票',
  'Take-Two CEO 谈 AI、盗版及 PC 与主机市场规模',
  '前 Rockstar 技术负责人认为 AI 或会促使《GTA 6》PC 版提前推出',
  'Take-Two CEO 谈公司旗下畅销系列及盗版问题',
  'Rockstar 发布《GTA 6》发售图库与全新截图',
  '研究机构估算《GTA 6》预购收入或达 7.51 亿美元，数据尚未证实',
  'Xbox 推出鳄鱼主题特别版 Series X 抽奖，宣传未提及《GTA 6》',
  '《GTA 6》预载提前至 11 月 10 日开放，主机版容量约 212GB',
  'Rockstar 将提供可打印 Leonida 地图与海报，实体版另售',
  'Justice 为《GTA 6》创作的 30 首配乐将于 12 月发行',
  '《南方公园》节目出现约 17 秒疑似《GTA 6》片段',
  '《Edge》杂志披露 Rockstar 展示的 90 分钟实机演示内容',
  '迈阿密戴德县公布 390 万美元《GTA 6》宣传合作方案',
  '《Devil Woman》曾出现在宣传视频，演唱者称自己不太了解《GTA》',
  '调查称近三成美国主机与 PC 玩家计划购买《GTA 6》',
  'Rockstar 英国员工将在发售周投票决定是否承认工会',
  '迈阿密市区开始以 Vice City 风格布置，媒体称为发售宣传',
  '美国酒标数据库出现佛州啤酒品牌 Pißwasser 与 Patriot，尚待证实',
  'Jason Schreier 称 Rockstar 曾尝试替换武器轮盘，最终仍保留',
  'Rockstar 开发者称《GTA 6》开发过程“从未完全定型”',
  '巴黎附近巨幅《GTA 6》广告画面未出现封面上的两把枪',
  '《GTA 6》符合 2026 年 TGA 参评资格，距截止日期仅一天',
  'Rockstar 发布《GTA 6》发售预告片',
  'Rockstar 与遭解雇工会成员的法庭听证延至 11 月举行',
  '彭博称 Take-Two CEO 听闻《GTA 6》第二次延期时反应惊讶',
  '彭博报道：早期《GTA》项目曾考虑覆盖南北美洲',
  'Rockstar 否认《GTA 6》成本超过 15 亿美元，但未公布预算',
  '报道称《GTA 6》PC 版计划于 2027 年初推出',
  '《GTA 5》将于《GTA 6》发售前退出 PlayStation Plus 高级档',
  'Rockstar 人力资源主管就工会争议接受质询，Kotaku 报道',
  '任天堂美国总裁谈 Switch 2 版《GTA 6》：目前没有消息可公布',
  'Rockstar 公布《GTA 6》六个电台及点播播客功能',
  '澳大利亚公平工作机构发布玩《GTA 6》请无薪假的指南',
  'Rockstar 负责人称《GTA 6》部分任务需要玩家准备资金',
  'Xbox 称《GTA 6》不会独占云串流，也不会串流到 PC',
  'Rockstar 编剧称 Jason 的军旅背景并非要表达特定立场',
  '迈阿密戴德警长办公室称反对《GTA》宣传是因涉及公共财产',
  'Rockstar 称《GTA 6》的讽刺内容不会针对具体真实人物',
  'Rockstar 为《GTA 6》在洛杉矶组建行人对话写作团队',
  'Dan Houser 称自己还没看《GTA 6》长篇展示，打算尽量避开',
  '迈阿密热火队或将在《GTA 6》发售前以 Vice City 名义比赛',
  '《GTA 6》获 ESRB 成熟级与 PEGI 18 级分级',
  'Warhorse 联合创始人希望《GTA 6》推动游戏涨价',
  'Rockstar 向创作者寄出包含打火机与帽子的《GTA 6》周边礼包',
  'Take-Two 与微软签署覆盖 Xbox 全设备的新发行授权协议',
  '报道称索尼日本将对 PS5 Pro 限购，要求账号有 60 小时游戏记录',
  'Rockstar 称 Leonida 是系列目前最大地图，约为《GTA 5》两倍',
  'Rockstar 团队曾与前警察交流并夜间实地考察佛罗里达',
  '《GTA 6》未入围 2026 金摇杆奖，颁奖时间早于游戏发售',
  'Xbox 负责人称《GTA 6》预购比例与自家主机份额相近',
  'Rockstar 典藏盒售价 399.99 美元，但不含游戏本体',
  '迈阿密体育馆挂出“欢迎来到 Vice City”标牌',
  '美国多座城市出现带有《GTA 6》美术的 Spotify 广告牌，合作关系未确认',
  'Take-Two CEO 称 PC 对公司越来越重要，并解释《GTA 6》延期',
  'Rockstar 宣布《GTA 6》原声专辑包含 34 首原创歌曲',
  'Take-Two CEO 称《GTA 6》仍需营销，品牌认知只是其中一环',
  'Twitch CEO 预计《GTA 6》多人模式会在 2027 年推出',
  '《南方公园》第 29 季首集拿《GTA 6》11 月发售开玩笑',
  'Travis Scott、Keith Richards 等名人发布疑似《GTA 6》预热内容',
  '演员 Stephen Root 称自己参与《GTA 6》，据称饰演 Brian Heder',
  'Rockstar 在工会听证中提及无人机监视与勒索指控，双方说法不同',
  '《吉尼斯世界纪录玩家版 2027》收录《GTA 6》预告片观看纪录',
  '迈阿密海滩市议会以 4 比 3 通过推进《GTA 6》宣传合作',
  'Rockstar 遭解雇员工在格拉斯哥举行集会，双方对解雇原因说法不同',
  'Circana 数据显示《GTA 6》长篇展示当周美国 PS5 与 Xbox 销量上升',
  '《GTA 6》DualSense 手柄开启预购，玩家遇到排队及转售问题',
  '经济学家估算《GTA 6》发售日请病假造成的损失或达 10 亿美元',
  'Rockstar 负责人称《GTA 6》车辆加油过程会很快',
  '英国 PS5 与 Xbox 销量在《GTA 6》长篇展示后增长约三分之一',
  '迈阿密戴德警长与地方官员反对 Vice City 宣传活动',
  '索尼公布《GTA 6》主题 DualSense 手柄并再次介绍触觉反馈',
  'Rockstar 官网新增 30 张《GTA 6》长篇展示截图',
  '数据机构估算《GTA 6》相关直播反应视频峰值观众达 397 万',
  'Digital Foundry 称《GTA 6》长篇展示呈现了令人印象深刻的实时画面',
  'Kinda Funny 称 Rockstar 表示《GTA 6》没有内购与生成式 AI',
  '媒体称 Rockstar 负责人表示《GTA 6》目标 30 帧，60 帧模式未定',
  '报道称《GTA 6》地图约为《荒野大镖客 2》的三倍',
  '《GTA 6：分量十足的一瞥》公开 26 分钟游戏内画面',
  'Rob Nelson 向《Fami通》介绍任务中 Jason 与 Lucia 的切换限制',
  'Rockstar 为《GTA 6》简化了冰箱补货系统',
  'Rockstar 负责人称《GTA 6》将按计划推出',
  'Rockstar 介绍犯罪档案与基于目击者的通缉系统',
  'Jason 与 Lucia 将共同犯罪，二人的关系会影响故事发展',
  '媒体前瞻称角色体型会受饮食与锻炼影响，Rockstar 扩大团队规模',
  '《NBA 2K27》新赛季预告疑似暗示《GTA 6》主题内容',
  '遭解雇的 Rockstar 员工称不应抵制《GTA 6》',
  '报道称某陆军营为续约士兵提供《GTA 6》发售期四天假',
  '索尼广告列出《GTA 6》即将登陆 PS5，引发玩家对实体版计划的讨论',
  'Sensor Tower 估算《GTA 6》预购中终极版占比达 89%',
  'Take-Two CEO 称 Netflix 长篇展示只是“开胃菜”，后续还会营销',
  'Take-Two CEO 称售价 80 美元的《GTA 6》会是“非常划算”的游戏',
  'Take-Two 重申《GTA 6》将于 11 月 19 日发售，预购开局强劲',
  'Take-Two CEO 不排除《GTA 6》未来推出光盘版',
  'Take-Two CEO 不担心 Rockstar 工会争议影响《GTA 6》',
  'Take-Two 报告净预订额 13.9 亿美元，《GTA 5》销量突破 2.3 亿',
  'WWE 申请注册“Vice City”商标，申请时间距《GTA 6》发售约 15 周',
  '《GTA 5》演员称曾试镜《GTA 6》60 多个角色，未收到 Rockstar 回复',
  'Rockstar 宣布《GTA 6：分量十足的一瞥》将在 Netflix 首播',
  'Rockstar 客服页面称盒装版区域锁定规则仅适用于 PS5',
  'Rockstar 页面称日本盒装兑换码将在游戏发售 170 天后过期',
  'Rockstar 工会称与管理层首次会面是“朝正确方向迈出的一步”',
  'Newzoo 称《GTA 6》预购势头或创纪录，并质疑 10 亿美元传闻',
  '前 Rockstar 制作人称《GTA 6》首发不登陆 PC 与资源分配有关',
  '报道称澳大利亚或要求《GTA 6》进行年龄验证，违规罚款可达 4950 万澳元',
  '索尼称将于 2028 年 1 月停止为新游戏生产 PlayStation 光盘',
  'Rockstar 工会成员指控加班与薪资差异，Take-Two 称将安排会谈',
  'IWGB 称 Rockstar 英国员工寻求正式工会承认',
  '俄罗斯议员批评《GTA 6》带有“美国主义气息”',
  'Rockstar 预购广告标注“PS5 上体验最佳”，未出现 Xbox 标识',
  '被解雇的 Rockstar QA 员工称自己可能不会购买《GTA 6》',
  '微软称 Xbox 的《GTA 6》预购订单创纪录',
  '《好莱坞报道者》消息人士称《GTA 6》首发及之后数月都不会有光盘版',
  '分析师预测《GTA 6》首日销量可能达到 2500 万至 3000 万份',
  'PS5 新增《GTA 6》开机画面，PlayStation App 换上主题配色',
  '两家零售商因盒装版仅含兑换码而下架《GTA 6》',
  '《GTA 6》开启预购：标准版 79.99 美元，盒装不含光盘',
  'Rockstar 新增 63 张截图，展示经典车收藏、销赃人和个人车库',
  '索尼称《GTA 6》在 PS5 上体验最佳，但未公布性能细节',
  'Rockstar 更新官网，加入 Vice City 日落全景滚动视图',
  'Rockstar 公布《GTA 6》封面并确认预购日期',
  '英国法庭拒绝 Rockstar 删除工会案件中的列入黑名单指控',
  '分析师依据 Reddit 流量估算《GTA 6》首日销量或达 4600 万份',
  'PS4 与 Xbox One 玩家可免费升级《GTA 5》新主机版',
  'Take-Two CEO 在街头采访中称《GTA 6》将于 11 月 19 日发售',
  '《Fable》改至次年 2 月推出，开发商称是为了避开《GTA 6》',
  'Furyu 坚持旗下游戏仍按 11 月 5 日发售：“也许我们没那么害怕”',
  'Take-Two CEO 解释《GTA 6》首发为何暂不登陆 PC',
  '《GTA VI》地图面积估算的来源与计算方式',
  '《GTA 6》宣布延期至 2026 年 11 月 19 日',
  'Rockstar 发布《GTA 6》第二支预告片',
  '《GTA 6》从 2025 年秋季延期至 2026 年 5 月 26 日',
  '《GTA 6》正式公布：系列将重返 Vice City'
];

const statusNames = { confirmed: '已确认', reported: '媒体报道', unconfirmed: '未证实' };
const search = document.querySelector('#archive-search');
const list = document.querySelector('#archive-items');
const empty = document.querySelector('#archive-empty');
const result = document.querySelector('#archive-result');
let activeStatus = 'all';

function renderArchive(entries) {
  const query = search.value.trim().toLocaleLowerCase();
  const filtered = entries.filter((entry) => {
    const matchesStatus = activeStatus === 'all' || entry.status === activeStatus;
    const matchesQuery = !query || `${entry.title} ${entry.summary} ${entry.date} ${entry.status} ${entry.url}`.toLocaleLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });
  result.textContent = `显示 ${filtered.length} / ${entries.length} 条`;
  empty.hidden = filtered.length !== 0;
  list.innerHTML = filtered.map((entry, index) => `
    <article class="archive-item">
      <time datetime="${entry.dateIso}">${entry.dateLabel}</time>
      <span class="archive-status status-${entry.status}">${statusNames[entry.status]}</span>
      <h2>${entry.title}</h2>
      <p>${entry.summary}</p>
      <a href="${entry.url}" target="_blank" rel="noreferrer" aria-label="查看${entry.title}的原报道出处">查看出处 ↗</a>
    </article>`).join('');
}

const inlineList = document.querySelector('#inline-archive-items');
const inlineSearch = document.querySelector('#inline-archive-search');
const inlineEmpty = document.querySelector('#inline-archive-empty');

fetch('/gtavi-cn/archive-data.json')
  .then((response) => response.json())
  .then((sourceEntries) => {
    const entries = sourceEntries.map((entry, index) => ({
      ...entry,
      title: translatedHeadlines[index] || '查看原档案条目',
      summary: entry.summaryCn || '查看来源档案中的媒体报道与原文链接。',
      dateLabel: entry.dateIso.replaceAll('-', '.')
    }));
    if (search && list) {
      renderArchive(entries);
      search.addEventListener('input', () => renderArchive(entries));
      document.querySelectorAll('.archive-filter').forEach((button) => {
        button.addEventListener('click', () => {
          document.querySelector('.archive-filter.active').classList.remove('active');
          button.classList.add('active');
          activeStatus = button.dataset.status;
          renderArchive(entries);
        });
      });
    }
    if (inlineList) {
      const renderInline = () => {
        const query = inlineSearch.value.trim().toLocaleLowerCase();
        const filtered = entries.filter((entry) => !query || `${entry.title} ${entry.summary} ${entry.dateLabel} ${entry.status} ${entry.url}`.toLocaleLowerCase().includes(query));
        inlineList.innerHTML = filtered.map((entry) => `
          <details class="inline-archive-entry">
            <summary><time datetime="${entry.dateIso}">${entry.dateLabel}</time><span class="archive-status status-${entry.status}">${statusNames[entry.status]}</span><strong>${entry.title}</strong><span class="inline-open-label">展开要点 +</span></summary>
            <div class="inline-archive-body"><p>${entry.summary}</p><div><span>中文译编摘要 · ${statusNames[entry.status]}</span><a href="${entry.url}" target="_blank" rel="noreferrer">查看原报道出处 ↗</a></div></div>
          </details>`).join('');
        inlineEmpty.hidden = filtered.length !== 0;
      };
      renderInline();
      inlineSearch.addEventListener('input', renderInline);
    }
  })
  .catch(() => {
    if (result && empty) {
      result.textContent = '档案暂时无法载入';
      empty.hidden = false;
    }
    if (inlineEmpty) {
      inlineEmpty.textContent = '新闻档案暂时无法载入。';
      inlineEmpty.hidden = false;
    }
  });

