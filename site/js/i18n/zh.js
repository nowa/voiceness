export default {
  // studio
  "st.title": "Voiceness 多平台原型", "st.journeys": "使用旅程", "st.screens": "界面", "st.notes": "设计依据",
  "st.web": "网站", "st.webD": "nowa.im/voiceness 的原型。页面就是 site/ 里要发布的那一页，用原型画 App 的同一套代码。", "st.webNow": "真实的页面，可以点、可以打字。场景会自己播放，离开视野就停。", "st.wide": "电脑", "st.phone": "手机", "st.width": "宽度", "st.releases": "版本", "st.relNone": "还没有", "st.relSample": "示例", "st.open": "在新标签页打开", "st.s.top": "开头与演示", "st.s.record": "记录", "st.s.typing": "打字", "st.s.privacy": "隐私", "st.s.download": "下载", "st.s.releases": "版本历史",
  "st.fit": "适应窗口", "st.real": "原始大小", "st.light": "浅色", "st.dark": "深色", "st.play": "播放", "st.pause": "暂停",
  "st.prev": "上一步", "st.next": "下一步", "st.step": "第 {n} 步，共 {m} 步", "st.lang": "界面语言", "st.platform": "平台", "st.theme": "外观",
  "st.desktopEnv": "桌面环境", "st.androidInput": "输入方式", "st.sample": "原型中的人名、消息和统计均为示例。",
  "st.motion": "动效", "st.mNormal": "动效正常", "st.mSlow": "动效慢放", "st.mReduced": "动效减弱",
  "st.zoom": "显示比例", "st.accent": "强调色", "st.accentBrand": "Voiceness", "st.accentSystem": "跟随系统",

  // journeys
  "j.dictate": "听写：说错了直接改口", "j.translate": "说中文，出英文", "j.learn": "改一个字，记住一个词", "j.shield": "敏感窗口只用本机",
  "j.edit": "选中文字，说出修改", "j.rescue": "断网也不丢字",
  "s.setup": "首次设置", "s.home": "首页", "s.first": "第一次打开", "s.history": "记录", "s.dict": "词典", "s.scenes": "场景", "s.prefs": "设置", "s.menu": "菜单栏与托盘", "s.kit": "图标与胶囊", "s.sys.ios": "锁屏与控制中心", "s.sys.android": "通知与快捷开关",

  "c.dictate.idle": "光标停在 Slack 的输入框里。屏幕上没有任何 Voiceness 的界面。",
  "c.dictate.rec": "按一下 {key} 开始说话。胶囊出现在屏幕底部，写明要写进哪个应用、由谁识别。",
  "c.dictate.proc": "再按一次 {key} 结束。胶囊原地变成进度，不弹新窗口。",
  "c.dictate.done": "口头禅和改口被去掉，只留下最后的意思。胶囊收成一个对勾，落进输入框就消失，不挡文字。原话在记录里。",
  "c.translate.idle": "海外频道的目标语言已固定为英文，不用每次选。",
  "c.translate.rec": "按 {tkey} 开始。胶囊左侧写明“译成 English”，点一下就能换语言。",
  "c.translate.proc": "先整理口误，再按聊天语气翻译。",
  "c.translate.done": "直接写入英文。中文原话还看得到，方便核对数字和人名。",
  "c.learn.idle": "“星穹”被听成了“星穷”。直接在输入框里改掉就行。",
  "c.learn.edit": "改完继续做自己的事，不用打开 Voiceness。",
  "c.learn.done": "胶囊告诉你记住了什么，几秒后自己消失。想看就打开词典，不想要在那里撤销。",
  "c.learn.again": "下次说到“星穹”，一次写对。",
  "c.shield.idle": "切到密码库。{tray}先变成盾牌，开口之前就知道不会联网。",
  "c.shield.rec": "胶囊用盾牌代替红点，并写明“只在本机识别”。颜色之外还有图形和文字。",
  "c.shield.proc": "由本机模型整理，不发出任何请求。",
  "c.shield.done": "文字落下，不进入历史记录。",
  "c.edit.idle": "先选中要改的句子。",
  "c.edit.rec": "按 {ekey}，说出要怎么改。胶囊写明选中了多少字。",
  "c.edit.proc": "按说的要求改写选中的部分，其余不动。",
  "c.edit.done": "原地替换，新文字保持选中，方便比对。不满意就撤销。",
  "c.rescue.rec": "说到一半，网络断了。录音一直先存在本机。",
  "c.rescue.switch": "胶囊说明情况并自动改用本机模型，不用重说。",
  "c.rescue.done": "文字照常落下。记录里注明由本机识别。",
  "c.rescue.clip": "如果光标不在输入框里，结果不会消失：已复制，也存进了历史记录。",
  "c.ios.start": "点一下键盘上的麦克风就能说，不用跳到别的应用。用着别的键盘时，按操作按钮或在控制中心轻点也能开始。", "c.ios.opening": "麦克风打开要不到一秒。这段时间说的话听不到，所以先写明“正在打开麦克风”，出现声纹再说。",
  "c.ios.island": "由主应用录音时，灵动岛显示正在录音。键盘写明“只在本机识别”，说完点完成。",
  "c.android.idle": "想继续用原来的键盘，可以打开气泡。它贴在输入框旁边，轻点就能说话。",
  "c.android.kbd": "切到 Voiceness 键盘，轻点或按住麦克风都能说话，不需要无障碍权限。",
  "c.m.rec": "说话时只剩一件事可做：完成。目标应用和识别方式一直写在上方。",
  "c.android.done": "气泡变成对勾，一秒后又能接着说，不挡文字也不多问。原话在记录里；有听不准的词时，它才会问。",
  "c.ios.waiting": "没开 Voiceness 键盘也能说。灵动岛显示“文字好了”，切到键盘点一下就写进去。", "kb.write": "写进这里", "kb.textReady": "文字好了",
  "c.m.done": "文字写入后键盘换成撤销和“看原话”，不满意马上能改。",

  // modes, routes
  "mode.dictate": "听写", "mode.translate": "翻译", "mode.edit": "改写", "route.local": "本机", "route.cloud": "云端",

  // capsule
  "cap.to": "写进 {app}", "cap.translate": "译成 {lang}", "cap.edit": "改写 {n} 个字", "cap.local": "只在本机识别", "cap.proc": "正在整理",
  "cap.undo": "撤销", "cap.dict": "打开词典", "cap.raw": "看原话", "cap.learn": "记住了“{term}”", "cap.offline": "网络断了，已改用本机", "cap.clip": "没有输入框，已复制",
  "cap.openHistory": "打开记录", "cap.finish": "完成", "cap.cancel": "取消", "cap.needKey": "云端还没有填写 API Key", "cap.goSet": "去填写", "cap.update": "新版本 {v} 可以安装", "cap.restart": "重启更新", "cap.quiet": "声音太小", "cap.whisper": "开启轻声增强",

  // navigation
  "nav.home": "首页", "nav.records": "记录", "nav.history": "记录", "nav.dict": "词典", "nav.scenes": "场景", "nav.prefs": "设置",

  // home
  "home.hero": "说出来，就成文。", "home.how": "按 {key} 开始，再按一次结束。文字落在光标处。", "home.mDictate": "听写", "home.mDictateD": "去掉口头禅，改口只留最后的意思",
  "home.mTranslate": "翻译成 English", "home.mTranslateD": "用母语说，直接写出外文", "home.mEdit": "改写选中文字", "home.mEditD": "选中一段，说出要怎么改", "home.recent": "最近",
  "home.try": "试一试", "home.ready": "可以使用", "home.readyD": "麦克风、写入权限和识别引擎都正常", "home.session": "语音会话", "home.sessionD": "开启后，在任何应用里都能用键盘说话。10 分钟不用会自动关闭麦克风。", "home.sessionStart": "开始会话", "home.actionBtn": "设为操作按钮", "home.actionBtnD": "按一下侧边按钮就能说话，不用打开应用", "home.bubble": "悬浮气泡", "home.bubbleD": "贴在输入框旁，继续用你习惯的键盘",

  // history
  "hist.filter": "筛选", "hist.only": "只看{mode}", "hist.failKept": "没有识别完，录音还在", "hist.into": "译成 {lang}", "hist.sec": "{sec} 秒", "hist.byCloud": "云端识别", "hist.byDevice": "本机识别", "hist.unfold": "看原话", "hist.fold": "收起原话", "hist.sentRec": "录音", "hist.sentWhere": "应用名称和窗口标题", "hist.comma": "、", "hist.sentChars": "光标前 {n} 个字", "hist.sentTerms": "{n} 个词条", "hist.sentThings": "发送了：{things}", "hist.gone": "已删除",
  "hist.searchText": "搜索内容", "hist.search": "搜索内容或应用", "hist.all": "全部", "hist.today": "今天", "hist.yesterday": "昨天", "hist.final": "成文", "hist.raw": "原话", "hist.copy": "复制", "hist.retry": "用原录音重试", "hist.delete": "删除",
  "hist.sentApp": "应用名称", "hist.sentNone": "什么也没有发送。识别和整理都在本机完成。",
  "hist.check": "建议核对", "hist.fail": "没有识别完", "hist.failD": "网络中断，录音已保留在本机", "hist.retryNow": "重试", "hist.empty": "没有找到相关记录", "hist.emptyD": "换个关键词，或清除筛选条件。", "hist.keep": "历史只存在这台设备上，保留 30 天", "hist.learn": "改字并记住",

  // dictionary
  "dict.search": "搜索词条", "dict.add": "添加词条", "dict.auto": "自动记住", "dict.manual": "手动添加", "dict.recent": "最近记住的", "dict.recentD": "撤销后不会再自动记住。", "dict.was": "改自“{heard}”", "dict.now": "刚刚", "dict.change": "修改", "dict.edit": "修改词条", "dict.inbox": "要记住这些写法吗", "dict.inboxD": "你在输入框里改过，还不确定是不是固定写法", "dict.keep": "记住", "dict.skip": "不用", "dict.from": "常被听成“{alias}”", "dict.trans": "翻译时写作 {v}", "dict.count": "次数", "dict.uses": "用过 {n} 次", "dict.term": "正确写法", "dict.alias": "常被听成", "dict.fixed": "翻译时写作", "dict.save": "保存", "dict.cancel": "取消", "dict.empty": "没有匹配的词条", "dict.emptyD": "专有名词、人名和术语都可以加进来。", "dict.new": "新词条",

  // scenes
  "sc.tone": "不同应用，不同语气", "sc.toneD": "按正在使用的应用自动选择，可以逐个改。", "sc.chat": "工作沟通", "sc.mail": "邮件", "sc.code": "代码与终端", "sc.docs": "文档", "sc.social": "聊天",
  "sc.tBrief": "简练", "sc.tFormal": "正式", "sc.tCode": "保留代码写法", "sc.tStruct": "分段分点", "sc.tCasual": "口语", "sc.tVerbatim": "逐字照写",
  "sc.local": "只在本机处理", "sc.localD": "命中这些条件时不联网，也不写入历史记录。", "sc.rVault": "密码管理器", "sc.rVaultD": "1Password、Bitwarden、KeePassXC", "sc.rSsh": "远程终端", "sc.rSshD": "窗口标题包含 ssh 或 prod", "sc.rConfD": "窗口标题包含“机密”或“NDA”", "sc.cApp": "应用名称和窗口标题", "sc.rConf": "机密文档", "sc.addRule": "添加条件", "sc.ctx": "可以参考的内容", "sc.ctxD": "用来统一称呼和术语。关掉后仍能听写。", "sc.cText": "光标前的 400 个字", "sc.cRecent": "同一窗口最近 5 次口述",

  // settings
  "set.general": "通用", "set.keys": "快捷键", "set.models": "模型", "set.dictation": "听写", "set.privacy": "隐私", "set.about": "关于", "set.lang": "界面语言", "set.look": "外观", "set.pictures": "图形样式", "set.picturesD": "声音、日期和统计的画法", "set.lines": "线条", "set.pixels": "像素", "set.login": "登录时启动", "set.menubar": "在菜单栏显示", "set.tray": "在通知区域显示", "set.capsulePos": "胶囊位置", "set.posBottom": "屏幕底部", "set.posCursor": "光标旁边",
  "set.mic": "麦克风", "set.micAuto": "自动选择", "set.level": "输入音量", "set.trigger": "开始方式", "set.tap": "按一下", "set.hold": "按住说话", "set.whisper": "轻声增强", "set.whisperD": "小声说话也能听清", "set.sound": "提示音", "set.soundD": "开始、结束和出错时响。点一下可以试听",
  "set.atCursor": "直接写在光标处", "set.atCursorD": "不经过剪贴板。Voiceness 会作为输入法运行，不影响你平时用的输入法", "set.showWords": "边说边显示", "set.showWordsD": "说话时先在光标处显示本机识别的文字，写好后换成整理过的",
  "set.sounds": "选择提示音", "set.sounds.matching": "跟随图形", "set.sounds.valley": "空谷", "set.sounds.arcade": "街机", "set.sounds.orbit": "星轨", "set.sounds.droplet": "水滴",
  "set.duck": "说话时降低其他声音", "set.target": "默认翻译成", "set.clean": "整理程度", "set.cleanLight": "只去口头禅", "set.cleanFull": "整理成文",
  "set.kDictate": "听写", "set.kTranslate": "翻译", "set.kEdit": "改写选中文字", "set.kCancel": "取消", "set.record": "修改", "set.conflict": "默认避开了系统占用的组合键",
  "set.engine": "平时使用", "set.engineCloud": "云端识别", "set.engineCloudD": "豆包语音识别 2.0，用你自己的 API Key", "set.engineLocal": "本机识别", "set.engineLocalD": "SenseVoice-Small，中英日粤，不联网", "set.installed": "已安装", "set.keyOk": "已填写", "set.fallback": "断网时改用本机", "set.polish": "整理文字", "set.test": "检测连接", "set.manageKeys": "管理 API Key…",
  "ph.title": "用在手机上", "ph.auto": "iPhone 自动找到这里的 API Key", "ph.autoD": "通过你的 iCloud 钥匙串，只有你自己的设备能读。", "ph.scan": "用手机扫码", "ph.scanD": "iPhone 和 Android 都可以，不经过网络。", "ph.show": "显示二维码", "ph.how": "在手机上打开 Voiceness，进入“设置 → API Key”，选“扫描电脑上的二维码”。", "ph.code": "带有 API Key 的二维码", "ph.secret": "二维码里有你的 Key，别让别人拍到。1 分钟后消失。", "ph.done": "完成", "ph.found": "在“书房的 Mac”上找到了 API Key", "ph.take": "用这些 Key", "ph.refuse": "先不用", "ph.read": "扫描电脑上的二维码", "ph.where": "电脑上的 Voiceness：设置 → 模型 → 显示二维码",
  "set.keepHist": "保留历史", "set.keep0": "不保留", "set.keep7": "7 天", "set.keep30": "30 天", "set.keepAll": "一直保留", "set.localAll": "始终只用本机", "set.localAllD": "所有应用都不联网", "set.clear": "清空历史记录…", "set.appLang": "语言", "set.haptic": "触感反馈", "set.hapticD": "开始、结束、写入和出错时各不相同", "set.feel": "触感与声音", "set.soundPhoneD": "默认关闭，静音时不响",
  "feel.touch": "触感", "feel.sound": "提示音", "feel.none": "不振动", "feel.off": "已关闭", "feel.silent": "不响", "feel.firm": "有力的一下", "feel.light": "轻轻一下", "feel.on": "打开", "feel.offT": "关上", "feel.warn": "警告", "feel.done": "成功", "feel.start": "开始", "feel.end": "结束",
  "set.version": "版本 0.7.1", "set.check": "检查更新",

  // setup
  "su.next": "继续", "su.back": "返回", "su.later": "稍后再说", "su.done": "开始使用", "su.w": "说出来，就成文。", "su.wD": "在任何输入框里说话，整理好的文字直接出现在光标处。", "su.w1": "口误自动改正", "su.w2": "说中文，写出英文", "su.w3": "敏感窗口不联网",
  "su.mic": "先确认能听到你", "su.micD": "说句话试试，音量条会跟着动。录音只在你开始听写时进行。", "su.micOk": "声音清楚", "su.ax": "让文字落到光标处", "su.axD": "macOS 把这项权限叫作“辅助功能”。Voiceness 只用它写入文字和读取光标前的内容。", "su.axOpen": "打开系统设置…", "su.axWait": "打开开关后，这里会自动继续", "su.axGranted": "已允许",
  "su.eng": "谁来识别你的声音", "su.engD": "随时可以在设置里更改。", "su.engLocalD": "不联网，无需账号。下载 163 MB。", "su.engCloudD": "支持更多语言。需要你自己的 API Key。", "su.try": "试着说这一句", "su.tryD": "按 {key} 开始，再按一次结束。", "su.tryLine": "周三开会，哦不对，周四下午三点", "su.tryOut": "周四下午 3 点开会。", "su.keys": "选一个顺手的快捷键", "su.keysD": "系统会请你确认一次，之后在任何应用里都能用。",
  "su.ik": "添加 Voiceness 键盘", "su.ikD": "在系统设置里打开两个开关。完全访问只用来把会话里的文字交给键盘。", "su.ik2": "允许完全访问", "su.ia": "按一下就能说", "su.iaD": "把操作按钮设为“开始口述”。说话时不用离开正在用的应用。", "su.am": "选择说话方式", "su.amD": "两种都能用，之后可以再改。", "su.amBubble": "悬浮气泡", "su.amBubbleD": "继续用现在的键盘。需要无障碍权限，用来找到输入框并写入文字。", "su.amKbd": "Voiceness 键盘", "su.amKbdD": "不需要无障碍权限。说话时切换过来。",

  // menu
  "mn.ready": "云端识别可用", "mn.shield": "当前窗口只用本机", "mn.start": "开始听写", "mn.translate": "翻译成", "mn.localAll": "始终只用本机", "mn.mic": "麦克风", "mn.last": "复制上一条", "mn.open": "打开 Voiceness", "mn.prefs": "设置…", "mn.update": "检查更新…", "mn.quit": "退出 Voiceness",

  // kit
  "kit.icon": "应用图标", "kit.iconD": "三条声纹，最后一条变成文字光标。", "kit.glyph": "菜单栏图标", "kit.gIdle": "空闲", "kit.gRec": "录音中", "kit.gLocal": "只用本机", "kit.gWarn": "需要处理", "kit.capsule": "胶囊的各种状态", "kit.icons": "界面图标", "kit.colors": "什么情况用什么颜色", "kit.cBrand": "能操作、当前所在、功能、声音", "kit.cGood": "就绪、完成、只留在本机", "kit.cWarn": "需要处理、建议核对", "kit.cDanger": "正在录音、不可恢复", "kit.type": "字号",

  // mobile keyboard and system
  "kb.tap": "轻点说话", "kb.hold": "轻点或按住说话", "kb.listening": "正在听", "kb.finish": "完成", "kb.space": "空格", "kb.send": "发送", "kb.off": "只用本机识别时，要从键盘外面开始", "kb.opening": "正在打开麦克风", "kb.offD": "按操作按钮开始", "kb.act.start": "开始口述", "kb.act.stop": "结束口述", "kb.notif": "正在录音", "kb.notifD": "写进 {app} · 轻点结束", "kb.msg": "发消息", "kb.selected": "选中了 {n} 个字",

  "app.chat": "Slack", "app.mail": "邮件", "app.vault": "1Password", "app.code": "VS Code",
  "j.tone": "同一句话，换个应用换种语气",
  "c.tone.chat": "在 Slack 里说一句：去掉口头禅，保留原来的口气。",
  "c.tone.mail": "切到邮件再说同样的话，自动换成正式的写法。只改语气，不加新内容。",
  "c.tone.code": "切到 VS Code，变成一行注释。每个窗口各记各的上下文，互不混用。",
  // platform differences
  "cap.doneHere": "已写入", "cap.toHere": "写进当前输入框",
  "w.tray.macos": "菜单栏图标",
  "w.tray.windows": "通知区图标",
  "w.tray.hypr": "状态栏图标",
  "c.gnome.rec": "按一下 {key} 开始说话。GNOME 不允许应用悬浮在最上层，所以改用系统通知显示状态。",
  "c.gnome.done": "文字写好，通知自动收起。原话在记录里。",
  "c.hypr.rec": "按一下 {key} 开始说话。胶囊在顶部正中，不挡平铺窗口底部的输入框。",
  "c.gnome.shield": "切到密码库。GNOME 没有托盘图标，开口后通知里会写明只用本机。",
  "c.m.shieldIos": "只用本机时，键盘的内存放不下识别模型，由主应用录音：按操作按钮或在控制中心开始，仍然不离开当前应用。",
  "c.m.shieldAnd": "切到密码库，键盘右上角自动变成盾牌，开口之前就知道不会联网。",
  "c.m.shieldRec": "录音状态用盾牌代替红点，并写明“只在本机识别”。",
  "c.m.learn": "键盘告诉你记住了什么，几秒后让出位置。新词在词典最上面，不想要可以撤销。",
  "c.m.switch": "键盘上写明情况，并自动改用本机模型，不用重说。",
  "sc.toneIos": "语气",
  "sc.toneIosD": "iOS 不告诉键盘正在写进哪个应用，所以按输入框类型区分，其余用默认语气。",
  "sc.fDefault": "默认语气",
  "sc.fUrl": "邮件地址、网址和搜索",
  "sc.rPay": "登录、验证码和付款",
  "sc.rPayD": "按输入框类型判断",
  "sc.rBank": "银行和支付",
  "sc.rBankD": "银行、支付和证券应用",
  "sc.cRecentM": "最近 5 次听写",
  "kb.ring": "响铃",
  "j.fix": "有个词不对：点、说、打",
  "c.fix.check": "拿不准的词标出虚线。没问题就直接发送，不用确认；要改就点键盘里或输入框里的那个词。",
  "c.fix.pick": "同音的写法就在下面，点一下就换好。个人词典里有的排在最前。",
  "c.fix.latin": "英文词按发音去找，大小写也算一种写法。中英文混着说，改法完全一样。",
  "c.fix.say": "候选里没有，就只重说这个词，可以解释写法，也可以拼字母。其他字不会变。",
  "c.fix.type": "不方便出声就打字。拼音和英文用同一排字母键，不用切换中英文，空格选第一个。",
  "c.fix.typeOwn": "打字就换回你平时用的键盘。词已经选中，直接打就会替换。按地球键回到语音键盘。",
  "c.fix.typeBub": "用气泡时，你自己的键盘一直都在。词已经选中，直接打就会替换。",
  "c.fix.done": "改过的名字和术语会记住，下次一次写对。不想记就点“不记住”，改好的字不变。",
  "fix.open": "改字", "fix.left": "{n} 处拿不准", "fix.saved": "已改好，记住 {n} 个词", "fix.change": "把“{w}”改成", "fix.only": "只替换“{w}”", "fix.none": "没有相近的词，可以重说或打字", "fix.own": "词典", "fix.say": "重说这个词", "fix.type": "打字", "fix.typeOwn": "用我的键盘", "fix.cut": "删掉", "fix.back": "返回", "fix.all": "全部撤销", "fix.forget": "不记住", "fix.changed": "已改好", "fix.del": "删除一个字母", "fix.ok": "确认", "fix.toVoice": "回到语音键盘", "fix.typeHint": "输入拼音或英文", "fix.sayHint": "可以这样说：“{ex}”",
  "su.fn": "听写就按 fn", "su.fnD": "按一下开始，再按一次结束。先按住 fn 再按 ⇧ 是翻译。", "su.fnSys": "按下 🌐 键时", "su.fnA": "切换输入法", "su.fnB": "无操作", "su.fnWait": "把系统设置里的这一项改成“无操作”，两边就不会抢同一个键。切换输入法可以改用 ⌃ 空格。", "su.fnOpen": "打开键盘设置…", "su.fnOk": "fn 已经可以使用",
  "set.conflictFn": "fn 就是 🌐 键。系统的键盘设置要选“无操作”，否则会同时切换输入法。外接键盘没有 fn 时，可以改成右 ⌥。",
  "s.stats": "统计", "hist.close": "收起", "stat.range": "时间范围", "stat.week": "7 天", "stat.month": "30 天", "stat.year": "12 个月", "stat.words": "个字", "stat.saved": "说了 {spoken}，比打字省下 {saved}。", "stat.favorite": "你最常在 {time} 前后开口。",
  "stat.lastDays": "最近 7 天 {spoken}", "stat.minutes": "{n} 分钟", "stat.hours": "{n} 小时", "stat.days.pixels.week": "这七天，每小时说了多少", "stat.days.pixels.month": "这三十天，每天说了多少", "stat.days.pixels.year": "这一年，每个月说了多少", "stat.how.pixels": "越高，说得越多；最高：{when}，{words} 字",
  "stat.days.lines.week": "这七天，一天一座山", "stat.days.lines.month": "这三十天，山外有山", "stat.days.lines.year": "这一年，十二重山",
  "stat.how.lines.week": "越高，说得越多；水面上一个点是一段话", "stat.how.lines.month": "一座山是一天，越高，说得越多；今天在最前面", "stat.how.lines.year": "一座山是一个月，把每天同一时刻叠在一起", "stat.summit": "{time}，{words} 字",
  "stat.texts": "段话", "stat.pace": "字每分钟", "stat.onDevice": "留在本机识别", "stat.dayTitle": "一天里什么时候开口",
  "stat.dayHow": "一圈是 24 小时，零点在最上面", "stat.mostOften": "最常开口", "stat.places": "在哪里说得最多", "stat.placesHow.lines": "每一道是全部字数的 1%", "stat.placesHow.pixels": "每格是全部字数的 1%", "stat.wordCount": "{words} 字", "pose.phone.ios": "iPhone", "pose.phone.android": "手机",
  "pose.device.ios": "iPhone Duo", "pose.device.android": "折叠屏", "pose.closed": "合上", "pose.open": "横着展开", "pose.square": "方形展开", "pose.tall": "竖着展开", "pose.book": "像书一样半开", "pose.table": "立在桌上", "pose.label": "手机和姿态",
  "c.duo.start": "点一下键盘上的麦克风就能说，不用跳到别的应用。iPhone Duo 没有操作按钮，用着别的键盘时，在控制中心轻点也能开始。", "home.control": "放进控制中心", "home.controlD": "打开控制中心轻点就能说话，不用打开应用", "su.duo": "轻点就能说", "su.duoD": "把“开始口述”加进控制中心。说话时不用离开正在用的应用。", "kb.offDuo": "在控制中心轻点开始",

  // typing on the Voiceness keyboard
  "j.type": "打字：拼音和英文一排键",
  "c.type.idle": "不方便出声就打字。说话和打字在同一个键盘里，不用换输入法；空格左边的麦克风随时能说。",
  "c.type.compose": "拼音不用打完，按整句猜最可能的写法，空格选第一个。点后面的词只确认开头那一段，剩下的接着选。",
  "c.type.mixed": "中英文混着打，不用切换。英文词原样留下；回车把字母原样写进去。",
  "c.type.own": "听写时记住的名字和术语，打字时也排在最前，标着“词典”。",
  "c.type.next": "写完一个词，按前面的文字猜下一个。打过的词只记在这台手机上。",
  "c.type.hold": "按住麦克风说话，松开就写进去，往上滑取消。要说一长段就轻点它，换到语音键盘。",
  "kb.emoji": "表情", "kb.cursor": "移动光标", "kb.clip": "剪贴板", "kb.hide": "收起键盘", "kb.more": "更多候选", "kb.less": "收起候选", "kb.clear": "重输",
  "kb.talk": "说话：轻点，或者按住说、松开写", "kb.typeKey": "打字", "kb.shift": "大写", "kb.del": "删除", "kb.ok": "确认", "kb.symbols": "数字和符号", "kb.back": "拼音",
  "kb.held": "正在听 · 松开写入", "kb.heldCancel": "上滑取消",
  "set.keyboard": "键盘", "set.opens": "打开键盘时", "set.opensLast": "上次的样子", "set.opensVoice": "说话", "set.opensType": "打字",
  "set.fuzzy": "模糊音", "set.fuzzyOff": "关闭", "set.learnTyped": "记住常打的词", "set.learnTypedD": "常打的词排到前面。只存在这台手机上",
  "set.fullAccess": "完全访问", "set.fullAccessD": "打字不需要。说话要用麦克风和网络，才需要打开", "set.fullAccessOn": "已打开",
  "kit.keyboard": "键盘顶上的一行", "kit.keyboardD": "高度始终不变：没打字时放工具，打字时是拼音和候选，写完一个词猜下一个，按住麦克风时是声音。",
  "kit.kTools": "没在打字", "kit.kCompose": "正在打拼音", "kit.kNext": "猜下一个词", "kit.kHeld": "按住麦克风",
  "j.dtype": "打字：Voiceness 作输入法", "c.dtype.idle": "在输入法菜单里选 Voiceness，打字和说话就在同一个输入法里。不想换掉现在的输入法，也可以只用 {key} 说话。", "c.dtype.compose": "拼音写在光标处，候选在旁边的小窗里。第一个是整句，空格选它；数字键选别的，只确认开头那一段，剩下的接着选。- 和 = 翻页。", "c.dtype.mixed": "中英文混着打不用切换，review 原样留下。光标前的文字也参与选字；回车把字母原样写进去。", "c.dtype.own": "听写时记住的名字和术语，打字时也排在最前，标着小书。", "c.dtype.voice": "要说话就按 {key}，文字写进同一个光标；说完接着打字。", "dtype.ph": "输入拼音", "dtype.cands": "候选", "dtype.prev": "上一页", "dtype.next": "下一页", "set.typing": "打字", "set.tSource": "Voiceness 输入法", "set.tSourceD.macos": "添加后用 Control-空格或 🌐 键切换。系统设置的“键盘 › 输入法”里也能找到“Voiceness 拼音”。", "set.tSourceD.windows": "在“设置 › 时间和语言 › 语言和区域”的中文选项里添加“Voiceness 拼音”，用 Win+空格切换。", "set.tSourceD.linux": "在 IBus 或 Fcitx5 的设置里添加“Voiceness 拼音”，用它们的切换键切换。", "set.tSourceAdd": "添加", "set.tSourceOpen": "打开设置", "set.tSwitch": "中英切换", "set.tSwitchNone": "不切换", "set.tCands": "每页候选", "set.tPunct": "打中文时用中文标点", "set.fuzzyNasal": "前后鼻音", "set.tContext": "参考光标前的文字", "set.tContextD": "按上文选字更准。文字只在这台电脑上读，不发出去", "set.tLearnD": "常打的词排到前面。只存在这台电脑上", "set.tOwn": "听写记住的名字和术语，打字时也排在最前。",
};
