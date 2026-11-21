(() => {
  const chapters = [
    { name: "第一章", missions: [
      "Prologue", "Gone Fishing", "Gear Up", "Just A Scratch", "Lab Fees", "Unwanted Attention", "Pipework", "Hey Arnold!", "Island Dreams", "Feng Shui", "Coming Home", "Buck Me", "Clean Up After Donnie", "Down To Earth", "Clear Skies", "Day Release", "Swamped", "Don Gone", "Recalibration", "Tourist Trap", "Home Sweet Home", "Discharge Time"
    ]},
    { name: "第二章", missions: [
      "What’s in the Bag?", "Take Care of Jason", "Overnight Charges", "Just Moved In", "Girl’s Trip", "Pick Up A Gun", "Moses", "New Look", "How Do I Look?", "Painkiller Supplier", "Ambulance Chaser", "Check Out McKittrick Farm", "Behind on Payments", "Slam Dunk", "Collect Chemicals for Kyle", "Daily Driver", "Breakfast Run", "Coffee Break", "Thrillbillies", "Twist Wrist, Smash, Grab", "Hit Avery Pawn", "Hit Kingpin Bowling", "Impounded Vehicle", "Prepare for Vice City", "Veteran Hunted", "Afternoon Delight", "Checking Out"
    ]},
    { name: "第三章", missions: [
      "Welcome to Vice City", "Dealer’s Choice", "Dubious Provenance", "Mami Knows Best", "Get Your Wheels", "Join a Street Race", "Here, Kitty Kitty", "Send Money to Lorena", "Encrypted Hard Drive", "Boobie Time", "Buddy?", "Meet the Heders", "Yasmani’s Jewelry Jobs", "Bumper to Bumper", "Car Service", "Send More Money to Lorena", "Top Billing", "First Impressions", "Crosstown Traffic", "Credit Check", "Clonin’ Keys, Makin’ Gs", "Ride Or Die", "Raul’s Next Job", "Race Against Yago", "Sinfrontera National Bank", "Security Expert", "Caught Slipping", "Heist Planning", "Company Property", "Safe Word", "The Missing Link", "Mall Rats", "Brother to Brother", "Cooties", "Hidden Charges", "Bricked Up", "South Leonida Real Estate", "The Cartel Heist"
    ]},
    { name: "第四章", missions: [
      "Ocean Beach", "Another Life", "Pool Day", "Company Cars", "Lawyer Up", "Heavy Lifting", "It’s A Date!", "Party Hard", "Pay Abe’s Fee", "Photo/Shoot", "Bad Driver!", "Attend Eddie Acosta’s Party", "Making Gainz", "Blood Sweat and Gear", "Too Much Baggage", "Watch It", "Amateur Hour", "Call Nate", "Cash Injections", "Dirty Work", "Nate Will Be in Touch", "Adventures in Babysitting", "Rafa’s Kidnapping", "Fresh Evidence", "Child’s Play", "This Is a Free Call From…", "Power Play", "Close Surveillance", "Delivery Method", "Team Building", "Fully Catered", "Heist Plans in Place", "Headliners", "VCIA Takedown", "Tie Up Loose Ends", "That’s Where The Money Is…", "Call Valentina Back", "Sunset", "Starting From Zero"
    ]},
    { name: "第五章", missions: [
      "Bird in the Hand", "Taking Liberties", "Doggie Bag", "VC Baby", "Operation Savage Glory", "Honest Abe", "Unfinished Business", "Pay Abe’s Fee", "Protective Custody", "The End of the Road"
    ]}
  ];

  const guides = [
    { id: "prologue", chapter: "第一章", title: "Prologue｜序章", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-prologue-mission-walkthrough/", spoiler: false, steps: [
      "监狱段先熟悉对话：靠近角色后按住互动键，再选问候、挑衅或缓和等反应；按提示跟随警卫前往办公室。",
      "闪回进入贷款店后，瞄准柜台并按提示威吓店员，等现金放到柜台再逐份收取。被人扑倒时立刻按近战键挣脱。",
      "警报响起后沿屋顶与修车间逃跑路线前进，按跳跃键翻越障碍。此段无论成功脱逃还是被捕都会继续剧情；若暂时甩开警方，跟地图标记回咖啡店。"
    ]},
    { id: "gear-up", chapter: "第一章", title: "Gear Up｜购置武器", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-gear-up-mission-walkthrough/", spoiler: false, steps: [
      "先检查 Jason 家门外的信箱，领取任务报酬；之后也记得回来查看新寄到的钱。",
      "跟着地图上的 Pick Up Another Gun 标记到 Chuck’s Tackle & Shot，入口上方有一条鱼。和柜台的 Andrew 交谈，进入 Longarms 菜单购买并装备一把长枪。",
      "店外的敌人会近身袭击。徒手处理能减少枪声引来警方的机会；结束后按提示致电 Donnie 警告他。"
    ]},
    { id: "just-a-scratch", chapter: "第一章", title: "Just A Scratch｜修理座驾", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-just-a-scratch-mission-walkthrough/", spoiler: false, steps: [
      "跟地图标记开到 Coastal Auto Care，驶入改装店即可开始维修。",
      "本次修理免费，可顺手更改车漆；这是 Jason 开局常用车，选喜欢的颜色即可，改装件可以以后再买。",
      "离店后维修店会留在地图上。日后可以开回店里维修，也能用手机呼叫拖车服务，后者需要付费。"
    ]},
    { id: "lab-fees", chapter: "第一章", title: "Lab Fees｜收取 Brian 的租金", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-lab-fees-mission-walkthrough/", spoiler: false, steps: [
      "到海边商铺区域先扫描显眼的鲸鱼雕像，可完成附近的 WAINK 地标记录。Brian 要找的人在冲浪用品店后方的小饰品店。",
      "向店员索要租金。可用威吓让他交代后屋密码；也可以等他拿出球棒再夺下。后屋密码为 0420，记得检查保险箱和桌面物品。",
      "把收来的物品送到 Key Lento 南侧的 Brian 储物间，门锁密码为 7700。之后额外捡到的违禁品也可在这里处理。"
    ]},
    { id: "unwanted-attention", chapter: "第一章", title: "Unwanted Attention｜取回扣押车辆", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-unwanted-attention-mission-walkthrough/", spoiler: false, steps: [
      "去桥边找 Cal，开车到 Hamlet 领取警方扫描器。它能接收警用电台信息，帮助你判断警方何时接近。",
      "从扣押场左侧围墙较低处翻入，用手机扫描车辆，找到拖车上的目标车并断开牵引绳。接着热接车辆，从出口离开。",
      "尽量完整地把车开离警方搜索区域，再送到 Pay N Spray。将车交还后按提示买一套衣服、换装并清掉热度。车辆严重损毁会导致任务失败。"
    ]},
    { id: "pipework", chapter: "第一章", title: "Pipework｜修好 Mandy 的水槽", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-pipework-mission-walkthrough/", spoiler: false, steps: [
      "开车到 Mandy 家，进浴室拿通渠吸盘，再回到厨房水槽开始疏通。",
      "按提示使用 Focus 找到堵塞点，然后钻到水槽下完成一小段管道互动。流程按屏幕提示操作即可。",
      "完成后收下报酬离开。Mandy 的调情选项不会开启恋爱路线，任务结束时照常回到自由活动。"
    ]},
    { id: "hey-arnold", chapter: "第一章", title: "Hey Arnold!｜追上 Arnold", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-hey-arnold-walkthrough/", spoiler: false, steps: [
      "先在酒吧和 Brian 碰面，再跟他去货车旁接 Cal，随后开往雷达站。",
      "会面失控后进入追车段。跟住 Arnold 的车，留意断桥处的跳跃点；追车结束后还要下车继续追。",
      "是否开枪由玩家决定，会影响犯罪档案。若使用枪械，离开现场前留意警方是否赶到。"
    ]},
    { id: "island-dreams", chapter: "第一章", title: "Island Dreams｜海底寻宝入门", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-island-dreams-walkthrough/", spoiler: false, steps: [
      "到 Key Lento 北边的 Kenton 店里接任务，开船把潜水游客送到海上标记点，再穿好潜水装备下水。",
      "跟着游客穿过海沟到沉船，装备金属探测器搜索。指示灯闪烁越快代表越接近宝物，出现拾取提示后再收取金币。",
      "按任务提示救出被困游客。遇到鲨鱼时靠近后再用鱼叉枪瞄准，远距离射击容易因弹道下坠而落空。任务结束后可以回来继续搜沉船。"
    ]},
    { id: "feng-shui", chapter: "第一章", title: "Feng Shui｜整理 Jason 的住所", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-feng-shui-mission-walkthrough/", spoiler: false, steps: [
      "回 Jason 家找 Cal，按提示搬动电视、茶几、沙发和椅子。",
      "两人开始玩 Tenebrae Lux 后，解谜规则是尖刺棋子和三连棋子都能消除平面棋子；目标是清空棋盘。完成前两个谜题即可推进。",
      "随后玩双摇杆射击游戏 Street Trash 3。撑到角色阵亡就会触发任务结尾；JoyStation 以后也能在安全屋使用。"
    ]},
    { id: "coming-home", chapter: "第一章", title: "Coming Home｜接 Lucia 回家", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-coming-home-mission-walkthrough/", spoiler: false, steps: [
      "正式去监狱前可以先完成几项准备：给 Lucia 买项链、在杂货店拿些食物、去酒吧找 Andi 取衣服、买花，并给 Jason 换发型。准备物品会影响关系或提供后续服装选择。",
      "到监狱接人，再开去 The Rusty Anchor。先点饮料、和 Lucia 到甲板聊天，之后回酒吧与朋友互动；按提示找走失的宠物并与 Mattia 接触。",
      "泳池、跳舞和派对中的部分互动是可选的；跳舞等选项会影响关系。发生冲突后跟着 Lucia 离开现场即可完成。"
    ]},
    { id: "buck-me", chapter: "第一章", title: "Buck Me｜建立储蓄账户", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-buck-me-mission-walkthrough/", spoiler: false, steps: [
      "前往银行找柜员，再按提示与经理交谈。系统会询问 Jason 是否有存款；选择符合当前现金情况的回答即可。",
      "回到 Jason 家后设立 Savings Account，跟着手机教程打开 BuckMe 应用。",
      "之后通过 BuckMe 管理和储存现金。被捕或死亡前先存款，可以减少随身现金损失。"
    ]},
    { id: "clean-up-donnie", chapter: "第一章", title: "Clean Up After Donnie｜找回丢失包裹", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-clean-up-after-donnie-mission-walkthrough/", spoiler: false, steps: [
      "到河岸任务点检查空包裹，再上船顺河搜查。到有 Kingfishers 的小屋后会爆发冲突。",
      "进屋拿回包裹，并拾取附近的狙击枪。敌方船只随后会赶来，利用船上掩体处理追兵，再联系 Donnie。",
      "把货送到 Donnie 拖车后方的工具箱。此后可以把找到的货物送来出售，任务也会提供新的包裹位置。"
    ]},
    { id: "down-to-earth", chapter: "第一章", title: "Down To Earth｜驾驶飞机收货", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-down-to-earth-mission-walkthrough/", spoiler: false, steps: [
      "先去 Brian 的船坞，用高压水枪把船洗干净。随后和 Lucia 一起驾驶飞机去 Bobcat Bay。",
      "在水上目标点轻柔降落，取货后处理船上敌人，再飞往下一处投放点。接近水面时提前减速并拉平机身，重撞水面会毁机。",
      "完成后续投放并返回 Brian 的船坞。回到家后把违禁品藏进棚屋里的洗衣机，再陪 Lucia 应对缓刑官。"
    ]},
    { id: "clear-skies", chapter: "第一章", title: "Clear Skies｜护送 Pilot Pete", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-clear-skies-mission-walkthrough/", spoiler: false, steps: [
      "先找 Donnie，再到酒吧见 Brian，之后把 Donnie 的飞机滑行到河道起飞。",
      "飞到拦截点后追上低空飞行的 Pilot Pete，并护送他到跑道。后续还要换到另一条跑道降落；保持飞机完整是关键失败条件。",
      "跟随 Donnie 前往交易地点。交易破裂后迅速压制敌人、找到被扣住的 Donnie；救人时优先处理正在攻击他的敌人，随后骑车撤离。"
    ]},
    { id: "day-release", chapter: "第一章", title: "Day Release｜Lucia 的假释日", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-day-release-mission-walkthrough/", spoiler: false, steps: [
      "任务开始后操控 Lucia，开快艇去游艇。水上摩托可单独骑，也可和 Jason 同乘；同乘会提升两人关系。",
      "按提示绕岛驾驶并跳过水面坡道，之后参加返回游艇的竞速。射香槟瓶的命中数只改变短暂对白。",
      "选一套礼服可永久解锁该服装；游艇上还能拍文件照片交给 Cal、在船头拍合照。进入 Vice City 后安全驾驶，避免把跑车撞毁，再跟 Mattia 进入夜店并按提示跳舞。"
    ]},
    { id: "swamped", chapter: "第一章", title: "Swamped｜从 Kingfishers 营地脱身", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-swamped-mission-walkthrough/", spoiler: true, steps: [
      "和 Brian 开车到营地，先按路线穿过营地前往会面地点；局势恶化后跟随逃跑目标撤退。",
      "营地枪战敌人较多，不必追求逐个清场，优先沿可行路线脱身。登上直升机后追踪被带走的人。",
      "可用狙击枪处理追兵车辆，但不要误伤目标。若敌人改乘气垫船逃跑，就继续追近并击倒驾驶者，或靠近后跳船拦截；让目标逃脱或误击目标都会失败。"
    ]},
    { id: "don-gone", chapter: "第一章", title: "Don Gone｜清理 Donnie 的拖车", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-don-gone-mission-walkthrough/", spoiler: true, steps: [
      "先到 Donnie 的拖车，取下旗子并收拾行李。要找的物品分散在屋内：电视旁照片、抽屉或衣柜里的衣服、霓虹灯附近的飞行日程、冰箱上的地图，以及冰箱对面的身份证。",
      "离开拖车时会有三名军人找来，打赢近身战后把行李装进车，沿粉色路线离开 Key Lento。",
      "到偏僻处销毁车辆：可用后备箱的油桶，也可射击发动机。离开现场后联系 Brian。"
    ]},
    { id: "recalibration", chapter: "第一章", title: "Recalibration｜钓鱼与烤鱼", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-recalibration-mission-walkthrough/", spoiler: false, steps: [
      "去 Cal 家的路上先到酒铺买一箱啤酒，再与 Cal 一起乘船到钓点。",
      "钓鱼时按住瞄准键拿稳鱼竿，再抛竿；咬钩后配合左右摇杆拉鱼线，鱼挣扎时反向稳住，靠近船边会自动收鱼。",
      "钓到几条鱼后回码头烧烤。注意翻面避免烤焦；完成后跟随角色对话即可结束。"
    ]},
    { id: "tourist-trap", chapter: "第一章", title: "Tourist Trap｜章节转折任务", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-tourist-trap-mission-walkthrough/", spoiler: true, steps: [
      "重要提醒：启动 Tourist Trap 会连续进入本章最后三项任务，一段时间内无法自由探索。先做完支线、存档并整理装备，再到游客中心拿包。",
      "剧情冲突后先用 Jason 清理通往包裹的道路，随后切换 Lucia 突围并保护受伤的 Jason。沿路捡弹药和回复物，不要让 Jason 倒下。",
      "到码头拖 Jason 上船并压制追兵。Focus 可标出红色易燃物，打中油桶能快速削弱追车敌人。驶入开阔水域后联系 Cal。"
    ]},
    { id: "home-sweet-home", chapter: "第一章", title: "Home Sweet Home｜住宅脱逃", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-home-sweet-home-mission-walkthrough/", spoiler: true, steps: [
      "进入住宅后先击退寻找 Jason 赃物的蒙面入侵者，注意避开屋内火焰；途中可收取门边照片。",
      "离开住宅后警方已包围附近。可以联系 Andi，再潜行穿过邻居住宅和院落去取车；也可以走码头水路，但偷船会继续增加警方注意。",
      "路线会影响部分过场与奖励服装；无论选哪条路，目标都是安全抵达医院，为最后一项任务做准备。"
    ]},
    { id: "discharge-time", chapter: "第一章", title: "Discharge Time｜医院突围", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-discharge-time-mission-walkthrough/", spoiler: true, steps: [
      "到医院二楼 ICU 找到 Jason。突围开始后会有大量敌人从走廊和房间涌出，频繁使用 Focus 锁定威胁、快速清理近处目标。",
      "操控 Lucia 时保持在 Jason 附近并保护他；到救护车区后按路线寻找出口。切回 Jason 后先爬到枪边，再等待 Lucia 返回。",
      "救护车逃亡段从车厢内射击追兵。打轮胎能让追车失控相撞，通常比只追着驾驶员射击更有效。"
    ]},
    { id: "whats-in-the-bag", chapter: "第二章", title: "What’s In The Bag?｜章节开场", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-whats-in-the-bag-walkthrough/", spoiler: true, steps: [
      "本任务以剧情演出为主。检查包里的雕像并转动观察底部的纸条，再留意硬盘等物品。",
      "章节开头暂时以 Lucia 为主角，Jason 仍在恢复；按剧情提示完成检查即可推进，没有额外战斗或收集步骤。"
    ]},
    { id: "ambulance-chaser", chapter: "第二章", title: "Ambulance Chaser｜找回并销毁救护车", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-ambulance-chaser-mission-walkthrough/", spoiler: false, steps: [
      "到地图标记附近听声音定位救护车，目标被偷进了谷仓。可从侧门进入，也可以爬后方楼梯到俯瞰平台触发追逐。",
      "在谷仓旁找到四轮摩托追车。射击轮胎能迫使救护车减速；若它自行撞树，任务仍会继续。",
      "无论追车如何结束，都要处理救护车并销毁证据。清理现场前可决定是否处置车旁的人。"
    ]},
    { id: "just-moved-in", chapter: "第二章", title: "Just Moved In｜给 Jason 买补给", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-just-moved-in-mission-walkthrough/", spoiler: false, steps: [
      "去杂货店按小地图标记收集苹果、纱布、理发剪、化妆包、蛋白棒、肥皂、头巾和汽水。找不到时使用 Focus 高亮漏掉的物品。",
      "不需要排队结账，拿齐后直接开车返回汽车旅馆。不要把车辆撞毁或开离太远，否则要回店重拿。",
      "把物资交给 Jason 后与旅馆老板交谈。房租可付现金；现金不够时会要求用 Lucia 的项链作抵押。最后去 10 号房找 Vicki 询问止痛药。"
    ]},
    { id: "girls-trip", chapter: "第二章", title: "Girl’s Trip｜寻找止痛药", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-girls-trip-mission-walkthrough/", spoiler: false, steps: [
      "先在汽车旅馆找 Vicki 取药，发现药不对后回去质问她，再开车去 Delights 夜店等她拿工资并找 Frankie 交谈。",
      "到船厂找 Dunk 的朋友问路，再去洗车场拉开卷帘门。处理袭击者后追 Dunk 的车。",
      "追车时不要把 Dunk 的车打爆；等他在靶场附近停下后，到主楼右侧的远端围栏区域找人，再把他送回拖车。"
    ]},
    { id: "moses", chapter: "第二章", title: "Moses｜登记 Lucia 的车辆", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-moses-mission-walkthrough/", spoiler: false, steps: [
      "挑一辆没有定位器的车开去 Moses 的车库。任务提示的科技商店外车辆只是建议，不是唯一选择。",
      "使用 WainkIt 检查车辆定位器、警报和估价；Moses 不收带警报的车辆。之后领取 Slim Jim。",
      "用 Slim Jim 打开指定的 Montagne XL。它适用于多数非无钥匙车型；完成注册后解锁 Scooter Bros，可在靠近道路处叫回已登记车辆。"
    ]},
    { id: "daily-driver", chapter: "第二章", title: "Daily Driver｜从废车场取回 Crawler", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-daily-driver-mission-walkthrough/", spoiler: false, steps: [
      "开到废车场后翻过围栏，场内人员发现 Lucia 会变为敌对。可沿边缘潜行到车边，或先清理场地。",
      "目标是 1982 Crawler。上车后直接从大门冲出，再把车开回 Moses 车库交付。",
      "这是后续 Moses 收车委托的示范：他会陆续给出特定车辆位置。"
    ]},
    { id: "slam-dunk", chapter: "第二章", title: "Slam Dunk｜帮 Dunk 找到止痛药", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-slam-dunk-walkthrough/", spoiler: true, steps: [
      "完成第二章其余已开放主线后等 Dunk 来电，再去他的拖车碰面。跟他去便利店见 Dr. Bill，之后按任务标记开车前往码头。",
      "跟着带路车辆驶入 Kolts 地盘时放慢速度。交易破裂后立即倒车离开院区，先甩掉追兵，再去接逃跑的 Dr. Bill。",
      "把 Dr. Bill 带到机场附近的会面点。遭到伏击后利用掩体逐片清理敌人；敌人分布在建筑内外，确认安全后进中央建筑找到 Dunk，最后送他回拖车。"
    ]},
    { id: "breakfast-run", chapter: "第二章", title: "Breakfast Run｜连抢数店并甩开警方", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-breakfast-run-check-on-jason-walkthrough/", spoiler: false, steps: [
      "完成 Slam Dunk 后等待 Jason 来电，再回 Starlet Motel 找他。开车去 Hank’s Waffles，随后按路线依次进入餐馆、酒铺和旧货店。",
      "每家店都先用瞄准威吓店员，拿走柜台现金后立刻返回车辆；任务给的单店计时通常够用，不必在店里逗留搜刮。",
      "连抢结束会升起两星通缉。沿小路或越野路线拉开距离，离开警方搜索区域后回旅馆。完成后 Jason 与 Lucia 都会得到个人车辆。"
    ]},
    { id: "coffee-break", chapter: "第二章", title: "Coffee Break｜解锁自由切换主角", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-coffee-break-walkthrough/", spoiler: false, steps: [
      "Breakfast Run 后任务会无缝接续。到旅馆厨房和 Lucia 会合，在咖啡机买一杯咖啡，再回到车辆旁。",
      "对话后地图会同时标出数个可做的工作；不需要按固定顺序完成，先挑顺路的一项即可。",
      "本任务会开放 Jason 与 Lucia 的自由切换。按住方向键右键打开角色互动环，再按屏幕提示选择切换；角色若暂时不可用，先完成其当前任务或等一段时间。"
    ]},
    { id: "afternoon-delight", chapter: "第二章", title: "Afternoon Delight｜潜入 Delights 俱乐部", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-afternoon-delight-rob-vickis-boss-walkthrough/", spoiler: true, steps: [
      "接到 Vicki 的电话后前往 Port Gellhorn 的 Delights。Lucia 可从正门入场；Jason 则观察后方保安的走位，从围栏绕入后台。",
      "沿后台通道找办公室和保险箱，途中会遇到表演互动选项。是否参加舞台表演会改变后续镜头和路线，赶时间可选择跳过；报酬相同。",
      "拿到现金后按任务指示撤离，处理夜店内的敌人并甩掉摩托车追兵，再把钱交给 Vicki。保险箱密码以当前任务提示为准，不同存档可能不一致。"
    ]},
    { id: "checking-out", chapter: "第二章", title: "Checking Out｜离开汽车旅馆前往 Vice City", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-checking-out-move-to-vice-city-walkthrough/", spoiler: true, steps: [
      "满足第二章推进条件并攒够 15,000 美元后，回 Starlet Motel 与伙伴会合。重要：启动本任务会结束第二章，汽车旅馆不再作为住所；先做完手头任务、取回存放物品并手动存档。",
      "旅馆遭突袭后先在 Jason 房间拿起霰弹枪，再前往餐厅与 Lucia 汇合。清理敌人时利用桌椅作掩体，沿任务标记向道路推进。",
      "切换到 Lucia 后跟上 Jason，骑车追赶时避免撞车摔落；按提示跃上车辆后从车内射击追兵轮胎，完成逃离后进入第三章。"
    ]},
    { id: "welcome-vice-city", chapter: "第三章", title: "Welcome to Vice City｜抵达新住所", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-welcome-to-vice-city-walkthrough/", spoiler: false, steps: [
      "第二章结尾后任务自动开始。按导航开往 Jack of Hearts 夜店，和门口保安交谈后从建筑另一侧进入，再跟 Dre’Quan 到俱乐部后方。",
      "与 Dre’Quan 和 Boobie 交谈时会遇到向舞者撒钱的互动；这是可选操作，按喜好完成后回到楼梯附近找 Dre’Quan。",
      "开车前往公寓并停进有顶停车位，再从公寓正门进入上二楼。完成后解锁 Bayside Apartments，之后可在此存放本章车辆。"
    ]},
    { id: "dealers-choice", chapter: "第三章", title: "Dealer’s Choice｜完成 Boobie 的第一次交货", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-dealers-choice-go-see-drequan-walkthrough/", spoiler: false, steps: [
      "回 Jack of Hearts 找 Dre’Quan，跟他进入录音区，再陪同前往取货公寓。Tyrone 会让 Jason 在 Cut 和 Pure 两种货品里选一种。",
      "赶往南边的交易点，按提示交出背包并等待买家验货。选择 Pure 通常能顺利成交；Cut 会被识破，可折价退货，之后仍要拿回装钱的背包。",
      "返程遭到一名路人拦截时会触发冲突，徒手击退对方后开车送 Dre’Quan 去 Southside。货品选择只影响本段交易结果，不改变后续主线。"
    ]},
    { id: "dubious-provenance", chapter: "第三章", title: "Dubious Provenance｜调查古董店与雕像来历", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-dubious-provenance-visit-the-antique-store-walkthrough/", spoiler: true, steps: [
      "从 Bayside 公寓衣柜旁拿起包裹开始第一段，前往 Capri 古董店。店主拒绝估价后，Halifax 提出私下鉴定；是否把雕像交给他会影响后续支线能否继续。",
      "交出雕像后隔一段时间回古董店调查。等待店主离开，从后侧楼梯上屋顶并穿窗进入，检查房间北侧桌柜抽屉，再去隔壁汽车旅馆打听 Halifax。",
      "选择相信 Halifax 才会进入后续追踪。收到 Evelyn 联系后去她家地址，追逐时先乘水上摩托追船，再沿岸继续追；切换 Lucia 后按提示阻止 Halifax 逃跑，最后可选择如何处置他。"
    ]},
    { id: "mami-knows-best", chapter: "第三章", title: "Mami Knows Best｜帮 Mia 整理房产", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-mami-knows-best-catch-up-with-mia-walkthrough/", spoiler: true, steps: [
      "操控 Lucia 到 Peacock Bay 见 Mia，再开车去待出售的房子。按提示逐间检查室内，随后帮 Mia 站起来并把前院杂物搬进蓝色垃圾箱。",
      "到后院搬出泳池里的床垫时会触发鳄鱼袭击，立刻用枪保护 Mia。确认安全后到街对面开挖掘机。",
      "用挖掘机破坏 M7 帮派住宅和车道里的车辆，达到任务要求后回到 Mia 的车，送她去办公室。"
    ]},
    { id: "here-kitty-kitty", chapter: "第三章", title: "Here, Kitty Kitty｜替 Tyrone 找到 Charles", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-here-kitty-kitty-speak-with-tyrone-walkthrough/", spoiler: true, steps: [
      "切到 Jason 后去 La Perle 公寓找 Tyrone，前往 Rockridge 的 Charles 住处。门口的人可花 20 美元打听消息；也可以直接进屋找旧货店收据，再把地址告诉 Tyrone。",
      "到 La Perle 西北侧营地，从底层花圃附近的门进入。Charles 发现你后会往楼上逃，沿楼梯追上去；途中遇到居民阻拦时可用近战击倒，不必开枪。",
      "Charles 跳下楼后回到地面搜身拿到 Kitty Litter 袋子，即可完成任务并解锁 Tyrone 的货物回收点。"
    ]},
    { id: "boobie-time", chapter: "第三章", title: "Boobie Time｜陪 Boobie 收款并认识 Yasmani", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-boobie-time-talk-to-boobie-walkthrough/", spoiler: false, steps: [
      "只用 Jason 去 Jack of Hearts 找 Boobie，随后坐进他的车，按导航依次到两个收款点。第二处按喇叭后等对方谈完。",
      "到河边俱乐部后剧情会转为水上摩托追逐。追上逃跑者并处理敌人，开到现金袋附近按提示拾取，再沿河返回 Boobie 身边。",
      "最后开车去河对岸烟店并与 Boobie 一起进店，认识收购赃物的 Yasmani。之后他会成为珠宝与标记钞票的高价交货联系人。"
    ]},
    { id: "meet-heders", chapter: "第三章", title: "Meet the Heders｜伪装进入码头偷车", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-meet-the-heders-walkthrough/", spoiler: true, steps: [
      "完成 Dealer’s Choice 后等待 Cal 查看公寓里的硬盘，再过一两天与卧室衣物互动开启任务。先去屋顶餐厅见 Brian 和 Lori，之后按提示切换至 Lucia。",
      "在桥边停车场找到白色货车，打开后门换上伪装并驶进码头。目标是堆叠中间顶部写有 SCOOP 的集装箱；可以直接上层，也可搜低层箱子拿额外物品。",
      "使用刚拿到的切割工具打开箱门。车厢被拖走后骑摩托追上拖车、跳到集装箱并开出目标车，最后沿高速甩掉警方，把车送到锁车库。"
    ]},
    { id: "yasmani-jewelry", chapter: "第三章", title: "Yasmani’s Jewelry Jobs｜完成三家珠宝店委托", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-yasmanis-jewelry-jobs-walkthrough/", spoiler: false, steps: [
      "完成 Boobie Time 后 Yasmani 会发来三家店的目标清单。建议先做 Casa de Empeno；交回首件珠宝后可获得 Snap Gun，之后能安静打开部分后门。",
      "Casa de Empeno 的保险箱密码为 1680，目标是 Buffalo 头骨项链；Richardson Jewelry 的钻戒密码为 6815；Donovan Banks & Co. 的紫水晶项链密码为 0104。",
      "进入后优先关闭安保或录像，再开保险箱拿目标物。想增加收入可额外砸展示柜，但会抬高警察响应；三件任务物品都交给 Yasmani 后完成委托。"
    ]},
    { id: "car-service", chapter: "第三章", title: "Car Service｜从拆车场取回 Schafter V12", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-car-service-steal-the-car-for-raul-walkthrough/", spoiler: true, steps: [
      "完成 Meet the Heders 后等待 Raul 的短信，前往 Salton 拆车场。附近车辆后备箱里有闪光弹和消音手枪，可先取用。",
      "从北侧白色货车爬上金属屋顶，再观察守卫位置寻找 Schafter V12。潜行能延缓敌人和警方发现；若被发现，增援会从入口赶来。",
      "找到车后尽快驶出区域，再前往城市西北角 Leonida Auto World 交车。任务会解锁 Randy 的车辆回收服务。"
    ]},
    { id: "top-billing", chapter: "第三章", title: "Top Billing｜跟随 Real Dimez 前往派对", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-top-billing-watch-the-real-dimez-walkthrough/", spoiler: true, steps: [
      "接到 Dre’Quan 邀约后去 Jack of Hearts 后台，再到停车场找 Real Dimez。Roxy 离开后，跟车前往 Peewees 餐馆并按提示点餐。",
      "搭乘 Bae-Luxe 的车前往机场附近的派对。Lucia 从屋后进入房子找 Roxy；门口的人不让通过时，绕到厨房放出门边的狗把她引开。",
      "见到 Roxy 后用近战制伏 Kamal。之后切到 Jason，在街角配电箱断电，再切回 Lucia 跟 Roxy 离开现场。"
    ]},
    { id: "first-impressions", chapter: "第三章", title: "First Impressions｜与 Raul 接头并逃离警察", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-first-impressions-meeting-with-raul-walkthrough/", spoiler: true, steps: [
      "前往 Waxman Island 的墙面密码板输入 2404 开车库，再切换 Lucia 驾车到 Ocean Beach 接 Raul。",
      "遭遇警方追捕后切到 Jason 掩护。想控制犯罪档案评分，可优先打轮胎和发动机；同时注意 Jason 生命值，必要时使用恢复物。",
      "之后切回 Lucia 开往 Rialto Islands，利用桥段摆脱追捕，再到停车场换乘货车，把 Raul 送到 Bayside 指定地点。"
    ]},
    { id: "crosstown-traffic", chapter: "第三章", title: "Crosstown Traffic｜截取 Guardia 兄弟的货船", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-crosstown-traffic-meet-raul-walkthrough/", spoiler: true, steps: [
      "可选择 Lucia 的 Stockyard 酒吧或 Jason 的 La Perle 船坞作为起点。追船阶段先骑车沿河岸土路跟上目标。",
      "切到 Lucia 后沿小地图指引追上地铁，在末节车厢控制帮派成员并逼他打电话。再切回 Jason 骑车追船，从跳台跃上船只并接近目标货船。",
      "切回 Lucia 时先清掉车厢敌人并按提示启动紧急停车，再登上 Jason 的船。取得物资后守住船只，沿河甩开帮派和海岸警卫队追击。"
    ]},
    { id: "credit-check", chapter: "第三章", title: "Credit Check｜准备面具并连抢三家银行", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-credit-check-meet-rauls-crew-walkthrough/", spoiler: true, steps: [
      "在 Stockyard 的 Raul 基地见团队，跟 Andrea 选面具，再到 Karim 处拿 Dye Pack Jammer；该设备可处理标记钞票。",
      "首家 Fleeca 进门前戴面具，先威吓保安再翻柜台，搜齐四个标记钞票抽屉。后续分头去另两家银行，利用搭档开车接应并避开前一家银行的搜索区。",
      "最后一家银行保安更多，优先控制现场并快速取走柜台钞票；警报响后别逗留开保险箱，直接撤离。按提示分开吸引警方，再回 Bayside 公寓会合。"
    ]},
    { id: "clonin-keys", chapter: "第三章", title: "Clonin’ Keys, Makin’ Gs｜安装钥匙克隆器偷走 Zorrusso", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-clonin-keys-makin-gs-steal-the-zorrusso-for-randy-walkthrough/", spoiler: false, steps: [
      "完成 Crosstown Traffic 后去 Ocean Beach 的 Hathaway Apartments。翻墙进入停车场，按手机提示安装 Key Cloner。",
      "目标 Zorrusso 在场地东侧地面层。对车门使用克隆器，按提示在进度条变粉时保持正确方向完成解锁。",
      "车辆带高级追踪器；行驶过慢会让追踪条填满并通知警方。保持速度驶到 Randy 展厅，车辆状况良好可获得额外奖金，并解锁他的高端车收购清单。"
    ]},
    { id: "ride-or-die", chapter: "第三章", title: "Ride Or Die｜潜入 Eris 店取走 DWNPLY 的车钥匙", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-ride-or-die-meet-drequan-walkthrough/", spoiler: true, steps: [
      "完成 Credit Check 后等 Dre’Quan 发消息，用 Jason 单独到 Jack of Hearts 与他会合，再去 Downtown 的 Eris 门店。",
      "进入二楼找 DWNPLY 球鞋。可以按卖家要价购买，也可通过交涉或制造干扰让包掉落，再把鞋带回 Dre’Quan。",
      "跟他进入 VIP 区把鞋交给 DWNPLY，并按提示趁对方签名时拿走车钥匙。离场后用车辆鸣笛定位 VIP 停车位，偷车并送去 Stockyard Speedshop；甩开追兵后再进入红色区域外的安全路线。"
    ]},
    { id: "sinfrontera-bank", chapter: "第三章", title: "Sinfrontera National Bank｜勘察银行安保", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-sinfrontera-national-bank-scope-out-the-bank-walkthrough/", spoiler: true, steps: [
      "完成 Credit Check 后，等 Raul 联系并前往 Tequesta 的 Sinfrontera National Bank。进大厅后跟 Jason 到桌边坐下，按提示观察周围。",
      "用 Focus 扫描并逐一检查柜台上方的监控、Jason 身后的粉衣男子、电梯旁两名保安，以及两部电梯之间的安保面板。检查漏项时可再次开启 Focus 寻找高亮目标。",
      "全部观察完后上楼与 Raul、Andrea 会合，坐到指定位置听取计划，任务结束。"
    ]},
    { id: "security-expert", chapter: "第三章", title: "Security Expert｜从守卫眼皮下带走 Nicole", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-security-expert-walkthrough/", spoiler: true, steps: [
      "银行勘察任务后会自动转到 Waning Sands。沿道路慢慢经过目标住宅，让 Jason 观察屋外情况，再把车停在附近。",
      "跟着 Jason 从屋后潜入，等巡逻守卫离开再穿过走廊，进入东北侧关着门的卧室找到 Nicole。抱起她后继续紧跟 Jason，从后门绕到车边，把她放进后备箱。",
      "迅速开离住宅区域摆脱守卫，再把 Nicole 送到 Stockyard 的计划室。潜行时贴着 Jason 走并等他的提示，可减少被发现的机会。"
    ]},
    { id: "caught-slipping", chapter: "第三章", title: "Caught Slipping｜追回闯入公寓的小偷", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-caught-slipping-walkthrough/", spoiler: true, steps: [
      "第三章完成 Boobie Time 和 First Impressions 后，返回 Bayside 公寓会触发入室盗窃事件。Jason 与 Lucia 会分别追一名小偷。",
      "追逐时可用 Focus 瞄准小偷腿部让其停下；靠近后搜查掉落的包，再切换角色重复一次。目标是拦下两人并检查行李，不必击毙。",
      "两人会在公寓外会合，开车前往南侧 Big House Storage。跟随 Jason 进入仓库并乘电梯到储物间，剧情结束。"
    ]},
    { id: "company-property", chapter: "第三章", title: "Company Property｜护送 Pete 与武器货物撤离", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-company-property-walkthrough/", spoiler: true, steps: [
      "完成 Security Expert 后去 Hamlet 南侧的 Skeeter’s 找 Brian。跟他上车前往机场，Pete 到达后把地上的武器箱搬进货车。",
      "IAA 突袭时先控制 Jason，在机库与跑道附近掩护 Pete 突围；沿他的路线移动，留意道路和跑道两侧驶来的敌车。随后驾驶飞机尽快沿跑道起飞。",
      "切换到 Lucia 后用机枪阻止追车撞上货车。尽量保住所有箱子，这会影响后续 Hidden Charges 可用的炸药数量。最后按路线返回计划室，切回 Jason 将受损飞机迫降到河右侧的彩色田地。"
    ]},
    { id: "safe-word", chapter: "第三章", title: "Safe Word｜偷走练习保险箱并练习开锁", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-safe-word-steal-the-practice-safe-walkthrough/", spoiler: true, steps: [
      "完成 Company Property 后回 Stockyard 找 Nicole，开大卡车前往城市南端的 Peacock Estates。Jason 从正门潜入，沿房屋右侧绕行并跟随助理进入后院伪装。",
      "按提示完成泳池清理等掩护工作，再返回宅邸进入 Gil 的办公室。搜索办公桌左侧抽屉找到保险箱遥控器，打开窗后把绞盘接上保险箱，由 Lucia 驾车将它拖出。",
      "驾车逃离时可用拖行的保险箱撞开追车，但注意避开骑车人和墓碑，以免影响犯罪档案评价。把保险箱送到 Felipe 处后练习开锁：钻孔时让指示保持在安全区，随后沿内部电缆找到金环并扣住。练习成功可获得 Kalinga .50 变体手枪和 1,500 美元，也能熟悉后续抢劫的开锁操作。"
    ]},
    { id: "the-missing-link", chapter: "第三章", title: "The Missing Link｜前往鸡斗场营救 Andrea", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-the-missing-link-meet-andrea-walkthrough/", spoiler: true, steps: [
      "完成 Company Property 后，Lucia 单独到 Watson Bay 的 Sloppy Molly’s 找 Andrea。跟她穿过街道进入仓库，等待她联系接头人，再到北侧门口确认下一步。",
      "跟 Andrea 到后方见 Monty。按提示摆姿势并拍摄照片，随后在近战中击倒 Monty。清理鸡斗场敌人时留意拐角和车库来敌；开战后先处理第一名敌人，再回拍照房可拾取 Monty 的 1992 手枪。",
      "把 Monty 带上车前往 Vice City，途中甩开追兵。之后切 Jason 到门外与 Lucia、Andrea 会合，把 Monty 抬进后院，用装载机升降他配合审问；不要把他完全放进水里，否则会死亡并失去表现奖励。"
    ]},
    { id: "cooties", chapter: "第三章", title: "Cooties｜拍摄 Real Dimez 的挑衅音乐视频", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-cooties-shoot-the-music-video-walkthrough/", spoiler: true, steps: [
      "完成 Ride Or Die 后过几天会接到 Dre’Quan 电话，到 Crosstown 找他和 Real Dimez。Lucia 驾驶时按住加速并按指引调整车辆路线，配合拍摄视频。",
      "停车后按提示把袭击 Roxy 的男子拉开并处理另一名来袭者。拿到球棒后可以击打 DWNPLY 的车，再按提示摇匀喷漆并在车身涂写。",
      "DWNPLY 一行人赶到后开车逃离，持续驶出地图上的红色危险区域，摆脱追车后把车辆送到录音室。完成可获得 Bae-Luxe 的球棒变体。"
    ]},
    { id: "hidden-charges", chapter: "第三章", title: "Hidden Charges｜在手机信号塔布置炸药", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-hidden-charges-walkthrough/", spoiler: true, steps: [
      "完成 Company Property 和 Cooties 后，到 Stockyard 计划室找 Karim。与 Jason、Lucia 一起把炸药装进货车，再开到 Downtown 的车库。",
      "可让两名角色分头作业节省往返时间，也能结伴行动增加关系值。根据 Company Property 撤离时保住的武器箱数量，最多可拿到三枚炸药；数量会影响银行抢劫时警方被干扰的时长。",
      "依次前往地图标记的信号塔：从建筑电梯或楼梯上屋顶，再爬梯到塔旁安装炸药。西侧塔所在施工区会因擅闯触发警戒，动作要快。完成安装后带降落伞离开并驶出警方搜索区域。"
    ]},
    { id: "bricked-up", chapter: "第三章", title: "Bricked Up｜从 Venture Apartments 突围并甩开警方", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-bricked-up-return-to-the-apartment-walkthrough/", spoiler: true, steps: [
      "完成 Hidden Charges 与第三章其他主线后回 Bayside 公寓找 Boobie，随后开车到 Rockridge 的 Venture Apartments。尽量把车停在红色区域外，避免被扣押。",
      "进大厅询问 Raymond，按指引上楼敲红门。警方突袭后边打边撤，沿路拾取敌人掉落的长枪。离开首个房间前拿桌边红袋里的毒品，可保住额外收入和表现奖励。",
      "在停电楼层留意拐角敌人；到窗口后帮助 Lucia 下楼，再切她去南侧停车场取车接 Jason。甩开直升机和地面警察后前往 Jack of Hearts 找 Boobie。"
    ]},
    { id: "south-leonida-real-estate", chapter: "第三章", title: "South Leonida Real Estate｜追踪绑走 Mia 的帮派车辆", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-south-leonida-real-estate-meet-mia-walkthrough/", spoiler: true, steps: [
      "完成 Mami Knows Best 后继续推进其他任务，过几天 Mia 会联系 Lucia。前往 Hamlet 的办公室，根据门上的便条去住宅找她。",
      "发现 Mia 被带走后，立即开她的车跟踪目标，保持距离让车上提示维持白色。到被货车挡住的巷子后下车，从南侧入口进入建筑寻找 Mia。",
      "与帮派交涉后带领 Terro 查看几处房产，并跟随 Mia 参观最后一处。Viper 带人回到院子后清理敌人，再回屋趁对话时阻止他挟持 Mia。任务报酬会在很多游戏日后到账。"
    ]},
    { id: "the-cartel-heist", chapter: "第三章", title: "The Cartel Heist｜突袭 Sinfrontera 银行并撤离", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-the-cartel-heist-walkthrough/", spoiler: true, steps: [
      "完成 Hidden Charges 和第三章其余主线后，去 Stockyard 计划室见 Raul。若三座信号塔都已装炸药，警方通讯中断时限接近 11 分钟；到指定地点引爆后立即驱车前往银行。",
      "等 Karim 发信号后制服大厅保安并控制人质，优先阻止有人冲向出口；持枪反抗者可瞄准手部或腿部以减少致命伤。分头行动时 Lucia 与 Nicole 前往金库，按 Safe Word 的练习方法钻开保险箱，优先把高价值钞票装袋。Jason 在上层清理安保后到屋顶关闭备用终端。",
      "警方突入后交替守住大厅和二楼，处理 SWAT 后按 Nicole 指引从地下通道前往装货区并夺取装甲车。Lucia 驾巴士时用榴弹发射器压制追车和直升机；切到 Jason 后追上巴士并靠左并行，最后接手驾驶沿高速公路逃脱。"
    ]},
    { id: "ocean-beach", chapter: "第四章", title: "Ocean Beach｜入住 Y Hotel 的新套房", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-ocean-beach-walkthrough/", spoiler: true, steps: [
      "完成第三章 Cartel Heist 后回 Bayside 公寓即可开启任务。开车前往 Vice Beach 的 Y Hotel，交车给门童后进大厅找 Valentina。",
      "跟随 Valentina 坐电梯上七楼，沿走廊走到尽头的 701 房。进入套房后跟着 Lucia 熟悉各个房间，并到卧室衣柜查看本章开放的新服装。",
      "跟 Lucia 到阳台后回屋，从柜台拿两杯香槟，再把一杯带给她，完成入住。"
    ]},
    { id: "another-life", chapter: "第四章", title: "Another Life｜回忆 Lucia 被捕前的早晨", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-another-life-walkthrough/", spoiler: true, steps: [
      "任务紧接 Ocean Beach，视角转到 Lucia 的回忆。先在客厅桌上拿起手机，再走到走廊尽头的房间查看婴儿床里的 Tomás。",
      "抱起 Tomás 回客厅，逐一互动尝试安抚他；按提示打开柜台上的收音机。",
      "与 Tomás 一起跳舞，之后观看剧情即可完成。"
    ]},
    { id: "pool-day", chapter: "第四章", title: "Pool Day｜在 Y Hotel 泳池与 Lucia 会合", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-pool-day-walkthrough/", spoiler: false, steps: [
      "完成 Another Life 后切回 Jason，到阳台找 Lucia。答应一起去泳池；若试图先离开套房，她会打电话让 Jason 回来。",
      "到泳池凉亭后去右侧酒吧拿一杯 Tequila Sunrise。途中会遇到 Eddie Acosta 并收到派对邀请，接受或拒绝都不影响主线，之后会出现他的支线标记。",
      "把饮料交给 Lucia，按提示观察泳池周围的人并回应她。最后跟她走到海滩，接听 Valentina 的电话后本任务结束。"
    ]},
    { id: "company-cars", chapter: "第四章", title: "Company Cars｜为两位主角挑选新车", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-company-cars-speak-to-the-concierge-walkthrough/", spoiler: false, steps: [
      "完成 Pool Day 后在 Y Hotel 大厅找礼宾 Santino。他会询问是否现在去车行；选择立即出发可免费搭乘酒店车辆前往。",
      "到 Status Auto Imports 找正在红车旁交谈的销售员，再跟 Rob 到展车区。先为 Jason 选车，再为 Lucia 选车；车型之后归角色所有，可以改装或出售。",
      "选完后驾车追上 Lucia，再按提示与她比赛回 Y Hotel。车辆受损不影响任务，只会引来她的吐槽。"
    ]},
    { id: "lawyer-up", chapter: "第四章", title: "Lawyer Up｜前往 Downtown 会见 Abe Gonzalez", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-lawyer-up-meet-abe-gonzalez-walkthrough/", spoiler: true, steps: [
      "完成 Pool Day 后 Valentina 会联系你，地图上出现 Downtown 的律师事务所。抵达后先与前台交谈，再到后方找 Abe 的助理 Sandy。",
      "按 Sandy 指引上楼进入 Abe 办公室，观看会面剧情。任务流程较短，进入办公室后即可完成。"
    ]},
    { id: "heavy-lifting", chapter: "第四章", title: "Heavy Lifting｜潜入 Ajax Gym 查找 Kordell 的计划", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-heavy-lifting-bring-raul-the-hard-drive-walkthrough/", spoiler: true, steps: [
      "完成 Lawyer Up 后按 Raul 通知去储物柜取硬盘，再开车到 Leonard County 的船屋，把硬盘交给 Karim。随后乘船南下到 Ajax Gym。",
      "在健身房跟随 J-Wang 熟悉环境；切 Lucia 后换上运动服并搜索左侧储物柜里的 Raina 背包。完成跑步机、腿部训练等掩护动作后，Jason 去日晒区找 Nate。",
      "用地上的训练带把 Nate 暂时困在日晒床上，搜他的包并查看手机 WhatUp 消息取得计划，再放他离开。离开健身房后夜间跟车尾随健美团伙，保持距离让头顶提示维持白色；进入 Grand Majestic Aparthotel 后乘电梯上楼，跟到屋顶结束任务。"
    ]},
    { id: "party-hard", chapter: "第四章", title: "Party Hard｜保护 Megamundo 开幕活动", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-party-hard-work-personal-security-walkthrough/", spoiler: true, steps: [
      "完成 Lawyer Up 后等 Valentina 联系，在 VCIA 与她会合。开车跟随 Andrés 的车辆离开机场，再按他的要求到 Little Cuba 取饮料，之后前往 Downtown 的 Megamundo 办公楼。",
      "进入大楼后跟随 Andrés 和 Petra 前往会议室。袭击发生后先在 Jason 段制服近身枪手并清理楼层、拾取无线电；切 Lucia 后蹲行前往楼梯间，按屏幕提示挣脱袭击者。",
      "两名角色会交替推进：Jason 沿办公室清敌追踪 Andrés，Lucia 射击电梯附近枪手后从墙洞爬入通风管。继续沿路线清理枪手并救出人质，最后登上直升机并降落到指定停机坪。"
    ]},
    { id: "photo-shoot", chapter: "第四章", title: "Photo/Shoot｜拍摄 Real Dimez 宣传照并救出 Dre’Quan", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-photoshoot-shoot-a-promo-walkthrough/", spoiler: true, steps: [
      "完成 Party Hard 后到 Tequesta 找 Dre’Quan。跟他乘电梯上楼顶，切到 Lucia 后用手机相机按提示拍摄直升机上的 Real Dimez。",
      "切换 Jason 驾驶直升机追踪 Dre’Quan 的车；车辆进入建筑后换 Lucia 骑摩托跟进。前段不能攻击目标车，专心跟路线；后续加入的敌车可还击。",
      "到达帮派据点后徒步清敌向上推进，留意高速公路下方和巷道两侧驶来的支援车辆。抵达尽头的车辆处即可救出 Dre’Quan；任务奖励包括现金和两把武器涂装变体。"
    ]},
    { id: "making-gainz", chapter: "第四章", title: "Making Gainz｜由 Lucia 接近健美团伙", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-making-gainz-walkthrough/", spoiler: true, steps: [
      "完成 Heavy Lifting 并经过几天游戏时间后，Raul 会单独联系 Lucia。任务会让 Jason 与 Lucia 暂时无法在公共场所同行，想先做双人活动可在接任务前安排。",
      "到 Ajax Gym 二楼训练区找 Nate，先与他交谈取得注意，再按顺序完成卧推、深蹲和硬拉训练。之后在泳池另一侧使用空置健身车。",
      "后续是跨越数周的训练蒙太奇，按提示完成训练和互动。Nate 会提出使用类固醇，选择会影响 Lucia 此后的体态；默认选项为拒绝。结束后离开健身房去北侧与 Jason 会合，再开车到计划室并通过对讲机进入。"
    ]},
    { id: "take-care-jason", chapter: "第二章", title: "Take Care of Jason｜隔几天回汽车旅馆看看", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-take-care-of-jason-walkthrough/", spoiler: false, steps: [
      "这是一条贯穿第二章的持续任务，不会单独在地图放置标记。打开地图里的 Story 清单可看到它仍在进行中。",
      "推进其他任务期间，隔一段游戏时间回 Starlet Motel 看 Jason；部分探望会触发 Lucia 照顾他的互动并提升关系。",
      "流程会在后续主线推进后自动完成，不需要反复刷同一动作。攻略建议继续完成旅馆、车辆和 Dunk 相关任务，等下一通电话或标记出现。"
    ]},
    { id: "overnight-charges", chapter: "第二章", title: "Overnight Charges｜到前台处理旅馆欠款", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-overnight-charges-see-linda-the-manager-walkthrough/", spoiler: false, steps: [
      "从 Starlet Motel 房间出来，去左侧接待处与 Linda 交谈。她会要求为房间费用提供担保。",
      "若之前给 Lucia 买过项链，系统可能会把项链交作抵押；之后付清房费可取回。该任务会在对话结束后直接完成。",
      "顺手查看接待区墙上的地图，可以解开 Port Gellhorn 的迷雾，方便探索附近地点。"
    ]},
    { id: "new-look", chapter: "第二章", title: "New Look｜在理发店更换发型", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-new-look-walkthrough/", spoiler: false, steps: [
      "完成 Girl’s Trip 后，地图会开放 Port Gellhorn 的 Pearl House Hair Salon。",
      "进店与店员交谈，购买任意一款 Lucia 发型即可完成任务；若钱不够，先做当前开放的主线或小型抢劫。",
      "本任务主要用于引导角色自定义，不要求指定发型或额外挑战。"
    ]},
    { id: "how-do-i-look", chapter: "第二章", title: "How Do I Look?｜买一套新衣服", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-how-do-i-look-walkthrough/", spoiler: false, steps: [
      "前往 Port Gellhorn 南部的 Bargain World。任务要求买上衣和裤子或短裤，款式任选。",
      "衣物购买后按提示穿上，再离开商店即可完成；不需要逛遍整家店或买配饰。",
      "预算紧张时可先做邻近任务赚取现金，再回来购买最低价组合。"
    ]},
    { id: "painkiller-supplier", chapter: "第二章", title: "Painkiller Supplier｜等 Dunk 联系止痛药", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-painkiller-supplier-walkthrough/", spoiler: false, steps: [
      "Girl’s Trip 后这条任务会出现在 Story 待办中，但没有地图目标点，是等待联系人来电的流程。",
      "继续完成 Moses、换发型、买衣服、处理救护车等已开放任务；经过若干游戏日后 Dunk 会先打来电话，再稍后联系你继续下一步。",
      "第二次来电后会开放 Slam Dunk。若暂时没有消息，先推进手头任务或睡觉让游戏时间前进。"
    ]},
    { id: "behind-on-payments", chapter: "第二章", title: "Behind on Payments｜付清 900 美元取回项链", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-behind-on-payments-walkthrough/", spoiler: false, steps: [
      "在 Starlet Motel 接待处找 Linda。欠款达到 900 美元后，与她交谈并选择支付房费。",
      "完成其他主线通常足以攒够钱；若仍差一些，可在解锁 Moses 后出售符合条件的车辆，或做附近小任务。",
      "付清后可取回抵押的 Lucia 项链，任务结束。"
    ]},
    { id: "thrillbillies", chapter: "第二章", type: "side", title: "Thrillbillies｜初次参加泥地摩托赛", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-thrillbillies-check-out-the-mud-club-walkthrough/", spoiler: false, steps: [
      "完成 Coffee Break 后到地图标记的 Thrillbilly Mud Club。先在入口纪念品店为 Jason 和 Lucia 购买服装，再离店见到 Billy 一行人。",
      "前往 Roostere’s Rentals 租越野摩托，再到起点找赛事组织者。Sanchez 速度更快但租金较高；如果目标是省钱，选便宜车型也能完成任务。",
      "比赛共有多名车手，任务只要求别垫底；过弯留出空间，避免碰撞把自己甩下车。名次越高奖金越多，赢得第一名最高约 2,500 美元。"
    ]},
    { id: "twist-wrist", chapter: "第二章", type: "side", title: "Twist Wrist, Smash, Grab｜协助 Billy 劫持运钞车", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-twist-wrist-smash-grab-join-billy-on-a-job-walkthrough/", spoiler: true, steps: [
      "完成 Billy 的 Thrillbillies 后等待手机消息，在 Port Gellhorn 长椅处与他会合并骑上越野摩托。",
      "跟随 Billy 追上装甲车。车会在追逐过程中撞毁，专心保持平衡与跟车，不必对车开枪。",
      "到车尾安放炸药并引爆，处理守卫后拿走袋子，随后跟车队骑回山上集合。若想留住任务摩托，结束后把它停进车库并到 Moses 登记。"
    ]},
    { id: "mckittrick-farm", chapter: "第二章", type: "side", title: "Check Out McKittrick Farm｜替 Kyle 驾驶农药飞机", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-check-out-mckittrick-farm-walkthrough/", spoiler: false, steps: [
      "在 Starlet Motel 接待区外阅读 Kyle 的传单，地图会出现农场任务。前往附近跑道与 Kyle 交谈并接受帮忙。",
      "驾驶农药飞机起飞后，从武器轮盘装备 Spray Chemicals；沿着地图标记飞到田地上方，按住喷洒键完成作业。",
      "沿跑道安全降落并停回指定位置，再与 Kyle 交谈。任务奖励 400 美元，后续化学品工作会通过手机消息出现。"
    ]},
    { id: "collect-chemicals", chapter: "第二章", type: "side", title: "Collect Chemicals for Kyle｜从帮派仓库取化学品", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-collect-chemicals-for-kyle-walkthrough/", spoiler: true, steps: [
      "完成农场飞机任务后等 Kyle 发短信，再去 Leonard County 的仓库。门口交谈后进入院区，找到白色货车和 Final Chapter 成员。",
      "对方索价 5,000 美元；不想付钱可以拒绝并驾车抢走货车，但随后会爆发枪战和警方追捕。",
      "把货车开回 Kyle 农场并停进谷仓。偷车路线会带来两星热度；完成后可选择吃变异草莓，获得暂时属性提升。"
    ]},
    { id: "veteran-hunted", chapter: "第二章", type: "side", title: "Veteran Hunted｜跟 Bret 学习狩猎", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-veteran-hunted-meet-bret-walkthrough/", spoiler: false, steps: [
      "第二章期间切换到 Jason，等 Bret 发来短信后独自前往 Lummox County 的北部营地。Lucia 在队时无法开始。",
      "上车跟 Bret 到狩猎点，下车后用 Focus 追踪气味线；颜色变化会提示你接近鹿群。再用望远镜或狙击镜观察目标。",
      "用狩猎步枪尽量一枪命中头部或心脏，降低猎物品质损失；取回鹿并放进卡车，开回营地交付。之后会解锁 Bret 的指定猎物委托。"
    ]},
    { id: "bad-driver", type: "side", chapter: "第四章", title: "Bad Driver!｜追上逃跑的 Felipe（限时支线）", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-bad-driver-find-felipe-walkthrough/", spoiler: true, steps: [
      "完成 Party Hard 后 Andrea 会联系你，在 Millport 的酒吧找到 Felipe。此支线会在推进至 Power Play 后永久关闭，想保留奖励要尽早完成。",
      "走到酒吧后方，Felipe 会从洗手间跑出去。追到林地边，可瞄准腿部减慢速度后近身制服，再用 Focus 盘问他。",
      "放过 Felipe 会开启后续领取车辆的任务；击杀他则可从 Andrea 处获得 20,000 美元。"
    ]},
    { id: "mall-rats", type: "side", chapter: "第三章", title: "Mall Rats｜与 Billy 骑车抢劫珠宝店", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-mall-rats-walkthrough/", spoiler: true, steps: [
      "完成 Billy 的 Thrillbillies 和 Twist Wrist, Smash, Grab 后继续推进第三章，等他发消息并独自前往 Ocean Beach 的 Malibu 后方。此任务不能与另一位主角组队。",
      "跟随 Billy 骑越野摩托穿过停车楼和购物中心，到珠宝店后砸开陈列柜并搜刮后方保险箱；可以使用炸药，也可威吓店员获取密码。",
      "骑车逃出商场后紧跟 Billy 躲避警方追捕，按路线驶到接应面包车并把摩托装上车。完成后获得 12,000 美元。"
    ]},
    { id: "join-street-race", type: "side", chapter: "第三章", title: "Join a Street Race｜在 Salton 参加首次街头赛", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-join-a-street-race-walkthrough/", spoiler: false, steps: [
      "完成 Dealer’s Choice 后等 Manuel 发来群聊消息，前往 Salton 的赛事集合点。这是 Jason 的支线，也是 Yago 任务线起点。",
      "从三辆租用车中任选一辆参加比赛，租金约 600 至 900 美元，性能更好的车型更容易争取名次。沿检查点完成赛程，第一名奖励约 3,000 美元。",
      "赛后与 Yago 交谈。后续他会在游戏内隔几天联系你，开放改装指导和限时比赛。"
    ]},
    { id: "buddy-kyle", type: "side", chapter: "第三章", title: "Buddy?｜回 McKittrick Farm 查看 Kyle", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-buddy-check-on-kyle-walkthrough/", spoiler: true, steps: [
      "完成 Kyle 的 Check Out McKittrick Farm 和 Collect Chemicals for Kyle 后继续推进剧情，等他发消息并回到农场。触发可能要经过数周游戏时间。",
      "到场后警方已封锁农场。若想让 Kyle 留在故事里，可躲在远处等待他自行冲出谷仓，再与他交谈；不要靠近警方，也不要与警长交谈。",
      "另一种结局是告诉警方自己是 Kyle 的朋友并穿上防化服进入谷仓。如果在他击倒警察前将 Kyle 击败，会通过 BuckMe 收到 5,000 美元。两种结局都能完成 Kyle 支线。"
    ]},
    { id: "bumper-to-bumper", type: "side", chapter: "第三章", title: "Bumper to Bumper｜帮 Yago 改装赛车并参加比赛", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-bumper-to-bumper-mentor-yago-walkthrough/", spoiler: false, steps: [
      "完成 Join a Street Race 后等几天游戏时间，使用 Jason 到 Little Cuba 找 Yago。若地图标记显示锁定，先睡觉或推进其他任务。",
      "开车陪 Yago 去改装店，让他付费安装 Pro Builds 的街头赛车套件和氮气加速，再前往同一赛事集合点。跟随 Yago 找到车手并完成比赛。",
      "比赛后会自动触发警方追捕，甩掉警察后开车到北侧会合点与 Yago 交谈。再留意后续手机消息：Race Against Yago 出现后带有沙漏时限。"
    ]},
    { id: "race-against-yago", type: "side", chapter: "第三章", title: "Race Against Yago｜限时参加 Freeway Run", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-race-against-yago-walkthrough/", spoiler: true, steps: [
      "完成 Bumper to Bumper 后继续做其他任务，等 Jason 收到 Yago 消息。这个支线会显示沙漏图标，出现后优先完成，避免错过。",
      "到 Salton 赛事集合点与 Santiago 交谈，选择第二项 Freeway Run，租车参加比赛并完成赛程。",
      "第一名可获约 3,800 美元。完成后等待 Yago 的下一条消息，继续开启 Brother to Brother。"
    ]},
    { id: "brother-to-brother", type: "side", chapter: "第三章", title: "Brother to Brother｜陪 Yago 赴约并脱离伏击", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-brother-to-brother-back-up-yago-walkthrough/", spoiler: true, steps: [
      "完成 Yago 前几条任务后继续推进，等他发消息并到 Little Cuba 的餐馆与他会合。任务仅限 Jason。",
      "开车前往交易点并停车，随后与 Yago 一同穿过敌人埋伏区域。沿途利用掩体清敌，跟紧 Yago 回到车辆，再开车跟随他撤离。",
      "Yago 的车辆翻覆后查看情况并选择救他或离开。PowerPyx 指出剧情最终结局相同；结束后可把他的车开进车库或出售。"
    ]},
    { id: "eddie-party", type: "side", chapter: "第四章", title: "Attend Eddie Acosta’s Party｜识破加密货币派对骗局", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-attend-eddie-acostas-party-walkthrough/", spoiler: false, steps: [
      "在 Pool Day 泳池酒吧与 Eddie 交谈后，过几天他会发短信邀请参加 Heathcliff Heights 派对。需单人前往，不能带另一位主角同行。",
      "进入大楼大厅后给 Eddie 打电话，在电梯旁与他会合并上楼。到露台后他会把你留在门外，接着要求投资 50,000 美元。",
      "建议拒绝投资：付款只会收到一张 NFT 图片，不会换来实际回报；拒绝即可结束支线。"
    ]},
    { id: "thats-where-money", type: "side", chapter: "第四章", title: "That’s Where The Money Is…｜跟踪运钞车抢银行金库", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-thats-where-the-money-is-wait-at-the-cafe-walkthrough/", spoiler: true, steps: [
      "完成 VCIA Takedown 后，Yasmani 会联系你提供金库线索。去 Ocean Beach 的 Cafe Orquidea 坐在靠窗位置，等运钞车经过再开车跟踪，保持距离避免惊动车辆。",
      "运钞车停在银行后，把车停在附近并跟随保安入内。换上伪装后引爆后门，清理金库守卫，再收集角落推车上的标记钞票；可把满袋交给搭档腾出位置多拿一袋。",
      "离开时会自动获得四星通缉，银行没有后门。清出正门后尽快甩开警察，利用高速路、换车和摘掉伪装降低被认出的机会。之后可把赃款交给 Yasmani，并购买安保车线索。"
    ]},
    { id: "pick-up-a-gun", type: "side", chapter: "第二章", title: "Pick Up A Gun｜购买或取回一把武器", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-pick-up-a-gun-walkthrough/", spoiler: false, steps: [
      "完成 Girl’s Trip 后前往 Port Gellhorn 的 Gellhorn Outfitters（Ammu-Nation）。",
      "进店后购买任意一把枪，或与绿色武器柜互动取回已拥有的武器。两种方式都能完成任务。"
    ]},
    { id: "hit-avery-pawn", type: "side", chapter: "第二章", title: "Hit Avery Pawn｜抢劫当铺并销赃", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-hit-avery-pawn-walkthrough/", spoiler: true, steps: [
      "完成 Coffee Break 后地图会开放 Port Gellhorn 的 Avery Pawn。进店后持枪威吓店员并砸开陈列柜取走珠宝；也可逼问店员获取后屋保险柜密码，密码可能因存档而异。",
      "砸柜和破门会触发警方，两星通缉很快到场。装袋后马上离开搜索范围，提前准备加速快的车辆或利用土路甩开警车。",
      "把赃物袋送到 Dunk 的拖车销赃可拿到现金；这一步是可选的，不影响抢劫任务完成。"
    ]},
    { id: "hit-kingpin-bowling", type: "side", chapter: "第二章", title: "Hit Kingpin Bowling｜搜刮 Kolt 保龄球馆", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-hit-kingpin-bowling-walkthrough/", spoiler: true, steps: [
      "完成 Coffee Break 后前往 Port Gellhorn 的 Kingpin Bowling。行动前可叫搭档同行，并准备防弹衣、回复物和粘弹，以处理场内帮派与保险柜。",
      "清理 Kolt 成员后搜刮三件值钱物：东南侧房间的豪华腕表、东北角台球桌上的 Gutterball Moreland 850 霰弹枪，以及东北走廊办公室的保险柜；保险柜可用粘弹炸开。",
      "带走物品后离开保龄球馆并摆脱两星通缉。若漏拿某件，地点之后会重新开放，可再回来补取。"
    ]},
    { id: "impounded-vehicle", type: "side", chapter: "第二章", title: "Impounded Vehicle｜从警察扣押场取回 Lucia 的车", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-impounded-vehicle-walkthrough/", spoiler: false, steps: [
      "完成 Coffee Break 后，Breakfast Run 期间 Lucia 的个人车辆会被拖到 Port Gellhorn 警局附近的扣押场，地图以绿色车辆图标标出。",
      "驾车穿过围栏进入场内，避开两名警察并迅速上车离开。离场会触发两星通缉，驶出警察搜索范围即可取回车辆。",
      "之后遗弃在警方搜查范围内的个人车辆也可能被扣押；可通过 Scooter Bros 手机应用支付费用取回。"
    ]},
    { id: "bird-in-the-hand", chapter: "第五章", title: "Bird in the Hand｜侦察海岸警卫队基地", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-5-walkthrough", spoiler: true, steps: [
      "在 Giorgio 顶层套房跟随众人上露台并乘直升机。轮到 Lucia 观察时，用望远镜逐个查看基地及桥梁附近标记点，等提示确认。",
      "收到跳船提示后及时开伞，落到船边并驾驶至岸上入口。上岸后打开夜视，跟随 Vinny 穿过浅水并按提示打开铁栅门。",
      "蹲伏沿车旁和围栏移动。前往机库时用卡车、集装箱遮挡视线；登上直升机后用机载武器击落追来的飞机，再按路线完成投送。"
    ]},
    { id: "taking-liberties", chapter: "第五章", title: "Taking Liberties｜与 Giorgio 商议货运计划", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-5-walkthrough", spoiler: false, steps: [
      "完成 Bird in the Hand 后返回 Giorgio 顶层住所，穿过电梯厅进入休息室。",
      "与 Giorgio 和 Dardan 会面并看完对话。随后任务板会分出 Meet Vinny 与 Talk to Mattia 两项工作，完成两条即可推进计划。"
    ]},
    { id: "doggie-bag", chapter: "第五章", title: "Doggie Bag｜登上邮轮救出 Rocco", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-5-walkthrough", spoiler: true, steps: [
      "计划分支选择 Meet Vinny，跟他进入邮轮码头并登船。出现寻找 Rocco 的目标后乘电梯前往露天甲板。",
      "先清除阶梯附近守卫，再沿红色跑道绕到 Rocco 位置并把他背起。",
      "沿指示楼梯向上；经过泳池旁无遮挡甲板前先找掩体压制守卫，再前往上层直升机接应点完成撤离。"
    ]},
    { id: "vc-baby", chapter: "第五章", title: "VC Baby｜协助 Mattia 照看 Kat", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-5-walkthrough", spoiler: true, steps: [
      "选择 Talk to Mattia 并前往顶层住所，在户外白色沙发附近与 Mattia 会合。",
      "按提示跟随他穿过走廊并完成照看 Kat 的互动。Doggie Bag 与 VC Baby 都须在货运简报前完成，两条任务可分开进行。"
    ]},
    { id: "operation-savage-glory", chapter: "第五章", title: "Operation Savage Glory｜夺回海岸警卫队扣押货物", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-5-walkthrough", spoiler: true, steps: [
      "完成 Doggie Bag 与 VC Baby 后回顶层住所开启行动。先由 Lucia 到桥下紫色支撑柱放置炸药，从中央柱开始，按屏幕对位提示装好其余炸药。",
      "切到空中支援后清除货船甲板的指定威胁。登船后跟紧 Rocco 穿过集装箱通道，在目标箱前用切割器开门并完成炸药互动；随后掩护队伍等待直升机。",
      "从桥上跳入水中，游向绿灯照亮的栅栏并进入隧道。穿过装卸区进仓库，打开卷帘门让直升机靠近。",
      "在货箱后抵挡道路方向的敌人。出现 RPG 威胁时优先瞄准处理；若直升机暂时撤走，先清空装卸区，再沿港口路线掩护撤离。"
    ]},
    { id: "honest-abe", chapter: "第五章", title: "Honest Abe｜与律师 Abe 谈判", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-5-walkthrough", spoiler: true, steps: [
      "货运行动后的剧情结束后离开顶层住所，按地图选择 Negotiate a Deal with Abe。",
      "前往标记建筑并上楼进入 Abe 办公室，坐下听完关于退出安排和硬盘的谈判。"
    ]},
    { id: "unfinished-business", chapter: "第五章", title: "Unfinished Business｜完成 Abe 会面后的剩余目标", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-5-walkthrough", spoiler: false, steps: [
      "离开 Abe 会面地点后查看 Giorgio 的短信，并打开地图 Story 清单寻找 Unfinished Business。",
      "完成新出现的故事目标，再检查手机和顶层住所标记；若没有更新，等待后续来电或推进少量游戏时间。"
    ]},
    { id: "pay-abes-fee-ch5", chapter: "第五章", title: "Pay Abe’s Fee｜支付第五章律师费用", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-5-walkthrough", spoiler: false, steps: [
      "Story 清单出现第五章 Pay Abe’s Fee 后按手机任务提示完成付款；金额以游戏当前显示为准，来源没有确认固定数值。",
      "付款后选择 Meet with Abe 或前往顶层住所。进入下一段前可在自由活动时另存手动存档。"
    ]},
    { id: "protective-custody", chapter: "第五章", title: "Protective Custody｜从袭击中脱身并会合", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-5-walkthrough", spoiler: true, steps: [
      "跟随 Meet with Abe 前往顶层住所，在红色台球桌完成 8 号球瞄准互动，再到墙上监视器与 Giorgio 查看监控。",
      "切 Jason 到海滨雕塑旁等待联系人。剧情回到 Lucia 后按提示反抗逮捕；押送车落水时跟随挣脱提示脱困，可拾取残骸旁出现的 KZ-59。",
      "岸边伏击时用翻倒厢车和矮墙作掩体清敌，爬上岸骑摩托前往警局。Jason 出牢房后按提示解开束缚并拿取装备。",
      "警局防守时从美国国旗下方破墙处掩护射击，清理卡车和警车附近敌人。目标更新后沿车辆掩护前往仓库，与 Lucia 会合并清理院内敌人。"
    ]},
    { id: "the-end-of-the-road", chapter: "第五章", title: "The End of the Road｜进入顶层套房并抵达 Flemming Key", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-5-walkthrough", spoiler: true, steps: [
      "出发前可在车库工作台拿步枪和弹药。随队乘直升机绕楼时射击露台枪手，优先处理飞机盘旋楼层的敌人。",
      "切 Jason 进入建筑后利用混凝土柱和家具推进。到 Use the computer 标记后前往落地窗旁的桌子，先完成电脑互动再离开该楼层。",
      "切 Lucia 掩护 Jason 穿过燃烧楼层，沿大型红色墙板一侧的走廊前往电梯。到楼外后沿亮起的窄边移动到汽车展示层，逐层清敌。",
      "听到 Lucia 提示后上蓝色跑车，沿坡道加速跃下；落地会合后使用工地升降机下楼。换乘敞篷车前往 Flemming Key。路障处的对话决定结局走向；想重看可在任务开始前另存档。"
    ]}
    ,{ id: "pay-abes-fee-ch4", chapter: "第四章", title: "Pay Abe’s Fee｜向 Abe 支付律师费", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "收到付款要求后，在 Story 清单选择 Pay Abe’s Fee，按任务提示通过手机完成转账。",
      "确认付款目标更新后再继续；若没有新标记，查看手机消息并推进一段游戏时间。"
    ]},
    { id: "blood-sweat-gear", chapter: "第四章", title: "Blood Sweat and Gear｜完成 Ajax Gym 训练", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "用 Lucia 前往 Ajax Gym 的 Work Out 标记。训练区在 Making Gainz 后开放；看不到标记时先完成相关任务并等 Nate 联系。",
      "进入楼上训练区，按任务指定器械完成一组训练，再离开并留意 Nate 的下一条消息。可在 Trauma Floor 顺路收集 Remote Strike 杂志。"
    ]},
    { id: "too-much-baggage", chapter: "第四章", title: "Too Much Baggage｜在机场熟悉行李流程", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "切到 Jason 接取 Scope Out the Airport，听 Omar 介绍工作后跟他去机场外场。",
      "倒车把行李牵引车接上拖斗，再把行李送到飞机旁传送带；按提示逐件搬运。",
      "休息时去装卸区穿过装甲车旁通道，到安检办公室附近洗手间，在后墙放置 Andrea 的克隆器，再回行李组。"
    ]},
    { id: "watch-it", chapter: "第四章", title: "Watch It｜陪 Dre’Quan 会见 Royce", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "用 Jason 到标记地点接 Dre’Quan，陪他去 Doigt 店后再开车前往会面地点。",
      "停车后跟随 Dre’Quan 进场，找到 Royce Jones 并坐下参加会谈。结束后查看地图和手机，Fresh Evidence 会接续这条线。"
    ]},
    { id: "amateur-hour", chapter: "第四章", title: "Amateur Hour｜帮 Cisco 处理拍摄现场纠纷", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "用 Lucia 到 Ajax Gym 完成训练互动，听 Cisco 说明拍摄现场的问题。按提示查看手机私信账号并发送指定信息。",
      "换好衣服后带 Cisco 开车去会合点。留在车内等 Lucia 与剧组交涉，再跟随离开的车辆。",
      "保持距离别丢失目标，等 Cisco 完成他的部分再离开。"
    ]},
    { id: "call-nate", chapter: "第四章", title: "Call Nate｜用手机联系 Nate", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "切到 Lucia，在 Story 清单出现 Call Nate 时打开手机通讯录，拨打 Nate 并完成对话。",
      "挂断后查看地图是否出现 Hang Out With Nate；若 Nate 先发短信，直接跟随消息里的任务标记。"
    ]},
    { id: "cash-injections", chapter: "第四章", title: "Cash Injections｜陪 Nate 完成海滩交易", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "用 Lucia 到 Ocean Beach 与 Nate 会面，乘任务车辆前往石油交易点。",
      "交易后绕到 Nate 车辆后方，选择打开后备厢取出包裹，再完成与 Nate 的对话。离开后留意 Raina 相关线索。"
    ]},
    { id: "dirty-work", chapter: "第四章", title: "Dirty Work｜替 Andrea 拍下 Raina 的照片", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: true, steps: [
      "接取 Deal with Raina 并由 Jason 与 Andrea 会面。切换 Lucia 后拿出望远镜，前往房间对面的观察点。",
      "等待 Raina 出现在视野中，按提示从 Lucia 的位置拍齐照片，然后与 Jason 汇合。离开后查看手机并接听 Nate 的后续电话。"
    ]},
    { id: "nate-will-be-in-touch", chapter: "第四章", title: "Nate Will Be in Touch｜等待机场计划推进", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "Nate 暂无安排时，打开 Map → Story 查看尚未完成的 Crew 与 Kordell 任务。先完成地图上已出现的准备事项。",
      "期间可切 Jason 推进 Valentina 或 Dre’Quan 的任务。任务间隔查看手机，收到 Nate 来电后返回 VCIA Takedown 计划室。"
    ]},
    { id: "adventures-babysitting", chapter: "第四章", title: "Adventures in Babysitting｜保护 Andrés 并撤离夜店", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: true, steps: [
      "用 Jason 与 Andrés 会合，开车到 The Vault 并跟他进入夜店。按要求在吧台拿饮料，再跟队伍上楼。",
      "找到洗手间里的 Andrés 后跟他撤离。枪战开始时借助店内掩体清除敌人，确认通道安全再带他前进。",
      "沿标记前往电梯和楼顶停机坪，跟紧 Andrés 完成直升机撤离；结尾会引出 Rafa 被绑走的消息。"
    ]},
    { id: "rafas-kidnapping", chapter: "第四章", title: "Rafa’s Kidnapping｜确认绑架线索", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: true, steps: [
      "在 Adventures in Babysitting 的简报中听完 Andrés 的消息，并让有关 Rafa 的电话剧情播放完。",
      "打开 Map → Story 查看 Rescue Rafa from Kidnappers。实际营救行动在 Child’s Play 中进行；本条用于衔接线索。"
    ]},
    { id: "fresh-evidence", chapter: "第四章", title: "Fresh Evidence｜潜入 Dante 宅邸取证", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: true, steps: [
      "用 Jason 接 Dre’Quan，借 Navarro 安保身份通过门岗。停在指定位置后换装，从矮墙翻入宅邸并蹲伏穿过露台。",
      "在健身房制服守卫并藏好，用 Snap Gun 打开侧门；经过台球室进入卧室取门卡。若老虎挡住电梯，到厨房拿生肉并扔向远离电梯的一侧。",
      "搭电梯到下层，沿服装陈列区找到壁画房间并开启监控室。启动文件复制后按提示浏览资料；随后取武器清出码头守卫，驾驶快艇离开三星搜索区。",
      "到 Ocean Drive 咖啡馆交接资料，完成任务。"
    ]},
    { id: "childs-play", chapter: "第四章", title: "Child’s Play｜救回 Rafa 并追击绑匪", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: true, steps: [
      "先陪 Andrés 到观察点，用望远镜扫描灯光照亮的据点，直到 Jason 能够行动。",
      "切 Lucia 进入院区，前往塑料布后面的房间找到 Rafa。增援到来时利用麻袋堆和叉车作掩体，坚持到 Jason 与 Andrés 抵达。",
      "交接后沿路线追击 Gustavo。途中保护 Andrés 并清理袭击者，再骑摩托继续追车。"
    ]},
    { id: "power-play", chapter: "第四章", title: "Power Play｜协助 Kordell 劫持装甲车", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: true, steps: [
      "先完成 Bad Driver!，再跟随线索到筹备点。检查袋子和白板，翻到背面按提示拍下计划；若警报响起，沿原路离开、甩掉警察后返回。",
      "到集合点摆放路障锥，等待装甲车经过并跟随 Kordell 进入施工区。沿楼梯逐层推进，用墙体作掩护，先清理前方敌人。",
      "队伍撤回时一起下楼，抵达逃逸车辆后甩开警方。"
    ]},
    { id: "close-surveillance", chapter: "第四章", title: "Close Surveillance｜用无人机监视 Nate 与 Francisco", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "切 Jason 与 Karim 会合，用望远镜找到 Nate 和 Francisco。开车跟踪时留出距离，避免目标发现你。",
      "停车后放出侦察无人机，从开着的窗户查看屋内，再跟到 405 号公寓并飞到 Karim 指示的阳台。",
      "把摄像头放在书架和卧室等标记处；有人进屋时先藏好无人机。目标进入后退出无人机视角，切换摄像头收听内容。"
    ]},
    { id: "delivery-method", chapter: "第四章", title: "Delivery Method｜替 Lucia 建立葡萄酒检验员身份", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "用 Jason 接取 Andrea 的工作并穿上指定身份服装，进入 Transport Security Services。",
      "按办公区目标办理记录，把葡萄酒检验员派工资料改到 Lucia 名下。完成 Andrea 后续交代即可结束。该身份会用于 Lucia 进入机场。"
    ]},
    { id: "team-building", chapter: "第四章", title: "Team Building｜为 Kordell 找到 Arlo 与帮手", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "用 Lucia 与 Kordell 会合，搭车前往 Northwest 8th Avenue 附近仓库，在铁笼区域找到 Arlo。",
      "进入铁笼打拳。先让对手挥空，再趁他收招时反击，重复到回合结束。",
      "获胜后送 Kordell 到 Little Cuba 的 Riverbank，跟他到临水露台与 Raul 会面。"
    ]},
    { id: "fully-catered", chapter: "第四章", title: "Fully Catered｜准备机场餐饮车与诱饵现金", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "在 VCIA Story 清单选择 Steal a Catering Truck，前往机场货运区的标记停车场，开走白色 Plane & Simple 餐饮车。",
      "按导航把车送到 Vanaro Shipping Terminal。收到 Raul 通知后进入基地，在现金桌把钞票装入指定旅行袋。",
      "车辆与诱饵现金登记完成后查看另一位角色的机场任务，确认准备进度。"
    ]},
    { id: "heist-plans-in-place", chapter: "第四章", title: "Heist Plans in Place｜确认 VCIA 劫案准备完成", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "打开 Map → Story → VCIA Takedown，检查 Heist Planning 下两位角色是否仍有粉色准备任务。",
      "准备齐全后等待 Nate 来电，再到 Raul 计划室选择 Start the Airport Heist。若标记要求稍后返回，先推进其他故事任务或游戏时间。"
    ]},
    { id: "headliners", chapter: "第四章", title: "Headliners｜完成 VYB 发布派对与演出", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: true, steps: [
      "到 VYB 与 Dre’Quan 会合。Lucia 在 DJ 台完成音响试播；切 Jason 后与 Royce 在入口处理来宾名单。",
      "进入 VIP 区按要求拍集体照，并陪 Sexy Red 前往舞池。等 Real Dimez 到后台后，DWNPLY 会打断活动。",
      "下楼用近战提示清开人群并追进指定通道。处理完冲突后跟 Dimez 到后台，再回主舞池看完演出。"
    ]},
    { id: "vcia-takedown", chapter: "第四章", title: "VCIA Takedown｜机场劫案完整路线", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: true, steps: [
      "从 Raul 计划室开局。跟 Nate 找到 Janice，在行李领取区附近洗手间制服她并换上制服。",
      "切 Jason 驾卡车到装卸区。五分钟倒计时开始后从服务屋顶爬上控制塔，用设备作掩护躲开狙击手，把装置接入绿灯门后的柜子。",
      "切 Lucia 护送葡萄酒箱通过检查，沿红色地面路线到金库门。回 Jason 后制服 Omar、把他藏进银色行李车，装好旅行袋并把餐饮车开到飞机传送带。",
      "穿越停机坪时用货柜作掩护。与 Lucia 会合后开白色皮卡跟上滑行中的飞机，让 Lucia 登机。Jason 去施工场追货车并把现金转移到 Andrea 的车上；Lucia 击退起落架舱内的 Raina、找到 Raul 后进入驾驶舱，按提示控制飞机迫降水面。"
    ]},
    { id: "tie-up-loose-ends", chapter: "第四章", title: "Tie Up Loose Ends｜完成机场劫案后的收尾", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "机场劫案的码头剧情结束后打开 Map → Story，接取新出现的后续目标并看完简报。",
      "若 Yasmani 提供安保车线索，可先去 Café Orquidea 开启银行金库支线；也可继续推进主线清单。结束后查看 Valentina 来电。"
    ]},
    { id: "call-valentina-back", chapter: "第四章", title: "Call Valentina Back｜接听 Valentina 的电话", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "Story 清单出现 Call Valentina Back 后打开手机通讯录，选择 Valentina 并完成通话。",
      "通话结束后 Stop by the Front Desk 会指向 Y Hotel，前往礼宾处继续剧情。"
    ]},
    { id: "sunset", chapter: "第四章", title: "Sunset｜从 Raul 的船屋逃离警方", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: true, steps: [
      "回 Y Hotel 找礼宾 Santino，完成前台互动后前往新地点。沿码头栈桥登上 Raul 船屋，绕到外侧甲板并进入船舱。",
      "剧情触发后借码头设施作掩护登船驶向开阔水域。任务会在驾驶和掩护间切换，留意直升机与警艇。按导航穿过桥下水道，离船后沿岸边到指定掩体会合。"
    ]},
    { id: "starting-from-zero", chapter: "第四章", title: "Starting From Zero｜找回硬盘并会见 Giorgio", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: true, steps: [
      "在废车场取车，开往 Aqua Stadium 并在水边栏杆处与 Lucia 会合，完成硬盘相关对话。",
      "按提示找回装有硬盘和雕像的袋子。收到 Açai Dreams 屋顶酒吧的会面信息后前往地址并搭电梯上楼。",
      "跟接待人员找到 Giorgio 并完成会面，第四章结束。恢复控制后查看 Bird in the Hand 标记。"
    ]},
    { id: "its-a-date", type: "side", chapter: "第四章", title: "It’s a Date!｜完成 Jason 与 Lucia 的约会", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "当两名主角都空闲且 Story 清单出现 It’s a Date! 时，选择任务并按标记赴约。",
      "跟随约会期间的互动提示完成外出流程，场景结束后再回到单人任务。"
    ]},
    { id: "shayna-pickup", type: "side", chapter: "第四章", title: "This Is a Free Call From…｜限时接送 Shayna", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "完成 Child’s Play 后切 Lucia，查看地图与手机上的可选任务。出现沙漏标记时优先选择 Pick up Shayna。",
      "按导航接到 Shayna 并完成送行路线；先做其他主线可能让限时标记消失。"
    ]},
    { id: "pete-passing-torch", type: "side", chapter: "第四章", title: "The Last Mile: Passing the Torch｜替 Pilot Pete 完成首次空投", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "Jason 收到 Pete 联系后前往 Leonard County 的 Sundown Private Airfield。从机库后方红门进入并拿取桌上的 KZ-59。",
      "机库保险箱密码为 3718。驾驶飞机依次飞过三个投放点，按提示投下货物，再降落到 Port Gellhorn 指定跑道。避开红色区域以减少警方干扰；完成后获得 12,000 美元。"
    ]},
    { id: "pete-backseat-pilot", type: "side", chapter: "第四章", title: "The Last Mile: Backseat Pilot｜限时完成七次空投", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "收到 Pete 后续短信后回 Wild Hog Airfield 的标记机库取飞机。",
      "完成七个空投并在两小时游戏时间内返航。规划航线时避开红色区域，稳定飞行以便对准投放点；按时完成可获得 20,000 美元。"
    ]},
    { id: "pete-southpoint", type: "side", chapter: "第四章", title: "Pete’s Deliveries: Southpoint Airfield｜完成南点机场配送", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "完成 Backseat Pilot 后接取 Southpoint Airfield 配送，飞到供应商标记附近降落并取货。",
      "依次投放七份包裹，须在 20:00 前完成；尽量把相邻标记串成一条航线减少往返。"
    ]},
    { id: "pete-avery-allen", type: "side", chapter: "第四章", title: "Pete’s Deliveries: Avery Allen & Co.｜按时送达七件包裹", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "选择 Avery Allen & Co. 配送任务，在供应商附近降落并取得货物。",
      "驾驶飞机完成七个空投点，并在 14:00 前返回任务要求位置。避开红色区域，减少警方干扰。"
    ]},
    { id: "pete-deliver-packages", type: "side", chapter: "第四章", title: "Deliver Packages｜完成 Pilot Pete 最后一轮配送", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-4-walkthrough", spoiler: false, steps: [
      "完成 Southpoint Airfield 与 Avery Allen & Co. 后等待 Pete 最后一条消息，再前往 Leonard County 标记地点取货。",
      "把七份包裹送到指定区域并在 08:00 前完成。起飞后按最近路线逐点投放，避免绕路；完成后 Pilot Pete 支线收尾。"
    ]},
    { id: "prepare-for-vice-city", chapter: "第二章", title: "Prepare for Vice City｜筹集 15,000 美元前往 Vice City", source: "PowerPyx", url: "https://www.powerpyx.com/gta-6-prepare-for-vice-city-walkthrough/", spoiler: false, steps: [
      "完成 Coffee Break 后，Dre’Quan 会寻找 Vice City 的落脚点；Jason 与 Lucia 需要先筹集至少 15,000 美元。",
      "这是一项累计目标，没有固定做法。清理 Story 清单里其他主线，并完成可选抢劫、泥地赛和 Bret 狩猎等活动都能推进资金。",
      "钱达到要求后继续清完当前主线并等待一段游戏时间；Starlet Motel 房间会出现离开标记，随后开启 Checking Out。把现金存入 BuckMe 可减少死亡或被捕时的损失。"
    ]},
    { id: "get-your-wheels", type: "side", chapter: "第三章", title: "Get Your Wheels｜在 Vice City 找一辆代步车", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-3-walkthrough", spoiler: false, steps: [
      "这是进入 Bayside 后开放的可选车辆任务。打开地图的 Story/任务提示，选择 Get Your Wheels 并前往指定区域。",
      "按画面目标找到车辆并把它开回任务地点，即可完成；拥有自己的汽车后，本章可把车辆停入公寓的有盖车位。"
    ]},
    { id: "send-money-lorena", chapter: "第三章", title: "Send Money to Lorena｜通过 BuckMe 转账 5,000 美元", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-3-walkthrough", spoiler: false, steps: [
      "打开 Story 清单确认 Send Money to Lorena 已出现。使用手机里的 BuckMe 应用，按任务要求向 Lorena 转入 5,000 美元。",
      "返回地图检查目标是否完成。若资金不足，先做附近任务或出售可交付物品，再回 BuckMe 处理。"
    ]},
    { id: "encrypted-hard-drive", chapter: "第三章", title: "Encrypted Hard Drive｜在 Bayside 接收 Cal 的硬盘线索", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-3-walkthrough", spoiler: false, steps: [
      "在 Dealer’s Choice 后留意 Encrypted Hard Drive 故事目标。回 Bayside 公寓推进 Cal 的拜访剧情；若他尚未到访，先完成另一项已标记任务再回来。",
      "与 Cal 完成公寓内的交接和对话后，硬盘线索记入故事进度。之后按地图新出现的主线标记继续。"
    ]},
    { id: "send-more-money-lorena", chapter: "第三章", title: "Send More Money to Lorena｜完成第二笔 BuckMe 转账", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-3-walkthrough", spoiler: false, steps: [
      "Story 清单出现第二笔汇款任务后打开 BuckMe，按任务目标显示的金额给 Lorena 转账。来源未确认所有存档使用同一固定金额，因此以游戏提示为准。",
      "回到 Story 清单确认任务结算；缺少资金时先完成当前可做的工作，再重新操作转账。"
    ]},
    { id: "rauls-next-job", chapter: "第三章", title: "Raul’s Next Job｜接收 Sinfrontera 银行劫案线索", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-3-walkthrough", spoiler: true, steps: [
      "完成 Credit Check 等当前开放任务后留意 Raul 的来电。接听后即可收到 Sinfrontera National Bank 的劫案线索。",
      "回到 Map → Story 查看后续银行标记，并按目标前往勘察地点；若电话还没触发，先完成其他可见主线再等待联系。"
    ]},
    { id: "heist-planning-ch3", chapter: "第三章", title: "Heist Planning｜在 Stockyard 听取银行行动简报", source: "FinalBoss", url: "https://finalboss.io/gta-6-chapter-3-walkthrough", spoiler: true, steps: [
      "当 Story 清单将目标指向 Stockyard 计划室时，前往地图标记并进入房间。",
      "跟随提示参加 Raul 的行动简报。此处会串联 Sinfrontera 银行勘察、Security Expert 与后续炸药准备；按 Story 清单逐项完成即可。"
    ]},
  ];

  const topicGuides = [
    { id: "navigation", title: "导航界面怎么选｜动态小地图、罗盘与常驻显示", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-navigation-experience-explained-which-navigation-experience-should-i-pick/", steps: [
      "动态小地图只在需要时出现，可用方向键调出；动态小地图加罗盘还会显示个人标记、任务点和靠近后出现的兴趣点。",
      "常驻模式会一直显示导航界面，适合不想频繁调出的玩家。开局选择只是预设，之后仍可在设置里逐项开关罗盘、标记和其他提示。",
      "探索时偏好干净画面就选动态；开车赶路或经常追目标时，常驻小地图与罗盘更容易看路线。"
    ]},
    { id: "fast-travel", title: "快速旅行｜RydeMe 出租车怎么用", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-fast-travel-explained-how-to-fast-travel-in-gta-6/", steps: [
      "完成 Buck Me、开通银行账户后，手机会出现 RydeMe。打开手机选择当前安全屋、地图标记或新目的地，再等待出租车抵达。",
      "上车后可以正常乘坐，也能支付额外费用加快行程或跳过车程；完全跳过需在原车费外再付 100 美元。",
      "出租车无法驶入的位置会导致订单取消。长途赶路时先靠近道路再叫车；若想欣赏沿途或省钱，就坐完全程。"
    ]},
    { id: "character-swap", title: "切换 Jason 与 Lucia｜什么时候能自由换人", source: "VGC / PowerPyx", url: "https://www.videogameschronicle.com/guide/how-to-change-characters-in-gta-6/", steps: [
      "游戏不会一开始就开放两名角色的自由切换。第一章内即使短暂操作 Lucia，也不等于开放自由探索阶段。",
      "推进到第二章的 Coffee Break 后才会解锁自由切换。按住方向键右键打开角色环，再照屏幕提示选择 Jason 或 Lucia。",
      "角色变灰表示剧情原因暂时不可用，例如正在执行任务或刚刚离开当前区域；继续推进、等待来电或过一段游戏时间再试。"
    ]},
    { id: "clothes", title: "换衣服与备用服装｜衣柜、车厢与躲避追捕", source: "VGC", url: "https://www.videogameschronicle.com/guide/how-to-change-clothes-in-gta-6/", steps: [
      "已购买或任务取得的衣物会收进安全屋衣柜。路上临时捡来的帽子等物件，回安全屋后才能保存进衣橱。",
      "想在外面换装，要先从安全屋菜单把整套服装保存到车辆后备箱；新买衣服不会自动放进车里。出门前准备一套备用衣物更稳妥。",
      "警方会记住作案者外观，换装能帮助降低被认出的风险。先离开警员视线再换衣，配合更换车辆或步行离开搜索区。"
    ]},
    { id: "difficulty", title: "难度与辅助选项｜没有总难度，也能调低战斗压力", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-easy-mode-does-gta-6-have-difficulty-options/", steps: [
      "游戏没有统一的简单、普通、困难难度按钮。打开暂停菜单的设置页，再切换到 Gameplay，可找到多项独立玩法开关。",
      "Accessible Combat 会降低敌人造成的伤害，也会减少击倒敌人所需的攻击量；Reduced Vehicle Damage 则降低车辆碰撞损伤。",
      "还可以调整锁定辅助和其他辅助功能。觉得某个任务太难时可先更改相关项目，设置之后也能随时改回。"
    ]},
    { id: "cheats", title: "作弊码与解锁条件｜先留好干净存档", source: "PC Gamer", url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-cheats-list/", sources: [
      { name: "PowerPyx", url: "https://www.powerpyx.com/gta-6-all-cheats/" }
    ], steps: [
      "首发攻略显示，作弊功能需要完成主线后才可使用；部分作弊还要完成各自挑战。可在 Progress 相关菜单查看已解锁项目。",
      "输入方式和代码清单会随攻略站更新变化，当前以游戏内菜单显示为准；对照来源尚不一致的按键组合，不建议直接在主存档尝试。",
      "使用作弊前另存一份干净存档。PowerPyx 与 PC Gamer 提醒，启用作弊会影响当前会话的保存或奖杯记录；结束后重新载入未启用作弊的存档。"
    ]},
    { id: "interiors", title: "找可进入建筑与隐藏房间｜看地图颜色和 Focus", source: "VGC", url: "https://www.videogameschronicle.com/guide/gta-6-beginners-guide-6-tips-you-need-to-know-before-starting-gta-6/", steps: [
      "世界地图上较深的蓝色建筑通常带有入口或室内空间，浅蓝色则通常无法进入。靠近建筑后，小地图会标出可进入的门。",
      "进入商店后观察小地图是否出现尚未探索的房间轮廓；后门、楼梯或侧门可能通往隐藏空间。",
      "遇到不确定的门可使用 Focus 查看状态：来源攻略指出，白色代表可进入，红色代表有警报。探索前先检查，能减少触发不必要冲突。"
    ]}
  ];

  const safe = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const index = document.getElementById("guide-mission-index");
  const staticGuideAnchors = { "Gone Fishing": "guide-gone-fishing" };
  if (index) {
    index.innerHTML = chapters.map((chapter) =>
      '<section class="guide-index-chapter"><h4>' + safe(chapter.name) + '</h4><ol>' +
      chapter.missions.map((title) => {
        const guide = guides.find((item) => item.chapter === chapter.name && item.title.startsWith(title));
        const anchor = guide ? "guide-" + guide.id : staticGuideAnchors[title];
        const link = anchor ? '<a href="#' + safe(anchor) + '">' + safe(title) + '</a>' : safe(title);
        return '<li>' + link + '</li>';
      }).join("") + '</ol></section>'
    ).join("") +
    '<p class="guide-index-note">章节任务名参考 <a href="https://www.powerpyx.com/gta-6-full-walkthrough-all-missions" target="_blank" rel="noreferrer">PowerPyx 全流程目录</a>，首发前已公开的任务清单会因主线与可选任务统计口径而不同。本页把已核实的中文路线直接链接在对应章节名下，其余保留在同一目录中，逐篇核对后补上正文。</p>';
  }

  const library = document.getElementById("guide-mission-library");
  if (library) {
    function renderGuideImages(guide) {
      const images = window.GTA6GuideImageCatalog?.[guide.id] || [];
      return images.filter(image => image.kind === 'mission' && image.url.startsWith('/gtavi-cn/assets/guide-images/')).map((image, index) => {
        const url = safe(image.url);
        const size = image.width && image.height ? image.width + ' × ' + image.height : '';
        const subject = image.caption || '';
        const alt = safe(subject || guide.title.split('｜')[0] + ' 任务截图 ' + (index + 1));
        return '<figure class="guide-walkthrough-figure"><a href="' + url + '" target="_blank" rel="noreferrer">' +
          '<img src="' + url + '" alt="' + alt + '"' + (size ? ' width="' + Number(image.width) + '" height="' + Number(image.height) + '"' : '') +
          ' loading="lazy" decoding="async"></a>' +
          '<figcaption><span>' + (subject ? safe(subject) + ' · ' : '') + '图片来源：<a href="' + safe(image.sourceUrl) + '" target="_blank" rel="noreferrer">' +
          safe(image.sourceName) + '</a></span><a href="' + url + '" target="_blank" rel="noreferrer">查看原图' +
          (size ? '（' + safe(size) + '）' : '') + '</a></figcaption></figure>';
      }).join('');
    }
    const fishingImages = document.querySelector('#guide-gone-fishing [data-mission-images]');
    if (fishingImages) fishingImages.innerHTML = renderGuideImages({ id: 'gone-fishing', title: 'Gone Fishing' });
    const renderArticle = (guide, isTopic = false) =>
      '<details class="guide-article guide-mission' + (isTopic ? ' guide-topic' : '') + '" id="guide-' + safe(guide.id) + '" data-chapter="' + safe(guide.chapter || '玩法专题') + '" data-title="' + safe(guide.title.toLowerCase()) + '">' +
      '<summary><span><b>' + safe(guide.chapter || '玩法专题') + '</b> ' + safe(guide.title) + '</span><i>' + (guide.spoiler ? "含剧透 · " : "无关键剧透 · ") + '展开正文</i></summary>' +
      '<div class="guide-article-body">' + renderGuideImages(guide) + '<ol>' + guide.steps.map((step) => '<li>' + safe(step) + '</li>').join("") +
      '</ol><p class="guide-source-line">参考来源：<a href="' + safe(guide.url) + '" target="_blank" rel="noreferrer">' + safe(guide.source) + ' 原始攻略 ↗</a>' +
      (guide.sources || []).map((item) => ' · <a href="' + safe(item.url) + '" target="_blank" rel="noreferrer">' + safe(item.name) + ' 交叉参考 ↗</a>').join("") +
      '。本站按来源事实重新编写中文路线。</p></div></details>';
    const chapterRank = new Map(chapters.map((chapter, i) => [chapter.name, i]));
    const mainGuides = guides.filter((guide) => !guide.type).sort((a, b) => {
      const byChapter = (chapterRank.get(a.chapter) ?? 99) - (chapterRank.get(b.chapter) ?? 99);
      if (byChapter) return byChapter;
      const chapter = chapters.find((item) => item.name === a.chapter);
      const rank = (guide) => {
        const title = guide.title.split("｜")[0].trim();
        const inIndex = chapter?.missions.findIndex((mission) => title.toLowerCase().startsWith(mission.toLowerCase()));
        if (inIndex >= 0) return inIndex;
        return 1000;
      };
      return rank(a) - rank(b);
    });
    const sideGuides = guides.filter((guide) => guide.type === "side");
    const groupedMain = chapters.map((chapter) => {
      const articles = mainGuides.filter((guide) => guide.chapter === chapter.name);
      if (!articles.length) return "";
      return '<h3 class="guide-library-group">' + safe(chapter.name) + ' · 主线流程</h3>' + articles.map((guide) => renderArticle(guide)).join("");
    }).join("");
    const selectedChapter = library.dataset.guideChapter;
    if (selectedChapter) {
      const chapterMain = mainGuides.filter((guide) => guide.chapter === selectedChapter);
      const chapterSide = sideGuides.filter((guide) => guide.chapter === selectedChapter);
      library.innerHTML = (chapterMain.length ? '<h3 class="guide-library-group">主线流程</h3>' + chapterMain.map((guide) => renderArticle(guide)).join("") : "") +
        (chapterSide.length ? '<h3 class="guide-library-group">支线任务</h3>' + chapterSide.map((guide) => renderArticle(guide)).join("") : "");
    } else if (library.dataset.guideTopics === "true") {
      library.innerHTML = '<h3 class="guide-library-group">玩法专题</h3>' + topicGuides.map((guide) => renderArticle(guide, true)).join("");
    } else {
      library.innerHTML = groupedMain +
        '<h3 class="guide-library-group">支线任务</h3>' + sideGuides.map((guide) => renderArticle(guide)).join("") +
        '<h3 class="guide-library-group">玩法专题</h3>' + topicGuides.map((guide) => renderArticle(guide, true)).join("");
    }
  }

  const search = document.getElementById("guide-search");
  if (search && library) {
    search.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      library.querySelectorAll(".guide-mission").forEach((article) => {
        article.hidden = Boolean(query) && !article.textContent.toLowerCase().includes(query);
      });
      library.querySelectorAll(".guide-library-group").forEach((heading) => {
        let item = heading.nextElementSibling;
        let hasVisibleArticle = false;
        while (item && !item.classList.contains("guide-library-group")) {
          if (item.classList.contains("guide-article") && !item.hidden) hasVisibleArticle = true;
          item = item.nextElementSibling;
        }
        heading.hidden = Boolean(query) && !hasVisibleArticle;
      });
      const systemArticles = document.querySelectorAll(".guide-reading > .guide-article");
      systemArticles.forEach((article) => {
        article.hidden = Boolean(query) && !article.textContent.toLowerCase().includes(query);
      });
    });
  }
})();
