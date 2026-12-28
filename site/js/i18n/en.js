export default {
  // studio
  "st.title": "Voiceness multi-platform prototype", "st.journeys": "Journeys", "st.screens": "Screens", "st.notes": "Why it is designed this way",
  "st.web": "Website", "st.webD": "The prototype of nowa.im/voiceness. It is the very page in site/ that gets released, drawn with the same code that draws the app here.", "st.webNow": "The real page: click it, type in it. The scenes play by themselves and stop when out of sight.", "st.wide": "Computer", "st.phone": "Phone", "st.width": "Width", "st.releases": "Releases", "st.relNone": "None yet", "st.relSample": "Sample", "st.open": "Open in a new tab", "st.s.top": "Top and demo", "st.s.record": "History", "st.s.typing": "Typing", "st.s.privacy": "Privacy", "st.s.download": "Download", "st.s.releases": "Release history",
  "st.fit": "Fit", "st.real": "Actual size", "st.light": "Light", "st.dark": "Dark", "st.play": "Play", "st.pause": "Pause",
  "st.prev": "Previous", "st.next": "Next", "st.step": "Step {n} of {m}", "st.lang": "Interface language", "st.platform": "Platform", "st.theme": "Appearance",
  "st.desktopEnv": "Desktop", "st.androidInput": "Input method", "st.sample": "Names, messages and figures in this prototype are samples.",
  "st.motion": "Motion", "st.mNormal": "Normal motion", "st.mSlow": "Slow motion", "st.mReduced": "Reduced motion",
  "st.zoom": "Zoom", "st.accent": "Accent color", "st.accentBrand": "Voiceness", "st.accentSystem": "System",

  // journeys
  "j.dictate": "Dictate, and correct yourself aloud", "j.translate": "Speak Chinese, write English", "j.learn": "Fix a word once", "j.shield": "Sensitive windows stay on device",
  "j.edit": "Select text, say the change", "j.rescue": "Nothing lost when offline",
  "s.setup": "First run", "s.home": "Home", "s.first": "First start", "s.history": "History", "s.dict": "Dictionary", "s.scenes": "Scenes", "s.prefs": "Settings", "s.menu": "Menu bar and tray", "s.kit": "Icons and capsule", "s.sys.ios": "Lock Screen and Control Center", "s.sys.android": "Notification and tile",

  "c.dictate.idle": "The cursor is in a Slack message. Nothing from Voiceness is on screen.",
  "c.dictate.rec": "Press {key} once to start. The capsule appears at the bottom and says which app the text goes to and what recognizes it.",
  "c.dictate.proc": "Press {key} again to finish. The capsule turns into progress in place, with no new window.",
  "c.dictate.done": "Fillers and the correction are gone; only the final meaning stays. The capsule becomes a check, drops into the text field and is gone, so it covers nothing. The history has the original words.",
  "c.translate.idle": "This channel already remembers English as its target, so there is nothing to choose.",
  "c.translate.rec": "Press {tkey} to start. The capsule says “To English”; click it to change the language.",
  "c.translate.proc": "Slips are resolved first, then the text is translated in a chat tone.",
  "c.translate.done": "English goes straight in. The original stays one click away, so numbers and names can be checked.",
  "c.learn.idle": "“Xingqiong” was heard wrong. Fix it right in the text field.",
  "c.learn.edit": "Carry on with your work. There is no need to open Voiceness.",
  "c.learn.done": "The capsule says what it remembered and goes by itself. Open the dictionary to look at the word, or to undo it.",
  "c.learn.again": "Next time the name comes out right.",
  "c.shield.idle": "Switch to a password vault. {tray} becomes a shield, so you know before you speak that nothing goes online.",
  "c.shield.rec": "A shield replaces the red dot and the capsule says “On device only”. Shape and words, not just color.",
  "c.shield.proc": "The on-device model tidies the text. No request is sent.",
  "c.shield.done": "The text lands and is not kept in History.",
  "c.edit.idle": "Select the sentence you want to change.",
  "c.edit.rec": "Press {ekey} and say the change. The capsule shows how much is selected.",
  "c.edit.proc": "Only the selection is rewritten. Everything else stays.",
  "c.edit.done": "It is replaced in place and stays selected so you can compare. Undo if it is not right.",
  "c.rescue.rec": "The network drops mid-sentence. The recording is always saved on this device first.",
  "c.rescue.switch": "The capsule explains and switches to the on-device model. No need to repeat yourself.",
  "c.rescue.done": "The text lands as usual. The history says it was recognized on this device.",
  "c.rescue.clip": "If the cursor is not in a text field, the result is not lost: it is copied and kept in History.",
  "c.ios.start": "Tap the microphone on the keyboard and talk, without leaving the app. With another keyboard on screen, start with the Action button or in Control Center.", "c.ios.opening": "The microphone takes less than a second to open. Words said before that would be lost, so the keyboard says so and shows the voice once it hears.",
  "c.ios.island": "When the app records, the Dynamic Island shows it. The keyboard says “On device only”; tap Done when finished.",
  "c.android.idle": "Prefer your current keyboard? Turn on the bubble. It sits beside the text field, and one tap starts it.",
  "c.android.kbd": "Switch to the Voiceness keyboard and tap or hold the microphone. No accessibility permission needed.",
  "c.m.rec": "While you speak there is one thing to do: finish. The app and the recognizer stay visible above.",
  "c.android.done": "The bubble turns into a check, and a second later you can talk again. The original words are in the history. It only asks about words it is unsure of.",
  "c.ios.waiting": "You can speak without the Voiceness keyboard. The Dynamic Island says when the text is ready; switch to the keyboard and tap once to write it.", "kb.write": "Write it here", "kb.textReady": "Text ready",
  "c.m.done": "Once the text is in, the keyboard offers Undo and the original words.",

  // modes, routes
  "mode.dictate": "Dictate", "mode.translate": "Translate", "mode.edit": "Edit", "route.local": "On device", "route.cloud": "Cloud",

  // capsule
  "cap.to": "To {app}", "cap.translate": "To {lang}", "cap.edit": "Editing {n} characters", "cap.local": "On device only", "cap.proc": "Tidying up",
  "cap.undo": "Undo", "cap.dict": "Open Dictionary", "cap.raw": "Original", "cap.learn": "Remembered “{term}”", "cap.offline": "Offline. Now on device", "cap.clip": "No text field. Copied",
  "cap.openHistory": "Open History", "cap.finish": "Finish", "cap.cancel": "Cancel", "cap.needKey": "No API key for the cloud", "cap.goSet": "Add key", "cap.update": "Version {v} is ready", "cap.restart": "Restart", "cap.quiet": "Too quiet", "cap.whisper": "Boost voice",

  // navigation
  "nav.home": "Home", "nav.records": "History", "nav.history": "History", "nav.dict": "Dictionary", "nav.scenes": "Scenes", "nav.prefs": "Settings",

  // home
  "home.hero": "Say it. It’s written.", "home.how": "Press {key} to start and again to finish. The text lands at your cursor.", "home.mDictate": "Dictate", "home.mDictateD": "Drops fillers and keeps your last correction",
  "home.mTranslate": "Translate to English", "home.mTranslateD": "Speak your language, write another", "home.mEdit": "Edit the selection", "home.mEditD": "Select text and say how to change it", "home.recent": "Recent",
  "home.try": "Try it", "home.ready": "Ready", "home.readyD": "Microphone, text insertion and recognition all work", "home.session": "Voice session", "home.sessionD": "Speak from the keyboard in any app. The microphone turns off after 10 idle minutes.", "home.sessionStart": "Start session", "home.actionBtn": "Use the Action button", "home.actionBtnD": "Press the side button and talk, without opening the app", "home.bubble": "Floating bubble", "home.bubbleD": "Beside the text field, with the keyboard you already use",

  // history
  "hist.filter": "Filter", "hist.only": "Only: {mode}", "hist.failKept": "Not finished, the audio is kept", "hist.into": "To {lang}", "hist.sec": "{sec} s", "hist.byCloud": "recognized in the cloud", "hist.byDevice": "recognized on this device", "hist.unfold": "Show what I said", "hist.fold": "Hide what I said", "hist.sentRec": "audio", "hist.sentWhere": "app name and window title", "hist.comma": ", ", "hist.sentChars": "{n} characters before the cursor", "hist.sentTerms": "{n} terms", "hist.sentThings": "Sent: {things}", "hist.gone": "Deleted",
  "hist.searchText": "Search text", "hist.search": "Search text or app", "hist.all": "All", "hist.today": "Today", "hist.yesterday": "Yesterday", "hist.final": "Final", "hist.raw": "Original", "hist.copy": "Copy", "hist.retry": "Retry from audio", "hist.delete": "Delete",
  "hist.sentApp": "App name", "hist.sentNone": "Nothing was sent. Recognition and tidying both ran on this device.",
  "hist.check": "Worth checking", "hist.fail": "Not finished", "hist.failD": "The network dropped. The recording is kept on this device", "hist.retryNow": "Retry", "hist.empty": "No matching records", "hist.emptyD": "Try another word, or clear the filter.", "hist.keep": "History stays on this device for 30 days", "hist.learn": "Fix and remember",

  // dictionary
  "dict.search": "Search terms", "dict.add": "Add term", "dict.auto": "Learned", "dict.manual": "Added", "dict.recent": "Recently learned", "dict.recentD": "A word that you undo is not learned again.", "dict.was": "Corrected from “{heard}”", "dict.now": "just now", "dict.change": "Edit", "dict.edit": "Edit term", "dict.inbox": "Remember these spellings?", "dict.inboxD": "You changed them in a text field, but they may not be fixed terms", "dict.keep": "Remember", "dict.skip": "Skip", "dict.from": "Often heard as {alias}", "dict.trans": "Translated as {v}", "dict.count": "Uses", "dict.uses": "Used {n} times", "dict.term": "Correct spelling", "dict.alias": "Often heard as", "dict.fixed": "Translate as", "dict.save": "Save", "dict.cancel": "Cancel", "dict.empty": "No matching terms", "dict.emptyD": "Add names, brands and technical terms here.", "dict.new": "New term",

  // scenes
  "sc.tone": "A tone for each app", "sc.toneD": "Chosen from the app in use. Change any of them.", "sc.chat": "Work chat", "sc.mail": "Mail", "sc.code": "Code and terminal", "sc.docs": "Documents", "sc.social": "Personal chat",
  "sc.tBrief": "Brief", "sc.tFormal": "Formal", "sc.tCode": "Keep code as is", "sc.tStruct": "Structured", "sc.tCasual": "Casual", "sc.tVerbatim": "Word for word",
  "sc.local": "On device only", "sc.localD": "When one of these matches, nothing goes online or into History.", "sc.rVault": "Password managers", "sc.rVaultD": "1Password, Bitwarden, KeePassXC", "sc.rSsh": "Remote terminals", "sc.rSshD": "Window title contains ssh or prod", "sc.rConfD": "Window title contains “confidential” or “NDA”", "sc.cApp": "App name and window title", "sc.rConf": "Confidential documents", "sc.addRule": "Add condition", "sc.ctx": "What it may refer to", "sc.ctxD": "Keeps names and terms consistent. Dictation still works when off.", "sc.cText": "400 characters before the cursor", "sc.cRecent": "Last 5 dictations in the same window",

  // settings
  "set.general": "General", "set.keys": "Shortcuts", "set.models": "Models", "set.dictation": "Dictation", "set.privacy": "Privacy", "set.about": "About", "set.lang": "Interface language", "set.look": "Appearance", "set.pictures": "Drawing style", "set.picturesD": "For voices, dates and statistics", "set.lines": "Lines", "set.pixels": "Pixels", "set.login": "Open at login", "set.menubar": "Show in menu bar", "set.tray": "Show in notification area", "set.capsulePos": "Capsule position", "set.posBottom": "Bottom of screen", "set.posCursor": "Near the cursor",
  "set.mic": "Microphone", "set.micAuto": "Automatic", "set.level": "Input level", "set.trigger": "Start by", "set.tap": "Pressing once", "set.hold": "Holding", "set.whisper": "Quiet voice boost", "set.whisperD": "Understands you when you speak softly", "set.sound": "Sounds", "set.soundD": "At the start, at the end and when something fails. Click one to hear it",
  "set.atCursor": "Write at the cursor", "set.atCursorD": "Without the clipboard. Voiceness runs as an input method, and your own keyboard stays as it is", "set.showWords": "Show words while I speak", "set.showWordsD": "What this Mac hears stands at the cursor until the finished text takes its place",
  "set.sounds": "Choose the sounds", "set.sounds.matching": "Match style", "set.sounds.valley": "Valley", "set.sounds.arcade": "Arcade", "set.sounds.orbit": "Orbit", "set.sounds.droplet": "Droplet",
  "set.duck": "Lower other audio while speaking", "set.target": "Translate to", "set.clean": "Tidying", "set.cleanLight": "Fillers only", "set.cleanFull": "Full",
  "set.kDictate": "Dictate", "set.kTranslate": "Translate", "set.kEdit": "Edit selection", "set.kCancel": "Cancel", "set.record": "Change", "set.conflict": "The defaults avoid shortcuts the system uses",
  "set.engine": "Usually use", "set.engineCloud": "Cloud", "set.engineCloudD": "Doubao ASR 2.0, with your own API key", "set.engineLocal": "On device", "set.engineLocalD": "SenseVoice-Small. Chinese, English, Japanese, Cantonese. Offline", "set.installed": "Installed", "set.keyOk": "Key added", "set.fallback": "Use on-device when offline", "set.polish": "Tidy text with", "set.test": "Test connection", "set.manageKeys": "Manage API keys…",
  "ph.title": "On your phone", "ph.auto": "Let my iPhone find these API keys", "ph.autoD": "Over your iCloud Keychain, which only your own devices can read.", "ph.scan": "Scan with your phone", "ph.scanD": "For iPhone and Android. Nothing goes over the network.", "ph.show": "Show code", "ph.how": "Open Voiceness on your phone, go to Settings → API keys, and choose “Scan the code on your computer”.", "ph.code": "A code with your API keys", "ph.secret": "Your keys are in this code, so do not let others photograph it. It disappears after a minute.", "ph.done": "Done", "ph.found": "API keys found on “Mac in the study”", "ph.take": "Use these keys", "ph.refuse": "Not now", "ph.read": "Scan the code on your computer", "ph.where": "In Voiceness on your computer: Settings → Models → Show code",
  "set.keepHist": "Keep history", "set.keep0": "Never", "set.keep7": "7 days", "set.keep30": "30 days", "set.keepAll": "Forever", "set.localAll": "Always on device", "set.localAllD": "No app goes online", "set.clear": "Clear history…", "set.appLang": "Language", "set.haptic": "Haptics", "set.hapticD": "Different at the start, at the end, when text is written and when something fails", "set.feel": "Haptics and sounds", "set.soundPhoneD": "Off at first. Silent when the phone is",
  "feel.touch": "Haptics", "feel.sound": "Sound", "feel.none": "None", "feel.off": "Off", "feel.silent": "None", "feel.firm": "A firm tap", "feel.light": "A light tap", "feel.on": "Switched on", "feel.offT": "Switched off", "feel.warn": "Warning", "feel.done": "Success", "feel.start": "Start", "feel.end": "End",
  "set.version": "Version 0.7.1", "set.check": "Check for updates",

  // setup
  "su.next": "Continue", "su.back": "Back", "su.later": "Later", "su.done": "Start using Voiceness", "su.w": "Say it. It’s written.", "su.wD": "Talk in any text field. Tidy text appears at your cursor.", "su.w1": "Slips fixed for you", "su.w2": "Speak Chinese, write English", "su.w3": "Sensitive windows stay offline",
  "su.mic": "First, a sound check", "su.micD": "Say something and watch the level move. Voiceness records only while you dictate.", "su.micOk": "Sounds clear", "su.ax": "Let text land at your cursor", "su.axD": "macOS calls this permission Accessibility. Voiceness uses it only to insert text and to read what comes before the cursor.", "su.axOpen": "Open System Settings…", "su.axWait": "Turn the switch on and setup continues by itself", "su.axGranted": "Allowed",
  "su.eng": "What recognizes your voice", "su.engD": "You can change this in Settings at any time.", "su.engLocalD": "Works offline, no account. 163 MB download.", "su.engCloudD": "More languages. Needs your own API key.", "su.try": "Try saying this", "su.tryD": "Press {key} to start and again to finish.", "su.tryLine": "Meet Wednesday, no wait, Thursday at three", "su.tryOut": "Let’s meet Thursday at 3 PM.", "su.keys": "Pick a shortcut you like", "su.keysD": "The system asks you to confirm once. After that it works in any app.",
  "su.ik": "Add the Voiceness keyboard", "su.ikD": "Turn on two switches in Settings. Full Access is used only to pass text from the session to the keyboard.", "su.ik2": "Allow Full Access", "su.ia": "Press and talk", "su.iaD": "Set the Action button to Start Dictation. You never leave the app you are in.", "su.am": "Choose how to talk", "su.amD": "Both work. You can change it later.", "su.amBubble": "Floating bubble", "su.amBubbleD": "Keep your current keyboard. Needs accessibility access to find the text field and insert text.", "su.amKbd": "Voiceness keyboard", "su.amKbdD": "No accessibility access. Switch to it when you want to talk.",

  // menu
  "mn.ready": "Cloud recognition available", "mn.shield": "This window stays on device", "mn.start": "Start Dictation", "mn.translate": "Translate To", "mn.localAll": "Always on Device", "mn.mic": "Microphone", "mn.last": "Copy Last Dictation", "mn.open": "Open Voiceness", "mn.prefs": "Settings…", "mn.update": "Check for Updates…", "mn.quit": "Quit Voiceness",

  // kit
  "kit.icon": "App icon", "kit.iconD": "Three voice bars, and the last one becomes a text cursor.", "kit.glyph": "Menu bar icon", "kit.gIdle": "Idle", "kit.gRec": "Recording", "kit.gLocal": "On device", "kit.gWarn": "Needs attention", "kit.capsule": "Capsule states", "kit.icons": "Interface icons", "kit.colors": "Which color says what", "kit.cBrand": "What you can do, where you are, features, the voice", "kit.cGood": "Ready, done, stays on this device", "kit.cWarn": "Needs attention, worth a check", "kit.cDanger": "Recording, cannot be undone", "kit.type": "Type sizes",

  // mobile keyboard and system
  "kb.tap": "Tap to talk", "kb.hold": "Tap or hold to talk", "kb.listening": "Listening", "kb.finish": "Done", "kb.space": "space", "kb.send": "Send", "kb.off": "On-device dictation starts outside the keyboard", "kb.opening": "Turning on the microphone", "kb.offD": "Press the Action button to start", "kb.act.start": "Start Dictation", "kb.act.stop": "Stop Dictation", "kb.notif": "Recording", "kb.notifD": "To {app} · Tap to finish", "kb.msg": "Message", "kb.selected": "{n} characters selected",

  "app.chat": "Slack", "app.mail": "Mail", "app.vault": "1Password", "app.code": "VS Code",
  "j.tone": "Same words, a tone for each app",
  "c.tone.chat": "In Slack, fillers go and your own voice stays.",
  "c.tone.mail": "Say the same thing in Mail and it turns formal. Only the tone changes; nothing is added.",
  "c.tone.code": "In VS Code it becomes a one-line comment. Each window keeps its own context.",
  // platform differences
  "cap.doneHere": "Text added", "cap.toHere": "Into this text field",
  "w.tray.macos": "The menu bar icon",
  "w.tray.windows": "The notification area icon",
  "w.tray.hypr": "The bar icon",
  "c.gnome.rec": "Press {key} and speak. GNOME does not let apps float above others, so a system notification shows the state.",
  "c.gnome.done": "The text is there, so the notification goes by itself. The history has the original words.",
  "c.hypr.rec": "Press {key} and speak. The capsule sits at the top center, clear of the text field at the bottom of a tiled window.",
  "c.gnome.shield": "Switch to a password vault. GNOME has no tray icon, so the notification says “on device only” once you speak.",
  "c.m.shieldIos": "A keyboard has too little memory for the speech model, so on device the app records: start with the Action button or in Control Center. You still stay in the app you are in.",
  "c.m.shieldAnd": "Switch to a password vault and the corner of the keyboard turns into a shield, so you know before you speak that nothing goes online.",
  "c.m.shieldRec": "A shield replaces the red dot, with the words “On device only”.",
  "c.m.learn": "The keyboard says what it remembered and makes room again. New words are on top of the dictionary, where you can undo them.",
  "c.m.switch": "The keyboard says what happened and switches to the on-device model. No need to repeat yourself.",
  "sc.toneIos": "Tone",
  "sc.toneIosD": "iOS does not tell a keyboard which app is in use, so tone follows the type of text field. Everything else uses the default.",
  "sc.fDefault": "Default tone",
  "sc.fUrl": "Email addresses, URLs and search",
  "sc.rPay": "Sign-in, codes and payment",
  "sc.rPayD": "Detected from the type of text field",
  "sc.rBank": "Banking and payment",
  "sc.rBankD": "Bank, payment and brokerage apps",
  "sc.cRecentM": "Last 5 dictations",
  "kb.ring": "Ring",
  "j.fix": "One word is wrong: tap, say, type",
  "c.fix.check": "Doubtful words are underlined. If the text is fine, just send it. To fix a word, tap it in the keyboard or in the text field.",
  "c.fix.pick": "Words that sound the same are right below. One tap replaces it. Words from your dictionary come first.",
  "c.fix.latin": "Product names are matched by sound as well, and capitalization counts as a different spelling.",
  "c.fix.say": "If none fits, say only that word again, explain it or spell it. The rest of the text stays as it is.",
  "c.fix.type": "If you cannot speak, type. The first letters are enough, and Space takes the first suggestion.",
  "c.fix.typeOwn": "Typing brings back your usual keyboard. The word is already selected, so typing replaces it. The globe key returns to voice.",
  "c.fix.typeBub": "With the bubble, your own keyboard is always there. The word is already selected, so typing replaces it.",
  "c.fix.done": "Corrected names and terms are remembered and come out right next time. “Don’t remember” keeps the text but forgets the words.",
  "fix.open": "Fix a word", "fix.left": "{n} to check", "fix.saved": "Fixed. {n} words remembered", "fix.change": "Change “{w}” to", "fix.only": "Replaces only “{w}”", "fix.none": "Nothing similar found. Say it again or type it", "fix.own": "Dictionary", "fix.say": "Say it again", "fix.type": "Type", "fix.typeOwn": "My keyboard", "fix.cut": "Remove", "fix.back": "Back", "fix.all": "Undo all", "fix.forget": "Don’t remember", "fix.changed": "Fixed", "fix.del": "Delete a letter", "fix.ok": "Done", "fix.toVoice": "Back to the voice keyboard", "fix.typeHint": "Type the word", "fix.sayHint": "For example, “{ex}”",
  "su.fn": "Press fn to dictate", "su.fnD": "Press once to start and again to finish. Hold fn and press ⇧ to translate.", "su.fnSys": "Press 🌐 key to", "su.fnA": "Change Input Source", "su.fnB": "Do Nothing", "su.fnWait": "Set this to “Do Nothing” in System Settings so the two do not compete for the key. ⌃ Space still changes the input source.", "su.fnOpen": "Open Keyboard Settings…", "su.fnOk": "fn is ready to use",
  "set.conflictFn": "fn is the 🌐 key. Set it to “Do Nothing” in the system’s keyboard settings, or it will change the input source as well. If an external keyboard has no fn, use the right ⌥ key.",
  "s.stats": "Statistics", "hist.close": "Close", "stat.range": "Period", "stat.week": "7 days", "stat.month": "30 days", "stat.year": "12 months", "stat.words": "words", "stat.saved": "{spoken} spoken, {saved} less than typing. ",
  "stat.favorite": "You speak most around {time}.", "stat.lastDays": "{spoken} in 7 days", "stat.minutes": "{n} min", "stat.hours": "{n} h", "stat.days.pixels.week": "Seven days, hour by hour",
  "stat.days.pixels.month": "Thirty days, day by day", "stat.days.pixels.year": "Twelve months, one by one", "stat.how.pixels": "The higher, the more was said. Highest: {when}, {words}",
 
  "stat.days.lines.week": "Seven days, seven mountains", "stat.days.lines.month": "Thirty days, one behind the other", "stat.days.lines.year": "Twelve months, twelve ranges",
  "stat.how.lines.week": "The higher, the more was said. A dot on the water is one text", "stat.how.lines.month": "A mountain is a day. The higher, the more was said, with today in front", "stat.how.lines.year": "A mountain is a month, with the same hour of all its days together", "stat.summit": "{time}, {words} words",
  "stat.texts": "texts", "stat.pace": "words per minute", "stat.onDevice": "recognized on this device", "stat.dayTitle": "When in the day you speak", "stat.dayHow": "Once around is 24 hours, with midnight at the top",
  "stat.mostOften": "most often", "stat.places": "Where you speak most", "stat.placesHow.lines": "A stroke is 1% of all words", "stat.placesHow.pixels": "A cell is 1% of all words", "stat.wordCount": "{words} words", "pose.phone.ios": "iPhone", "pose.phone.android": "Phone",
  "pose.device.ios": "iPhone Duo", "pose.device.android": "Foldable", "pose.closed": "Closed", "pose.open": "Open, wide", "pose.square": "Open, square", "pose.tall": "Open, tall", "pose.book": "Half open, like a book",
  "pose.table": "Standing on a table", "pose.label": "Phone and pose",
  "c.duo.start": "Tap the microphone on the keyboard and talk, without leaving the app. iPhone Duo has no Action button, so with another keyboard on screen, start in Control Center.", "home.control": "Add to Control Center", "home.controlD": "Tap it there and talk, without opening the app", "su.duo": "Tap and talk", "su.duoD": "Add Start Dictation to Control Center. You never leave the app you are in.", "kb.offDuo": "Start from Control Center",

  // typing on the Voiceness keyboard
  "j.type": "Typing: one set of keys",
  "c.type.idle": "Type when you cannot talk. Talking and typing share one keyboard, so there is nothing to switch; the microphone next to the space bar is always there.",
  "c.type.compose": "Suggestions finish the word you are typing. The space bar takes the first one.",
  "c.type.mixed": "Slips are corrected as you type, and what you typed stays one tap away.",
  "c.type.own": "Names and terms learned while dictating come first when you type, marked Dictionary.",
  "c.type.next": "After a word, the bar guesses the next one from the text before the cursor. What you type is learned on this phone only.",
  "c.type.hold": "Hold the microphone to talk and let go to write. Slide up to cancel. Tap it to switch to the voice keyboard for longer text.",
  "kb.emoji": "Emoji", "kb.cursor": "Move cursor", "kb.clip": "Clipboard", "kb.hide": "Hide keyboard", "kb.more": "More candidates", "kb.less": "Fewer candidates", "kb.clear": "Clear",
  "kb.talk": "Talk: tap, or hold and let go", "kb.typeKey": "Type", "kb.shift": "Shift", "kb.del": "Delete", "kb.ok": "Enter", "kb.symbols": "Numbers and symbols", "kb.back": "ABC",
  "kb.held": "Listening · let go to write", "kb.heldCancel": "Slide up to cancel",
  "set.keyboard": "Keyboard", "set.opens": "Opens with", "set.opensLast": "Last used", "set.opensVoice": "Voice", "set.opensType": "Typing",
  "set.fuzzy": "Fuzzy pinyin", "set.fuzzyOff": "Off", "set.learnTyped": "Learn words I type", "set.learnTypedD": "Words you type often come first. Kept on this phone only",
  "set.fullAccess": "Full Access", "set.fullAccessD": "Not needed for typing. Talking needs the microphone and the network", "set.fullAccessOn": "On",
  "kit.keyboard": "The bar above the keys", "kit.keyboardD": "It never changes height: tools when nothing is typed, the letters and candidates while typing, the next word after one, the voice while the microphone is held.",
  "kit.kTools": "Nothing typed", "kit.kCompose": "Typing pinyin", "kit.kNext": "Next word", "kit.kHeld": "Microphone held",
  "j.dtype": "Typing: Voiceness as the input method", "c.dtype.idle": "Choose Voiceness in the input menu, and typing and talking share one input method. To keep your own, talk with {key} alone.", "c.dtype.compose": "The pinyin stands at the cursor, the candidates in a small window by it. The first is the whole sentence: Space takes it. A number takes another and confirms only that beginning; the rest waits. - and = turn pages.", "c.dtype.mixed": "Mix Chinese and English without switching: review stays as typed. The text before the cursor helps choose; Return writes the letters as they are.", "c.dtype.own": "Names and terms learned while dictating come first while typing too, marked with a small book.", "c.dtype.voice": "To talk, press {key}: the words go into the same cursor, and typing goes on after.", "dtype.ph": "Type pinyin", "dtype.cands": "Candidates", "dtype.prev": "Previous page", "dtype.next": "Next page", "set.typing": "Typing", "set.tSource": "Voiceness input method", "set.tSourceD.macos": "Once it is added, switch with Control-Space or the 🌐 key. “Voiceness Pinyin” is also in System Settings › Keyboard › Input Sources.", "set.tSourceD.windows": "Add “Voiceness Pinyin” under Chinese in Settings › Time & language › Language & region, and switch with Win+Space.", "set.tSourceD.linux": "Add “Voiceness Pinyin” in the settings of IBus or Fcitx5, and switch with their key.", "set.tSourceAdd": "Add", "set.tSourceOpen": "Open Settings", "set.tSwitch": "Chinese and English", "set.tSwitchNone": "None", "set.tCands": "Candidates per page", "set.tPunct": "Chinese punctuation while typing Chinese", "set.fuzzyNasal": "an/ang, en/eng, in/ing", "set.tContext": "Use the text before the cursor", "set.tContextD": "Chooses better by what comes before. Read on this computer only, never sent", "set.tLearnD": "Words typed often come first. Kept on this computer only", "set.tOwn": "Names and terms learned while dictating come first while typing too.",
};
