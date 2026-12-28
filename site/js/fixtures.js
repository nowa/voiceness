// Sample content per interface language. [-x-] = words the tidy step removed, [+x+] = words it corrected.
const people = {
  "zh-CN": ["周屿", "林知夏", "陈默", "你"],
  en: ["Maya", "Jonas", "Priya", "You"],
  ja: ["美咲", "健太", "沙織", "あなた"],
};

const D = {
  "zh-CN": {
    chat: { ch: "#星穹-联调", m: ["网关那边的接口昨晚已经冻结了。", "桌面端今天能联调完吗？测试在等包。"], ph: "发消息到 #星穹-联调", ch2: "#global-launch", m2: ["Morning! Any update on the desktop build?", "QA has a slot on Thursday afternoon."], ph2: "发消息到 #global-launch" },
    dictate: { raw: "[-嗯那个，-]我们今天把[+星穹+]网关的桌面端联调完，[-周三发测试包，哦不对，改成-]周四下午[-三点-][+ 3 点+]前发测试包[-对吧-]。", nums: ["周四下午 3 点", "星穹"] },
    translate: { raw: "[-呃-]桌面端今天联调完，[-周三，不对，-]周四下午三点前把测试包发给大家。", out: "Desktop integration wraps up today. We’ll send everyone the test build before 3 PM on Thursday.", nums: ["3 PM on Thursday"] },
    learn: { wrong: "请把配置同步到星穷网关。", right: "请把配置同步到星穹网关。", term: "星穹", bad: "星穷", again: "星穹网关的配置已经同步，可以开始联调。" },
    shield: { title: "生产环境 · 数据库只读账号", label: "备注", out: "只读账号，每季度轮换一次，下次是三月。", rows: ["用户名", "密码", "服务器"] },
    edit: { mail: "关于第四季度计划", to: "收件人", from: "沈岚", subj: "主题", a: "沈总，您好：", sel: "桌面版本快好了，下周应该能给你们试试。", b: "有问题随时找我。", cmd: "改得正式一点，写明下周三", out: "桌面版本已进入最后测试，预计下周三可以交付试用。", nums: ["下周三"] },
    tone: {"raw": "[-嗯，-]缓存[-那个，-]得加个上限，不然内存会一直涨[-哈-]。", "chat": "缓存得加个上限，不然内存会一直涨。", "mail": "缓存目前没有设置上限，内存占用会持续增长，需要加上限制。", "code": "// 缓存需要设置上限，否则内存会持续增长", "subj": "内存占用问题"},
    rescue: { out: "会议改到周五上午十点，地点不变，我稍后更新日历邀请。" },
    list: { raw: "[-说三件事啊，-]第一，桌面端今天联调完；第二，周四下午三点前发测试包；[-第三，呃，-]第三，回归测试周五开始。", out: "1. 桌面端今天联调完\n2. 周四下午 3 点前发测试包\n3. 回归测试周五开始", nums: ["周四下午 3 点", "周五"] },
    social: "晚上七点老地方见，我带相机。", socialRaw: "[-嗯-]晚上七点老地方见[-哈-]，我带相机。",
    terms: [["星穹", "星穷、星群", "Xingqiong", 18, 1], ["Longbridge NSH", "长桥 NSH", "", 14, 1], ["UniFFI", "uni f f i", "", 9, 1], ["Voiceness", "voice ness", "", 29, 0], ["沈岚", "沈蓝", "Lan Shen", 7, 0], ["灰度发布", "", "staged rollout", 5, 0]],
    inbox: [["知夏", "之夏"], ["联调", "连调"]],
  },
  en: {
    chat: { ch: "#xingqiong-gateway", m: ["The gateway API was frozen last night.", "Will desktop integration finish today? QA is waiting for a build."], ph: "Message #xingqiong-gateway", ch2: "#global-launch", m2: ["Morning! Any update on the desktop build?", "QA has a slot on Thursday afternoon."], ph2: "Message #global-launch" },
    dictate: { raw: "[-Um, so we’ll-][+We’ll+] finish the [+Xingqiong+] desktop integration today and send the test build[- on Wednesday, no wait, make that-] before [-three on -]Thursday[+ at 3 PM+].", nums: ["Thursday at 3 PM", "Xingqiong"] },
    translate: { raw: "[-呃-]桌面端今天联调完，[-周三，不对，-]周四下午三点前把测试包发给大家。", out: "Desktop integration wraps up today. We’ll send everyone the test build before 3 PM on Thursday.", nums: ["3 PM on Thursday"] },
    learn: { wrong: "Please sync the config to the Singchong gateway.", right: "Please sync the config to the Xingqiong gateway.", term: "Xingqiong", bad: "Singchong", again: "The Xingqiong gateway config is synced and ready for testing." },
    shield: { title: "Production · read-only database account", label: "Notes", out: "Read-only account, rotated every quarter. Next rotation is in March.", rows: ["Username", "Password", "Server"] },
    edit: { mail: "Our Q4 plan", to: "To", from: "Lan Shen", subj: "Subject", a: "Hi Lan,", sel: "The desktop version is nearly there, you can probably try it next week.", b: "Ping me with any questions.", cmd: "Make it more formal and say next Wednesday", out: "The desktop version is in final testing, and we expect to deliver it for evaluation next Wednesday.", nums: ["next Wednesday"] },
    tone: {"raw": "[-Um, so -]the cache needs a limit, [-you know, -]or memory just keeps growing.", "chat": "The cache needs a limit, or memory just keeps growing.", "mail": "The cache does not have a size limit at the moment, so memory use will keep growing. We need to add one.", "code": "// Cache needs a size limit, otherwise memory keeps growing", "subj": "Memory use"},
    rescue: { out: "The meeting moves to Friday at 10 AM, same room. I’ll update the invite shortly." },
    list: { raw: "[-Three things, so -]first, desktop integration finishes today; second, the test build goes out before three on Thursday; [-third, uh, -]third, regression starts Friday.", out: "1. Desktop integration finishes today\n2. The test build goes out before 3 PM on Thursday\n3. Regression testing starts on Friday", nums: ["3 PM on Thursday", "Friday"] },
    social: "Seven tonight, usual place. I’ll bring the camera.", socialRaw: "[-Um, -]seven tonight, usual place[-, yeah-]. I’ll bring the camera.",
    terms: [["Xingqiong", "Singchong", "星穹", 18, 1], ["Longbridge NSH", "long bridge N S H", "", 14, 1], ["UniFFI", "uni f f i", "", 9, 1], ["Voiceness", "voice ness", "", 29, 0], ["Lan Shen", "Lance Chen", "沈岚", 7, 0], ["staged rollout", "", "灰度发布", 5, 0]],
    inbox: [["Priya", "Prea"], ["sandbox", "sand bots"]],
  },
  ja: {
    chat: { ch: "#星穹-結合テスト", m: ["ゲートウェイの API は昨夜確定しました。", "デスクトップの結合は今日終わりますか？テスト班が待っています。"], ph: "#星穹-結合テスト へのメッセージ", ch2: "#global-launch", m2: ["Morning! Any update on the desktop build?", "QA has a slot on Thursday afternoon."], ph2: "#global-launch へのメッセージ" },
    dictate: { raw: "[-えーと、-]今日中に[+星穹+]ゲートウェイのデスクトップ結合を終えて、[-水曜、いや、-]木曜の[-三時-][+ 15 時+]までにテスト版を送ります[-ね-]。", nums: ["木曜の 15 時", "星穹"] },
    translate: { raw: "[-呃-]桌面端今天联调完，[-周三，不对，-]周四下午三点前把测试包发给大家。", out: "Desktop integration wraps up today. We’ll send everyone the test build before 3 PM on Thursday.", nums: ["3 PM on Thursday"] },
    learn: { wrong: "設定を精通ゲートウェイに同期してください。", right: "設定を星穹ゲートウェイに同期してください。", term: "星穹", bad: "精通", again: "星穹ゲートウェイの設定は同期済みです。結合テストを始められます。" },
    shield: { title: "本番環境 · 読み取り専用アカウント", label: "メモ", out: "読み取り専用。四半期ごとに更新し、次回は三月です。", rows: ["ユーザ名", "パスワード", "サーバ"] },
    edit: { mail: "第 4 四半期の計画", to: "宛先", from: "佐伯 蘭", subj: "件名", a: "佐伯様", sel: "デスクトップ版はもうすぐできるので、来週には試せると思います。", b: "何かあればご連絡ください。", cmd: "もっと丁寧に、来週水曜と明記して", out: "デスクトップ版は最終テストの段階にあり、来週水曜日にご試用いただける見込みです。", nums: ["来週水曜日"] },
    tone: {"raw": "[-えーと、-]キャッシュに上限をつけないと、[-その、-]メモリが増え続けます[-ね-]。", "chat": "キャッシュに上限をつけないと、メモリが増え続けます。", "mail": "現在、キャッシュに上限が設定されていないため、メモリ使用量が増え続けます。上限の設定が必要です。", "code": "// キャッシュに上限を設定しないとメモリが増え続ける", "subj": "メモリ使用量について"},
    rescue: { out: "会議は金曜の午前 10 時に変更します。場所は同じです。後ほど招待を更新します。" },
    list: { raw: "[-三つあって、-]一つ目、デスクトップの結合は今日終わります。二つ目、テスト版は木曜の三時までに送ります。[-三つ目、えー、-]三つ目、回帰テストは金曜からです。", out: "1. デスクトップの結合は今日終わります\n2. テスト版は木曜の 15 時までに送ります\n3. 回帰テストは金曜から始めます", nums: ["木曜の 15 時", "金曜"] },
    social: "今夜七時にいつもの場所で。カメラを持っていきます。", socialRaw: "[-えっと-]今夜七時にいつもの場所で[-ね-]。カメラを持っていきます。",
    terms: [["星穹", "精通、成績", "Xingqiong", 18, 1], ["Longbridge NSH", "ロングブリッジ", "", 14, 1], ["UniFFI", "ユニ エフ", "", 9, 1], ["Voiceness", "ボイスネス", "", 29, 0], ["佐伯 蘭", "冴木 蘭", "Ran Saeki", 7, 0], ["段階的リリース", "", "staged rollout", 5, 0]],
    inbox: [["沙織", "佐織"], ["結合テスト", "結合手素と"]],
  },
};

export const fx = (loc) => ({ ...D[loc], people: people[loc] });
export const LANGS = ["English", "日本語", "简体中文", "Deutsch", "Français", "Español"];
