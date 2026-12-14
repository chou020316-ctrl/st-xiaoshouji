/* 小手机  —— 酒馆助手脚本（论坛 + 一堆 app）
 * 帖子数据存在当前聊天的元数据里（跟着聊天存档走），设置和接口存在酒馆扩展设置里。
 * 小手机里的内容不会发送给正文。
 */
(function () {
  'use strict';
  var CSS = ":host { all: initial; }\n* { box-sizing: border-box; margin: 0; padding: 0; }\n.wrap {\n  --bg: #f3f4f6; --card: #fff; --text: #1f2329; --text2: #4a4f57; --sub: #8a9099; --line: #eceef1;\n  --blue: #2f7cf6; --blue-soft: #e9f1ff; --red: #f04a3e; --orange: #ff7a1a;\n  font-family: -apple-system, \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Noto Sans CJK SC\", sans-serif;\n  color: var(--text); font-size: 14px; line-height: 1.5; -webkit-font-smoothing: antialiased; -webkit-text-size-adjust: 100%;\n}\nsvg.i { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; flex: none; display: block; }\nbutton { font: inherit; color: inherit; background: none; border: none; cursor: pointer; -webkit-tap-highlight-color: transparent; }\ninput, textarea, select { font: inherit; color: inherit; }\n\n/* ---------- 悬浮按钮 ---------- */\n.fab-phone {\n  position: fixed; z-index: 10040; width: var(--fs, 42px); height: var(--fs, 42px); border-radius: 50%; opacity: var(--fa, .9); transition: opacity .2s ease;\n  background: rgba(255,255,255,.95); color: #3a3f47; display: flex; align-items: center; justify-content: center;\n  box-shadow: 0 4px 14px rgba(0,0,0,.35); touch-action: none; user-select: none; -webkit-user-select: none; cursor: pointer;\n}\n.fab-phone svg.i { width: var(--fi, 20px); height: var(--fi, 20px); }\n.fab-phone:active, .fab-phone.busy { opacity: 1; }\n.fab-phone .badge { position: absolute; top: -3px; right: -4px; border: 2px solid #fff; }\n.fab-phone.busy { color: var(--blue); animation: jhlt-breathe 1.8s ease-in-out infinite; }\n@keyframes jhlt-breathe {\n  0%, 100% { box-shadow: 0 0 0 0 rgba(47,124,246,.55), 0 0 6px 1px rgba(47,124,246,.35), 0 4px 14px rgba(0,0,0,.35); }\n  50% { box-shadow: 0 0 0 9px rgba(47,124,246,0), 0 0 22px 7px rgba(47,124,246,.75), 0 4px 14px rgba(0,0,0,.35); }\n}\n.badge { min-width: 18px; height: 18px; border-radius: 9px; background: var(--red); color: #fff; font-size: 11px; font-weight: 700;\n  display: inline-flex; align-items: center; justify-content: center; padding: 0 5px; line-height: 1; }\n\n/* ---------- 面板 ---------- */\n.panel { position: fixed; z-index: 10050; background: var(--bg); display: flex; flex-direction: column; overflow: hidden;\n  border-radius: 16px; box-shadow: 0 18px 50px rgba(0,0,0,.42), 0 0 0 1px rgba(0,0,0,.06); }\n.panel.max { border-radius: 0; }\n.panel.hide { display: none; }\n.pbody { flex: 1; display: flex; flex-direction: column; min-height: 0; position: relative; }\n.grip { flex: none; height: 18px; background: var(--card); display: flex; align-items: center; justify-content: center; touch-action: none; cursor: grab; user-select: none; -webkit-user-select: none; }\n.grip::before { content: \"\"; width: 40px; height: 4px; border-radius: 2px; background: #cfd3d9; }\n.pfoot { flex: none; height: 16px; background: var(--card); border-top: 1px solid var(--line); position: relative; }\n.panel.max .pfoot { display: none; }\n.rsz { position: absolute; right: 0; bottom: 0; width: 44px; height: 16px; touch-action: none; cursor: nwse-resize; }\n.rsz::after { content: \"\"; position: absolute; right: 5px; bottom: 3px; width: 9px; height: 9px; border-right: 2.5px solid #b3b8c0; border-bottom: 2.5px solid #b3b8c0; border-bottom-right-radius: 3px; }\n.av.emo { background: #f1f2f4; font-family: \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Noto Color Emoji\", sans-serif; font-weight: 400; line-height: 1; font-size: 21px; }\n.av.bfly { padding: 2px; box-shadow: inset 0 0 0 1px rgba(150,140,230,.25); }\n.view { flex: 1; display: flex; flex-direction: column; min-height: 0; position: relative; }\n.topbar { height: 50px; flex: none; display: flex; align-items: center; gap: 10px; padding: 0 12px; background: var(--card); border-bottom: 1px solid var(--line); }\n.topbar .t { font-size: 17px; font-weight: 700; }\n.topbar .c { flex: 1; text-align: center; font-size: 16px; font-weight: 600; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.topbar .r { margin-left: auto; display: flex; gap: 4px; align-items: center; color: var(--text2); }\n.ib { width: 36px; height: 36px; border-radius: 18px; display: flex; align-items: center; justify-content: center; color: var(--text2); position: relative; }\n.ib:active { background: #f1f2f4; }\n.ib.on { color: #f0a020; }\n.ib .dotr { position: absolute; top: 7px; right: 7px; width: 8px; height: 8px; background: var(--red); border-radius: 50%; border: 1.5px solid #fff; }\n.scroll { flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }\n.tabbar { flex: none; height: 58px; display: flex; background: var(--card); border-top: 1px solid var(--line); }\n.tab { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; font-size: 11px; color: var(--sub); }\n.tab svg.i { width: 23px; height: 23px; }\n.tab.on { color: var(--blue); font-weight: 600; }\n.fab-new { position: absolute; right: 16px; bottom: 72px; width: 54px; height: 54px; border-radius: 50%; background: var(--blue); color: #fff;\n  display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 16px rgba(47,124,246,.38); z-index: 2; }\n.fab-new svg.i { width: 26px; height: 26px; stroke-width: 2.4; }\n\n/* 首页 */\n.bar-head { background: linear-gradient(160deg, #eaf2ff 0%, #fff 70%); padding: 14px 14px 12px; display: flex; gap: 12px; align-items: center; border-bottom: 1px solid var(--line); }\n.seal { width: 52px; height: 52px; border-radius: 12px; background: #3f5a4a; color: #f1eadc; display: flex; align-items: center; justify-content: center;\n  font-family: \"Noto Serif CJK SC\", \"Songti SC\", serif; font-size: 15px; letter-spacing: 2px; flex: none; }\n.bh-name { font-size: 16px; font-weight: 700; }\n.bh-sub { font-size: 12px; color: var(--sub); margin-top: 3px; }\n.sect { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px 6px; font-size: 13px; color: var(--sub); }\n.sect b { color: var(--text); font-size: 14px; }\n.sect .sort { display: inline-flex; gap: 4px; align-items: center; color: var(--blue); }\n.pins { background: var(--card); padding: 2px 14px; margin-bottom: 8px; }\n.pin { display: flex; gap: 8px; align-items: center; padding: 9px 0; font-size: 14px; border-bottom: 1px solid var(--line); cursor: pointer; }\n.pin:last-child { border-bottom: none; }\n.pin .tt { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.chip { font-size: 11px; line-height: 1; padding: 3px 5px; border-radius: 4px; flex: none; display: inline-block; white-space: nowrap; }\n.chip.top { background: #fde9e7; color: var(--red); font-weight: 600; }\n.chip.lv { background: var(--blue-soft); color: var(--blue); font-weight: 600; padding: 2px 4px; font-size: 10px; }\n.chip.lv.hi { background: #fff3e0; color: var(--orange); }\n.chip.lz { background: var(--blue); color: #fff; font-size: 10px; padding: 2px 4px; }\n.chip.gf { background: var(--red); color: #fff; font-size: 10px; padding: 2px 4px; }\n.chip.me { background: #e8f7ef; color: #2f9a62; font-size: 10px; padding: 2px 4px; }\n.chip.tag { border: 1px solid currentColor; background: transparent; }\n.chip.src { background: #f0f1f3; color: var(--sub); }\n.chip.hot { background: var(--red); color: #fff; font-weight: 700; }\n.chip.cmp { background: #f0f1f3; color: #a4a9b1; }\n.card { background: var(--card); padding: 13px 14px 11px; margin-bottom: 8px; cursor: pointer; }\n.card:active { background: #fafbfc; }\n.uh { display: flex; align-items: center; gap: 9px; }\n.av { width: 36px; height: 36px; border-radius: 50%; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 600; flex: none; overflow: hidden; background-size: cover; background-position: center; }\n.un { display: flex; align-items: center; gap: 5px; font-size: 14px; font-weight: 600; color: var(--text2); min-width: 0; }\n.un .nm { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.um { font-size: 11.5px; color: var(--sub); margin-top: 2px; }\n.uh .tagpos { margin-left: auto; display: flex; gap: 4px; align-items: center; }\n.ct { font-size: 16px; font-weight: 700; line-height: 1.45; margin-top: 9px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; word-break: break-word; }\n/* 标题会两行截断（-webkit-box + line-clamp）：iOS Safari 里前面有两个 inline-block 小标签时会把标题裁掉半截，所以这里的标签用 inline */\n.ct .chip { display: inline; position: relative; top: -2px; margin-right: 4px; }\n.cp { font-size: 14px; color: var(--text2); line-height: 1.55; margin-top: 5px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; word-break: break-word; }\n.cf { display: flex; gap: 18px; margin-top: 10px; font-size: 12.5px; color: var(--sub); }\n.cf span { display: inline-flex; align-items: center; gap: 4px; }\n.cf svg.i { width: 15px; height: 15px; }\n.empty { text-align: center; color: var(--sub); font-size: 13.5px; padding: 48px 20px; line-height: 1.8; }\n\n/* 帖子页 */\n.ph { background: var(--card); padding: 14px 14px 12px; border-bottom: 1px solid var(--line); }\n.ph h1 { font-size: 19px; line-height: 1.45; word-break: break-word; }\n.ph .m { display: flex; gap: 8px; align-items: center; margin-top: 8px; font-size: 12px; color: var(--sub); flex-wrap: wrap; }\n.tool { display: flex; gap: 8px; padding: 8px 14px; background: var(--card); border-bottom: 1px solid var(--line); }\n.pill { font-size: 12.5px; padding: 4px 10px; border-radius: 14px; background: #f1f2f4; color: var(--text2); }\n.pill.on { background: var(--blue-soft); color: var(--blue); font-weight: 600; }\n.floor { background: var(--card); padding: 13px 14px 10px; border-bottom: 1px solid var(--line); }\n.floor.sel { background: #f2f7ff; box-shadow: inset 3px 0 0 var(--blue); }\n.floor.flash { animation: jhlt-flash 1.6s ease-out; }\n@keyframes jhlt-flash { 0% { background: #fff4c2; } 100% { background: var(--card); } }\n.fb { padding-left: 45px; }\n.fc { font-size: 15px; line-height: 1.65; margin-top: 6px; color: var(--text); word-break: break-word; white-space: pre-wrap; }\n.fa { display: flex; justify-content: flex-end; gap: 18px; margin-top: 6px; font-size: 12.5px; color: var(--sub); }\n.fa button { display: inline-flex; align-items: center; gap: 4px; color: var(--sub); font-size: 12.5px; }\n.fa button.on { color: var(--blue); }\n.fa svg.i { width: 16px; height: 16px; }\n.lzl { background: #f5f6f8; border-radius: 6px; padding: 8px 10px; margin-top: 8px; font-size: 13.5px; line-height: 1.6; }\n.lzl .li { padding: 2px 0; cursor: pointer; word-break: break-word; }\n.lzl .li + .li { margin-top: 4px; }\n.lzl b { color: #3b5f99; font-weight: 600; }\n.lzl .more { color: var(--blue); font-size: 13px; margin-top: 6px; cursor: pointer; }\n.loading { display: flex; gap: 8px; align-items: center; justify-content: center; padding: 14px; font-size: 13px; color: var(--blue); background: var(--card); border-bottom: 1px solid var(--line); }\n.spin { width: 14px; height: 14px; border: 2px solid rgba(47,124,246,.25); border-top-color: var(--blue); border-radius: 50%; animation: jhlt-spin .8s linear infinite; }\n@keyframes jhlt-spin { to { transform: rotate(360deg); } }\n.morebtn { display: block; width: calc(100% - 28px); margin: 12px 14px 16px; padding: 9px; border-radius: 18px; background: var(--card); border: 1px solid var(--line); color: var(--blue); font-size: 13.5px; }\n.composer { flex: none; background: var(--card); border-top: 1px solid var(--line); padding: 8px 12px 10px; box-shadow: 0 -4px 12px rgba(0,0,0,.04); }\n.idrow { display: flex; gap: 8px; align-items: center; font-size: 12.5px; color: var(--sub); overflow-x: auto; scrollbar-width: none; }\n.idrow::-webkit-scrollbar { display: none; }\n.idrow > span:first-child { flex: none; white-space: nowrap; }\n.idbtn { display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 14px; border: 1px solid var(--line); color: var(--text2); font-size: 12.5px; white-space: nowrap; flex: none; }\n.idbtn .av { width: 18px; height: 18px; font-size: 10px; }\n.idbtn.on { border-color: var(--blue); background: var(--blue-soft); color: var(--blue); font-weight: 600; }\n.target { display: flex; align-items: center; gap: 6px; margin-top: 8px; padding: 6px 10px; background: var(--blue-soft); color: var(--blue); border-radius: 6px; font-size: 12.5px; }\n.target .x { margin-left: auto; font-size: 15px; line-height: 1; color: var(--blue); }\n.inrow { display: flex; gap: 8px; margin-top: 8px; align-items: flex-end; }\n.inrow textarea { flex: 1; min-height: 38px; max-height: 110px; border-radius: 19px; background: #f1f2f4; border: none; outline: none; padding: 9px 14px; font-size: 14px; line-height: 20px; resize: none; }\n.send { height: 38px; padding: 0 16px; border-radius: 19px; background: var(--blue); color: #fff; font-size: 14px; font-weight: 600; flex: none; }\n.send:disabled { opacity: .45; }\n\n/* 我的 */\n.prof { background: linear-gradient(170deg, #e6f0ff 0%, #fff 75%); padding: 18px 16px 14px; }\n.prow { display: flex; gap: 14px; align-items: center; }\n.prof .av { width: 64px; height: 64px; font-size: 26px; border: 3px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,.08); }\n.pn { font-size: 20px; font-weight: 700; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }\n.ps { font-size: 13px; color: var(--sub); margin-top: 5px; word-break: break-word; }\n.swap { margin-left: auto; align-self: flex-start; display: inline-flex; gap: 4px; align-items: center; font-size: 12px; padding: 4px 9px; border-radius: 14px; background: #fff; border: 1px solid var(--line); color: var(--text2); flex: none; }\n.swap svg.i { width: 14px; height: 14px; }\n.repu { display: flex; gap: 6px; margin-top: 12px; flex-wrap: wrap; }\n.repu .chip { font-size: 11.5px; padding: 4px 7px; }\n.stats { display: flex; margin-top: 14px; }\n.stats div { flex: 1; text-align: center; }\n.stats b { display: block; font-size: 18px; }\n.stats span { font-size: 12px; color: var(--sub); }\n.ubtns { display: flex; gap: 10px; margin-top: 14px; }\n.ubtns button { flex: 1; height: 36px; border-radius: 18px; font-size: 14px; font-weight: 600; background: var(--blue); color: #fff; }\n.ubtns button.ghost { background: #fff; color: var(--text2); border: 1px solid var(--line); font-weight: 500; }\n.group { background: var(--card); margin-top: 8px; }\n.grp-t { font-size: 12.5px; color: var(--sub); padding: 14px 16px 6px; }\n.row { display: flex; align-items: center; gap: 12px; padding: 0 16px; min-height: 50px; font-size: 15px; cursor: pointer; }\n.row + .row { border-top: 1px solid var(--line); }\n.row .ic { width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #fff; flex: none; }\n.row .ic svg.i { width: 17px; height: 17px; stroke-width: 2; }\n.row .rt { margin-left: auto; display: flex; align-items: center; gap: 6px; color: #c2c6cc; font-size: 13px; }\n.row .rt .n { color: var(--sub); }\n.row .rt svg.i { width: 16px; height: 16px; }\n.nrow { padding: 12px 16px; background: var(--card); border-bottom: 1px solid var(--line); cursor: pointer; display: flex; gap: 10px; }\n.nrow.unread { background: #f5f9ff; }\n.nrow .nt { font-size: 14px; line-height: 1.55; word-break: break-word; }\n.nrow .ns { font-size: 12px; color: var(--sub); margin-top: 3px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.urow { display: flex; align-items: center; gap: 10px; padding: 10px 16px; background: var(--card); border-bottom: 1px solid var(--line); cursor: pointer; }\n.urow .mini { margin-left: auto; font-size: 12.5px; color: var(--blue); padding: 4px 10px; border: 1px solid var(--blue); border-radius: 14px; }\n\n/* 表单 */\n.form { background: var(--card); margin-top: 8px; padding: 4px 16px; }\n.fi { padding: 10px 0; border-bottom: 1px solid var(--line); }\n.fi:last-child { border-bottom: none; }\n.fi label, .fi .lab { display: block; font-size: 12.5px; color: var(--sub); margin-bottom: 6px; }\n.fi input[type=text], .fi input[type=password], .fi input[type=number], .fi textarea, .fi select {\n  width: 100%; border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; font-size: 14px; background: #fafbfc; outline: none; }\n.fi textarea { resize: vertical; min-height: 64px; line-height: 1.6; }\n.fi input:focus, .fi textarea:focus, .fi select:focus { border-color: var(--blue); background: #fff; }\n.fi .hint { font-size: 11.5px; color: #a4a9b1; margin-top: 5px; line-height: 1.5; }\n.sw { display: flex; align-items: center; justify-content: space-between; font-size: 14.5px; }\n.tog { width: 44px; height: 26px; border-radius: 13px; background: #d5d8dd; position: relative; flex: none; transition: background .2s; }\n.tog::after { content: \"\"; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.2); transition: left .2s; }\n.tog.on { background: var(--blue); }\n.tog.on::after { left: 21px; }\n.chips { display: flex; flex-wrap: wrap; gap: 8px; }\n.chips button { font-size: 13px; padding: 5px 11px; border-radius: 15px; background: #f1f2f4; color: var(--text2); }\n.chips button.on { background: var(--blue); color: #fff; font-weight: 600; }\n.btnrow { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }\n.btn { font-size: 13px; padding: 6px 12px; border-radius: 15px; background: var(--blue-soft); color: var(--blue); font-weight: 600; }\n.btn.red { background: #fde9e7; color: var(--red); }\n.btn.solid { background: var(--blue); color: #fff; }\n.avedit { display: flex; align-items: center; gap: 12px; }\n.avedit .av { width: 56px; height: 56px; font-size: 22px; }\n\n/* 发帖 */\n.ed { background: var(--card); flex: 1; display: flex; flex-direction: column; overflow-y: auto; }\n.ed .blk { padding: 12px 16px; border-bottom: 1px solid var(--line); }\n.ed .lab { font-size: 12.5px; color: var(--sub); margin-bottom: 8px; }\n.ed .title-in { width: 100%; border: none; outline: none; font-size: 18px; font-weight: 700; line-height: 1.45; resize: none; background: transparent; }\n.cnt { text-align: right; font-size: 11.5px; color: #b6bac0; margin-top: 4px; }\n.ed .body-in { width: 100%; flex: 1; min-height: 220px; border: none; outline: none; font-size: 15.5px; line-height: 1.75; padding: 14px 16px; resize: none; background: transparent; }\n.hint2 { font-size: 12px; color: var(--sub); padding: 10px 16px 14px; display: flex; gap: 6px; align-items: center; }\n.hint2 svg.i { width: 16px; height: 16px; }\n.pub { background: var(--blue); color: #fff; font-size: 14px; font-weight: 600; padding: 6px 14px; border-radius: 16px; }\n.pub:disabled { opacity: .45; }\n.cancel { font-size: 15px; color: var(--text2); padding: 6px 4px; }\n\n/* 弹层 */\n.toasts { position: fixed; left: 50%; bottom: 120px; transform: translateX(-50%); z-index: 10070; display: flex; flex-direction: column; gap: 8px; align-items: center; pointer-events: none; }\n.toast { background: rgba(30,32,36,.88); color: #fff; font-size: 13px; padding: 8px 14px; border-radius: 18px; max-width: 86vw; text-align: center; line-height: 1.5; }\n.toast.err { background: rgba(200,50,40,.92); }\n.sheet-mask { position: absolute; inset: 0; background: rgba(0,0,0,.35); z-index: 5; display: flex; align-items: flex-end; }\n.sheet { width: 100%; background: var(--card); border-radius: 14px 14px 0 0; padding: 6px 0 10px; }\n.sheet button { display: block; width: 100%; text-align: center; padding: 14px; font-size: 15px; border-bottom: 1px solid var(--line); }\n.sheet button.red { color: var(--red); }\n.sheet button:last-child { border-bottom: none; color: var(--sub); }\n.sheet .st { font-size: 12.5px; color: var(--sub); text-align: center; padding: 8px 16px 10px; border-bottom: 1px solid var(--line); line-height: 1.6; }\n\n/* 换头像 */\n.avprev { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 0 14px; background: linear-gradient(170deg, #e6f0ff 0%, #fff 80%); }\n.avprev .av { border: 3px solid #fff; box-shadow: 0 2px 10px rgba(0,0,0,.1); }\n.avgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(44px, 1fr)); gap: 8px; }\n.avcell { width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 25px; line-height: 1;\n  font-family: \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Noto Color Emoji\", sans-serif; justify-self: center; }\n.avcell:active { transform: scale(.92); }\n.avcell.big { width: 60px; height: 60px; padding: 3px; box-shadow: inset 0 0 0 1px rgba(150,140,230,.25); }\n.avgrid.bfg { grid-template-columns: repeat(3, 72px); }\n.swatches { display: flex; flex-wrap: wrap; gap: 8px; }\n.swatches .sw { width: 28px; height: 28px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); }\n.swatches .sw.on { box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--blue); }\n\n/* 删除 */\n.lzl .del { color: #a4a9b1; font-size: 12px; margin-left: 8px; cursor: pointer; white-space: nowrap; }\n.lzl .del:active, .fa .delbtn:active { color: var(--red); }\n.fa .delbtn { color: #a4a9b1; margin-right: auto; }\n\n.ib.spinning svg.i { animation: jhlt-spin 1s linear infinite; color: var(--blue); }\n\n/* 设置分类 + 话题池 */\n.row.tall { min-height: 62px; padding-top: 8px; padding-bottom: 8px; }\n.rdesc { font-size: 12px; color: var(--sub); margin-top: 2px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.rtxt { max-width: 110px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 12px; }\n.addrow { display: flex; gap: 8px; }\n.addrow input { flex: 1; min-width: 0; }\n.addrow .btn { flex: none; }\n.trow { display: flex; align-items: flex-start; gap: 10px; padding: 11px 14px; border-bottom: 1px solid var(--line); background: var(--card); }\n.trow .tt { flex: 1; min-width: 0; font-size: 13.5px; line-height: 1.55; word-break: break-word; cursor: pointer; }\n.trow.off .tt { color: #b0b4ba; }\n.trow .tog.sm { width: 36px; height: 22px; border-radius: 11px; margin-top: 1px; }\n.trow .tog.sm::after { width: 16px; height: 16px; }\n.trow .tog.sm.on::after { left: 17px; }\n.tdel { flex: none; width: 24px; height: 24px; border-radius: 12px; color: #b0b4ba; font-size: 18px; line-height: 22px; }\n.tdel:active { background: #fde9e7; color: var(--red); }\n.tedit { width: 100%; border: 1px solid var(--blue); border-radius: 8px; padding: 6px 8px; font-size: 13.5px; line-height: 1.5; resize: vertical; outline: none; }\n\n/* 滑杆 */\n.fi input[type=range] { width: 100%; margin: 6px 0 2px; accent-color: var(--blue); height: 26px; }\n.fi .rv { color: var(--blue); font-size: 13px; font-variant-numeric: tabular-nums; }\n.fabpv { position: relative; background: #2b2d31; border-radius: 10px; padding: 12px 14px; overflow: hidden; }\n.fabpv .pvtxt { color: #dcdcdc; font-size: 14px; line-height: 1.75; }\n.pvball { position: absolute; right: 18px; top: 50%; transform: translateY(-50%); border-radius: 50%; background: rgba(255,255,255,.95); color: #3a3f47;\n  display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 14px rgba(0,0,0,.35); }\n\n/* 官方 + 热搜 */\n.pins .pgt { font-size: 12px; color: var(--sub); padding: 9px 0 2px; letter-spacing: 1px; }\n.pins .pgt.sep { border-top: 6px solid var(--bg, #f2f3f5); margin: 4px -14px 0; padding-left: 14px; }\n.pin.hs { gap: 10px; }\n.pin .rk { flex: none; width: 18px; text-align: center; font-weight: 800; font-size: 15px; font-style: italic; color: #a3a8b0; }\n.pin .rk.r1 { color: #f04a3e; } .pin .rk.r2 { color: #ff7a1a; } .pin .rk.r3 { color: #f5a623; }\n.pin.hs .tt { flex: 1; min-width: 0; }\n.pin .hl { flex: none; font-size: 11px; font-weight: 700; color: #fff; border-radius: 4px; padding: 1px 4px; line-height: 1.4; }\n.pin .hl.bao { background: #f04a3e; } .pin .hl.xin { background: #ff7a1a; } .pin .hl.re { background: #f5a623; }\n.pin .hv { flex: none; font-size: 12px; color: var(--sub); font-variant-numeric: tabular-nums; }\n/* 标签筛选 */\n.tagbar { display: flex; gap: 6px; overflow-x: auto; padding: 0 14px 8px; scrollbar-width: none; }\n.tagbar::-webkit-scrollbar { display: none; }\n.tagbar button { flex: none; padding: 4px 11px; border-radius: 14px; background: var(--card); color: var(--sub); font-size: 12.5px; border: 1px solid var(--line); }\n.tagbar button.on { background: var(--blue); border-color: var(--blue); color: #fff; }\n/* 搜索 */\n.sbox { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px; background: #f2f3f5; border-radius: 17px; padding: 0 6px 0 11px; height: 34px; margin: 0 4px; }\n.sbox svg.i { width: 16px; height: 16px; color: var(--sub); flex: none; }\n.sbox .sin { flex: 1; min-width: 0; border: none; background: none; outline: none; font-size: 14px; height: 100%; -webkit-appearance: none; appearance: none; }\n.sbox .sin::-webkit-search-cancel-button { display: none; }\n.sbox .sclr { flex: none; width: 22px; height: 22px; border-radius: 11px; display: flex; align-items: center; justify-content: center; }\n.sbox .sclr svg.i { width: 14px; height: 14px; }\nmark { background: #fff1a8; color: inherit; border-radius: 2px; padding: 0 1px; }\n.card .hit { margin-top: 8px; padding: 7px 10px; background: #f6f7f9; border-radius: 8px; font-size: 13px; color: #4a4f57; line-height: 1.55; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }\n.card .hit .hw { color: var(--blue); margin-right: 6px; }\n/* 帖内跳转 */\n.pwrap { flex: 1; min-height: 0; position: relative; display: flex; flex-direction: column; }\n.pwrap > .scroll { flex: 1; }\n.jump { position: absolute; right: 12px; bottom: 14px; display: flex; flex-direction: column; gap: 8px; pointer-events: none; }\n.jb { pointer-events: auto; width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,.96); color: #4a4f57; display: flex; align-items: center; justify-content: center;\n  box-shadow: 0 2px 10px rgba(0,0,0,.18); transition: opacity .2s ease, transform .2s ease; }\n.jb svg.i { width: 20px; height: 20px; }\n.jb.hide { opacity: 0; transform: scale(.8); pointer-events: none; }\n\n/* 新帖 */\n.chip.new { background: var(--orange); color: #fff; font-weight: 700; }\n/* 搜索里的标签 */\n.stags { background: var(--card); padding: 0 14px; }\n.stags:empty { display: none; }\n.stags .stl { font-size: 12px; color: var(--sub); padding: 10px 0 8px; letter-spacing: 1px; }\n.stags .stw { display: flex; flex-wrap: wrap; gap: 8px; padding-bottom: 12px; }\n.stags button { padding: 5px 12px; border-radius: 15px; background: #f2f3f5; color: var(--text2); font-size: 13px; display: inline-flex; align-items: center; gap: 5px; }\n.stags button .n { font-size: 11px; color: var(--sub); }\n.stags button.on { background: var(--blue); color: #fff; }\n.stags button.on .n { color: rgba(255,255,255,.8); }\n\n/* ---------- 桌面 ---------- */\n.pfoot { height: 18px; }\n.hpill { position: absolute; left: 50%; top: 0; transform: translateX(-50%); width: 140px; height: 18px; display: flex; align-items: center; justify-content: center; }\n.hpill::before { content: \"\"; width: 96px; height: 5px; border-radius: 3px; background: #c9cdd3; }\n.hpill:active::before { background: #9aa0a8; }\n.view.home { color: #fff; }\n.view.home .hbar { flex: none; display: flex; align-items: center; justify-content: space-between; padding: 6px 10px 0 18px; height: 40px; }\n.view.home .hclock { font-size: 14px; font-weight: 600; text-shadow: 0 1px 3px rgba(0,0,0,.25); }\n.view.home .hbar .ib { color: #fff; filter: drop-shadow(0 1px 2px rgba(0,0,0,.3)); }\n.view.home .scroll { background: transparent; }\n.hwidget { margin: 8px 18px 18px; padding: 16px 18px; border-radius: 20px; background: rgba(255,255,255,.22); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);\n  box-shadow: 0 4px 18px rgba(0,0,0,.08); text-shadow: 0 1px 3px rgba(0,0,0,.2); }\n.hwidget .ht { font-size: 44px; font-weight: 300; line-height: 1.1; letter-spacing: 1px; font-variant-numeric: tabular-nums; }\n.hwidget .hd { font-size: 13.5px; margin-top: 4px; opacity: .95; }\n.hgrid { display: grid; grid-template-columns: repeat(4, 1fr); row-gap: 18px; padding: 4px 10px 24px; }\n.happ { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 0; -webkit-tap-highlight-color: transparent; }\n.hic { position: relative; width: 54px; height: 54px; border-radius: 15px; color: #fff; display: flex; align-items: center; justify-content: center;\n  box-shadow: 0 3px 10px rgba(0,0,0,.18); }\n.hic svg.i { width: 28px; height: 28px; stroke-width: 1.8; }\n.happ:active .hic { transform: scale(.92); filter: brightness(.92); }\n.hic .badge { position: absolute; top: -5px; right: -6px; border: 2px solid #fff; }\n.hic .wip { position: absolute; right: -2px; bottom: -2px; width: 12px; height: 12px; border-radius: 50%; background: #ffd166; border: 2px solid #fff; }\n.happ .hn { font-size: 12px; color: #fff; text-shadow: 0 1px 3px rgba(0,0,0,.45); max-width: 70px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.hic.sm { width: 30px; height: 30px; border-radius: 8px; box-shadow: none; flex: none; }\n.hic.sm svg.i { width: 17px; height: 17px; }\n.hic.big { width: 76px; height: 76px; border-radius: 20px; }\n.hic.big svg.i { width: 40px; height: 40px; }\n/* 施工中 */\n.stub { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 48px 28px 30px; }\n.stub .st-t { font-size: 18px; font-weight: 700; margin-top: 18px; }\n.stub .st-s { font-size: 13px; color: var(--sub); margin-top: 6px; }\n.stub .st-l { margin-top: 22px; width: 100%; background: var(--card); border-radius: 14px; padding: 6px 16px; text-align: left; }\n.stub .st-i { padding: 11px 0; border-bottom: 1px solid var(--line); font-size: 14px; color: var(--text2); }\n.stub .st-i:last-child { border-bottom: none; }\n.stub .st-i::before { content: \"·\"; color: var(--blue); font-weight: 900; margin-right: 8px; }\n/* 桌面设置 */\n.walls { display: flex; flex-wrap: wrap; gap: 10px; }\n.wsw { width: 46px; height: 72px; border-radius: 10px; border: 2px solid transparent; box-shadow: 0 0 0 1px var(--line); display: flex; align-items: center; justify-content: center; color: var(--sub); background: #f2f3f5; }\n.wsw.on { border-color: var(--blue); }\n.wsw svg.i { width: 20px; height: 20px; }\n.arow { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-bottom: 1px solid var(--line); background: var(--card); }\n.arow .an { flex: 1; min-width: 0; font-size: 14.5px; }\n.arow .chip { flex: none; }\n.view.home.light { color: #1f2329; }\n.view.home.light .hclock, .view.home.light .happ .hn { color: #2a2f36; text-shadow: 0 1px 2px rgba(255,255,255,.7); }\n.view.home.light .hbar .ib { color: #2a2f36; filter: none; }\n.view.home.light .hwidget { background: rgba(255,255,255,.5); text-shadow: none; color: #1f2329; }\n\n/* ---------- 桌面 v2：dock、主题 ---------- */\n.view.home .scroll { flex: 1; }\n.hwidget { display: flex; align-items: center; position: relative; }\n.hwidget .hwl { flex: 1; min-width: 0; }\n.hwidget .colon { display: inline-block; margin: 0 1px; }\n.hwx { display: inline-flex; align-items: center; gap: 5px; margin-top: 6px; font-size: 12.5px; opacity: .95; }\n.hwx img { width: 22px; height: 22px; }\n.hwx svg.i { width: 16px; height: 16px; }\n.hstk { width: 100px; height: 100px; flex: none; margin: -6px -4px -6px 6px; transform: rotate(-5deg); filter: drop-shadow(0 2px 4px rgba(60,80,120,.18)); }\n.hdock { flex: none; display: flex; justify-content: space-around; align-items: center; margin: 6px 12px 10px; padding: 10px 6px; border-radius: 26px;\n  background: rgba(255,255,255,.28); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,.35); }\n.hdock .happ { flex: 1; }\n.hic.img { background-color: transparent; background-position: center; background-size: contain; background-repeat: no-repeat; box-shadow: none; border-radius: 0; filter: drop-shadow(0 2px 3px rgba(40,50,70,.18)); }\n.hic.mid { width: 40px; height: 40px; border-radius: 11px; flex: none; cursor: pointer; }\n.hic.mid svg.i { width: 22px; height: 22px; }\n.arow .nin { flex: 1; min-width: 0; border: 1px solid var(--line); background: #f6f7f9; border-radius: 9px; padding: 7px 10px; font-size: 14px; outline: none; }\n.arow .nin:focus { border-color: var(--blue); background: #fff; }\n.arow .btn { flex: none; }\n.wsw.th { position: relative; overflow: hidden; }\n.wsw.th span { position: absolute; left: 0; right: 0; bottom: 0; font-size: 11px; color: #fff; background: rgba(0,0,0,.35); padding: 2px 0; text-align: center; }\n/* 悬浮球换成贴纸 */\n.fab-phone.stk { background: transparent center/contain no-repeat; box-shadow: none; border-radius: 0; filter: drop-shadow(0 3px 5px rgba(0,0,0,.28)); }\n.fab-phone.stk > span > svg.i { display: none; }\n.fab-phone.stk.busy { animation: jhlt-breathe-stk 1.8s ease-in-out infinite; }\n@keyframes jhlt-breathe-stk {\n  0%, 100% { filter: drop-shadow(0 0 2px rgba(47,124,246,.5)) drop-shadow(0 3px 5px rgba(0,0,0,.25)); }\n  50% { filter: drop-shadow(0 0 12px rgba(47,124,246,.95)) drop-shadow(0 3px 5px rgba(0,0,0,.25)); }\n}\n\n/* ---------- 图片主题（兔兔、修真和导入的主题共用，颜色走变量） ---------- */\n.view.home.th-img .hbar .hclock, .view.home.th-img .hbar .ib { color: var(--ink, #2d3a63) !important; text-shadow: none !important; filter: none !important; }\n.view.home.th-img .hwidget { margin: 10px 16px 20px; padding: 18px 16px 18px 22px; border-radius: 26px; border: 4px solid #fff; color: var(--ink, #2d3a63); text-shadow: none;\n  background: repeating-linear-gradient(90deg, var(--wa, #c3d7f2) 0 9px, var(--wb, #cddff6) 9px 18px); box-shadow: 0 4px 12px rgba(80,100,140,.16); -webkit-backdrop-filter: none; backdrop-filter: none; }\n.view.home.th-img .hwidget::after { content: \"\"; position: absolute; inset: 5px; border: 2px dashed rgba(255,255,255,.95); border-radius: 20px; pointer-events: none; }\n.view.home.th-img .hwidget .tape { position: absolute; top: -12px; right: 74px; width: 74px; height: 22px; transform: rotate(7deg); z-index: 2;\n  background: repeating-linear-gradient(45deg, var(--tape1, rgba(238,120,118,.8)) 0 6px, var(--tape2, rgba(255,255,255,.85)) 6px 12px); box-shadow: 0 1px 2px rgba(0,0,0,.08); }\n.view.home.th-img .hwidget .ht { font-size: 46px; font-weight: 800; letter-spacing: 0; color: var(--ink, #2d3a63); line-height: 1.05; }\n.view.home.th-img .hwidget .colon { color: var(--accent, #e0483d); }\n.view.home.th-img .hwidget .hd { font-size: 14px; font-weight: 700; color: var(--ink2, #3a4a78); margin-top: 6px; }\n.view.home.th-img .hwx { color: var(--ink2, #3a4a78); font-weight: 700; }\n.view.home.th-img .happ .hn { color: var(--lab, #2d3a63) !important; font-weight: 700; font-size: 12.5px; text-shadow: 0 1px 0 rgba(255,255,255,.8) !important; }\n.view.home.th-img .hic.img { width: 62px; height: 62px; }\n.view.home.th-img .hgrid { row-gap: 16px; }\n.view.home.th-img .hic .wip { width: 13px; height: 13px; right: -3px; bottom: 2px; background: #ffcf4d; border: 2.5px solid #fff; box-shadow: 0 1px 2px rgba(0,0,0,.15); }\n.view.home.th-img .hdock { background: var(--dock, rgba(255,255,255,.3)); -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); border-color: var(--dockbd, rgba(255,255,255,.75)); box-shadow: 0 3px 10px rgba(80,100,140,.10); }\n/* 主题页 */\n.trow2 { display: flex; gap: 12px; padding: 12px 14px; border-bottom: 1px solid var(--line); background: var(--card); }\n.tpv { flex: none; width: 58px; height: 96px; border-radius: 10px; box-shadow: 0 0 0 1px var(--line); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; }\n.tpv i { width: 22px; height: 22px; background: center/contain no-repeat; display: block; }\n.tpv i.flat { border-radius: 6px; width: 18px; height: 18px; }\n.tinfo { flex: 1; min-width: 0; }\n.tname { display: flex; align-items: center; gap: 6px; font-size: 15px; font-weight: 700; margin-bottom: 4px; }\n.chips.sm button { padding: 4px 10px; font-size: 12.5px; }\n.trow2 .btnrow { margin-top: 8px; }\n\n/* ---------- 微信 / 玉简 ---------- */\n.view.wx { --wxbg: #ededed; }\n.view.wx .scroll { background: var(--wxbg); }\n.tabbar.wx .tab { position: relative; }\n.tabbar.wx .tico { position: relative; display: flex; align-items: center; justify-content: center; }\n.tabbar.wx .tico img { width: 28px; height: 28px; object-fit: contain; display: block; }\n.tabbar.wx .tico .badge { position: absolute; top: -5px; right: -13px; }\n.tabbar.wx .tab.on { color: #1aad19; }\n.wxav { flex: none; border-radius: 9px; background: #dfe2e6 center/cover no-repeat; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; }\n.wxlist { background: var(--card); }\n.wxrow { display: flex; align-items: center; gap: 12px; padding: 11px 14px; background: var(--card); border-bottom: 1px solid var(--line); cursor: pointer; }\n.wxrow:active { background: #f2f3f5; }\n.wxrow.sm { padding: 9px 14px; }\n.wxrow .chip { flex: none; }\n.wxavw { position: relative; flex: none; }\n.wxavw .badge { position: absolute; top: -6px; right: -7px; border: 2px solid #fff; }\n.wxmid { flex: 1; min-width: 0; }\n.wxn { font-size: 15.5px; color: var(--text); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.wxp { font-size: 13px; color: #9a9ea5; margin-top: 3px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.wxp.typing { color: #1aad19; }\n.wxt { flex: none; align-self: flex-start; font-size: 11.5px; color: #b0b4ba; margin-top: 3px; }\n.wxchat { padding: 6px 12px 14px; }\n.wxtime { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 12px; color: #a5a9af; margin: 14px 0 8px; }\n.wxtime i { display: none; }\n.wxm { display: flex; align-items: flex-start; gap: 9px; margin: 10px 0; }\n.wxm.me { justify-content: flex-end; }\n.wxb { position: relative; max-width: 72%; padding: 9px 12px; border-radius: 8px; background: #fff; font-size: 15px; line-height: 1.55; color: #1f2329; word-break: break-word; white-space: pre-wrap; cursor: pointer; box-shadow: 0 1px 1px rgba(0,0,0,.03); }\n.wxb::before { content: \"\"; position: absolute; top: 13px; left: -5px; width: 10px; height: 10px; background: inherit; transform: rotate(45deg); border-radius: 2px; }\n.wxb.me::before { left: auto; right: -5px; }\n.wxb.dots { display: inline-flex; gap: 4px; align-items: center; padding: 13px 14px; }\n.wxb.dots i { width: 6px; height: 6px; border-radius: 50%; background: #b8bcc2; animation: wxdot 1.2s infinite ease-in-out; }\n.wxb.dots i:nth-child(2) { animation-delay: .15s; } .wxb.dots i:nth-child(3) { animation-delay: .3s; }\n@keyframes wxdot { 0%, 80%, 100% { opacity: .35; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }\n.topbar .c .wxtyping { font-size: 11px; color: #1aad19; font-weight: 400; margin-top: 1px; }\n.wxcomp { flex: none; display: flex; align-items: flex-end; gap: 8px; padding: 8px 10px 10px; background: #f7f7f7; border-top: 1px solid #e3e4e6; }\n.wxinw { flex: 1; min-width: 0; display: flex; align-items: flex-end; background: #fff; border-radius: 7px; }\n.wxin { flex: 1; min-width: 0; border: none; background: transparent; border-radius: 7px; padding: 8px 10px; font-size: 15px; line-height: 1.45; resize: none; outline: none; max-height: 110px; font-family: inherit; }\n.wxsend { flex: none; width: 38px; height: 38px; border-radius: 50%; background: #07c160; color: #fff; display: flex; align-items: center; justify-content: center;\n  box-shadow: 0 2px 6px rgba(7,193,96,.35); transition: background .15s ease, color .15s ease, box-shadow .15s ease; }\n.wxsend svg.i { width: 20px; height: 20px; stroke-width: 2; margin-left: -2px; margin-top: 1px; }\n.wxsend:active { transform: scale(.92); }\n.wxme { display: flex; gap: 14px; align-items: flex-start; padding: 18px 16px; background: var(--card); }\n.wxmef { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }\n.wxmef label { font-size: 12px; color: var(--sub); }\n.wxmef input { border: 1px solid var(--line); background: #f6f7f9; border-radius: 8px; padding: 7px 10px; font-size: 14px; outline: none; }\n.wxprof { display: flex; gap: 14px; align-items: center; padding: 20px 16px; background: var(--card); }\n.wxprof .pn { font-size: 18px; font-weight: 700; }\n.wxprof .ps { font-size: 13px; color: var(--sub); margin-top: 3px; }\n.wxpersona { background: var(--card); padding: 12px 16px; font-size: 14px; line-height: 1.7; color: var(--text2); white-space: pre-wrap; }\n.btncol { display: flex; flex-direction: column; gap: 10px; padding: 18px 16px; }\n.btn.big { width: 100%; padding: 11px 0; font-size: 15px; border-radius: 10px; justify-content: center; }\n.btn.solid.big { background: #07c160; }\n.btn.spinning { opacity: .7; }\n.chip.add { background: var(--blue-soft); color: var(--blue); font-weight: 600; }\n.wxsend.gen { background: #fff; color: #07a35a; box-shadow: 0 1px 4px rgba(0,0,0,.12), inset 0 0 0 1px #e3e4e6; }\n.wxsend.gen:disabled { color: #c3c6cb; box-shadow: inset 0 0 0 1px #e3e4e6; }\n.wxmecard { background: var(--card); }\n.wxmetop { display: flex; align-items: center; gap: 16px; padding: 22px 18px 16px; }\n.wxmeav { position: relative; cursor: pointer; flex: none; }\n.wxmeav .cam { position: absolute; right: -4px; bottom: -4px; width: 22px; height: 22px; border-radius: 50%; background: #fff; color: #5f6670; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 4px rgba(0,0,0,.2); }\n.wxmeav .cam svg.i { width: 13px; height: 13px; }\n.wxmeinfo { min-width: 0; }\n.wxmenick { font-size: 20px; font-weight: 700; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.wxmesign { font-size: 13px; color: var(--sub); margin-top: 4px; }\n.form.flat { margin-top: 0; border-top: 1px solid var(--line); }\n.wxprof .ps.sign { color: var(--text2); }\n.wxpersona.mine { padding: 10px 12px; border-radius: 10px; background: #f6f7f9; font-size: 13.5px; }\n\n/* ---- 我 / 资料 卡片（所有主题通用） ---- */\n.wxtitle .tt { display: inline-flex; align-items: center; justify-content: center; gap: 5px; max-width: 100%; }\n.wxtitle .tt span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.ttl-stk { width: 24px; height: 24px; object-fit: contain; flex: none; }\n.wxmecard2 { display: flex; align-items: center; gap: 16px; padding: 22px 18px; background: var(--card); cursor: pointer; position: relative; }\n.wxmecard2.edit { cursor: default; }\n.wxmecard2 .wxmeinfo { flex: 1; min-width: 0; }\n.wxmecard2 .rt { color: #c2c6cc; } .wxmecard2 .rt svg.i { width: 16px; height: 16px; }\n.wxme-stk { width: 56px; height: 56px; object-fit: contain; flex: none; margin-right: -4px; }\n.wxmesign { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.row .ic.img { background: center/contain no-repeat; width: 32px; height: 32px; border-radius: 0; }\n.wxprofcard { background: var(--card); padding-bottom: 10px; }\n.wxprof .pinfo { flex: 1; min-width: 0; }\n.prof-stk { width: 58px; height: 58px; object-fit: contain; flex: none; align-self: flex-start; }\n.psrc { padding: 0 16px; font-size: 12px; color: var(--sub); }\n.pdiv { margin: 12px 16px 10px; border-top: 1px solid var(--line); }\n.phd { padding: 0 16px 2px; font-size: 14px; } .phd span { font-size: 12px; color: var(--sub); }\n.btn-stk { width: 22px; height: 22px; object-fit: contain; margin-right: 6px; vertical-align: -5px; }\n.in-stk { width: 26px; height: 26px; object-fit: contain; flex: none; margin: 0 0 5px 6px; }\n\n/* ---- 微信皮肤：主题里带 wx 的时候 ---- */\n.view.wx.skin { --text: var(--w-ink); --text2: var(--w-ink); --sub: var(--w-sub); --line: var(--w-cardbd); --card: var(--w-card); color: var(--w-ink); }\n.view.wx.skin.serif, .view.wx.skin.serif input, .view.wx.skin.serif textarea, .view.wx.skin.serif button { font-family: \"Songti SC\", \"STSong\", \"Noto Serif SC\", \"Source Han Serif SC\", \"Noto Serif CJK SC\", serif; }\n.view.wx.skin.pat-gingham > .topbar, .view.wx.skin.pat-gingham > .wxcomp, .view.wx.skin.pat-gingham .tabbar.wx {\n  background-color: var(--w-bar2);\n  background-image: linear-gradient(90deg, color-mix(in srgb, var(--w-bar1) 62%, transparent) 50%, transparent 50%), linear-gradient(0deg, color-mix(in srgb, var(--w-bar1) 62%, transparent) 50%, transparent 50%);\n  background-size: 16px 16px; }\n.view.wx.skin.pat-dots > .topbar, .view.wx.skin.pat-dots > .wxcomp, .view.wx.skin.pat-dots .tabbar.wx {\n  background-color: var(--w-bar1);\n  background-image: radial-gradient(circle, var(--w-bar2) 1.7px, transparent 2.2px), radial-gradient(circle, color-mix(in srgb, var(--w-bar2) 70%, transparent) 1.2px, transparent 1.7px);\n  background-size: 14px 14px, 14px 14px; background-position: 0 0, 7px 7px; }\n.view.wx.skin > .topbar { height: 54px; border-bottom: 2px dashed var(--w-line); color: var(--w-ink); }\n.view.wx.skin > .topbar .c { font-size: 17px; font-weight: 700; }\n.view.wx.skin > .topbar .ib, .view.wx.skin > .topbar .r, .view.wx.skin > .topbar .cancel { color: var(--w-ink); }\n.view.wx.skin > .scroll { background: var(--w-bg) var(--w-wall, none) center bottom / 100% auto no-repeat; }\n.view.wx.skin .tabbar.wx { height: 64px; border-top: 2px dashed var(--w-line); }\n.view.wx.skin .tabbar.wx .tab { color: var(--w-sub); gap: 1px; }\n.view.wx.skin .tabbar.wx .tab.on { color: var(--w-ink); font-weight: 800; }\n.view.wx.skin .tabbar.wx .tico { padding: 2px 13px; border-radius: 16px; transition: background .15s; }\n.view.wx.skin .tabbar.wx .tab.on .tico { background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.1); }\n.view.wx.skin .tabbar.wx .tico img { width: 32px; height: 32px; }\n.view.wx.skin .tabbar.wx .tico .badge { right: 0; top: -4px; }\n.view.wx.skin .wxlist, .view.wx.skin .group, .view.wx.skin .form, .view.wx.skin .wxmecard2, .view.wx.skin .wxprofcard {\n  margin: 10px 12px; border-radius: 18px; background: var(--w-card); border: 1.5px solid var(--w-cardbd); overflow: hidden; box-shadow: 0 2px 10px rgba(60,60,40,.05); }\n.view.wx.skin .wxmecard2 { margin-top: 14px; padding: 20px 16px; }\n.view.wx.skin .wxrow { background: transparent; border-bottom: 1.5px dashed var(--w-cardbd); }\n.view.wx.skin .wxrow:last-child { border-bottom: none; }\n.view.wx.skin .wxrow:active { background: color-mix(in srgb, var(--w-bubble) 40%, transparent); }\n.view.wx.skin .row + .row { border-top: 1.5px dashed var(--w-cardbd); }\n.view.wx.skin .fi { border-bottom: 1.5px dashed var(--w-cardbd); }\n.view.wx.skin .fi:last-child { border-bottom: none; }\n.view.wx.skin .wxn { color: var(--w-ink); font-weight: 700; }\n.view.wx.skin .wxp, .view.wx.skin .wxt { color: var(--w-sub); }\n.view.wx.skin .wxp.typing, .view.wx.skin .wxtyping { color: var(--w-accent); }\n.view.wx.skin .grp-t { color: var(--w-sub); padding: 12px 22px 0; }\n.view.wx.skin .empty { color: var(--w-sub); }\n.view.wx.skin .wxav { border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.1); border-radius: 12px; }\n.view.wx.skin .wxav.pastel { border: 1.5px dashed; box-shadow: none; font-weight: 800; }\n.view.wx.skin.round .wxav { border-radius: 50%; }\n.view.wx.skin.round .wxav.pastel { border-style: solid; }\n.view.wx.skin .wxtime { color: var(--w-sub); margin: 16px 0 8px; }\n.view.wx.skin .wxtime i { display: block; flex: 1; max-width: 64px; border-top: 1.5px dashed var(--w-line); }\n.view.wx.skin .wxtime span::before, .view.wx.skin .wxtime span::after { content: \"◆\"; color: var(--w-line); font-size: 9px; margin: 0 6px; vertical-align: 1px; }\n.view.wx.skin .wxb { background: var(--w-them); border: 1.5px solid var(--w-thembd); border-radius: 4px 16px 16px 16px; color: var(--w-ink); box-shadow: 0 1px 3px rgba(0,0,0,.04); }\n.view.wx.skin .wxb::before { display: none; }\n.view.wx.skin .wxb.me { background: var(--w-bubble); border-color: var(--w-bubblebd); border-radius: 16px 4px 16px 16px; }\n.view.wx.skin > .wxcomp { border-top: 2px dashed var(--w-line); padding: 9px 10px 11px; align-items: center; }\n.view.wx.skin .wxinw { border: 1.5px solid var(--w-cardbd); border-radius: 22px; align-items: center; }\n.view.wx.skin .wxinw .in-stk { margin: 0 0 0 7px; }\n.view.wx.skin .wxin { border-radius: 22px; color: var(--w-ink); }\n.view.wx.skin .wxsend { width: 40px; height: 40px; background: var(--w-accent); color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.18); }\n.view.wx.skin .wxsend.gen { background: #fff; color: var(--w-accent); box-shadow: 0 1px 4px rgba(0,0,0,.12), inset 0 0 0 1.5px var(--w-cardbd); }\n.view.wx.skin .wxsend.gen:disabled { color: var(--w-cardbd); }\n.view.wx.skin .wxprof { background: transparent; padding: 18px 16px 10px; }\n.view.wx.skin .pdiv { border-top: 1.5px dashed var(--w-line); }\n.view.wx.skin .wxpersona { background: transparent; color: var(--w-ink); }\n.view.wx.skin .wxpersona.mine { background: color-mix(in srgb, var(--w-bubble) 45%, #fff); }\n.view.wx.skin .btncol { padding: 6px 12px 18px; }\n.view.wx.skin .btn.big { border-radius: 24px; display: flex; align-items: center; }\n.view.wx.skin .btn.solid.big, .view.wx.skin .wxprimary { background: var(--w-accent); color: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.12); }\n.view.wx.skin .btn { background: color-mix(in srgb, var(--w-bubble) 70%, #fff); color: var(--w-accent); }\n.view.wx.skin .btn.red { background: #fdecea; color: #d0564e; }\n.view.wx.skin .fi input[type=text], .view.wx.skin .fi input[type=number], .view.wx.skin .fi textarea { border-radius: 12px; }\n.view.wx.skin .tog.on { background: var(--w-accent); }\n.view.wx.skin .btn.big.wxsecond { background: #fff; color: var(--w-ink); border: 1.5px solid var(--w-cardbd); }\n.view.wx.skin .btn.big.red.wxdanger { background: #fff; color: #d0564e; border: 1.5px solid #f1bcb8; }\n\n/* ---- 表情 / 加号 ---- */\n.wxcomp { gap: 6px; }\n.wxtool { flex: none; width: 32px; height: 38px; display: flex; align-items: center; justify-content: center; color: #4c5159; }\n.wxtool svg.i { width: 27px; height: 27px; stroke-width: 1.6; }\n.wxtool.on { color: #07c160; }\n.wxtool.plus.on svg.i { transform: rotate(45deg); transition: transform .15s; }\n.wxpanel { display: none; flex: none; background: #f7f7f7; border-top: 1px solid #e3e4e6; }\n.wxpanel.on { display: flex; flex-direction: column; height: 236px; }\n.wxpanel.on.plus { height: auto; }\n.wxpbody { flex: 1; overflow-y: auto; min-height: 0; padding: 10px 10px 6px; overscroll-behavior: contain; }\n.wxstkgrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }\n.wxstkgrid button { aspect-ratio: 1 / 1; border-radius: 12px; background: rgba(255,255,255,.7); padding: 6px; display: flex; align-items: center; justify-content: center; overflow: hidden; }\n.wxstkgrid button:active { transform: scale(.94); }\n.wxstkgrid img { max-width: 100%; max-height: 100%; object-fit: contain; pointer-events: none; }\n.wxkao { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }\n.wxkao button { padding: 9px 2px; border-radius: 10px; background: #fff; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: clip; color: var(--text); }\n.wxkao button:active { transform: scale(.95); }\n.wxpempty { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 34px 24px; text-align: center; font-size: 13px; color: var(--sub); line-height: 1.6; }\n.wxptabs { flex: none; display: flex; gap: 6px; padding: 6px 10px 8px; border-top: 1px solid rgba(0,0,0,.06); }\n.wxptabs button { padding: 5px 13px; border-radius: 14px; font-size: 13px; color: var(--sub); display: inline-flex; align-items: center; gap: 4px; }\n.wxptabs button.on { background: #fff; color: var(--text); font-weight: 700; box-shadow: 0 1px 3px rgba(0,0,0,.08); }\n.wxptabs .mg { margin-left: auto; }\n.wxptabs svg.i { width: 15px; height: 15px; }\n.wxplus { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px 6px; padding: 18px 12px 22px; }\n.wxpt { display: flex; flex-direction: column; align-items: center; gap: 7px; font-size: 12px; color: var(--sub); }\n.wxpt .pic { width: 58px; height: 58px; border-radius: 16px; background: #fff; display: flex; align-items: center; justify-content: center; color: #3d434b; }\n.wxpt .pic svg.i { width: 28px; height: 28px; stroke-width: 1.6; }\n.wxpt:active .pic { transform: scale(.94); }\n.wxstk { cursor: pointer; max-width: 46%; }\n.wxstk img { display: block; max-width: 128px; max-height: 128px; width: auto; height: auto; border-radius: 8px; }\n.stkgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding: 12px 0; }\n.stkcell { position: relative; background: #f6f7f9; border-radius: 12px; padding: 12px 6px 8px; display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; cursor: pointer; }\n.stkcell:active { transform: scale(.97); }\n.stkcell img { width: 70px; height: 70px; object-fit: contain; }\n.view.wx.skin .wxtool { color: var(--w-ink); }\n.view.wx.skin .wxtool.on { color: var(--w-accent); }\n.view.wx.skin > .wxpanel { background: color-mix(in srgb, var(--w-bg) 80%, #fff); border-top: 1.5px dashed var(--w-line); }\n.view.wx.skin .wxstkgrid button, .view.wx.skin .wxkao button, .view.wx.skin .wxpt .pic { background: #fff; border: 1.5px solid var(--w-cardbd); }\n.view.wx.skin .wxkao button { color: var(--w-ink); }\n.view.wx.skin .wxpt .pic { color: var(--w-accent); border-radius: 18px; }\n.view.wx.skin .wxpt { color: var(--w-ink); }\n.view.wx.skin .wxptabs { border-top: 1.5px dashed var(--w-cardbd); }\n.view.wx.skin .wxptabs button.on { color: var(--w-ink); }\n.view.wx.skin .stkcell { background: color-mix(in srgb, var(--w-bubble) 35%, #fff); border: 1.5px dashed var(--w-cardbd); }\n.view.wx.skin .btn.solid { background: var(--w-accent); color: #fff; }\n\n.wxkaot { font-size: 11.5px; color: var(--sub); margin: 8px 2px 5px; font-weight: 600; }\n.wxkaot:first-child { margin-top: 0; }\n.stkcell .nm { font-size: 12.5px; color: var(--text); max-width: 100%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-weight: 600; }\n.stkcell .md { font-size: 10.5px; padding: 1px 7px; border-radius: 8px; background: #fff3d6; color: #9a6b12; }\n.stkcell .md.none { background: transparent; color: #b4b8be; }\n.stkcell .scb { position: absolute; top: 5px; left: 5px; max-width: calc(100% - 10px); font-size: 10px; padding: 1px 6px; border-radius: 7px; background: #e8f0ff; color: #3b6fd4; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.stkcell .scb.s-user { background: #e6f6ec; color: #23864b; }\n.stkcell .scb.s-char { background: #fdeaea; color: #c4463d; }\n.stkcell .scb.s-pick { background: #f1e8fb; color: #7a4bb0; }\n.stkhero { margin: 14px 12px 0; padding: 18px; border-radius: 18px; background: var(--card); display: flex; justify-content: center; }\n.stkhero img { max-width: 150px; max-height: 150px; object-fit: contain; }\n.moodchips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }\n.moodchips .chip { font-size: 12.5px; padding: 5px 11px; border-radius: 14px; background: #f2f3f5; color: var(--text2); cursor: pointer; }\n.moodchips .chip.on { background: var(--blue); color: #fff; font-weight: 600; }\n.scopep { display: flex; flex-direction: column; gap: 8px; }\n.scope-cur { display: flex; align-items: center; gap: 8px; width: 100%; padding: 10px 12px; border-radius: 12px; background: #f6f7f9; border: 1px solid var(--line); text-align: left; }\n.scope-cur .v { font-weight: 700; font-size: 14.5px; color: var(--text); flex: none; }\n.scope-cur .d { flex: 1; min-width: 0; font-size: 12px; color: var(--sub); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.scope-cur svg.i { width: 16px; height: 16px; color: var(--sub); flex: none; }\n.scope-cur.open { border-color: var(--blue); }\n.scope-opts { display: flex; flex-direction: column; border-radius: 12px; overflow: hidden; border: 1px solid var(--line); background: #fff; }\n.scope-opts button { display: flex; align-items: baseline; gap: 8px; padding: 10px 12px; text-align: left; }\n.scope-opts button + button { border-top: 1px solid var(--line); }\n.scope-opts button b { font-size: 14px; color: var(--text); flex: none; min-width: 64px; }\n.scope-opts button span { font-size: 12px; color: var(--sub); }\n.scope-opts button.on { background: var(--blue-soft); }\n.scope-opts button.on b { color: var(--blue); }\n.scope-chars { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border-radius: 12px; background: #faf8ff; border: 1px dashed #d8c9ef; }\n.scope-tip { font-size: 12px; color: #7a4bb0; }\n.chkrow { display: flex; flex-wrap: wrap; gap: 7px; }\n.chk { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px 5px 8px; border-radius: 15px; background: #fff; border: 1px solid #e3dcef; font-size: 13px; color: var(--text); }\n.chk i { width: 14px; height: 14px; border-radius: 4px; border: 1.5px solid #c3b4dc; display: inline-block; position: relative; }\n.chk.on { border-color: #9b74cf; background: #f1e8fb; font-weight: 600; }\n.chk.on i { background: #8f63c9; border-color: #8f63c9; }\n.chk.on i::after { content: \"\"; position: absolute; left: 3.5px; top: 0.5px; width: 4px; height: 8px; border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg); }\n.scope-add { display: flex; gap: 6px; }\n.scope-add input { flex: 1; min-width: 0; border: 1px solid var(--line); background: #fff; border-radius: 10px; padding: 7px 10px; font-size: 13px; outline: none; font-family: inherit; }\n.view.wx.skin .stkhero { border: 1.5px solid var(--w-cardbd); background: var(--w-card); }\n.view.wx.skin .moodchips .chip.on { background: var(--w-accent); }\n.view.wx.skin .scope-cur { background: color-mix(in srgb, var(--w-bubble) 30%, #fff); border: 1.5px solid var(--w-cardbd); }\n.view.wx.skin .scope-cur.open { border-color: var(--w-accent); }\n.view.wx.skin .scope-opts { border: 1.5px solid var(--w-cardbd); }\n.view.wx.skin .scope-opts button + button { border-top: 1.5px dashed var(--w-cardbd); }\n.view.wx.skin .scope-opts button.on { background: color-mix(in srgb, var(--w-bubble) 55%, #fff); }\n.view.wx.skin .scope-opts button.on b { color: var(--w-accent); }\n\n/* ---- 消息操作：🔄 / ✂️ / 编辑 ---- */\n.wxside { flex: none; align-self: center; display: flex; align-items: center; gap: 4px; }\n.wxcut, .wxroll { display: none; width: 28px; height: 28px; border-radius: 50%; align-items: center; justify-content: center; flex: none; }\n.wxcut { background: rgba(0,0,0,.07); color: #5f6670; }\n.wxcut svg.i { width: 15px; height: 15px; stroke-width: 1.8; }\n.wxroll { display: flex; color: #b9bdc4; }\n.wxroll svg.i { width: 17px; height: 17px; stroke-width: 1.9; }\n.wxroll:active, .wxcut:active { transform: scale(.9); }\n.wxm.sel .wxcut { display: flex; animation: wxpop .15s ease-out; }\n.wxm.sel .wxb, .wxm.sel .wxstk { filter: brightness(.95); }\n@keyframes wxpop { from { transform: scale(.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }\n.wxeditw { flex: 1; min-width: 0; max-width: 80%; display: flex; flex-direction: column; gap: 6px; }\n.wxedit { width: 100%; box-sizing: border-box; border: 1.5px solid var(--blue); border-radius: 12px; padding: 9px 11px; font-size: 15px; line-height: 1.55; resize: none; outline: none; background: #fff; color: var(--text); font-family: inherit; min-height: 64px; max-height: 220px; }\n.wxeditb { display: flex; gap: 8px; justify-content: flex-end; }\n.view.wx.skin .wxcut { background: #fff; color: var(--w-ink); box-shadow: inset 0 0 0 1.5px var(--w-cardbd); }\n.view.wx.skin .wxroll { color: color-mix(in srgb, var(--w-sub) 70%, #fff); }\n.view.wx.skin .wxedit { border-color: var(--w-accent); color: var(--w-ink); }\n\n/* ---- 表情包小组 ---- */\n.wxptabs { align-items: center; }\n.wxptabs .gts { flex: 1; min-width: 0; display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; align-items: center; }\n.wxptabs .gts::-webkit-scrollbar { display: none; }\n.wxptabs .gt { flex: none; width: 38px; height: 32px; padding: 3px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }\n.wxptabs .gt img { max-width: 100%; max-height: 100%; object-fit: contain; }\n.wxptabs .gt.on { background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.1); }\n.wxptabs .tx { flex: none; }\n.wxptabs .mg { margin-left: 4px; flex: none; }\n.sgrp { padding-top: 2px; padding-bottom: 4px; }\n.sgh { display: flex; align-items: center; gap: 6px; min-height: 46px; }\n.sgn { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px; text-align: left; }\n.sgn svg.i { width: 15px; height: 15px; color: var(--sub); flex: none; }\n.sgn b { font-size: 15px; color: var(--text); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.sgn .c { font-size: 12px; color: var(--sub); flex: none; }\n.scb2 { flex: none; max-width: 46%; display: inline-flex; align-items: center; gap: 3px; font-size: 12px; padding: 4px 8px 4px 10px; border-radius: 12px; background: #e8f0ff; color: #3b6fd4; font-weight: 600; }\n.scb2 span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n.scb2 svg.i { width: 12px; height: 12px; flex: none; stroke-width: 2.2; }\n.scb2.s-user { background: #e6f6ec; color: #23864b; }\n.scb2.s-char { background: #fdeaea; color: #c4463d; }\n.scb2.s-pick { background: #f1e8fb; color: #7a4bb0; }\n.scb2.open { box-shadow: inset 0 0 0 1.5px currentColor; }\n.sgm { flex: none; color: var(--sub); }\n.sgmore { display: flex; flex-direction: column; gap: 4px; padding: 8px 0 6px; border-top: 1px dashed var(--line); }\n.sgempty { padding: 6px 0 14px; font-size: 12.5px; color: var(--sub); }\n.sgrp .stkgrid { padding-top: 4px; }\n.sgrp .scopep { padding-bottom: 8px; }\n.sgt { display: flex; align-items: center; gap: 8px; }\n.sgt span { flex: 1; }\n.lnk { font-size: 12.5px; color: var(--blue); flex: none; }\n.pastebox { margin-top: 10px; }\n.pastebox textarea { width: 100%; box-sizing: border-box; }\n.btn.on { box-shadow: inset 0 0 0 1.5px currentColor; }\n.view.wx.skin .wxptabs .gt.on { box-shadow: inset 0 0 0 1.5px var(--w-cardbd); }\n.view.wx.skin .sgmore { border-top: 1.5px dashed var(--w-cardbd); }\n.view.wx.skin .lnk { color: var(--w-accent); }\n\n/* ---- 相册 ---- */\n.view.album .scroll { background: var(--card); }\n.alhead { font-size: 12px; color: var(--sub); padding: 10px 12px 6px; }\n.algrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; padding: 0 2px 10px; }\n.alcell { aspect-ratio: 1 / 1; padding: 0; overflow: hidden; background: #eee; }\n.alcell img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.alcell:active { opacity: .85; }\n.alempty { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 70px 30px; text-align: center; color: var(--sub); font-size: 13.5px; line-height: 1.7; white-space: pre-line; }\n.alempty .ico { width: 64px; height: 64px; border-radius: 20px; background: #fff3e0; color: #ff9500; display: flex; align-items: center; justify-content: center; }\n.alempty .ico svg.i { width: 32px; height: 32px; }\n.almode { flex: none; display: flex; justify-content: center; padding: 8px 0 12px; background: var(--card); border-top: 1px solid var(--line); }\n.campill { display: inline-flex; gap: 2px; padding: 3px; border-radius: 20px; background: #1c1c1e; }\n.campill button { padding: 6px 18px; border-radius: 17px; font-size: 13.5px; color: #e5e5ea; }\n.campill button.on { background: #3a3a3c; color: #ffd60a; font-weight: 700; }\n.almode .campill { background: #f2f2f4; }\n.almode .campill button { color: #6c6f75; }\n.almode .campill button.on { background: #fff; color: #ff9500; box-shadow: 0 1px 3px rgba(0,0,0,.12); }\n/* 大图 */\n.view.photo { background: #000; color: #fff; }\n.topbar.dark { background: #000; border-bottom-color: #1c1c1e; color: #fff; }\n.topbar.dark .ib, .topbar.dark .c { color: #fff; }\n.phbody { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 6px; }\n.phbody img { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 4px; }\n.phinfo { flex: none; padding: 0 16px; max-height: 32%; overflow-y: auto; }\n.phcap { font-size: 14px; line-height: 1.6; color: #f2f2f2; }\n.phnote { font-size: 12px; color: #9a9aa0; margin-top: 2px; }\n.phprompt { margin-top: 8px; padding: 8px 10px; border-radius: 10px; background: #1c1c1e; font-size: 12px; line-height: 1.55; color: #c7c7cc; word-break: break-word; font-family: ui-monospace, Menlo, monospace; }\n.phbar { flex: none; display: flex; justify-content: space-around; gap: 4px; padding: 10px 6px 14px; }\n.phbar button { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 11.5px; color: #e5e5ea; min-width: 56px; padding: 4px 6px; border-radius: 10px; }\n.phbar button svg.i { width: 22px; height: 22px; }\n.phbar button.on { color: #ffd60a; }\n.phbar button.send { color: #34c759; font-weight: 700; }\n.phbar button.del { color: #ff6961; }\n/* ---- 相机 ---- */\n.view.cam { background: #000; color: #fff; position: relative; }\n.camtop { flex: none; display: flex; align-items: center; justify-content: space-between; padding: 10px 12px 6px; min-height: 52px; }\n.camtop > button { width: 38px; height: 38px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; background: #1c1c1e; }\n.camtop svg.i { width: 20px; height: 20px; }\n.camok { background: #ffd60a !important; color: #000 !important; }\n.camok svg.i { stroke-width: 2.6; }\n.campillr { display: flex; align-items: center; gap: 2px; padding: 3px; border-radius: 22px; background: #1c1c1e; }\n.campillr button { width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; }\n.campillr.open button:nth-last-child(n+3) { animation: camslide .18s ease-out; }\n.campillr.open button:last-child { color: #ffd60a; }\n@keyframes camslide { from { opacity: 0; transform: translateX(14px); } to { opacity: 1; transform: none; } }\n.camstage { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 4px 14px; }\n.camvf { position: relative; width: 100%; max-height: 100%; background: #f5f5f0; border-radius: 6px; overflow: hidden; display: flex; align-items: center; justify-content: center; }\n.camvf.port { aspect-ratio: 2 / 3; width: auto; height: 100%; max-width: 100%; }\n.camvf.land { aspect-ratio: 3 / 2; }\n.camvf.has-photo { background: #111; }\n.camimg { width: 100%; height: 100%; object-fit: contain; display: block; cursor: pointer; }\n.campaper { position: relative; width: 78%; min-height: 58%; background: #fffefa; border-radius: 3px; box-shadow: 0 6px 18px rgba(0,0,0,.18), 0 1px 3px rgba(0,0,0,.12); transform: rotate(-1.6deg); padding: 30px 18px 46px; display: flex; flex-direction: column; align-items: center; color: #3d3d3d;\n  background-image: repeating-linear-gradient(transparent 0 29px, rgba(120,140,170,.16) 29px 30px); background-position: 0 62px; }\n.campaper .tape { position: absolute; top: -10px; left: 50%; width: 76px; height: 22px; margin-left: -38px; background: rgba(240,214,150,.75); transform: rotate(2.5deg); box-shadow: 0 1px 2px rgba(0,0,0,.08); }\n.campaper .cap { font-family: \"Bradley Hand\", \"Segoe Print\", \"Segoe Script\", \"Comic Sans MS\", cursive; font-size: 13px; letter-spacing: .5px; color: #6b6b6b; margin-bottom: 8px; }\n.camnote { width: 100%; flex: 1; min-height: 150px; border: none; outline: none; resize: none; background: transparent; color: #333; font-size: 17px; line-height: 30px; text-align: center;\n  font-family: \"Kaiti SC\", \"STKaiti\", \"KaiTi\", \"楷体\", \"Xingkai SC\", \"Bradley Hand\", cursive; }\n.camnote::placeholder { color: #a8a8a8; }\n.campaper .star { position: absolute; bottom: 12px; left: 50%; width: 26px; height: 26px; margin-left: -13px; color: #555; }\n.campaper .star svg { width: 100%; height: 100%; display: block; }\n.camdev { position: absolute; inset: 0; background: rgba(0,0,0,.45); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; color: #fff; font-size: 14px; backdrop-filter: blur(2px); }\n.camdev .spin { width: 42px; height: 42px; border-radius: 50%; border: 3px solid rgba(255,255,255,.25); border-top-color: #ffd60a; animation: camspin 0.9s linear infinite; }\n@keyframes camspin { to { transform: rotate(360deg); } }\n.camwarn { position: absolute; left: 10px; right: 10px; bottom: 10px; padding: 8px 10px; border-radius: 10px; background: rgba(255,59,48,.88); color: #fff; font-size: 12px; line-height: 1.5; }\n.camchips { flex: none; display: flex; justify-content: center; gap: 10px; padding: 10px 0 4px; }\n.camchips button { min-width: 40px; height: 34px; padding: 0 12px; border-radius: 17px; background: rgba(255,255,255,.12); color: #fff; font-size: 13px; }\n.camchips button.on { background: rgba(255,255,255,.22); color: #ffd60a; font-weight: 700; }\n.camchips .sw { margin-left: 8px; }\n.cambar { flex: none; display: flex; align-items: center; justify-content: space-between; padding: 14px 34px 8px; }\n.camthumb { width: 50px; height: 50px; border-radius: 50%; overflow: hidden; background: #2c2c2e; padding: 0; border: 2px solid #3a3a3c; }\n.camthumb img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.shutter { width: 72px; height: 72px; border-radius: 50%; border: 4px solid #fff; padding: 4px; background: transparent; display: flex; align-items: center; justify-content: center; }\n.shutter i { display: block; width: 100%; height: 100%; border-radius: 50%; background: #fff; transition: transform .12s; }\n.shutter:active i { transform: scale(.88); }\n.shutter.busy { border-color: rgba(255,255,255,.25); border-top-color: #ffd60a; animation: camspin 1s linear infinite; }\n.shutter.busy i { background: rgba(255,255,255,.5); }\n.camroll { width: 50px; height: 50px; border-radius: 50%; background: #2c2c2e; color: #fff; display: flex; align-items: center; justify-content: center; }\n.camroll svg.i { width: 24px; height: 24px; }\n.camroll:disabled { opacity: .35; }\n.cammode { flex: none; display: flex; justify-content: center; padding: 6px 0 14px; }\n.camdrawer { position: absolute; left: 0; right: 0; bottom: 0; max-height: 72%; overflow-y: auto; background: #1c1c1e; border-radius: 18px 18px 0 0; padding: 12px 14px 18px; box-shadow: 0 -8px 24px rgba(0,0,0,.4); z-index: 5; animation: camup .2s ease-out; }\n@keyframes camup { from { transform: translateY(40px); opacity: 0; } to { transform: none; opacity: 1; } }\n.camdrawer .dh { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }\n.camdrawer .dh b { font-size: 15px; }\n.camdrawer .ib { color: #c7c7cc; }\n.camdrawer textarea { width: 100%; box-sizing: border-box; background: #2c2c2e; color: #f2f2f7; border: 1px solid #3a3a3c; border-radius: 10px; padding: 9px 10px; font-size: 13px; line-height: 1.55; font-family: ui-monospace, Menlo, monospace; resize: vertical; outline: none; }\n.camdrawer .dcap { font-size: 13px; color: #d1d1d6; margin-bottom: 8px; }\n.camdrawer .hint { color: #8e8e93; font-size: 11.5px; margin-top: 8px; line-height: 1.5; }\n.camdrawer .btnrow { margin-top: 10px; }\n.camdrawer .btn { background: #2c2c2e; color: #f2f2f7; }\n.camdrawer .btn.solid { background: #ffd60a; color: #000; }\n.camdrawer .btn:disabled { opacity: .4; }\n.dchars { display: flex; flex-direction: column; gap: 6px; margin-top: 10px; }\n.dchar { font-size: 12px; color: #aeaeb2; line-height: 1.5; }\n.dchar b { color: #fff; margin-right: 6px; }\n.dhist { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }\n.dhist button { position: relative; aspect-ratio: 2 / 3; padding: 0; border-radius: 8px; overflow: hidden; border: 2px solid transparent; background: #2c2c2e; }\n.dhist button.on { border-color: #ffd60a; }\n.dhist img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.dhist span { position: absolute; left: 4px; bottom: 3px; font-size: 11px; color: #fff; text-shadow: 0 1px 2px #000; }\n/* 微信里的图片消息 */\n.wximg { cursor: pointer; max-width: 50%; }\n.wximg img { display: block; max-width: 150px; max-height: 200px; border-radius: 8px; object-fit: cover; box-shadow: 0 1px 3px rgba(0,0,0,.1); }\n.wxm.sel .wximg { filter: brightness(.92); }\n.view.wx.skin .wximg img { border: 2px solid #fff; border-radius: 12px; }\n/* 生图设置 */\n.bbist { display: flex; flex-direction: column; gap: 3px; padding: 10px 12px; border-radius: 12px; }\n.bbist.ok { background: #e9f8ee; color: #1f7a3e; }\n.bbist.no { background: #fdecea; color: #c4463d; }\n.bbist b { font-size: 14px; }\n.bbist span { font-size: 12px; opacity: .9; line-height: 1.5; }\n\n/* 相机：打字时便签铺满 */\n.view.cam.typing .camchips, .view.cam.typing .cammode, .view.cam.typing .camtip { display: none; }\n.view.cam.typing .cambar { padding: 6px 34px 10px; }\n.view.cam.typing .shutter { width: 60px; height: 60px; }\n.view.cam.typing .camthumb, .view.cam.typing .camroll { width: 42px; height: 42px; }\n.view.cam.typing .camstage { padding: 4px 10px 10px; }\n.view.cam.typing .camvf { aspect-ratio: auto; width: 100%; height: 100%; }\n.view.cam.typing .campaper { width: 94%; min-height: 0; height: 90%; padding: 22px 14px 30px; transform: rotate(-0.8deg); }\n.view.cam.typing .campaper .star { display: none; }\n.campaper { min-width: min(230px, 92%); }\n.camtip { flex: none; margin: 0 12px 6px; padding: 7px 10px; border-radius: 10px; background: rgba(255,214,10,.16); color: #ffd60a; font-size: 12px; line-height: 1.5; }\n/* 论坛配图 */\n.fimg { margin-top: 8px; border-radius: 10px; overflow: hidden; background: #f2f3f5; cursor: zoom-in; }\n.fimg img { display: block; width: 100%; height: 100%; object-fit: cover; }\n.fimg.thumb { width: 116px; height: 116px; }\n.fimg.mid { width: 150px; height: 200px; }\n.fimg.big { max-width: 260px; }\n.fimg.big img { height: auto; max-height: 360px; object-fit: contain; background: #f2f3f5; }\n.fimg.ph { cursor: default; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; padding: 12px; text-align: center; border: 1px dashed #d5d8de; background: #fafbfc; width: auto; height: auto; min-height: 90px; max-width: 260px; }\n.fimg.ph b { font-size: 12.5px; color: var(--text2); font-weight: 600; }\n.fimg.ph small { font-size: 11px; color: var(--sub); line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.fimg.ph .spin { width: 18px; height: 18px; border-radius: 50%; border: 2px solid #dfe3ea; border-top-color: var(--blue); animation: camspin .9s linear infinite; }\n.fimg.ph.fail { cursor: pointer; border-color: #f3c3bf; background: #fff7f6; }\n.fimg.ph.fail b { color: var(--red); }\n.fimg.thumb.ph { width: 160px; min-height: 80px; }\n.picrow { display: flex; align-items: center; }\n.picrow .btn { display: inline-flex; align-items: center; gap: 4px; }\n.picrow .btn svg.i { width: 15px; height: 15px; }\n.picsel { display: flex; align-items: center; gap: 10px; padding: 6px; border-radius: 12px; background: #f6f7f9; width: 100%; }\n.picsel img { width: 64px; height: 64px; object-fit: cover; border-radius: 8px; flex: none; }\n.picsel span { flex: 1; min-width: 0; font-size: 13px; color: var(--text2); overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }\n.view.cam .sheet, .view.photo .sheet { color: var(--text); }\n.capin input { width: 100%; box-sizing: border-box; background: #1c1c1e; border: 1px solid #3a3a3c; color: #fff; border-radius: 12px; padding: 10px 12px; font-size: 14px; outline: none; font-family: inherit; }\n.capin input::placeholder { color: #8e8e93; }\n.phbar button.send { background: #07c160; color: #fff; flex-direction: row; gap: 6px; padding: 9px 18px; border-radius: 22px; font-size: 13.5px; align-self: center; }\n.phbar button.send svg.i { width: 17px; height: 17px; }\n.seal.ico svg.i { width: 27px; height: 27px; stroke-width: 1.8; color: #f1eadc; }\n.chip.updchip { background: var(--red); color: #fff; font-weight: 700; font-size: 11.5px; padding: 3px 8px; border-radius: 10px; }\n.updhead { display: flex; align-items: center; gap: 12px; }\n.updhead .ic { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #fff; flex: none; }\n.updhead .ic svg.i { width: 24px; height: 24px; }\n.updhead b { font-size: 16px; }\n.updst { font-size: 14px; color: var(--text2); min-height: 20px; }\n.updst.new { color: #1f9d55; font-weight: 700; }\n\n/* 世界书选择 */\n.wbauto { display: flex; flex-wrap: wrap; gap: 6px; }\n.wbchip { display: inline-flex; align-items: baseline; gap: 5px; padding: 5px 10px; border-radius: 14px; background: #eef4ff; font-size: 13px; }\n.wbchip b { font-weight: 600; color: var(--text); }\n.wbchip i { font-style: normal; font-size: 11px; color: var(--sub); }\n.wbpick { display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 12px; border: 1px solid var(--line); background: #fff; }\n.wbpick input { border: 1px solid var(--line); background: #f6f7f9; border-radius: 10px; padding: 8px 10px; font-size: 13.5px; outline: none; font-family: inherit; }\n.wblist { display: flex; flex-direction: column; gap: 4px; max-height: 280px; overflow-y: auto; }\n.chk.wbrow { justify-content: flex-start; width: 100%; border-radius: 10px; padding: 8px 10px; text-align: left; }\n.chk.wbrow span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.chk.wbrow small { font-size: 11px; color: var(--sub); }\n.chk.wbrow.auto { opacity: .65; }\n\n/* ---------- 红包 / 转账 / 位置 / 系统提示 ---------- */\n.wxsys { text-align: center; font-size: 12px; color: #9a9ea5; margin: 8px 40px; line-height: 1.5; }\n.wxsys::before { content: \"\"; display: inline-block; width: 13px; height: 13px; margin: 0 4px -2px 0; border-radius: 3px; background: #f25a47; opacity: .85; }\n.view.wx.skin .wxsys { color: var(--w-sub); }\n.paycard { width: 220px; max-width: 72%; border-radius: 10px; overflow: hidden; cursor: pointer; color: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.08); }\n.paycard.hb { background: #f59a3c; background: linear-gradient(160deg, #f8a64a, #ef8a2c); }\n.paycard.tf { background: linear-gradient(160deg, #f6b24a, #f09a2a); }\n.paycard.done { opacity: .62; }\n.paycard .pc-top { display: flex; align-items: center; gap: 10px; padding: 12px 12px 11px; }\n.paycard .pc-ic { width: 34px; height: 40px; flex: none; display: grid; place-items: center; border-radius: 5px; background: rgba(255,255,255,.18); }\n.paycard.hb .pc-ic { background: #f25a47; box-shadow: inset 0 -12px 0 rgba(0,0,0,.08); }\n.paycard .pc-ic svg { width: 20px; height: 20px; stroke: #ffe3a3; }\n.paycard .pc-t { min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.paycard .pc-t b { font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.paycard .pc-t span { font-size: 12px; opacity: .9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.paycard .pc-ft { font-size: 11px; padding: 4px 12px 5px; background: #fff; color: #a0a4aa; }\n.view.wx.skin .paycard { border: 1.5px solid color-mix(in srgb, #ef8a2c 70%, var(--w-cardbd)); border-radius: 14px; }\n.view.wx.skin .paycard .pc-ft { background: var(--w-card); color: var(--w-sub); }\n.loccard { width: 220px; max-width: 72%; border-radius: 10px; overflow: hidden; background: #fff; cursor: pointer; box-shadow: 0 1px 3px rgba(0,0,0,.06); }\n.loccard .lc-t { padding: 9px 12px 8px; display: flex; flex-direction: column; gap: 2px; }\n.loccard .lc-t b { font-size: 14.5px; font-weight: 600; color: #1f2329; }\n.loccard .lc-t span { font-size: 12px; color: #9a9ea5; }\n.loccard .lc-map, .locprev { position: relative; height: 84px; display: grid; place-items: center;\n  background: repeating-linear-gradient(28deg, transparent 0 22px, rgba(255,255,255,.9) 22px 26px),\n              repeating-linear-gradient(-62deg, transparent 0 36px, rgba(255,255,255,.75) 36px 39px),\n              radial-gradient(circle at 78% 30%, #d6e8f2 0 18px, transparent 19px), #e6eedf; }\n.locprev { height: 150px; margin: 12px; border-radius: 16px; }\n.loccard .pin, .locprev .pin { width: 30px; height: 30px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: #f25a47; display: grid; place-items: center; box-shadow: 0 3px 8px rgba(242,90,71,.35); }\n.loccard .pin svg, .locprev .pin svg { width: 15px; height: 15px; transform: rotate(45deg); stroke: #fff; }\n.view.wx.skin .loccard { background: var(--w-card); border: 1.5px solid var(--w-cardbd); border-radius: 14px; }\n.view.wx.skin .loccard .lc-t b { color: var(--w-ink); }\n.view.wx.skin .loccard .lc-t span { color: var(--w-sub); }\n.payamt { text-align: center; font-size: 34px; font-weight: 600; margin: 18px 0 2px; letter-spacing: .5px; }\n.btn.paygo.hb { background: #f25a47 !important; color: #fff !important; }\n.hbmask { position: absolute; inset: 0; z-index: 60; background: rgba(0,0,0,.45); display: grid; place-items: center; animation: fadein .18s; }\n.hbcard { width: 76%; max-width: 290px; min-height: 380px; border-radius: 14px; background: #e55a45; color: #ffe2b0; position: relative;\n  display: flex; flex-direction: column; align-items: center; padding: 46px 18px 26px; gap: 12px; box-shadow: 0 10px 40px rgba(0,0,0,.3); overflow: hidden; }\n.hbcard::after { content: \"\"; position: absolute; left: -20%; right: -20%; bottom: -150px; height: 260px; border-radius: 50%; background: #d94d39; box-shadow: 0 -3px 8px rgba(0,0,0,.12); z-index: 0; }\n.hbcard > * { position: relative; z-index: 1; }\n.hb-who { display: flex; flex-direction: column; align-items: center; gap: 8px; font-size: 14px; }\n.hb-note { font-size: 19px; font-weight: 600; text-align: center; color: #fff3d8; margin-top: 6px; line-height: 1.4; }\n.hb-open { margin-top: auto; width: 88px; height: 88px; border-radius: 50%; border: 0; background: #ebcd99; color: #3b2a1a; font-size: 34px; font-family: serif; font-weight: 600; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,.2); }\n.hb-open.spin { animation: hbspin .65s linear; }\n@keyframes hbspin { from { transform: rotateY(0) } to { transform: rotateY(720deg) } }\n.hb-amt { font-size: 38px; font-weight: 600; color: #fff3d8; margin-top: 14px; }\n.hb-tip { font-size: 12.5px; opacity: .85; }\n.hb-close { margin-top: auto; border: 0; border-radius: 20px; padding: 9px 34px; background: #ebcd99; color: #3b2a1a; font-size: 15px; cursor: pointer; }\n.view.wallet .scroll { background: var(--bg2, #f2f3f5); }\n.wcard { margin: 14px 12px 4px; padding: 20px 18px 16px; border-radius: 18px; color: #fff; background: linear-gradient(145deg, #14a8a0, #0f8a84); box-shadow: 0 6px 18px rgba(20,168,160,.25); display: flex; flex-direction: column; gap: 6px; }\n.wcard .wl { font-size: 13px; opacity: .85; }\n.wcard .wb { font-size: 32px; font-weight: 600; letter-spacing: .5px; }\n.wcard .wbtn { align-self: flex-start; margin-top: 4px; background: rgba(255,255,255,.2) !important; color: #fff !important; }\n.wcard .wedit { display: flex; gap: 8px; margin-top: 4px; }\n.wcard .wedit input { flex: 1; min-width: 0; border: 0; border-radius: 10px; padding: 8px 10px; font-size: 16px; }\n.wcard .wedit .btn { background: #fff !important; color: #0f8a84 !important; }\n.wcard .wtip { font-size: 11.5px; opacity: .75; margin-top: 6px; }\n.wbills .row { gap: 10px; }\n.wbills .ic { width: 32px; height: 32px; border-radius: 9px; display: grid; place-items: center; flex: none; }\n.wbills .ic svg { width: 18px; height: 18px; stroke: #fff; }\n.wbills .bt { font-size: 14.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.wbills .bamt { font-size: 15px; font-weight: 600; color: var(--text); flex: none; }\n.wbills .bamt.in { color: #e8912c; }\n@keyframes fadein { from { opacity: 0 } to { opacity: 1 } }\n/* 世界书：每本读哪些条目 */\n.wbbooks { display: flex; flex-direction: column; gap: 6px; margin-top: 4px; }\n.wbbk { border: 1px solid var(--line); border-radius: 12px; background: #fff; overflow: hidden; }\n.wbbook { width: 100%; display: flex; align-items: center; gap: 8px; padding: 10px 12px; background: none; border: 0; font: inherit; color: var(--text); cursor: pointer; text-align: left; }\n.wbbook b { flex: 1; min-width: 0; font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.wbbook .cnt { font-size: 12px; color: var(--sub); flex: none; }\n.wbbook svg { width: 16px; height: 16px; flex: none; color: var(--sub); }\n.wbbk.open .wbbook { border-bottom: 1px dashed var(--line); }\n.wbent { display: flex; flex-direction: column; gap: 8px; padding: 10px; }\n.wbent input { border: 1px solid var(--line); background: #f6f7f9; border-radius: 10px; padding: 8px 10px; font-size: 13.5px; outline: none; font-family: inherit; }\n.wbentbtn { display: flex; gap: 6px; }\n.wbentbtn .btn { flex: 1; padding: 6px 0; font-size: 12.5px; }\n.wbent .wblist { max-height: 300px; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; padding: 6px; margin: 0 -2px; border-radius: 10px; background: #f6f7f9; box-shadow: inset 0 1px 3px rgba(0,0,0,.06); }\n.wbent .wblist .chk.wbrow { flex: none; }\n.chk.went small { flex: none; font-size: 11px; font-weight: 400; padding: 1px 6px; border-radius: 8px; background: #f0f1f3; color: #8a9099; }\n.chk.went small.const { background: #e6efff; color: #2f6fd6; }\n.chk.went small.off { background: #fff0ec; color: #d0603f; }\n.chk.went.empty { opacity: .5; }\n.fimg.wxpend { margin-top: 0; width: 150px; min-height: 150px; border-radius: 8px; cursor: pointer; }\n.view.wx.skin .fimg.wxpend { background: var(--w-card); border-color: var(--w-cardbd); }\n.fimg.wxpend.fail b { color: #d0603f; }\n/* 钱包：估算理由、按钮、收支筛选 */\n.wcard .wwhy { font-size: 12px; opacity: .85; line-height: 1.45; }\n.wcard .wbtns { display: flex; gap: 8px; margin-top: 4px; }\n.wcard .wbtns .wbtn { margin-top: 0; }\n.wcard .wbtns .wbtn[disabled] { opacity: .55; }\n.wtabs { display: flex; gap: 6px; margin: 14px 12px 6px; padding: 3px; border-radius: 12px; background: rgba(0,0,0,.05); }\n.wtabs button { flex: 1; border: 0; background: none; border-radius: 9px; padding: 7px 0; font: inherit; font-size: 14px; color: var(--sub); cursor: pointer; }\n.wtabs button.on { background: #fff; color: var(--text); font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,.08); }\n.wtabs.wdir { margin-top: 14px; }\n.wtot { display: flex; justify-content: space-between; margin: 0 16px 8px; font-size: 12.5px; color: var(--sub); }\n.wtot .in { color: #e8912c; }\n.wform { margin-top: 14px; }\n.wcard .wfollow { display: inline-flex; align-items: center; gap: 5px; opacity: .72; }\n.wcard .wfollow .wck { width: 13px; height: 13px; border-radius: 4px; border: 1.5px solid rgba(255,255,255,.85); box-sizing: border-box; flex: none; }\n.wcard .wfollow.on { opacity: 1; background: #fff !important; color: #0f8a84 !important; }\n.wcard .wfollow.on .wck { background: #0f8a84; border-color: #0f8a84; position: relative; }\n.wcard .wfollow.on .wck::after { content: \"\"; position: absolute; left: 3.5px; top: 0.5px; width: 3px; height: 7px; border: solid #fff; border-width: 0 1.6px 1.6px 0; transform: rotate(45deg); }\n/* ---------- 记忆本 ---------- */\n.wxmemrow { display: flex; align-items: center; gap: 8px; padding: 4px 2px; cursor: pointer; }\n.wxmemrow b { font-size: 14px; }\n.wxmemrow span { flex: 1; text-align: right; font-size: 12.5px; color: var(--sub); }\n.wxmemrow svg { width: 15px; height: 15px; color: var(--sub); }\n.view.wx.skin .wxmemrow span, .view.wx.skin .wxmemrow svg { color: var(--w-sub); }\n.mhead { display: flex; align-items: center; gap: 12px; margin: 14px 12px 6px; padding: 14px; border-radius: 16px; background: #fff; }\n.mhead .mhi { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }\n.mhead .mhi b { font-size: 16px; }\n.mhead .mhi span { font-size: 12px; color: var(--sub); line-height: 1.4; }\n.btn.mini2 { flex: none; padding: 6px 10px; font-size: 12.5px; }\n.btn.mini2[disabled] { opacity: .5; }\n.mblk { margin: 0 12px 8px; padding: 11px 13px; border-radius: 14px; background: #fff; }\n.mbh { display: flex; align-items: center; gap: 6px; margin-bottom: 5px; }\n.mbh b { flex: 1; font-size: 13px; color: #6f63b5; font-weight: 600; }\n.mbh .mini { border: 0; background: #f0eefa; color: #6f63b5; border-radius: 8px; padding: 3px 9px; font-size: 12px; cursor: pointer; font-family: inherit; }\n.mbh .mini.on { background: #6f63b5; color: #fff; }\n.mbt { font-size: 13.5px; line-height: 1.6; white-space: pre-wrap; color: var(--text); }\n.mbt.empty { color: var(--sub); font-size: 12.5px; }\n.mq { margin: 2px 12px 0; width: calc(100% - 24px); box-sizing: border-box; border: 1px solid var(--line); background: #fff; border-radius: 12px; padding: 9px 12px; font-size: 14px; outline: none; font-family: inherit; }\n.mtabs { margin-top: 8px; }\n.mtabs button { font-size: 12.5px; }\n.mlist { display: flex; flex-direction: column; gap: 8px; margin: 4px 12px 8px; }\n.mrow { padding: 11px 13px; border-radius: 14px; background: #fff; cursor: pointer; display: flex; flex-direction: column; gap: 5px; border-left: 3px solid #c9c2ec; }\n.mrow.merged { opacity: .6; }\n.mrt { display: flex; align-items: center; gap: 6px; }\n.mrt b { flex: 1; font-size: 14.5px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.mrx { font-size: 13px; color: #5d6168; line-height: 1.55; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.mrx.full { display: block; -webkit-line-clamp: unset; white-space: pre-wrap; }\n.mrm { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }\n.mtag { display: inline-block; font-size: 11px; padding: 1px 7px; border-radius: 8px; background: #f0f1f3; color: #7a7f88; }\n.mtag.t-always { background: #fdf1d8; color: #b07a12; }\n.mtag.t-turn { background: #e3f3ea; color: #2f8a5a; }\n.mtag.p-secret { background: #fde8ec; color: #c44a63; }\n.mtag.p-pub { background: #e6efff; color: #2f6fd6; }\n.mtag.fact, .mtag.imp { background: #efeafc; color: #6f63b5; }\n.mtag.why { background: #6f63b5; color: #fff; }\n.mst { margin-left: auto; font-size: 11px; color: var(--sub); }\n.mdots { display: inline-flex; gap: 2px; flex: none; }\n.mdots i { width: 5px; height: 5px; border-radius: 50%; background: #e2e0ea; }\n.mdots i.on { background: #8f84d1; }\n.empty.small { font-size: 12.5px; padding: 10px 16px 16px; }\n.minfo { margin: 12px 12px 0; padding: 10px 12px; border-radius: 12px; background: #f4f2fb; font-size: 12px; color: #6f63b5; display: flex; flex-direction: column; gap: 3px; line-height: 1.5; }\n.mquote { margin: 14px 12px 6px; padding: 12px 14px; border-radius: 14px; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.05); }\n.mquote span { font-size: 11.5px; color: var(--sub); }\n.mquote div { font-size: 14px; margin-top: 4px; line-height: 1.55; }\n.hint.pad { padding: 8px 16px 20px; }\n.row.wxmemset { padding: 12px 2px; cursor: pointer; display: flex; align-items: center; gap: 8px; }\n.row.wxmemset .rv { font-size: 12.5px; color: var(--sub); }\n.row.wxmemset svg { width: 15px; height: 15px; color: var(--sub); }\n.view.wx.skin .mhead, .view.wx.skin .mblk, .view.wx.skin .mrow, .view.wx.skin .mquote, .view.wx.skin .mq { background: var(--w-card); border-color: var(--w-cardbd); }\n\n.wximg { cursor: zoom-in; -webkit-user-select: none; user-select: none; }\n.wximg img { -webkit-touch-callout: none; pointer-events: none; }\n\n/* 折叠展开的选择框（记忆用哪个接口、rerank） */\n.foldhd { width: 100%; display: flex; align-items: center; gap: 8px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 12px; background: #f6f7f9; font: inherit; color: var(--text); cursor: pointer; text-align: left; }\n.foldhd .fv { flex: 1; min-width: 0; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.foldhd > span:first-child:not(.fv) { flex: none; font-size: 14px; }\n.foldhd > span:first-child:not(.fv) + .fv { text-align: right; color: var(--sub); font-size: 13px; }\n.foldhd svg { width: 16px; height: 16px; color: var(--sub); flex: none; }\n.foldhd.open { border-color: #b9c7e6; background: #fff; }\n.foldlist { margin-top: 6px; border: 1px solid var(--line); border-radius: 12px; background: #fff; overflow: hidden; max-height: 280px; overflow-y: auto; overscroll-behavior: contain; }\n.foldrow { width: 100%; display: flex; align-items: center; gap: 10px; padding: 11px 12px; border: 0; border-bottom: 1px solid var(--line); background: none; font: inherit; color: var(--text); cursor: pointer; text-align: left; }\n.foldrow .rd { width: 16px; height: 16px; border-radius: 50%; border: 1.5px solid #c5cad3; box-sizing: border-box; flex: none; }\n.foldrow.on .rd { border: 5px solid var(--accent, #2f7cf6); }\n.foldrow .fl { font-size: 14px; flex: none; }\n.foldrow .fs { flex: 1; min-width: 0; text-align: right; font-size: 12px; color: var(--sub); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.foldadd { width: 100%; padding: 11px 12px; border: 0; background: none; font: inherit; font-size: 14px; color: var(--accent, #2f7cf6); cursor: pointer; text-align: left; }\n/* ---------- 群聊 ---------- */\n.ic.wxsimp { background: #eef2f8 !important; }\n.ic.wxsimp svg { stroke: #4a6290; }\n.ic.wxsimp.nf { background: #fff1e3 !important; } .ic.wxsimp.nf svg { stroke: #e0862f; }\n.ic.wxsimp.gp { background: #e7f6ee !important; } .ic.wxsimp.gp svg { stroke: #2f9a63; }\n.ic.wxsimp.ai { background: #efeafc !important; } .ic.wxsimp.ai svg { stroke: #6f63b5; }\n.wxgav { display: grid; gap: 2px; padding: 1px; border-radius: 9px; background: #e4e7ec; box-sizing: border-box; overflow: hidden; flex: none; }\n.wxgav.n1 { grid-template-columns: 1fr; padding: 0; }\n.wxgav.n2, .wxgav.n3, .wxgav.n4 { grid-template-columns: 1fr 1fr; align-content: center; }\n.wxgav .wxav { border-radius: 4px !important; box-shadow: none !important; border: 0 !important; }\n.wxgcol { display: flex; flex-direction: column; align-items: flex-start; min-width: 0; max-width: 72%; }\n.wxgcol > :last-child { max-width: 100%; }\n.wxwho { display: flex; align-items: center; gap: 5px; font-size: 11.5px; color: #8a8f98; margin: 0 0 3px 2px; }\n.wxwho em { font-style: normal; font-size: 10px; padding: 0 5px; border-radius: 6px; background: #fff3d6; color: #c98a10; }\n.view.wx.skin .wxwho { color: var(--w-sub); }\n.wxnotice { display: flex; align-items: center; gap: 6px; padding: 7px 14px; font-size: 12.5px; color: #8a6a1f; background: #fff8e6; border-bottom: 1px solid #f3e6c2; cursor: pointer; }\n.wxnotice svg { width: 14px; height: 14px; flex: none; }\n.wxnotice span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.wxggrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px 6px; margin: 14px 12px 8px; padding: 16px 10px; border-radius: 16px; background: #fff; }\n.view.wx.skin .wxggrid { background: var(--w-card); border: 1.5px solid var(--w-cardbd); }\n.wxggrid .gm { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; cursor: pointer; position: relative; }\n.wxggrid .gm span { font-size: 11.5px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.wxggrid .gm em { position: absolute; top: -6px; right: 2px; font-style: normal; font-size: 9.5px; padding: 0 4px; border-radius: 6px; background: #fff3d6; color: #c98a10; }\n.wxggrid .gm em.mute { background: #fde8ec; color: #c44a63; }\n.wxggrid .gplus { width: 46px; height: 46px; border-radius: 10px; border: 1.5px dashed #c5cad3; display: grid; place-items: center; box-sizing: border-box; }\n.wxggrid .gplus svg { width: 20px; height: 20px; color: #9aa0a8; }\n.pickrow { cursor: pointer; }\n.pickrow .pk { width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid #c5cad3; flex: none; box-sizing: border-box; position: relative; }\n.pickrow.on .pk { background: #1fb859; border-color: #1fb859; }\n.pickrow.on .pk::after { content: \"\"; position: absolute; left: 6px; top: 2.5px; width: 4px; height: 9px; border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg); }\n.row .rv.grow { flex: 1; min-width: 0; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--sub); font-size: 13px; margin-left: 10px; }\n\n/* 批量整理外貌 tag */\n.lkhead { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--sub); }\n.lkhead span { flex: 1; }\n.lkhead .mini { border: 0; background: #eef2f8; color: #4a6290; border-radius: 9px; padding: 5px 10px; font: inherit; font-size: 12.5px; cursor: pointer; }\n.lkq { margin-top: 8px; border: 1px solid var(--line); background: #f6f7f9; border-radius: 10px; padding: 8px 10px; font-size: 13.5px; outline: none; font-family: inherit; width: 100%; box-sizing: border-box; }\n.lookbox { margin-top: 8px; max-height: 330px; overflow-y: auto; overscroll-behavior: contain; padding: 6px; border-radius: 10px; background: #f6f7f9; box-shadow: inset 0 1px 3px rgba(0,0,0,.06); display: flex; flex-direction: column; gap: 5px; }\n.lkrow { display: flex; align-items: flex-start; gap: 8px; background: #fff; border-radius: 10px; padding: 8px 10px; border: 1px solid transparent; }\n.lkrow.on { border-color: #c9c2ec; background: #faf9ff; }\n.lkck { border: 0; background: none; padding: 2px 0 0; cursor: pointer; flex: none; }\n.lkck i { display: block; width: 17px; height: 17px; border-radius: 5px; border: 1.5px solid #c5cad3; box-sizing: border-box; position: relative; }\n.lkrow.on .lkck i { background: #6f63b5; border-color: #6f63b5; }\n.lkrow.on .lkck i::after { content: \"\"; position: absolute; left: 4.5px; top: 1px; width: 4px; height: 8px; border: solid #fff; border-width: 0 1.8px 1.8px 0; transform: rotate(45deg); }\n.lkm { flex: 1; min-width: 0; cursor: pointer; }\n.lkn { display: flex; align-items: center; gap: 6px; }\n.lkn b { font-size: 14px; }\n.lkk { font-size: 10.5px; padding: 0 6px; border-radius: 6px; background: #f0f1f3; color: #7a7f88; }\n.lkt { font-size: 12px; color: #5d6168; margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: ui-monospace, Menlo, monospace; }\n.lkt.none { color: #c2903a; font-family: inherit; }\n\n\n/* 日历 */\n.view.cal { --cal-red: #ff3b30; --cal-ink: #1c1c1e; --cal-sub: #8e8e93; background: #fff; }\n.view.cal.anc { --cal-red: #b8312f; --cal-ink: #3b2f25; --cal-sub: #9a8a76; background: #f8f3e8; }\n.view.cal.anc .topbar { background: #f8f3e8; border-color: #e8dfcd; }\n.calmode { display: flex; background: #f0f0f3; border-radius: 9px; padding: 2px; flex: none; }\n.view.cal.anc .calmode { background: #ece3d0; }\n.calmode button { border: 0; background: none; font: inherit; font-size: 12px; padding: 4px 8px; border-radius: 7px; color: var(--cal-sub); cursor: pointer; }\n.calmode button.on { background: #fff; color: var(--cal-ink); font-weight: 600; box-shadow: 0 1px 2px rgba(0,0,0,.08); }\n.calbox { flex: none; padding: 4px 10px 6px; border-bottom: 1px solid #eee; }\n.view.cal.anc .calbox { border-color: #e8dfcd; }\n.calhd { display: flex; align-items: center; gap: 4px; padding: 4px 2px 6px; }\n.calt { flex: 1; display: flex; align-items: baseline; gap: 8px; color: var(--cal-ink); }\n.calt b { font-size: 22px; letter-spacing: 1px; }\n.calt span { font-size: 13px; color: var(--cal-red); font-weight: 600; }\n.caltoday { border: 0; background: #f2f2f5; color: var(--cal-red); font: inherit; font-size: 12.5px; font-weight: 600; padding: 4px 10px; border-radius: 999px; cursor: pointer; }\n.view.cal.anc .caltoday { background: #ece3d0; }\n.calnav { width: 30px; height: 30px; }\n.calnav svg.i { width: 18px; height: 18px; color: var(--cal-red); }\n.calnav.nx svg.i { transform: scaleX(-1); }\n.calwk { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); font-size: 11px; color: var(--cal-ink); text-align: center; padding-bottom: 3px; }\n.calwk .wk, .calc.wk .cn { color: var(--cal-sub); }\n.calgrid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); row-gap: 1px; touch-action: pan-y; }\n.calgrid.anc { grid-template-columns: 16px repeat(10, minmax(0, 1fr)); row-gap: 4px; }\n.calxun { writing-mode: vertical-rl; font-size: 9.5px; color: var(--cal-sub); letter-spacing: 2px; align-self: center; justify-self: center; }\n.calc { position: relative; border: 0; background: none; font: inherit; padding: 3px 0 2px; min-height: 48px; display: flex; flex-direction: column; align-items: center; gap: 1px; cursor: pointer; border-radius: 9px; color: var(--cal-ink); min-width: 0; }\n.calgrid.anc .calc { min-height: 46px; padding-top: 4px; }\n.calc.nil { cursor: default; }\n.calc.sel { background: #f2f2f5; }\n.view.cal.anc .calc.sel { background: #efe5d2; }\n.calc .cn { font-size: 16px; font-weight: 600; line-height: 22px; min-width: 24px; padding: 0 3px; border-radius: 11px; }\n.calgrid.anc .calc .cn { font-size: 12.5px; font-weight: 600; line-height: 20px; padding: 0 2px; border-radius: 5px; font-family: \"Songti SC\", \"STSong\", \"Noto Serif SC\", serif; }\n.calc.today .cn { background: var(--cal-red); color: #fff; }\n.calc .cs { font-size: 9.5px; line-height: 12px; color: var(--cal-sub); white-space: nowrap; }\n.calc.term .cs { color: #c27c0e; }\n.calc .cc { margin-top: 1px; }\n.cc { display: inline-block; font-size: 9.5px; line-height: 14px; padding: 0 4px; border-radius: 4px; white-space: nowrap; max-width: 100%; overflow: hidden; text-overflow: clip; font-style: normal; box-sizing: border-box; }\n.calgrid.anc .cc { padding: 0 2px; font-size: 9px; }\n.cc.k-fest { background: #fdecc8; color: #a15c00; }\n.cc.k-yue { background: #dcebff; color: #1f63c6; }\n.cc.k-ji { background: #fde0ea; color: #c2386b; }\n.cc.k-sr { background: #ffe6d5; color: #c2541c; }\n.cc.k-note { background: #ececef; color: #6b6b72; }\n.view.cal.anc .cc.k-fest { background: #f3dcc0; color: #8a4a12; }\n.cmore { position: absolute; top: 4px; right: 5px; width: 5px; height: 5px; border-radius: 50%; background: var(--cal-red); opacity: .7; }\n.calbody { padding: 10px 14px 24px; }\n.caldh { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; color: var(--cal-ink); }\n.caldh b { font-size: 17px; }\n.view.cal.anc .caldh b { font-family: \"Songti SC\", \"STSong\", \"Noto Serif SC\", serif; font-size: 18px; }\n.caldh span { font-size: 12px; color: var(--cal-sub); }\n.calyj { display: flex; align-items: center; gap: 6px; margin-top: 8px; font-size: 12.5px; color: var(--cal-ink); flex-wrap: wrap; }\n.calyj .yi, .calyj .ji { width: 20px; height: 20px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: #fff; font-size: 11.5px; font-family: \"Songti SC\", \"STSong\", serif; flex: none; }\n.calyj .yi { background: #4f8a5b; }\n.calyj .ji { background: var(--cal-red); margin-left: 6px; }\n.calyj .yt { letter-spacing: 1px; }\n.calits { display: flex; flex-direction: column; gap: 8px; margin-top: 10px; }\n.calit { background: #f6f6f8; border-radius: 12px; padding: 10px 12px; cursor: pointer; }\n.view.cal.anc .calit { background: #fffdf8; border: 1px solid #eadfca; }\n.calit.fest { cursor: default; }\n.cih { display: flex; align-items: center; gap: 7px; }\n.cih b { font-size: 14.5px; color: var(--cal-ink); }\n.cih .cc { font-size: 10.5px; line-height: 17px; padding: 0 6px; }\n.ciy { font-size: 11px; color: var(--cal-red); }\n.ciai { margin-left: auto; font-size: 10.5px; color: var(--cal-sub); background: rgba(0,0,0,.04); padding: 1px 6px; border-radius: 6px; }\n.ciw { font-size: 12.5px; color: var(--cal-sub); margin-top: 4px; }\n.cid { font-size: 13px; color: #48484d; margin-top: 4px; line-height: 1.55; }\n.view.cal.anc .cid { color: #5a4c3e; }\n.cipoem { margin-top: 6px; font-family: \"Songti SC\", \"STSong\", \"Noto Serif SC\", serif; font-size: 14.5px; color: #4a3b2c; line-height: 1.7; letter-spacing: 1px; }\n.ciby { font-size: 11.5px; color: var(--cal-sub); text-align: right; letter-spacing: 0; }\n.calnone { text-align: center; color: var(--cal-sub); font-size: 13px; padding: 16px 0 6px; }\n.caladd { display: block; width: 100%; margin-top: 10px; border: 1px dashed #d8d8de; background: none; border-radius: 12px; padding: 9px; font: inherit; font-size: 13.5px; color: var(--cal-red); cursor: pointer; }\n.view.cal.anc .caladd { border-color: #d9c9a8; }\n.calup { margin-top: 14px; }\n.calsec { font-size: 12px; color: var(--cal-sub); margin-bottom: 6px; }\n.calupr { display: flex; align-items: center; gap: 8px; padding: 7px 2px; border-bottom: 1px solid rgba(0,0,0,.05); cursor: pointer; }\n.calupr .cc { font-size: 10.5px; line-height: 17px; padding: 0 6px; flex: none; }\n.cut { flex: 1; min-width: 0; font-size: 13.5px; color: var(--cal-ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.cur { font-size: 11.5px; color: var(--cal-sub); flex: none; }\n.calset { margin: 16px -14px 0; }\n.view.cal.anc .group, .view.cal.anc .form { background: #fffdf8; }\n.view.cal .rv { font-size: 12px; color: var(--cal-sub); margin-right: 4px; }\n.caldp { display: flex; gap: 6px; }\n.caldp input[type=date], .caldp select { flex: 1; min-width: 0; border: 1px solid var(--line); background: #f6f7f9; border-radius: 10px; padding: 8px 8px; font: inherit; font-size: 14px; color: inherit; }\n.calrep { margin-top: 10px; border: 0; }\n.calwho { margin-top: 8px; }\n.calpad { padding: 0 12px; }\n.calfl { margin-top: 4px; max-height: 260px; }\n.calfl .lkrow { cursor: pointer; align-items: center; }\n.calhint { padding: 8px 16px; font-size: 12px; color: var(--cal-sub); line-height: 1.6; }\n.calwbt { display: flex; align-items: center; }\n.calwbt span { flex: 1; }\n.calwbt .mini { border: 0; background: #eef2f8; color: #4a6290; border-radius: 9px; padding: 4px 10px; font: inherit; font-size: 12px; cursor: pointer; }\n.view.cal.anc .calwbt .mini { background: #ece3d0; color: #7a5a30; }\n.calrep { display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; border: 0; background: #f2f2f5; border-radius: 999px; padding: 6px 12px; font: inherit; font-size: 13px; color: var(--cal-sub); cursor: pointer; }\n.calrep .wck { width: 14px; height: 14px; border-radius: 4px; border: 1.5px solid #c5cad3; box-sizing: border-box; flex: none; position: relative; }\n.calrep.on { color: var(--cal-red); background: #ffeceb; }\n.view.cal.anc .calrep.on { background: #f6e2d6; }\n.calrep.on .wck { background: var(--cal-red); border-color: var(--cal-red); }\n.calrep.on .wck::after { content: \"\"; position: absolute; left: 3.5px; top: 0.5px; width: 3px; height: 7px; border: solid #fff; border-width: 0 1.6px 1.6px 0; transform: rotate(45deg); }\n\n/* 主页日历提醒：住在顶上状态栏里，像灵动岛，不挤图标 */\n.view.home .hbar .hcal { flex: 0 1 auto; min-width: 0; max-width: 64%; margin: 0 8px; display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 11px 0 9px; border: 0; border-radius: 999px; background: rgba(20,20,24,.82); color: #fff; font: inherit; font-size: 11.5px; font-weight: 600; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,.18); }\n.view.home .hbar .hcal span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.hcald { width: 7px; height: 7px; border-radius: 50%; background: #ff453a; flex: none; box-shadow: 0 0 0 2px rgba(255,69,58,.3); }\n.view.home.th-img .hbar .hcal { background: rgba(45,58,99,.86); }\n/* 论坛新帖横幅 */\n.nbanner { position: absolute; left: 10px; right: 10px; top: 10px; z-index: 30; display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 16px; background: rgba(250,250,252,.96); box-shadow: 0 8px 26px rgba(0,0,0,.22); cursor: pointer; transform: translateY(-130%); opacity: 0; transition: transform .32s cubic-bezier(.2,.9,.3,1.2), opacity .25s ease; -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }\n.nbanner.show { transform: none; opacity: 1; }\n.nbanner .nbic { width: 36px; height: 36px; border-radius: 9px; flex: none; }\n.nbanner .nbic svg.i { width: 20px; height: 20px; }\n.nbm { flex: 1; min-width: 0; }\n.nbt { display: flex; align-items: baseline; gap: 6px; font-size: 13px; color: #1c1c1e; }\n.nbt b { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.nbt span { font-size: 11.5px; color: #8e8e93; flex: none; }\n.nbx { font-size: 13px; color: #3a3a3f; margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.fab-phone.ping .badge { animation: jhlt-ping .5s ease-in-out 4; }\n@keyframes jhlt-ping { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.45); } }\n/* 日历顶栏左边的「从世界书找」 */\n.calwb { flex: none; border: 0; background: #f2f2f5; color: var(--cal-red); font: inherit; font-size: 12px; font-weight: 600; padding: 5px 9px; border-radius: 999px; cursor: pointer; white-space: nowrap; }\n.view.cal.anc .calwb { background: #ece3d0; color: #8a4a12; }\n.calwb[disabled] { opacity: .6; }\n.view.cal .topbar { gap: 5px; padding: 0 8px; }\n.view.cal .calmode button { padding: 4px 7px; }\n.view.cal .calwb { padding: 5px 8px; font-size: 11.5px; }\n\n.view.cal .calgear svg.i { width: 20px; height: 20px; }\n";

  // 作为酒馆扩展加载时，从调用栈里认出自己所在的扩展文件夹（脚本版认不出来就是空的）
  var SELF_STACK = (function () { try { throw new Error('x'); } catch (e) { return String(e.stack || ''); } })();
  var W = window;
  var P = (function () { try { return (W.parent && W.parent.document) ? W.parent : W; } catch (e) { return W; } })();
  var PD = P.document;
  var PHONE_VER = '1.5.0';
  var HOST_ID = 'jhlt-phone-host';
  var META_KEY = 'jhlt_forum';
  var SET_KEY = 'jhlt_forum_phone';
  var LS_POS = 'jhlt_phone_fab_pos';
  var LS_APP = 'jhlt_phone_app';
  var TAGS = ['公告', '攻略', '讨论', '吐槽', '八卦', '求助', '组队', '交易', '爆料', '水贴'];
  var POST_TAGS = TAGS.slice(1);
  var TAGC = { '公告': '#b23a3a', '攻略': '#3f8270', '讨论': '#66788a', '吐槽': '#c46a28', '八卦': '#b5507e', '求助': '#3d70ab', '组队': '#4f8a3c', '交易': '#a3822a', '爆料': '#7c50a3', '水贴': '#8a8a8a' };
  var AVC = ['#5b8def', '#e0844f', '#45a882', '#b46fd1', '#d4607a', '#4aa3b5', '#9a8a4b', '#6f7bd6', '#c0793a', '#5f9e6e'];
  // 动物头像池（🦋 专属于你的大号，不放进池子）
  var ANI = ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐵','🐔','🐧','🐦','🐤','🦆','🦅','🦉','🦇','🐺','🐗','🐴','🦄','🐝','🐛','🐌','🐞','🐢','🐍','🦎','🐙','🦑','🦐','🦞','🦀','🐡','🐠','🐟','🐬','🐳','🦈','🐊','🦓','🦍','🐘','🦛','🦏','🐪','🦒','🦘','🐏','🐑','🦙','🐐','🦌','🐩','🐈','🐓','🦃','🦚','🦜','🦢','🦩','🐇','🦝','🦨','🦡','🦦','🦥','🐿️','🦔','🐉','🦕','🦖','🐾','🦂','🕷️','🐋','🐆','🐅','🦧'];
  var PASTEL = ['#ffe3d6', '#dff3e4', '#dde9ff', '#f1e2ff', '#fff1c9', '#d6f2f4', '#ffdfe8', '#ececdf', '#e2f0d0', '#f8e3c8', '#dedcf7', '#f2e0d8'];
  // 手绘蝴蝶（默认，g老师画的线稿上了色）
  var BFG = {"mix": {"big": "data:image/webp;base64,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", "sm": "data:image/webp;base64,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"}, "blue": {"big": "data:image/webp;base64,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", "sm": "data:image/webp;base64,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"}, "lilac": {"big": "data:image/webp;base64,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", "sm": "data:image/webp;base64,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"}};
  var BUNNY = {"icons": {"forum": "data:image/webp;base64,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", "wechat": "data:image/webp;base64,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", "call": "data:image/webp;base64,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", "voice": "data:image/webp;base64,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", "takeout": "data:image/webp;base64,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", "shop": "data:image/webp;base64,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", "wallet": "data:image/webp;base64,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", "peek": "data:image/webp;base64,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", "calendar": "data:image/webp;base64,UklGRkIiAABXRUJQVlA4WAoAAAAQAAAAjwAAjwAAQUxQSBUMAAABxlDQtg2T8IfdPQ1BREwAe1XAGYCFdpaYs/pCcsaJ7uqJd/4TXKIwowCBgpCtvmhtMqRt27aIzKw+ddm2bdu2bdu2bdu2beu2bd8Xuyozq2Ohqquz+jhuLu0RERPgW5IkS5Ik2/r//yqo5/qB+7X7DyrC3Z9UlEVU3T+AKCImAP+HyxgixmjC/bgfAzZz1kBdJ7MGnNIwYOq1A2cN1FlwLTGQgvteAIBrGrJxBJgJEzsCTGYbmBTaIQBjxisByEwFADEGw1DVMzFqHDD9jpc8/+HHr99/6rqTkbH9mhuGATKmaXe+7Kl3P3z93uNWGU9s6wACuA9jBBGY2FHnoJ/K9vmdgyy5JICBzWiyg78tffOPDh1Lro6aMzGBaei43jCt9Jyg+59foAgenp2sSQJVWuedEnk39yhUveDleSjrww2YwMRURzfXGHJnfSV5Efboyi92IDYpDGcnfSN5ETSqalBFV361PlnDAKghExgAMVVwEVeNjr9bQh4bPlRz4Kpx1gxiWHXiByR6bV5IcSR17CB9iUeEw43S9XEALXK5lOwABnB0qeQhDloE2Y86DOrPzWk4uQ8YcLSVFHHgEH3h1yDbyACOVs19iAMHxL/Mb2wTAHXEAIaCqZ4BGIz/UPxgqprLc9Y0MYDquFekiAliLleRxaBM4CoNdcXR5hJi/YsCQFWDFsuR7WcAdGiHMsSkAX+enZgAbgIwMQ0F9+OqwdiX5PEqn9tKC7mWLBtUDKDOjntefBot5BhyXG0EJmAoqsRVA3RoJ/HPwi2rqvrer6c2meuLzjjayudRS6QI8m7HWCjABHCjYayBukzVMMi+IkXGVlV9bwtq7p6SGkBL8dV8BBinasFAXZXbYwDGgap2zMSTbPBl0BmoFnLnnPPPM/c88+ncOu9CS+r2fw+azMuh08401cRjCIB1DPQDoz2jBMy9xbE3PPLKe59870/Bx7IHqBZ/+fMff/+7P/z+N7/69R/++o+vfYjJVL/41c+++87LN+y6wpQEYxlADYNaU9BkOz76J+lb+qCFvlBy1V7ZQ1mrqkEr2oRVlhCl/psf3bkewRkGQAAYaIeVsv2+K4i5dnPVAj5orF+Dqr6+ADzQiIVQVYNHAeTqBeWTSxFsH7TBABwt+oqggA8aQ2z+mqmG2tiwBkTdQOuDqkdeyOdnTU6OgToMcVVpvb9K8f0cfM1WLjEB2Wr5UPMo31uBMgYIQCquWlr2r5LH8CUtR/qRESw+VH1XfrsM2QoT0yhXFTP+WIrYaFUiDTxYKO1CH6rale9OY8CUvs7cKXkMAwESqt6hEyCqQVW7ch1ZgFNxNaNVYhFiw1cYWF4gqvQFsA76zeJkGWjBKB6TPDZ8xVaW1J4EZupKC7mNTDuOlv46hljW9nRDeCp1jagC/jE/2VYyOlryfnABPUDFAM0a9XIkuTaM1Seb1QaCHaCgTjyGmqL3OBmmdJZm+Ln4ELUFVfqRU4x5+dHk1M7SX5YVbbZdFDmCwBQzIX4+P5kWHG0kPgzgTkFCzchnJmu0KDchy0jCNdtL0cC6ku6nCLkcTBkD6faWfBD2tihdEUy4SbtyUg3GjpE8xERtfTftdw5lJp2liwYAnEN1s6rgRagJXbmWXCLU3CtFVC3rl/kCA+sCrqD4T25r6eFmhwW3kTdRPZyMax6tlCOCBjMOPW1sGq57YohQVMKCw4oJxQutGHq6n54DG3ABqgnLq84apOPX+sWO+QaqZH7JWx2r6WDerKg28qbz9ljGuFbeSeEcyuUL16Bi+I2asr/l3BtKqlr3irPKScCA0n2SjyqqWa6qNY+QM4nAUDpxFLISHcnlQnKcztKyPuhowxHVQrZPx4Cx7gnJGwGqb6PKzglVL7+dgUwLcFjgN+KbqbL6DrScKA8ny22YjFb4bQyN+BQOhd4XC3E6MADj6HnxzbZPVvUG3RHAooHW5yuRa4km+lTCvxDfW6cN1Ez/i14iAd/CypXKRLZoS2nJz0MLqN7AXpVtUapYX8guNZSakdHmvTzEdOdV1I0qVirJvpBD2ztCurGPZkYeYLFi2cs+yuW8VhhQul7yWNa6oi5N52oJ2LpugOTGGqSzeFGKZmXLGZNJewBQ1UIeIlvBlKFJv5eCCXuKcw7UlTczTseApTn/1guD0LPsKEcFpdTMyw+mINPOcnnoY81q4n7ngNrZCkqsofeHmdvJaJue17K+YJUTDjiHi4FqwD/nJtvOGZLHPn0RURoU+cYBQSTVELvLkmvBWH5QihZWoDWoAk70VYOPG7XDYz5oQVECjnDERi67U9YGTflz8ckAEfACj8SqoStHUmbSWVr0y15Ip8qqMm/Jpaqay5npGHC0roRYplf8LCxXJeOag6QoW31yi+iME/eSa+XmtkafHapyoq1f8gbZNFzr3hY/bE/tEHDFt/xgErbJDE3za4nt2eAuNXP5/ayUTmmuz3utaatv2nNtlX9bkFySqsWKUcuWRW6Bnpn1Q79ZnrJkDruKb4vnNUywULsrZAPqmETs6Aop2nqqp0BlWNkHuRxIY5IwMQy9IL6tO0cs4uh8GpsGMDTu2+Kj6igkg8ltNNYmm/WPEkYDBkaTxzvJlJb2vaHRI5duCnl9sjGpHG0jIQ6Pn+M7M2fpzpRiWPwgvvzTouzSGIuHxLdkTG65Ua/S7hrkTBqa7MM+qv9C1JdbU5bG0hy/kRC1bFMFUNk6IZeqqCGXQyjjJI5W/iKGWA5j4oboWgWKM1NltFPPx+Fgp5rwjsVN5EwSpXOkGJb9ost5HVMvz1pNY/SlkaLndKcOvDvOJDE09U/FD5fpRV2Lb03CSSwt+nkMqczckXhCsC60FeTXM1IKk9EmvSLEMqmZuoMdR92DKL3el4uSTXOE5DGZgeXGywTQxDLIeuTSXC15LJO5Y8gTNlR31l72SmJ17OtStICgl1mxo1RahRyfRDHNz8SnWlXKAW6U2eD8JBkt8lUZWtKFDrdrYHBros3ExzYI8rcyeYJsgg4dJkU7fAjUCFS9vGk4gcM1UsQyvcBnsAFAvXx3PJkWG/uK+DbGVe8SJQBQDfKH6VPQdL8YMV5FQtD751wJDC3+TRlGAIs32VM1xLAs2ZZiXQlxJHCdCWAt6yc5UIrRT0R0Zx1kB3ItxamSjyCvKRHMvBxG2cCZI8kzDoAgwO5ccp/GEVdyFVml3N2awOJQycMIYs6W1X7zDNmBtXrFyADljGvkyPsdpmNo2t+UfoQg04K4RaBSxOx7k1ILFndKPgSWrVijMrMLbn45bQKHVTzCaOZCAZVSBPnLbAnY0cXSjbWfK93UQf42Rwqr41+UvMZIQHfnVTsEzqn8ZtoUsDTLp5JXykFUr7LDOQR5z1CfAUtzfkd8VNUminJxoWDChjnfu4fsCBzN9FQvRFVtgKxu9JD7SCiIbRRyCLkewICSfVSKweTinQxoYNP3/jYbmQmAMYZOlDyqahMFbHgAKehGgmRFqTuT5RmwwyY9H5qNqgemozIIRS66BzmTzNLMf+z5FC4aeMAZVBbRxBel4AcbUGY4GRwekDyqamdVBSwPTFuyJkHw+Uv7TUWZbYVW8QhRVQfzDUwolLqm6L2/x+KWkBkkY8A4Ol+KEFV1AIUlHEQ1hSpgRWUSfLkOcdZxpiXrsisk+KiqdVqPbWhtRWtxi2CMChKoqoZcLuBxHWuq3AYUdMg30vWxzaBxBJdaG3K51RmL+jZgAEcbfFcQC/jQJ8QQBVUdKAxRbShUbnAGbACunwNglKY59lMvQC8UQF4FfPNIK2HQ1mO/e7gEoPA98ecYtmh8Bo4wYfljHv3h33syeBk1qC88Cp/XdvNuXvsVfvMFYk2p8A1Pqf7l3lWJDbcH1MCwzZiASedZY/v9jzzpwuvve/SlH3786ed///7j/98UoZSR/Prrz964crd5Cc7wEFWNZpYaqxs/5QzAbAsvsexK622zA7badrd99j/0uDPPvfCSyy6/8rqbbr/73vsffvzpZ5594aWXX9GXX3xB9fmnH3/ogXvvufvOW669+PxzTjnqwL133nLVuad2BGhmeDgAfQAYWJcpVK2qYdCoaZxa8OAHqkwMEMAJDQCtddb1t1X05aamXlWdVVe1CjAAGrb/6wYAVlA4IAYWAAAQTwCdASqQAJAAPmEkjkUkIiEYGu8wQAYEsgigCDAP0A/gCEnhnzr76zk+w3UP5z4Y/vluJO6ugP+X9qvzl/4/q//t3qAfq90wPMz+1vq8/9H1o+gd0ufoS/sl6dPsxf3H/v+lBmrX9S7Zf9j4Q/jHzz+N/t37qf3rmAdLfcB7o/yT7qfm/7/+6nsh+rnjL8Xv8f1CPyj+lf5j8wPQ/2qm2f6X8N/cC9vPqf+x/uv5PelZ/n/4L1Z+tn/B+3j7Af5T/Rf8/yC/lP/A9wL+df2T/mf3P8mfpr/qv/b/nvQl+if5P/u/534C/5t/Vv+T/evyT+cz2jfut7JH67O9qRMbtqlj4x1JAhk1k+t+I5ryzRrjgKx5fjXjgrcURPLeNoE90xZDhO2Knl7meO64Q4Vrduvo7n3g9NOlOteoAwxnbX82/3arlVD+P6mjU0gFNkUSCHlFev/TsugTfmZivSYN8BbrZDQDmCfynnql7UEu2yy0hHObcS+eERLEKqCJsf0VcQxSLFAnzBEy1ockeB/H60NjgTqKn5DpkWA5YYIQE3G1gqZ83FF4xq5Rc+qMKbGVerrVb+v2dhF47jrkj8i8NFrDMLJrYI8vDqxBrpGd2OFGTlKRhc31cWv/8i977onYT88Q8rCrIxbSSj3P94WRoKjHklDzTRAtc3TQ6sFvU/+eNiLr/6CXTtVUaY0mBVqWm1KZ1DlVw4ZG+qDlEBhsJK2D9H6r9qpDwWN8xdXh6TeoTlSfAUeAHyuKuEjbpUNW/hdkVOC0HaMoY8KqbI5uU6St0d47fx5jeb8EqyoPsTOCtX9xZdupBiP20QAJlQmxDUFtqV1m5ATa3P0Gm9hWAAD+/tAgcX/HBWA2diEG9GIgNgeD/HEakM70aoRxo0XXR1CZe+xfl7ugonja8dlzb1Ml1SjCSV811a+pYVOX/4ebsvo20srjVlYaOydeohNwKlb/rHQYnkJbzPLR8fVG1V9+aIItArggyxDJEIhpAzTmrZcpl+7W/78UGC//ReqTqXncWJiRGTlRvEeCuSv2GpFTp/k8rSBI2SLDgL5jCdatU9dNlcy1nIPbSV/K90ldFNCmtFGZexA2vEGTdsYWI9+ginMiqsv/bLSe8BBuF20JlFTH+bvRq2D1k7D3kqEDIFcWBWELqkGluI3YQ/ZaT6uDR3WHyrVW6YD12fIgKc0UAgGabxTuuVU7hnwebzkaTP2a/fdT8P35HKBZovOfkh9SBvE0G0FVfybIRJD4zsIw/Zz/NDlUmo4GUz+0Ddb+Ad646GF1Qy3Xb2KsWg9sf7aOT8YRol7MP4sHlujN32+g+FdGOcE0svSLf4/gPNDyf9V61yE55vMsEsTFwBZ58BB8c0emQ2JV18MRrFV6UAzfCfjRa/cDdv5H/NDis/+p0M1XURTCwCZWTtM/lOyQ4L+VUsKJP8FGwawgPFmTnfb56PmtnlIvfWDhbaVe9Lsc8ND/yaBzsH0Q+YnHQ+eOXlu+iPsYFzxyE5/SjD7fus5JvnXf5GdB+bpiDF7c7keCprYBkNabue17yuDabVshgJDtB88at3YpAxD/Gjce0Da/5zeoor7CKR98x6kS2VYpfsN/xY3+KNJnNfTU6+A83QhPvP0ob+j2md8G5CmWnNp+XQAcc3ai780UiO/0mqzb5zjvBApGvFTtQ6+EsJcLrOpuq4BhJ1N17wBD2jk+TUoAvCkRX54nAldCGTGtoGuYSHySbodGFrDP7X/W2akhRZ7Ew3isJBgm2mXfC6xaTSjzzfRzBL3rXC0XgkFUXmDbY9D6sBda7n5CNWU21xFYeB3bWV/NwwWqTBsUto5n+Ve4yVA7f+T6xhnE3wnwVXaOB9mLWYFZbShgd4Rmslk1NE0dbexCwWl/M65A7kyZ1VZmwCX+6Muh/LARVXPyULuhxT9k+4brfg4Bo4U9PcVwkcdhKKVyrDpumaHbNAZKyaNFEHoJj6Ehq1UloMdiT/T7bsZ4Kqj+YKgXibIDsD8GEIUJFpXOW67UkWuhhFnigYlvgsi7l71MSR/v7N5FgIrqyGiQuIdczdrd+UkEkotBOrhhA4QmUpK4X+GACf3QHiw0fNFhm3/u5N1hq1eeoH7bdR8tIoCnhvIFP+X7xVURV5pLiqh3WH9Rwk1+6sJWgmCZilChK7JoAXmsJBPutYseAaFd0tUEUxEQYc2UotTGB5FABrZRm0A3fbqncZNTkYc+PmbaZPz16jZcskrGsw36ytY2E6+8qgPa2buls875W7ZZ7aSVKc02ueXgZxp4y6B8m0YmPY7KtY2zQ2pV6r7P6WhmrSFp9ZXaWB901xfJsK4llKI2uOoy5K6tdKi+EuYUv3nVOosq16tC9B/+e/+vveGxzuJOwdEagSwGH6A1Ih8XB5YWA2u3Nqe+WdTlCDXyS3mjWFQ7sUM57czZ71p1EAQ0onX+xbS3XS0AwxwnMgSho5kfFZ0gOWRyc+h/xkJuVMEY0xiRXx9zEHwcMaQ+lHOjyXjNPEzkvyH5d5KKwlogt8GNQzSxA6x0Yd/gsCgaopAOCXa1YnHvYWbWqX6vC1cNUREg21R+oNZC/muhamqSF9THNBvAm/kg5//YfCpS4uFFBUIEjrg/usMzgDALf1sIbn3ml+BoMO1U/kDl1Y4vfztmDghncg9t87QIyHBvrvNcOLPjh1ykPxDzEzV0f295woy8XHunYyVmrDWwb4YyG3QloS/dZIm2jDxXqI/wi/msXIUT5O9vPMoagcvuf0+nM4pJRGG5eh6Gn60fx1fSC3jsKBMnIP4I+08tSu8llcESNTC1kBhu1Zw63LUWR2jmLKGKVA5iXP1B5qp8fCijcEi8zhrgM8WHHjNq9ehijqPLLGJUfM063WhQ+pcOGVQNI1Jz6DBL6QmQJ7pF45eKzD3oNZNw2CbH+eqa+eeEMGQ/XYmEpp/t5d3vM3RS0vSRnH2mT+/NfKnzWf7UM3BdAL/sCQyEoD/wjS9XHxf+aaui5VIW/tDJJT28pGzeSaw4FmW6bh1IfHN0GudXpmVSc3qaqOzMCyEGVqPpCn/113FQhA8LNncw94yHzbaitGt5Z0N4WY2w0IgTWc42eO+sOMWPBfqHjJDG5wbRiWGj2kE96x2zqGAd7oTO5b//PLdbJHLJtA6avWTwUfxb48WbRBieK6X+wMVtPqKVkDLtWIIG2hM5CYRnrdzEfIBUfAfORPVdbHcNx2E1jGH3yjZJJRX1FfXRtAPFDh9mGLK8Qbyt800SO1UIZD8JwVC763P4znUMz15m4rgI1yEio9nO6RNHZo9gNl9TPlZbVI5F0OqYhPXKR0HWFx+8QdD7w0qLOwHkynreMXI6MNMvxzLwvizQoTh4qY7FJm8oaJWKWHcoPLpx7UQpG1/I0hPRPe6GX1dbO07U3M3GyzUVcPivzsacqHvR9crqSFCnHeFKgrmVyn+FDDoe7hI5YWVKFtCwAvH/iDAgJPgN/IMqa9wrF8YdEkUubbhsnmQgDgsHtAEBT0Nli3KLb9UEu0R0Y1ba0eSfpuNf2zw49EXjnwCVaWOZIZqIYDjV/m5CuHvOMYL1JX9udtnq/6zv8cxq+JatmqgyJmWMfi/kSo0atdD/hUCMGRnqHlEueP4fqzpV4EvWZWTi1JmABJk4CxNfykGh/q2GfvvI9yrB0QcSgMRAXNmhBmCyprZaoSH0+Tdg4SPs7OKsavyUfETgCNsQxil+Q51tBcSNO9p2Bz/I23abqUntgNx+xmULhULAXRw4FU8E/m+RTHQP/uod4K3L8G71PXz8B5c/L60NhjeiD/eXNOoGiUqsSGaH6GTSpMU68UXphS5yZ8ymtJ1M8fFWuVCXJfu8Sp19sXKMc/3Fh+w1zRLQ1Kz2xTpMmhdmXebopbQLsLFdoeOItMS2B9jyl2SKkNdq77CQoqJnOf0qhQVzaj/t8PhiyCVQ0Jzogqsx2++BmLeUDq4WE4p6R/58tqUn9VZTi/hGCRz4Q/3XKDRi3GtYLcOFQBKrDZuIsEyEpWH4e+5LDDCFTNlxC2bHpn55hPuMWxbDwzdNMKzJSma4TzScTIBcFEzBl1kgXjPpksnhl+BzwAsmdoAaRb7mdylI33M5axBLOfMHotEOPME0RKNa9OlNMcRjhb9i0NkOXpw+5agU8fokGsFMr99B7aH4K6TBvEgyZdmfnDig9udLS06+tOAS1oICjILayhre2FSH8SlCnE9WoXqu1ZI/3DnT6AuJM1CPMGFnsd/5Ny2ctkBR05RmjntU0sO+XrxofECQsGwUZwNXTSD/5y4mFTYsnp6QBjLt1gcuuY/h58ilNjDZGhRAMlLgaZWOOjALoLy8URLxZ7SRBfC1c3qNXbd1IwnOti7xIPRXYoussk0BnemNFDjrvw7qgFkRZvguu8W2W4GLl99QRVvFRV6kvtYrYZVTtgAKMubQPXdM8yceiqoGG3+uYWZs4lVR4voX/0NbRJmAlKOvLIQ1ZLGyhe3KO5h+8egBtmG1QzvCIL/Gh6gighCZ4U7xHUnsuZ4+CzcMuCPpwBC1p8AmfIseiz6i0RaqW0s04tm6PwnLY1bJglL7juBaNqnireD8N9XTHYy2DEwMVtoJbSSYkWp1gpck50zvOoNeIlUfA5YChsHObidT/ZNsq3feSz+RlVpU/3sdz8dj8krD9U8Ysvd/IqHILXFAcjGoyFxK55Hunmr0KuqG01l9uvKYBdQAV3RKkG9NWPEJPlJt3NZ0m9neKIdLr6Sl84rwoVZF3PcA5ORgZjydRcQzy9VdAcomAayzlF09OqR0BVBODA+qGabS0iuN5NQ89lj4fzcLGPSrQlmQB3r1QN2cL+zMQ7GCpQ+7f4Nor/P6hIrSWufTUPzQeL7JADFJzskMHmc9ceJ3giM3jTl9VhLh+8roV+G9Js2A432b+gWG/+xh0pgLPsaX9ofnZxlgxWM5w5zN1dsz80eP3rKlJ/KSAvRAGkmYfEaak5Gtwkvkl5OEnLZCyBp5x2jZq1nYpovOC7/lqrQOWqg1g1xfMhwGRKRRpOvstbJEv6uimWq93GO1Oh1+Tnb1ep4vk0hsPmNQGwFgoObFybGqTHOcReM1Pt9rP0U4QOpAlT+Yrh0vVwP5QVZLzTJt7bjZLzWKOl7BRlOD7tlD5Tt55bwycIB7RSqeCunRyhb2mDMCq8xH1gBVNeUn9iGeyeoF8oi67c4QhMQ0B8DE7fsfQzc6LJn8Me7UyONOiSaIMS4vKTOMpiEpQvXkH/yAA+aSJSS+sBkkucCWDg6N31IT9kQVHrczZRmXoM0pAc9zkfB/rd5fhmaSLDDKdDLEVqQiqM3lReqqGm9QfYF6ctlvafcX676T7cVbe220pPrxMLKqPln9a9L2v8XII8esMwrQRuWq1y8z5mBsT7SqAiI0k5bSeqy6Dqyyv89QtbH98ltyq8VGz7SOvq/CDeq0HVQtXgKSF3qnZ+pB3tFOR3+iqfm6IhceAmh+m4GlWErnmmKS2kt1XxKhVHFr0/U6W4HiNXkAlpibCVMR2UZXT8JXcaDZDXkDIGygl9NKB+kuLLqHtPp7AmWAdvjRKgI89cTgxJAa9XvlnRfLIy95pIISvqNj2Sfcl21+y+QMONg2MS2D/CPiXSngpePy0D5ZGK78ybxJBcDhYrHeDVT/CufIaJLzxBAN7YAm22Xa2BTtQ65FzPqbaApBPcPMkJDwDczIxcYjW+YG/LM1U7FgnOMRW2tcZxUjviF68v8Q7Esk7AztZj4WEMQh+aOtLExrfpZpR1rhujjM8wlWH8F+egw92SuidmDzXftO29DvloYGr7ovNY0pZE8dIxHfk87iz8V/XF67sLNuEiR7DFZ3fPEporU007ycUtBnRfT1VMPON8b+Nm47JK/bEqqb1LqGVO4Qsk7I5mUrZmZjm7GpbdDAXp9b6t4L+Jm2G7QuWHIWgIdirTilgOFe88s6buHuSv3sf4h1XxzDNgAamgHwtSOK7ezHi6udRXhKl2R3s8jGhzd6KMSvdoJ7r5z5vXtp/eX9xTOi897W7+CiWvU4g0x0KOeJhjbDA/Rjfuw7FlNDN2+pwgXjF1HV4Bm/jm6Ent+uIE9kSOGZznlL0zb6qBR65rRKQVjd7sLRqkRUbpLifTdqz/hj6hvXbH22wG3Z5cKGSdrzF38/xXYIK7xol3liyj6ZeKsClhWXRypce44/OlhD3nBEOqv/FoonWzgWqGziH5qsGUnmqoXrMfBEuc5+wt4cdIM3/4cQ8ChyeJTPoTwERGtIo4cTIeHMcw7Ie3fZuu5W1lGmJOvaNo4ubDcXr6fi3pB+M35I8o2qR6J5iaXiYP72XHMHlQwASZT32Yg+vyrrZql63aq4hXpCxP3Mx8221dcYaAtMvREyT7KNELPJ3zeQu99tClORQiLGl6qwMHhiA5A6NmWGyb5DsrOoFup5MxQfZZKglSvUlkJKL8EJ3zOIQ6QUGrYx+xLsXH4Frt3U6m8sMfYdf6qhDDplI495Ut2n0oraIX2lQ1NV5W/cRIWS/793UEIH9mNBbmeojWgYGvxkSi0NUr/gjBNRJowibQSshekokdU2pYOUQzV0UXpApOXd9EVjaw6vsexdTdzmX8z+I/MezNxupsL4jMly7pj9Abc7SA58xlzUkbrQVj6dYLN28htLx1m/LGMA5A5t9cl1K24Fr9vM6JLipNB6g65YSaTFLSJLJ4YwX908Gv2igKm7hQg13/mx7KLe8jWnEP1kcldw+BNYD5Dmk98nOGjSIlICmD6OkHz3wI7QdWFCp/CsBpmUNuiakz0Gcck+kFWH+Fs0Rtq9L+kYLu7VDGtf1YcB8ONN/55iLaGYfP9h9nCo9/oN7L3kwpTZ/Yw3p4Lt84dWhxR/Sq58g6G9f5MJXeDzWcyotv/deqLyPycttzkvRYR+h44Jbu/QTo60TTc/Pv+dQCcwVJ16tNzuTieA32e+oU0Fjj/7Jzn1pWMcevHTYy/c5qNINPSPJmqxRCyPHjhxdVMPdfNgEe43V/NGYybBN4VzK9SXmFhFg0LDlxf9ZdVM7xSNwDxIVQQVxM1br5PPSY7mhWN0Z2Tr/k23M7mD4NPOAgAheVx/jhYg73KjXfN2kOPL9EJdFQAdiVPGkpDCM+5OD/IwFz7k37PF5w87FzKFAh+XghdfRebjepupnpDYwLCt6TePilpu+Xix1cz9eQMAO95d8yQv02grDPwpspeQ6aUqJk3tW57q5/5ylkPGk1YCMd1FyZdsR/C8JSCrzyrubnD7gALgMCiQKDxUSuMWq4a+wWUsUzHzXhUWxI55nfHNVfbpVrwDUEo8wAeW5zB73XDyx9rA16h4YyjTobA0j10WX+oISSSCV6fyG/d/X9B6gBFtLW3olnNuV7JivQOfeTBFUNVL02pz7MuANCmBZbqrbBcbVFhwtCZvubVj2tsHbT9TTkT5T+oDtBK320geTwsUB4KgHuy0Fm2ZC9AjFMvUElyR75UC0BVWNS645lY0RUDDR0XphpTAZfsAlFZknQliPkAA", "album": "data:image/webp;base64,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", "weibo": "data:image/webp;base64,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", "settings": "data:image/webp;base64,UklGRtAhAABXRUJQVlA4WAoAAAAQAAAAjwAAjwAAQUxQSGIMAAABsIb/nyFJ0j+QVTVejWdt27Zt27Zt27Z3z1zbtjW2ujIyIvP/PF2Bf2TFvbo3EeFAkpy4GaRA8BH5QoAhD4D/lwUWtoO5xjCfUQyYN/BOEFJmjUaj2Wo2G5mUQnDOSME+DgDWNSzTnWXMZ1MYkTVarVYfK7R6pdHIskxwRg9kpZgTNtFR+1e8qRBSWuaIOUaOGjVy+OCBLWHbKGkJsKTb9w4Ln6GQAiyw7fFX3HL3X197860333jthb8/+/i9l+2/fF8AQU0z6LK4MTGSAKvd+WNPhYhVWZqyLCvshGryW2fNRRPvOqzLMJoK6Hv5NNTtnp6ethVye0897QLxvWVI4qxLOrs1Q96GDf4XmrzQvaFwg7atUDn+vGjEQtf8JAqjwEpPY1sbWtDG5PjaAM6pO4BklIVW2hSViQk5HgUZLYt1Jc0YrUwOch3mHcqypFFULxCLv25B3T605EVUFlTR5ej5IBmpI8UEDPsNdRxKbwQyWGwL3jVlIRVScJGJACvOKl0MjRyPDiywXQiXvHuxx/MK12YpPac4gy161cYQaeNtkHmug5AA/eZfZIjweIzu7ZsL4Guf+sBzdxy5EoAtnPdyFKpIcvwLSJcMYJWr3x4z4du/Hj0AZC0wcgoEwFb/nomdMOvJUZA51ZsGXOysaVGSsvGVhhB2WSdgkbumIVYlIr62FEg7M5Lw3eG5P+e8r0DVzvNcGfxyVZDCqmw1xd0BnOCn+nKwsCLO4cRJWLTzwvIYv2wLwrnh6oCxABIGv4DttrIdUI4TdwfIhGxIgL9j4YeQKMrxQ6EpOqcSrsGyY7sxHePL2edycKQWfIUu5wJWfx977JRduOpbhoAAEEufNK7UZErHWfWcOAxAcljsWVTKNb1XFD47LHYX1IqwkOyEGZh3DkB7PCL+tO8cy5/86izE0qrb9OIqYXX85arFQRw3ybqjLBfrJPDTxZzd1+upM3YZmo4G/A9W701AxMJ/8GQKxDEX34euf/VJGz8ZDLJ2JFyGSvlT1qH3ZqIKpQxdtELEonCtNqWDaePf+zNZMxkcj6oI5ZZW6DwQsXgvY+49k2XpStHGJ/rYbisan25X6MIEgu8wgxKD0ZaWAdG90oP3Cy5qKI99S7eeXPo1fOymHvXs2z13XmnjnZLz2J143eI+7SpOa02Z4LV0L5fCB5uCR+HTBuyeG2VqxRh6ypRBvFXXy0DU80MCVp1a9mpZpknpu6V7VgMek+uJxYC3MQ+exc6dGg0hEb55wpYp/G+DvCBUJT8V2yaE9eikhynK7UDEw9mw38oiRBlH2CjifRU6LZ7oL/QV/fGhmHuKWuoW0bdyLVZZeyrMtGWtemosD1Z5+AGwIN4KkYlIi6zK68FW1TIuEuxfaBE8jTVT+gn/ko92dXI8nMM/XOhJ6pNCjugWG+tj3w7R2XdWVrb/GYg/7aSL4IuIWJvpnpVA8niOwFxrKgFbgum68JfUCt+1axexXmHBiWURgCh0M2LNDVHuBRnvJbocPs3eFZ36/Hm8m8/xKS651R0UhxB9X8Q8RJlCIHmFMYuwTl0nGi5h6bGoQh8pqi6qfUHyWuBN2G62LnzbJ5QygbxrWMbd78EMFopacCRq490+RSnwT/0bVl4dcNmAszE5TEAVvjlYNn1dm7FwkcGt6HTkJCbOIl1OXRlagrN4fB05l2Jh5SX3xWXa8rxRJ4INH4M6BSIceY4XQ7MWACwyOAILkxjGXz6bovp4YKNpvxgjiXd7IaWQvM/7yREqRDul8CbgBC45Fe6rRG9rtEkWN3r5pKP23XWrNRabG9wOyCASYN7N9jvxwruf//fLoytS5TiRHI8JaAU9/be/HjkUMsHDSJjv5tEVOqEsy6Sxkqrz5qdERPx+Z8jCCNjvD8RC5blSRVH/MZsu4GmNFqqNah+QIQQcjNh2ugTL/43g7yQvpyzPhB/Blpxucm2FcIU8sYMnotv4EISA27GttXG0VkxsBdBE4a/zjB0OXjiM+sPfz9RtXxRxxkIXPNQfuhUIHxK2rvyaGLU02IzCo0OcgiodNSbCZZLN7HBhiBt6KR1Nh5hfIrQgFd7iR8BjqFxHlCLGRFjm+fKwF8b4f7EwSRNzw7j8Hbi3W67vO1EkcCNTii4KLwHzMuR7TNcf2E9z9Hkq8C0GzMd8Y1LGeXSjeV/64LDw+NSp4+OjzM+iE1PF2k9NfNwIMAF10rVQU0ez9KMAC/5hNavSJL7VTspmMOIHtP1mav0W5CMwJN7hfgZ/7WCMSYy4sxPgNQDwMddXIdIpiE3kzePnBWBeBn6CyquUgivVm9lbz/kzcC+NN1FpX7pmglWprnE/CH874kXMtaZqDdRdryZzRaie8zi2XYg9xkk1ZagcHqoHXoM9haYesL08MSnDaNwkxGFWoy95DB1djR8JzP9llZlKeXZKwaQWh8nx+cArU8Zb/8TZhY55p5gWlFaNMRuB8CNg1bHY4yuKy7Ql5KJ0kWN1LAgGoX6DNb/CUil7tGkwSi7PRiuV53muNOKP24FghH6VYVdPQUSsKq0LXXPZ2p0RCrpEO8z++KyhICj9YAJg2Uv/+eWPv02cpREDySTRZuJ7/7znynOO3WuN/uR+OS4B2JxDRi259nZ7vYZFqnXm0jME6II5B4AdMs5oMCYb0jFmp1Inirt6Uf62VLN/s5FlmeSMkbF6dWXWbDXn+gQTE0o7+M7moJa0x/pSCM2d4KIJJyWBiUCbfHPRr0FXCM/mkGyRCWgSrZQ61b73BvVpBV9UhIBARgOeS2HlGLQetx70ywSLIZCZwToTTH1fq5hnOCr75yWh5QIQ+x4nY0O+xMKk0KKJWdDGj+fn0jvoOQopmn/BPNXuQmM88kJ/Th/ZF1ois/sxT7f70uMX2niz7Z6IeAdnCbgKlYnCGNPFD399otwSJFUcWxzdBZWOJpVXyR8OYJz44VXO+n3sj41JraPO+GVfkPQvzPN6acuqMLGUqaCq+0DQh/mAhyswTxVK4+qtJtA3c+HwN8LaCY9F+GIgGW/pJ97Eohb8jSWPAXVdSN/HqzIMpa7DX68NE27F202EaIwvyvHOOkaqCni8UvV89+Kzwfqoc7Mdeol2DBKOqjvboU5TfVt+bpV7LNJPcRg53pqz0I3Wdxfqpnu7s3bi/KaEU7sRRWNIKHyQCcbIAj4Rzb+F3bghtExi+wOCtnkeNO/aCv/Sxx3nQy73XPjclqcKusrgU1BT/wSlDPDp64NAMDpuyWctymDR71GVEUREdDto+u0Iq1IRP6/KkZXGoaaUKqY2QsYZSlA4fmWQLKYMJsiq47EoDWFxRFc0lQgdt1ZwAG90cZzBulOw8PoiH6qISIZV61JTdU1H65XfUXkvtbNUK8RCacomFNHKYIkFIZHj6I7WDZOw2IfYDl/rwlTPvVuhUZE7sdeocNZD6z2BhQrrV8u6Wq80YOTbzghsb80NL2Rz7vLsdNSRO+7Uys2YhzYCEGdpexSuO1usjR8uWKd6f483YMjfUenA5MjJB0IrA7HiTVpHU07djIGUHLb8EVVh3HlwCv89DKRH68t0WsfZdVh6ZkYVBb67MvRtNfv0gYUnVVaSUKNwKfDrIa0+gnEJw59AtOYJ6iIv8aY+ICztBlxyOEWhyTu9mUpjdduc0LeZZVlDzvsjaq+/pBQ7Cl/o08q4Pcn08F8QK2MqxNnHQ61K6oiC1Z+agXZ4aytgDdkbhJTNN7GwoNZFTS+PuwM/hYARZ7w+tkdN/OC6FYGzLs+WFgArnPbAK+/97fLNGyC5EzK4CwvXgRHJ8UZouH5aAvD5V1594QZY9dBuiwCArI/1NsM7a+88LAh1nRAnQuYZpysy+2pIkcR8ciFlp69Fcv9Y+oM7mAg/rhVuDxkPjH21hoB2GfB21THO/GxubRbhF7SZsgQInsZ8exYsAmmBw/yTA2KCqOrV0JljqfxbA0XByufM31o1BDeV49EgGSnuTrqWSMC6SheGFEpj6ev9WVQeCx9ht/5WIiCnYOFxYtZ4Sb8/m7AkiNDVtCu/8ZCuAqWBQZ6ucj5aL6J8wf4TEqURR28IgoXo7n0aY3RAtn9pJrqhQl/4/Y4FQTAKXVoziC9mFOErnnj/q59++/Nvo0ePH/vH+HFjRv/0zrPnbT3CU2R7Tmvna7dWYMTTR10oAED0m2vYiFGjFpi/99t8I+dp2MU/5clJ/W+lXDcvJYdQ4FLy7t6uKZWMzhyX/zcEAFZQOCBIFQAAsEcAnQEqkACQAD5hKI9FJCKhF0t2REAGBKDdEFnmHfdH0CRH2BCUwc7L/oU/svqC867zKecr6dv7fvwXom9LX5R2aTf2/6VfKH/N+F/459E/g/zG9gbI/1g/13on/KfvH+j/s3pJ/wPE/4jf1/qBfk387/035a+hDt2LVegF7N/Tv9l/gP3d8/TVN8Af8/3AP5z/S/9p9t/zv/pPEQ++f8H2A/5p/cP+h94f0sf03/u/yvnc/O/8N/4v8p8Av8r/rn/G/v/+b/9/+f+bn2Jfst/9vdD/YFstrqibSFnB7PQ8snruo6GechmbjnUaIFv5m82Vri6puiJ0gvIlwTABMWhcyWEa/1h+hQf/1HvRp5Fs8hEBR5opcsWsm+wnqIbzf0L+bzzIVJ2sMeaqu/CBpJ5ZOU815B2yfJPIBTLe+i/vHUaF3BbUAilR0oYQ1hk7YJN2LMg0lGudCHe9HnYFATeZu9rnMQKCgP/6aJ1zVQPH+c1Jaj9Bk5v7yuOyOpiR0Dr8CWaI3Labb/RUkle414AhOK/TLGlMVkk8T9aEf42bh6DpDKACMtgkRM+e9qXseJRDsYkjLA5JCvwudFWUo/2cCR+aFmjhy2pWJqqANifonKS/zb+QiCQFKtrBUdEA5oXSoN+S+hD/g4Zb2PfN7VC4c3R+qMmAignvmif93IQG+z8xdA0nfRZo9D2j21WdTq/MSJsZYtAIKLrATCtkchNSEz4hJnD684JJxpHgAv80wgUlAg74eZrxZz8sI7LUr5jqIrlYAP71IX/VQQan9rgMnjHWpt7V90dpZgf5pVpuarLosYsYj6K/RJjnTMZH7nu3rHLgjzTJEQCTASnGvPyhi6R3FfOATEgnkfeC6Fd+x23tPwB8U092GL5DALzj37GyADypP890B5YrVJyVy+SZyyoOpDho4r54mJ+RNylQ95b7Lb0MjT/AvZcIeLyLHtAcsJOOumf3/hnBp2I/8pYmMQejzqTOejaUDoRSDId/hzj7IhT948TbIm0LxKngTUqawY8TxJIS688OUKlIPspHpGDT3Ho7hCEPRUp37u4VGGiWBjoecXExGXbVcP5LP//+ODdX//+NNKGMciE5MQleI/3ihvFtf/EpAnE2tJD7ImpWRX8hguQIk17VkRU+/gUoEPacek4i7p3jzdbn4snw8OaLyK3GpeU+QaGd2TvjgVZzwnnm9o3Y7DGH5iH1FNwMaz0dwqH+2/Q+4LL+WgeZI2M46niOfrCijjj6uHr0Pzwjpc6v46A9nEn2M0009AJpbS38P48o2tvxctRWbpCc7xfA0aO9ijFyV3eEDlJEl6CFzzbshJHonbBQiezz54gyyCICzMvz/6+eS4jgVMRUxT8PXAltwgvzF8qcmhvLtHLxehHzL7IaJlabM6VOtm6fJFzf7L3RKUmzK8NGRZmIzGwWvkFgCZ0FAk+LQCDCRVv6hMwIfSomhaTOjc2kR3i/8dwr0cjUerP2BVu3IccTDN9XxVG8vI6fBNTaZUfZMly/D8TDY57CSWMWbT12iiLoe1Mkld4TIzdXUiFLO+EMDPlh3Eppxa6vJN9p4aHkn8164SVQHiQ7/jejdJ7jz66C5eBsgKpDkl80eg3TkRis9akUwOd3fzXOM1L+CLOmdqGyCpX1yfNZbWkTU2H56/qIuay4egemXIydIhlH2dydpDHWYBALUIMO+vrTNjCJ26ozs3KQBe4SV+IJHl0aF365xo5JLIx1rA56z6yXZoTiE7j8KYXq/iiv/sWmh1oFU+H48vtp1aMUlDSRfxkLeyjGodgxFVf7nYpPzGwqVxV4z0YakdDYLwz2FNYsVFWNa0bCI8SXEPpyf73E4bFUQDLNHGX7a/nxyJbCMhipj/0+HYxJWF/HaAmxyTHp8L3ziaenJBf/4E8NZFw4hMXdy6zrzBG5k8qAVkEvCswu4NrDRL685I3xagrVLC+iIBZ1PJQxDfpU8m84hmseYhnTlI/T537ydkzuy9td1XCqobl0lixDYcOApmKuGXzkBMTtcvUcS5N7FIyARkVPbkv4/vZe2s8u9LFfmdoRVnQhiVHu4abltzovokHzCPZN0Tgk0+6txGCDDxZ2sLJgzU2RDUhmliGAIxHJVKLuzRSGucVNviWLDSWi2+LThs8DQB3qCmwDB4DSZCKcpYLMUV/8t4xgtyfDyviU6HuKMOsTZW8HmpnjCRzJpcOfwIMBcCtxKybURoXhpIjfhe2sJEdOsA+WM5EMauX73U5rb96COfM7tRBUa1v3GjMFVxC9htIppaMm+kyJtH6kKVk7udOKeb7SrmF6Bz2ApBFWsE9lONiGc9Ny4HztISo59FaaH/Uo7/lygu/9u6553FE+NRm0wnrq9qhvsQdoZOymI2qoSoH2G85bxljFjlGRDxoJQoRonlrFwelXIwnuJcY1prKuQP287N6i719hH7ha7SFWMNDNDBEHsYUeQ9N5h8b9hSp7/modPkQN5BmPXREQeJAMgAVvjKCo8/cQjSme6TdISOS5vyEbT/Q+H5tj3pcllQ1M0SuC0oZ0ll/66097Ms6vD18i66c32Bwr/XQL197Km41/ucc7iGEDwTZvcZNHYJALciQmfZGb0D5MxVn98u/YXj6VlRR5hnMB0iFRs6bjFzL6MU36zq/jeajBqF8vX40HvvVN5X7IYrTaY1MGjZ/+HW6MIphVHTu61uB8mRwoD38EaGfIDddVA7NAuIlqT7ZIqd5MzY4WNXVDmK+5l/S7gmXZBK3sb8J6sQd/7TJIULTAPd3m//I7+UszyAYFknYrBLlGYzFEkhBJmEfk+crTYnYvXbh49hPjnXmXORSW7k5U+RAWT0K8m0KrP2mdQjjQsXdi1dlXPfR2TYPjDDtDPePW0YyrSyk9wxWvPsZeAYEbaB1kXVG+YgCM4E/ajE71nHYJrVBgK7HDOkQupwsJeDbHv1U6bDcDT+MkuneLR4SZ3gpw5/ghVbodBkih+PZsqlS0jIj6hixWCVmMJQ7onMaSfEGn91VeVfLGN//FcLDB5Y/1OPcS/25ucdatzh54jjdpikLA39s//GPTut7+Il9urtM223/R3ve4wMead+8Qw/WeUjds7RSFR0cL+1Dm80TEFm4giQTIMyX5psfAdK3HRxAN2P9TgfcIDr1w23769dxi2h/hp2SoWXry+LUk87pPkGFRMKxckwAZOrPOYfz0u62rN0TeWL7g6SSZY/1JIgB68DtO7tFOMGehtxK1ttIW/k9DXrwFB8GplHApj2RQW6YSTC4weVxjeUKqtCQY1DtJ7cRL17GKeayJkBCbhRHWVaT7H5/DptPzFeIdlItz8a2MrC4qMnWrorqZNSukkiz4nTu1IM1rh+M8OzPvyX3KQ9E02IgxZjEiCatUvycUyHbYxt+t/iTlAlnBKVw1EygdBhn1iNPftTPmcUL1jUuOch36gaalDC8BrLA8FAvGili8o0EvQLbVMVHvCNEDdBwY7anWgzJXDMZOJwgv48puB1ugZDkSM+pQ4uJDZmhNJzYVtQM8U/UR5+c+Wkw29JiZKWTWWSsVxvIDnsWfAq786BEZj/g1BwcLcMlo+DNGshdAckAvZTdZhfd6GXCjvagr0mAXyP8p+1paMDhU7YZztU2ubtR05JV0XqUNtn36b05JLLluFLAbVque0e+W23W7x1SXDQ7lE9MGbDrzKLQrwhMQ9YWKYqo0M1mU01IhQLyP9vfz2gaZEsRT0dFM73zLtqbdCZOhxwUX9/SPYA8fgRsLoTh+ZXn2Xj/3o7Pojc+f1IfJR3tQujnunLw99x2v46o3N6qEHs85aA6TJ/bUBekbty8Q/dHVnH+J1BjTudbcYjrJvWwDEMTHDlFPGhWrDFUup2JKVVnpxDc3siZO7uSCJ4h57gv/OwV/FdqvqeAqVgBc6Yuu9xEp5CQTbYWUZGgT6EgwTmurKSquU482PIYCDtVogYo+3q0g11+AKhP8l36hGfJT0mu7qu18OUJTZnzaD7K19gdU8WFfE24RWHFg1LdMvV5Nagh0CSmlxfL7/FJprNm/HVsKekRc5JjzEe659DdE6+7Xpyb1/o1Fs+IsUdZmyZGqkhzfJz3L/WbG6sYAXJTM44v7QGFPz/y/gawBTd/UDYWDX149mcDioD76KPXSgxWagBlnl2h/l/YxjBz1I4gX4ecsIwKh7SmMmydXgl+DytelrMEF3MYJWWv7fH21xQh3lKQ6mI3WnfkiYRyfJ7LF+eQ9mma+0D6AxAncHRQiqocugP4W5DvAdjd/5xt2bYNul1b1LPeaFmTW8wPybUEbAxioajfwsM8niwrBy2E7WyQq4XyuLIUZAA5u5SBNY56pAYa4/xlEMB2e+v+GszQiTTwlPnPpLmEPzLDIn3ZoBgtg1W+L4mptzEcZqBqox+1yS/hcWUNXpXV+W35hcm1/KcUFNk5euNuxbQb8/nFkRm3U/OeeF4rCyBF91g80mgJG4GQ/T+DmYNRCAGtQ7H5eWvf+MhPYmE8cfoouIbKq+Grng7wYNOl4sAqsHyWe8kQex/Ca7cyxa/FLDs0F4/rirbsVNCMOPGeOvgmAckep8+9u0dbl3mVaBKY/d+8bah3g3F40WcKqpWuht+BC2nb5e7o+6h7vsmGoAa4J3D88JdmiJDqfz2Ynt5SLXDzwejhpS5v4WpaDqhWWh9vHP6M5QKBI05OjduBD7hupWuInfAwH5ZnrPh9AI5j6DEb0azmmMmXrAYh67EOAdEOsSTG5LceNOH4cMFV0ZHiXADCcY1MQLSbh1zJ5qM1zgu5WoN9Iq2S4NuiDBGEv5j8MyqlTGwFyLanxx7wWyv7jSc9SUGKMfkThx3iX+j9eEalPHrzYl+s93/zl7n+H8i/QbMJDcXDpRPYA2/OZke+hA99N6uBy7H4hABbHRkwnw+uP6PdBr4oyqOh+v4Xg9nM6//FBaBn3fTuA+d+TnLq+i7qaS0ElL44/+QHqna7unQEp9/rMKLwhWqr9SNRNAsVRnGSBC3GlI+w71+rTM7HaZS7OvayvBj2i57IwOZOMD9BqQbsLsyu1fjThmakC2+ZHxX5/pl2HC5OtJscYyhsvluiIU0QMCuePb7AZGNXBwGoebzgItDphXmfmo5SIyVUcCYFWo+/klG1uq/CGV+g8uPP85pd6vwhBwXO915ZaXqhlXI/nQk5/7m1es1vkQB1cqVuMtf0RFQBOhsZ5H7/ly0KT/OtahNTlW40W+2Ql3FbPpw8QeNYeNP6stc/r9UJ2aVx7MzqncntSHnTqmt36HNxUuzDUmyMX7R5X0YBXhmShpYaLYchVIgDlGCMilRWwFlyFrUxXSc93BeD5lXy4DQPV2ULkHbyhHhDHzG3ci4SLNT6BRQooomTjuzOtFvip/bWgY8LATrZaBjC/gnU4TGfcnwH8NuahbUWFU08YKiXYCL8OEBGGQrVul/guPavNOy517yz4CVFQb3d06uYtrQGKIZSAvexvmqDUUZK/PK3UPcA8meflOxJKVlmafwxKXUvUBjlUFcgU934w/ETA1HNzEqE43QFkUFJVbS5CX6uAVkhw4oIhEooPxVzv1NML5v7Yhn5+IzByyvgcmDgFDW2zC22gQf+Nh+W1vmKIxWmO7kGB8oRsIvEIavB3kISDLy4HYcZMBkq+4/+MAvaR/wkIkrMdYqICEHfFFYRGVB/wCPixdGYGFd/fsHLHh5nXJXF2k8i51+Alkowl9sFs3SbOy+q75CZ8k6IdmSJk4eZgw8oMfQOYfgF6Dt/wrI8mKpE2C7+pv7+CoggUYXuM1ZuOQstmqkftCrOcbiwAvIr4VElqJfIVjE+hgceWD0q8rVqkK/251GFyvLM/WS7kqEKXWRwrwoFSUHNXjkJ+Z2v8zyc3o8AzZDCyaSTIV+SSngxNzqVObNJ8wTcJpJiKA5swsjK1D+asz+3P7eQ77IztAgrlZcYsgiI1i5q9CVp9JleWAsT8xr6/ohmBhuDyrl1fhDHNXZRaclTud0TQfuQqTnk1X/4OYraF79PP+hraRUooFQ5ZM3zgCff9VBgZ9f6wi+7qfBv75fSODVOe/AZK+8pH///GnYErsZR0kXp1QVsHT/uayTFgf3BCEYWTrV5LkknxTVNosuL+q0RGLyVlDJHNMqTErw6xnOBJAiFgdBTWNg4FYjNnVUbA1QK+pmNB6V/Kp0bp7+0SSZeg1mqAxa+oLL2HpaO/FY/bS7ZLcUWo8c9HqJWWc2v0cMOyPqRN+MHACBNDkxBvmCMB1+sDZGRZAkIr9dde0ZwCR7Vnf8deYEMmmQsUsqpHKrq4fi5LcZpdLv+kUxAJakw1fWGXLBKyQo5gyyoFVGzOejophKghugj6EsWpwtUhHTJ7Um+e/+fEMLhCoi8+UFHM4gdeIupiileBkg/uIp7rFstIt71Qvy+CSNrJ/iMweP/856Gp4wiAO+Juf5FWu9+Pnwp2oDkZNDlDDJeI2Bhd9zD8QKezPNio7MUY8yecP6zqReVLkyQuHsZsRAjSbBQHepBsia/yHts/luf3415zqRFCcslPvlAJ83mh8Nfph6mkJ/WAu/Mnsg8G/ivvfSHRJ8vmo2+rBDxFpD7yW7uOWz+CY6MBPgOGuG6y/D4bhwcYeqF/kjpKff0Fld13F4EGS6c8MZDwwfx0yzM5knsnE/h0CuYLJpYC4vkP/7Hq0Imti/+sGx4SW68+raBH3HPT6NkBNXq18h3MG5fPLNLmA+R+IM26/UmY/QoQ17D9nIcJOifLWFiGBJxyFM1HhzF6PAjuJfZ1zvGxXxkHZ4y18UBHrYKCjzKz/TK9ZDpZDb5lQqpSDVYLDbQ9kxOZLrgl+dxRznklfk99IxeuYwLWnLzq0CQIQzxmeX1DGQM0kK//VQQA4f6nQAL//VQRtoSJA7H/1yp8FbxoOR1TIqcTl/9hHCZUdVuGMZbUfVEBd59rL75KetrMUNK2hFM4vR7h98YepgFu/iJNGsaaBJfEX0U1AaIDcux5P8mM8ekSENdytN8K2loS7/QtOAk6r3023tdD9W45PMOUko6ZkbBCV3+ZmuSzslWjd0rMMgkmJ+iG7Iks5dPmQNQydPhUNX4pulkGTXrPPNHL03RLcjWO46aJlqSWN60jKlpGXp77/vOjT/jNwn2oJu7T6pPLTZ7nkAT6W6XlWdnRoTNHJAz1RRmVz19JQlainBTx34td4RQ4UQDxSrZCJVLDXVq9hEuGmvQUMvEksmWfHDsQeh0cSa08S/j3/qoKTBsaQAAAAAAA"}, "envelope": "data:image/webp;base64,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", "bow": "data:image/webp;base64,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", "phone": "data:image/webp;base64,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", "sun": "data:image/webp;base64,UklGRi4UAABXRUJQVlA4WAoAAAAQAAAAXwAAXwAAQUxQSAgHAAABsIVtkyHZ1h8ZNWv20bZt27Zt27Zt27Zt27Zt77249+7MjMi4KHRVdR/dRcQE4P+sxHnqX4xi168cJtr54mtOXnUArikCEah9Djv+bPkXZ4RrinqCsalZpxN8sE8mJmoGudYTjfl18qKq+pedBW4I6AHGGhZVVUVCen8AVEScsaulpcwEdkUZDk4+pxrt5/FKGHnneoMIha7kWOtITqL9PjFczmHcVbddZxrA9QIBS13wzIuXzA8qOqVEo/06YYHD7j+Y2YhrpgC1j2jwQsvLKc5R7jTzWij27Zg5xpFm3odkX04F177sJvOdEHy0Y8C508uifTQIAmN781FV5S970LWOsZn9FVVVJcii4G5eJ5DDNCMkamG0hcAtc/Rk8pLTaO+N6SjD8WXBHgMR84MWtNinPZG1izDG9xa1ONjF4AEcnELZNWDGvha0woG9IUUSdSEMYhsr8XYMhmCOP0TKoq0BbhccPZa8qmpS1WCvjc6YMSQpEFuEMnrEgpaG9ObfiVrGWN2CqqacetuF/47jLeSiXQi4ObSiBFsOjLY7XGJBS326Cxhc9OckqqqdA+YdB+tZKPN2OhgtJsoRZ49aKIn21vrXftgR0UKz7266M0mJtzuJCYDLsoybcww4JoAx7dAUi1SjmSUtiWpmWhrsk3HJAY5RSA05gBkAExir+SglGkMUrSghloQ0fD4wiIGpt9p/5wUB14jDgle9+eat2wyCGBm2MpGSqkkri3VWAoOB6S4YYWb24ISgBhwOjJZ/bdMBkMtwlNVRXfSDRcHk8K+Dhlry3kd7Yxyi2hz2sdgJwXuz1zYCOMNKI1Uaiem1MTEAbPahWSeqqv5lNztXl8PUf0pUVZUQzJ6YB5xdplGbjfbWJBj3ZjMvWhxtPriaMhxmXktjsJEr4kqL2nSwV6d71HzUcp92RlaTw0MplKl6+/YqC9p8tF8salWfDqyN8LzFKipmUbtMqQ6NJlo52Ka1Ma5LvpJK1HaKVg76y0Sg2pY3Hyu1XVRVvNqWYNTtcI2Zl/pSakZEJKj9uRMYtRMNOfQXsxDralqiTxaunB0OzU5x8vdm4kNsXRSzUVfMCzAaJQbG3+NVM7N6UmrA7PsLZgEyJmoElA0C2WJn3v+0T3XUH+2XLRYfH8iYCCDmulxGKF9QpU2SwvTIE7ksA0BUiwMwxqyr73jMBWds8Y/9zLdJg+2YbXL1cy+9/Oprb739zFlLAlSDwwxHPPZNtMK33kuxVdEefMgqX5g56sphjz/MLAWfN9O2m8UQi4MPdhpcNw5bW+qEKFoYpXUStaqEtABcNcKEv2rQfphy6u0YZNUybGsd6QvFPl0Mrsa4IHntn+LT0ci6ObdM+kKw5cHVMmxlXlWKe0gkJ3/ZQwMO1YnG/sY6EmP0naitlwqWVEXNXhkf1AUc1hAzUTOzHpCyoSGZ6VfnjAWHrh2WefQ36Xz33JlPJWlGpLvyYGdPNf/8C84xOuBQowMmmXPG8TDj91qU6mpSdOh0yDOhViYAGP09i9orGuxBN8COULvjITjbvPZwTMsTo37iAUzbEeklbzdhwNVFDOBvZ1tQTb0j6YcJAEe1MDDGFrd/FrXX0+cXLQBwDYyBvb8wM2176k7N5NLxwF0xlnrJLIQo0q5UR/RinywI7iLDlmI+qmoDqa5UlkpU1dvQeeEqMbY1CdpHvX06AVEFh3VTjNpXvd0EV+Zokl9T1D4bdR5wCeNKC9pvvV1SxlhARPqO2I9jg0ouNa/tTKkryaV6VGxpcI4w3g9JWqI11Sze9kGWY6xmUZtPKdd4qtSxs8G5DPsn3wZtvbdLihjnWBt60Ns5ZVf1I5GOHYGs6NJ+pBJsE3Auw/GpK+kL6c/p4Io2s9CHQnrREfIOkw9L0kVfDLY9sgIwrjJfJbVCVJqK6dvRiYoczfaXSIWWSmPetgej1GE38y2RCtpwxy4GoyLjZvNSJk20tmOPD3FUhdzoN1vyUiJtk65itKfHhUNlAnYeZeqDiKpKDF4aSN2pSk4KJHizcwZB6JIcZrshmFkSUTOzJPXVGU18CCHEEEIy+3h9wKF7BuY45JFvO2Y24qObzvQW6pLuotjPVjE+t9PocIQ6nQMwxgwLLj7/lIPAGkPNxxokiIUgUiV6swvGXfTwO1/64OO3n7h651kBMOp2GaGYBzDHs2bRx0oSvZr9aiY+RIkxxuCD2RdboHDwbxnyTGiSHDM7Ahi82UtmJsGHvPfRzOIDK0241ZPBqr6z71hwxBkTAOLMobUOcCtf9IVVHfHMQXMgP+c+177+3e/Dfv7k4VOXGwIwCokI7SYG8K/Fdzn1hnvvv//WS49YcUoAxMQEgMaaZLIJ/gYATOhdYkZ1yhzyLmMUuowJPU6cZeycY87YoSoROSL8PxRWUDggAA0AAPAzAJ0BKmAAYAA+YSiPRSQioRccBcxABgS1AGZGAETKTbaG2BGk7W86HoG20nmb/Z71ovSb/ivUA/tnUX+gB5dHss/u3+3ftAZqP/FPoA8mf8t+Onnn+J/LP3j8qvVtdVfc79V/dPMn/UeCvwi/nvUC/Gv5H/lfCb/gO2Z0L/B+gF60fNP8p+Z/9p9I7Uj7uf673AP5j/VP9B5Q3gmeH/6/7gPsA/l39T/2P3a/Sb/Hf8r/Df379wPaV+Sf3H/gf5X4A/4//Qv9L/Zv8n/7P85///qV9kP7GeyB+wzdDCZ5xneFNezhDQzAJMhFs59jl/0rA9YuWrVJ2VjIU7lS+Y5P6M5I6nxSpt7HfxW4KZS1Hu2XsuBhpVUhg+IMwiu9vUhTJhSb+rOwyWECna8wz0sn3nfnJAIsg21uunQi5lULiRhEOy2eLJbmj04RkDd/7bTZHtyw3dTdtmUpXJIyrq82rJq/pbLZyHe/uaf3sqE8MmynN0TgIZl7I/1eTh0Hq5jzKowow7bVfsf+Xa+eLwi2Tzlg9tstMZts+Yrx7DXfvPBPjiP/KgAA/v7QHL/95wu77eGTK601rPLdkr/8XvpCaKa/Gy5TQ5w87iD+wgZmLtpO1zqOsb+KkOYD+f+8/+lAeO+Inw2SCnkdzaFWFP/1JD4NmQ1/5oBBThDVIAhO6cHtf+HojKOUwf+KnS28lj6o07tizM7nhX2b/ss6Km9dF5bPA05ToXSYN319vBIPGxvxMed0L8VJjntyKk98v1u4go4pOkIWcD+iSH2CqdchGcrmdLXUtgwSExn+shUTksz99PJCNSyYEnSaMGDohgLgHsOVSYQDkWhsKeb0s1XBDKYb2eJ/5beOD4ZApfPeL5TksneJynfM84y70FJrMTlYY9MQ7nU355OiSfjaH2RskTJfsQ/UFX3HYphQ5JVirL4FE4OxgNy3HOsqebotfDs3mPRUTaG/+1xQmv5gkAsD7uLD399JIvtQXSpkgtrgmegLHJp8PClFGXKtFJTWdcJoIEbeIJPtdUmXSDcvNOCRbMsmkoKH+lBbIPpN8OB1XTHMs1jgKNMVzXhp7ias24dW/TAplfCbTN2y1CGsqhl9itWgNm4GM29eGI/k9DpA4b1o2Zb+ndJcIzOhxtpZ8TgfXGfgbzJnR9b/mkqjrAETYIrB7YX2VWQkYcdekcwF2gqajshpmm9GY1177/4H6vZ5jU1a4hUlDS+1DGyQ/julaf6ym6Ip8AgNm0Te5bazbFDmTi3C3VnI/G59d0kq8sZfnNNwRsZzyVagRmh3ZMAfiUyKdrmt4ZEshoeTFo8d872pXcgmvCZdO2hhPKztnrWy293NUFuHrEBXWQ75OdeW1O1ZXnKKfQcJqR0dM6mIiD1wvalOlJBNsimzCa5dGG8ujN/SU5g4RIXSxR8qnO5sSzGgdEf8WzN7kTjGKK6c4KMkWAwzcxhsEX/vgm3jTfMpSXFFj+mBCCZEZczN367smJW8yZ582kERUX+Ty1St+cNRyonfrTACYUmXKguqOCGaYXTJd6vgFC90FZlGVhoFrn9NObDP9ulI/tEFD8SWTdw+ewPLte77NwqSKbigc1OzrYWrLuCGc8aszC+7KPkk/1JCoNYtRNCLCDaetid07eawxFG4Gnv6dDNPq1JBOlIJKicHpBnXqzT+dWBQbaJLghirlOy1ZTh/fuJCLnsw7OJOvUNj1YHWM06W9LNrcgHoUNPjMcyQxIZHx/CMLZIiDSzLP+Ar4iDEVVqPjXRvNDotfm4LvX5zZEF7QI9gdOb/F+4F53ZCXmN03B7DeriMC/mh8JFCjg6GLNya0p/nu9ZRVX5yy+By9caHz9MURZwvmxs/1EmpKbvrr33UJOPiBNepxMW9+TIF0+zoFxdQ0KA44Hz4ThrbGVO4owEsKfbFGl38A4LunwKnGVtdhiHO6yHpltGtD/DvtLSOSMUWyEWfmCaNUcbOG47yELXa+RiSXEKds2Le29rG1EH/p2Z9SEukHVbSrG5FUl31siKt8nczs0C/ipwNDwEFtDnkiXce3Mhef3e21YFIl+x0ptj1wGYjNNdO89N1aUkHUIttoX/ChFSQSCV2Zgwz9QxTj/VJ+kMVD6scnIg/MjFvkLeerP/YE4GEVevIkZGu7rfsQUEYfI1S0G1e3a3Ge/Z1+adm2c2vzJ+N99xS/h4C4fP9N8sqMhxzqMhllJq4JXzry97cSNU3XONh41MZmEnhiHBaDjOkQvI6qNz/VYlvQHCfAmB+3UV8YkRUcdqH7K/aGAmt17T3NeER9b8zaIWA1ari1w6Y1uHfTczap/9ZOu5/wzOB2+jYAeDZcaWIYVL7l+x9GV/Zy5bLPO5wz5rd+n3bGJGSoHHC8Dt97+MAbhYb8RoToE8DtX3f+S2OuK355kygbkX729kQ/Ejo2RB04xzKz4Phco1PzyV1MypPinOcYxAXbrEhCNthNSk/hNiioJvW7ugiAwvv3KQ7Rk3mlBncHvZN2M8E+VnH9V2S6PYhflo8uwWt8Cli5yAaJA71JsuwWy14F9Sseg/fbhRZutbmAbsFCQJB84SSZzOCUs297JlD2xsmlxMSenxAzTiaXss5O+NVd85kX7KZWRWFur+Rab5kgZPAekhhkS9ktkGIp0YasFUgV7XFf1bh2LRs4JrBO5lnbiJIl/J5vIjfhCnqUcLbbJlE0YcokdsUrAffnbxfDE2J0WV7igqLzN8Tqp7GJwy/I1g9kxFrHCtP96jxzt4aVpYWX+J62FSuXyXWUkITOw6KJ15RlfZWhi5HBwJ/lN8T12eje0h7/2cODbP13IJG1geI7Sr2ioYhRdSvOz4uAE1khZxNmAev8j28ooZykes6WaSeMPX4tkb+krhhoFVgm+XpAKSE5SbqqriFE5fedgGPPjwK4W0ib6aVgD7Gwkhy6v6/95fLRPVVOZwZuBenaUR2QKzPoFLXUGR6f8yvoyH4pe27PNt8KZ2ggdejN7HJmsdJdRmJXo+jAnQqqg/kifpf4TUlf+Ds3UnAXx07eled//wnjba8f32skmPIgxcd9BuNdV9OmGg8IMHqvm8qHOAUE0/GzBcyAG4gcB+QRfqTjc9ugu1eDuAsibYncfXqqaOpmaYxgcV8BK5lBjHtMvBazjQrj4shiV5hhtClkRe/xRDAE0uX+xcwxzsJwadgX+yPGpch6go4fdX0bcEH1bpGmcHBPALfu216ylvCN5k/mXrDAFMr8P/xP3zGIn5qvs2t2x00h2BsTCTMVEvMpwjQQhKD/fGJ49yytHVA6F0LB05bg5gVe6cA1Lq8jLdu3Bbm+4g0j8uN4vGltdVuHddrvMSow1HqWX/3i0cirjvne/oHg0cUsewGWKhVeDz+J8/zsxu/zmX+wbZLdbN98thepRjlIJ2UevncMxYR0XrYWU9j+m7Q1xWaRN3LWevgV7f9inXFieLukkf/rqJ8xxZrEQ4oCKqhmfla3Db8FIhl8mz9eGvE/6Co3Qqx1622LuvgWCT0F9sWPMOQttWa/sBteAnrEvtDvIRkYHW9n3dPgqRRUyC/MeGNKdq01J4/zj+xC/JZLkgiX2/KvgNeaJ/xFepZn03PbtS8tED9hsXtNsI+2nnZsMf3gfMVbSsGoicCdF+VH0KOhmaeSJjVA1GiPWvD9ipSLCkthfUIH0vwsWuo08XeQpJ8InFD/7bmLcveCFn2aW4nM3H1OjrqO9Leu1ysFFHK4DcfUNoy7AW5R00Y+yZVoXVZhl9w2E6QNTgoP9tbk+R8+WZWwRGF3gw0d37sgr8E5m9FRZPt2rzRaKZCk+N3vw1m7aIr8wxkqZoru//aFEUdiwG5rrS1vOUm14pWgtfzn+F0bX2BZjxGZGuFY1IP11OyzDSKFBxSyX7kP6B2Uzp4xBMaOwXu04sK9jpA5H5CbLQfc5hDGPk440Lck2teJdYfi+VgqQL9jjVxDyKoh5XBnsxFzf/UZAh3CcWxdCJzuDqdnlThahwHehtEGo+L9ySuLSVhzwyNK77YP01/r4H1UNpMO/4Fo4uLIVtNW+uww2jXyfiiDaIUJeT54PXVBZhz3VeD40YJAvnnF9roQNGfoXa7hBBIH/zaQIYzDHzZvF3yNovZfwEaZKjFavuedSe4SIKdt5x1Qeh+Uv6GR7ujEqFrb+84wYPiB+JfZ769attrLbELmY09wvh2CP3Xjre7/KQt/FyG6GrG1WmBT5Pp5J8e4IjEQd/Fu95Z1x8+5IeyIkHyIoibpJHgffZ0YvlJ8zDucdk4YhM13nVk9Qt+nfU4opskF7UgvBabqxDvJJQ0Ods6Rn/E031FTbWL1YUUx2k71ElqJUQ49kGgwpaJW3tx3xwaER5JlKncJTKBh0OHN0Cf0YBxGTNdUcEwEmnftyHert4NwO6hKpzM7XFYA8vrrvL+2G+mLDJqskuYAAA=", "wall": "data:image/webp;base64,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", "wx": {"tabs": {"chats": "data:image/webp;base64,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", "contacts": "data:image/webp;base64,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", "discover": "data:image/webp;base64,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", "me": "data:image/webp;base64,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"}, "wall": "data:image/webp;base64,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"}};
  // 蝴蝶底色
  var BFL = {
    mix:  { name: '蓝紫渐变', a: '#62c4ff', b: '#9277ff', bg: 'linear-gradient(135deg,#f6fbff 0%,#f7f2ff 100%)' },
    blue: { name: '冰蓝', a: '#6fd0ff', b: '#3a78f6', bg: 'linear-gradient(135deg,#f2f9ff 0%,#f7fbff 100%)' },
    lilac:{ name: '淡紫', a: '#c7a8ff', b: '#8f6cf0', bg: 'linear-gradient(135deg,#f8f3ff 0%,#fdfbff 100%)' }
  };
  function bfDiv(st, k, size) {
    var src = (BFG[k] || BFG.mix)[(!size || size <= 40) ? 'sm' : 'big'];
    return h('div', { class: 'av bfly', style: st + 'background:url("' + src + '") center/cover no-repeat,' + (BFL[k] || BFL.mix).bg });
  }
  // 知名度：通用说法；碎影江湖这种网游卡还用「全服皆知」
  var FAME_ALL = ['无名小卒', '小有名气', '声名鹊起', '远近闻名', '人尽皆知'], FAME_GAME = ['无名小卒', '小有名气', '论坛红人', '大佬级', '全服皆知'];
  function fameName(i) { return (/碎影/.test(cardName()) ? FAME_GAME : FAME_ALL)[Math.max(0, Math.min(4, +i || 0))]; }
  var FANS = [12, 860, 12000, 86000, 520000];

  function ST() { return (P.SillyTavern || W.SillyTavern).getContext(); }

  // ---------------------------------------------------------------- 设置
  var DEFAULTS = {
    apis: [{ name: 'DeepSeek', url: 'https://api.deepseek.com', key: '', model: 'deepseek-chat' }],
    apiIdx: 0, mode: 'auto', json: true, temp: 1.0, maxTokens: 4096,
    autoGen: true, fImg: true, fImgMax: 2, maxPosts: 3, autoComments: '4-8', replyCount: '6', newPostCount: '8-14', maxLen: 100,
    recentFloors: 10, hotKeep: 3, histCap: 200, compress: true,
    rawFloors: 2, wbBooks: '江湖论坛', wbExclude: '状态栏,bgm,格式要求,开场白,随机投放,拉郎配,傻子模式,雅贼', wbLimit: 20000,
    useBbs: true, bbsNpc: true, bbsAffinity: false, extraPrompt: '', refreshCount: '3-4', topics: '',
    fabSize: 42, fabAlpha: 90, wall: 'theme', wallImg: '',
    worldTheme: { modern: 'bunny', game: 'bunny', xianxia: 'flat', ancient: 'bunny' }, customIcons: {}
  };
  function settings() {
    var c = ST();
    if (!c.extensionSettings) c.extensionSettings = {};
    var cur = c.extensionSettings[SET_KEY];
    if (!cur || typeof cur !== 'object') { cur = JSON.parse(JSON.stringify(DEFAULTS)); c.extensionSettings[SET_KEY] = cur; }
    Object.keys(DEFAULTS).forEach(function (k) { if (cur[k] === undefined) cur[k] = JSON.parse(JSON.stringify(DEFAULTS[k])); });
    if (!Array.isArray(cur.apis) || !cur.apis.length) cur.apis = JSON.parse(JSON.stringify(DEFAULTS.apis));
    if (cur.apiIdx >= cur.apis.length) cur.apiIdx = 0;
    if (!cur._v || cur._v < 2) { if (cur.replyCount === '3-6') cur.replyCount = '6'; cur._v = 2; }
    // 话题池分组：原来的一整池变成「网游 · 碎影江湖」组
    if (!Array.isArray(cur.topicGroups)) {
      var gl = Array.isArray(cur.topicList) ? cur.topicList : null;
      if (!gl) {
        var old = String(cur.topics || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
        gl = (old.length ? old : TOPICS).map(function (t) { return { t: t, on: true }; });
        cur.topicsVer = TOPICS_VER;
      }
      cur.topicGroups = [{ id: 'game', name: GROUP_DEFS[0].name, builtin: true, ver: cur.topicsVer || 0, removed: Array.isArray(cur.topicsRemoved) ? cur.topicsRemoved : [], list: gl }];
      delete cur.topicList; delete cur.topicsVer; delete cur.topicsRemoved;
    }
    GROUP_DEFS.forEach(function (def) {
      var g = cur.topicGroups.filter(function (x) { return x.id === def.id; })[0];
      if (!g) { g = { id: def.id, name: def.name, builtin: true, ver: 0, removed: [], list: [] }; cur.topicGroups.push(g); }
      if (!Array.isArray(g.removed)) g.removed = [];
      if (!Array.isArray(g.list)) g.list = [];
      if ((g.ver || 0) < def.ver) {
        def.topics.forEach(function (t) { if (g.removed.indexOf(t) < 0 && !g.list.some(function (x) { return x.t === t; })) g.list.push({ t: t, on: true }); });
        g.ver = def.ver;
      }
    });
    if (!cur.cards || typeof cur.cards !== 'object') cur.cards = {};
    if (!cur._v3) { if (cur.wall === 'p0') cur.wall = 'theme'; cur._v3 = 1; }
    if (!cur.worldTheme || typeof cur.worldTheme !== 'object') cur.worldTheme = clone(DEFAULTS.worldTheme);
    Object.keys(DEFAULTS.worldTheme).forEach(function (k) { if (!cur.worldTheme[k]) cur.worldTheme[k] = DEFAULTS.worldTheme[k]; });
    if (!cur.customIcons || typeof cur.customIcons !== 'object') cur.customIcons = {};
    return cur;
  }
  var setTimer = null;
  function saveSettings() {
    clearTimeout(setTimer);
    setTimer = setTimeout(function () { try { var c = ST(); (c.saveSettingsDebounced || function () {})(); } catch (e) { console.warn('[江湖论坛]', e); } }, 400);
  }
  function nTxt(rc) { return rc[0] === rc[1] ? '正好' + rc[0] + '条' : rc[0] + '~' + rc[1] + '条'; }
  function range(str, a, b) {
    var m = String(str || '').match(/(\d+)\s*[-~～到]\s*(\d+)/);
    if (m) return [Math.min(+m[1], +m[2]), Math.max(+m[1], +m[2])];
    var n = parseInt(str, 10);
    return isNaN(n) ? [a, b] : [n, n];
  }

  // ---------------------------------------------------------------- 数据
  function chatId() { var c = ST(); try { return (c.getCurrentChatId ? c.getCurrentChatId() : c.chatId) || ''; } catch (e) { return ''; } }
  function emptyData() { return { v: 1, posts: [], ids: { main: null, alts: [], active: 'main' }, follows: [], blacklist: [], notifs: [], seenTs: 0, users: {}, seq: 0 }; }
  function data() {
    var c = ST();
    var md = c.chatMetadata;
    if (!md || !chatId()) return emptyData();
    if (!md[META_KEY] || typeof md[META_KEY] !== 'object') md[META_KEY] = emptyData();
    var d = md[META_KEY];
    var e = emptyData();
    Object.keys(e).forEach(function (k) { if (d[k] === undefined) d[k] = e[k]; });
    if (!d.ids.main) d.ids.main = { key: 'main', name: c.name1 || '我', avatar: '', sign: '', lv: 8, fame: 1, rep: '' };
    if (!Array.isArray(d.ids.alts)) d.ids.alts = [];
    if (!d.newSince) d.newSince = Date.now();
    return d;
  }
  function isNewPost(p, d) {
    d = d || data();
    return !p.opened && p.src !== 'zw' && !p.mine && !isMe(p.author, d) && (p.ts || 0) > (d.newSince || 0);
  }
  var dataTimer = null;
  function saveData() {
    try { wxStamp(); } catch (e) {}
    try { lookAdopt(); } catch (e) {}
    clearTimeout(dataTimer);
    dataTimer = setTimeout(function () {
      var c = ST();
      try { var fn = c.saveMetadataDebounced || c.saveMetadata || c.saveChat; if (fn) fn.call(c); } catch (e) { console.warn('[江湖论坛] 保存失败', e); }
    }, 500);
  }
  function uid() { var d = data(); d.seq = (d.seq || 0) + 1; return 'p' + Date.now().toString(36) + d.seq; }
  function allIds(d) { return [d.ids.main].concat(d.ids.alts); }
  function idByKey(d, k) { return k === 'main' ? d.ids.main : (d.ids.alts.filter(function (a) { return a.key === k; })[0] || d.ids.main); }
  function myIdOf(name, d) { d = d || data(); return allIds(d).filter(function (i) { return i && i.name === name; })[0] || null; }
  function isMe(name, d) { return !!myIdOf(name, d); }
  // 判断“这是不是玩家本人”：大号、马甲、人设名、状态栏里的化名都算，忽略空格和@、括号
  function normName(x) { return String(x || '').replace(/[\s@＠「」『』【】\[\]()（）《》"'“”]/g, '').toLowerCase(); }
  function statusAlias() {
    var chat = ST().chat || [];
    for (var i = chat.length - 1, n = 0; i >= 0 && n < 30; i--, n++) {
      var m = /<侠客状态>[\s\S]*?化名\s*[：:]\s*([^\n<]+)/.exec((chat[i] && chat[i].mes) || '');
      if (m) { var v = m[1].trim(); return /^(未知|无|暂无|—+|-+)$/.test(v) ? '' : v; }
    }
    return '';
  }
  function meSet(d) {
    d = d || data();
    var set = {}, names = allIds(d).map(function (i) { return i && i.name; }).concat([ST().name1, statusAlias()]);
    names.forEach(function (x) { var k = normName(x); if (k) set[k] = 1; });
    return set;
  }
  function byMe(name, set) { return !!set[normName(name)]; }
  function isOfficial(name) { return /官方|运营|GM|策划|客服/i.test(name || ''); }
  function hashN(s) { var h = 0; s = String(s || ''); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function lvOf(name, d) {
    d = d || data();
    var me = myIdOf(name, d); if (me) return me.lv || 1;
    if (d.users[name] && d.users[name].lv) return d.users[name].lv;
    return 1 + hashN(name) % 16;
  }
  function regUser(name, lv) {
    if (!name) return; var d = data();
    if (!d.users[name]) d.users[name] = { lv: Math.max(1, Math.min(20, parseInt(lv, 10) || (1 + hashN(name) % 16))) };
  }
  function heatNum(s) {
    if (typeof s === 'number') return s;
    var m = String(s || '').match(/(\d+(?:\.\d+)?)\s*(万|w|W|k|K)?/);
    if (!m) return 0;
    var n = parseFloat(m[1]);
    if (m[2] === '万' || m[2] === 'w' || m[2] === 'W') n *= 10000; else if (m[2] === 'k' || m[2] === 'K') n *= 1000;
    return Math.round(n);
  }
  function fmtN(n) { n = +n || 0; return n >= 10000 ? (Math.round(n / 1000) / 10) + '万' : String(n); }
  function normTag(t) {
    t = String(t || '').replace(/[【】\[\]#\s]/g, '');
    if (TAGS.indexOf(t) >= 0) return t;
    for (var i = 0; i < TAGS.length; i++) if (t.indexOf(TAGS[i]) >= 0) return TAGS[i];
    if (/官方|维护|更新|活动/.test(t)) return '公告';
    return '讨论';
  }
  function curSwipe(mesid) { var m = ST().chat[mesid]; return m ? (m.swipe_id || 0) : -1; }
  function lastMesid() { return ST().chat.length - 1; }
  function protectedPost(p) { return !!(p.star || p.joined || p.mine); }
  function visible(p) {
    if (p.src !== 'auto') return true;
    var cs = curSwipe(p.mesid);
    if (cs === -1) return protectedPost(p);
    return p.swipe === cs || protectedPost(p);
  }
  function replyCount(p) { var n = 0; p.floors.forEach(function (f) { if (f.deleted) return; n += 1 + (f.replies || []).length; }); return n; }

  // ---------------------------------------------------------------- 正文论坛解析（与正文渲染正则同一套规则）
  function parseForum(raw) {
    var TYPE_RE = '(帖子|帖|主题|主楼|评论|跟帖|楼层|回复|楼中楼|楼主|ID)';
    var norm = String(raw).replace(new RegExp('[\\]】]\\s*(?=[\\[【]' + TYPE_RE + '[|｜:：\\s])', 'g'), ']\n');
    var START = new RegExp('^[\\[【]' + TYPE_RE + '[|｜:：\\s]');
    var lines = [], buf = null;
    norm.split(/\r?\n/).forEach(function (line) {
      var t = line.trim().replace(/^[-*•·]\s*/, '');
      if (!t) { if (buf !== null) buf += '\n'; return; }
      var isStart = START.test(t);
      if (buf !== null) {
        if (isStart) { lines.push(buf + ']'); buf = null; }
        else { buf += '\n' + t; if (/[\]】]$/.test(t)) { lines.push(buf); buf = null; } return; }
      }
      if (isStart && !/[\]】]$/.test(t)) { buf = t; return; }
      lines.push(t);
    });
    if (buf !== null) lines.push(buf + ']');
    var posts = [], cur = null, lastFloor = null, lastNode = null;
    function newPost(tag, title, author, heat) {
      cur = { tag: normTag(tag), title: title || '无题', author: author || '匿名少侠', heat: heatNum(heat), body: [], floors: [] };
      posts.push(cur); lastFloor = null; lastNode = null;
    }
    function ensure() { if (!cur) newPost(); return cur; }
    function splitReply(text) {
      var m = String(text).match(/^\s*(?:回复)?\s*[@＠]([^:：\s]+)\s*[:：]?\s*([\s\S]*)$/);
      return m ? { to: m[1], text: m[2] } : null;
    }
    function findFloorOf(id) {
      if (!cur) return null;
      for (var i = cur.floors.length - 1; i >= 0; i--) {
        var f = cur.floors[i]; if (f.author === id) return f;
        for (var j = f.replies.length - 1; j >= 0; j--) if (f.replies[j].author === id) return f;
      }
      return null;
    }
    function addFloor(id, text, likes) {
      ensure();
      var r = splitReply(text);
      if (r) { var tg = findFloorOf(r.to); if (tg) { var n = { author: id, to: r.to, text: r.text }; tg.replies.push(n); lastNode = n; return; } }
      var f = { author: id || '匿名少侠', text: text, likes: heatNum(likes), replies: [] };
      cur.floors.push(f); lastFloor = f; lastNode = f;
    }
    function addReply(id, to, text) {
      ensure();
      if (!to) { var r = splitReply(text); if (r) { to = r.to; text = r.text; } }
      var tg = (to && findFloorOf(to)) || lastFloor;
      if (!tg) { addFloor(id, to ? ('@' + to + '：' + text) : text, ''); return; }
      var n = { author: id || '匿名少侠', to: to || tg.author, text: text };
      tg.replies.push(n); lastNode = n;
    }
    lines.forEach(function (line) {
      var m = line.match(/^[\[【]([\s\S]*)[\]】]$/);
      if (!m) { if (lastNode) lastNode.text += '\n' + line; else if (cur) cur.body.push(line); return; }
      var p = m[1].split(/[|｜]/).map(function (s) { return s.trim(); });
      var type = p[0];
      var idHead = type.match(/^ID\s*[:：]\s*(.+)$/i);
      if (idHead) { addFloor(idHead[1], p.slice(1).join('|'), ''); return; }
      if (type === '帖子' || type === '帖' || type === '主题') {
        if (p.length >= 5 || TAGS.indexOf(String(p[1]).replace(/[【】\[\]#\s]/g, '')) >= 0) newPost(p[1], p[2], p[3], p[4]);
        else newPost('讨论', p[1], p[2], p[3]);
      } else if (type === '楼主') {
        newPost('讨论', p[2], p[1], ''); var b = p.slice(3).join('|'); if (b) cur.body.push(b);
      } else if (type === '主楼') { ensure().body.push(p.slice(1).join('|')); lastNode = null; }
      else if (type === '评论' || type === '跟帖' || type === '楼层') {
        var rest = p.slice(2), likes = '';
        if (rest.length >= 2 && /^\d+(?:\.\d+)?\s*(万|w|W|k|K)?$/.test(rest[rest.length - 1])) likes = rest.pop();
        addFloor(p[1], rest.join('|'), likes);
      } else if (type === '回复' || type === '楼中楼') {
        if (p[2] && /^[@＠]/.test(p[2])) addReply(p[1], p[2].replace(/^[@＠]\s*/, ''), p.slice(3).join('|'));
        else addReply(p[1], '', p.slice(2).join('|'));
      } else if (p.length >= 2) addFloor(p[0], p.slice(1).join('|'), '');
    });
    return posts.map(function (po) { po.body = po.body.join('\n'); return po; });
  }
  function scanZw() {
    var c = ST(), d = data(), out = [];
    c.chat.forEach(function (m, i) {
      if (!m || m.is_user || !m.mes || m.mes.indexOf('<forum') < 0) return;
      var sw = m.swipe_id || 0, re = /<forum\s*>([\s\S]*?)<\/forum\s*>/gi, mm, k = 0;
      while ((mm = re.exec(m.mes))) {
        parseForum(mm[1]).forEach(function (po, j) {
          var key = 'zw:' + i + ':' + sw + ':' + k + ':' + j;
          if (d.posts.some(function (x) { return x.zwKey === key; })) return;
          po.id = key; po.zwKey = key; po.src = 'zw'; po.mesid = i; po.swipe = sw; po.time = '';
          po.ts = 0; po.mine = isMe(po.author, d); po.alv = lvOf(po.author, d);
          po.floors.forEach(function (f) { f.lv = lvOf(f.author, d); f.mine = isMe(f.author, d); });
          out.push(po);
        });
        k++;
      }
    });
    return out;
  }
  function allPosts() {
    var d = data();
    var list = d.posts.filter(visible).concat(scanZw());
    var bl = d.blacklist;
    return list.filter(function (p) { return bl.indexOf(p.author) < 0; });
  }
  function sortDesc(a, b) { return (b.mesid - a.mesid) || ((b.ts || 0) - (a.ts || 0)); }
  function partition(list) {
    var s = settings(), last = lastMesid(), rf = Math.max(1, +s.recentFloors || 10);
    var recent = list.filter(function (p) { return p.mesid >= last - rf; });
    var rest = list.filter(function (p) { return recent.indexOf(p) < 0 && p.mesid >= last - rf * 4; });
    var hot = rest.slice().sort(function (a, b) { return b.heat - a.heat; }).slice(0, +s.hotKeep || 0).filter(function (p) { return p.heat >= 5000; });
    var cur = recent.concat(hot);
    var hist = list.filter(function (p) { return cur.indexOf(p) < 0; });
    return { cur: cur.sort(sortDesc), hist: hist, hot: hot };
  }
  function findPost(id) {
    var d = data();
    var p = d.posts.filter(function (x) { return x.id === id || x.zwKey === id; })[0];
    if (p) return p;
    return scanZw().filter(function (x) { return x.id === id; })[0] || null;
  }
  function materialize(p) {
    var d = data();
    if (d.posts.indexOf(p) >= 0) return p;
    var ex = d.posts.filter(function (x) { return x.zwKey && x.zwKey === p.zwKey; })[0];
    if (ex) return ex;
    p.ts = p.ts || Date.now();
    d.posts.push(p);
    return p;
  }
  function maintain() {
    var s = settings(), d = data();
    var vis = d.posts.filter(visible);
    var cur = partition(vis).cur;
    if (s.compress) {
      d.posts.forEach(function (p) {
        if (p.compressed || protectedPost(p) || cur.indexOf(p) >= 0 || p.floors.length <= 3) return;
        p.origCount = replyCount(p);
        p.floors = p.floors.slice().sort(function (a, b) { return (b.likes || 0) - (a.likes || 0); }).slice(0, 3)
          .map(function (f) { f.replies = (f.replies || []).slice(0, 2); return f; });
        p.compressed = true;
      });
    }
    var hist = d.posts.filter(function (p) { return cur.indexOf(p) < 0 && !protectedPost(p); })
      .sort(function (a, b) { return (a.mesid - b.mesid) || ((a.ts || 0) - (b.ts || 0)); });
    var over = hist.length - (+s.histCap || 200);
    if (over > 0) { var del = hist.slice(0, over); d.posts = d.posts.filter(function (p) { return del.indexOf(p) < 0; }); }
    saveData();
  }
  function pruneOrphans() {
    var d = data(), n = ST().chat.length;
    var before = d.posts.length;
    d.posts = d.posts.filter(function (p) { return !(p.src === 'auto' && p.mesid >= n && !protectedPost(p)); });
    if (d.posts.length !== before) saveData();
  }

  // ---------------------------------------------------------------- 上下文
  function cleanText(t) {
    t = String(t || '');
    t = t.replace(/<forum\s*>[\s\S]*?<\/forum\s*>/gi, '');
    t = t.replace(/```[\s\S]*?```/g, '');
    t = t.replace(/<(think|thinking|日期|时间|天气|地点|评语|bgm|card_info|status|statusbar|状态栏)[^>]*>[\s\S]*?<\/\1>/gi, '');
    t = t.replace(/<[^>]+>/g, '');
    t = t.replace(/\n{3,}/g, '\n\n').trim();
    return t.length > 5000 ? t.slice(-5000) : t;
  }
  function stParams(s) { try { return ST().substituteParams(s); } catch (e) { return s; } }
  function apiFetch(path, body) {
    var c = ST();
    return P.fetch(P.location.origin + path, { method: 'POST', headers: c.getRequestHeaders(), body: JSON.stringify(body) });
  }
  async function loadBook(name) {
    var c = ST();
    try { if (typeof c.loadWorldInfo === 'function') { var r = await c.loadWorldInfo(name); if (r && r.entries) return r; } } catch (e) {}
    try { var res = await apiFetch('/api/worldinfo/get', { name: name }); if (res.ok) { var j = await res.json(); if (j && j.entries) return j; } } catch (e) {}
    return null;
  }
  function keyHit(key, text) {
    key = String(key || '').trim(); if (!key) return false;
    var m = key.match(/^\/(.+)\/([a-z]*)$/i);
    if (m) { try { return new RegExp(m[1], m[2]).test(text); } catch (e) { return false; } }
    return text.toLowerCase().indexOf(key.toLowerCase()) >= 0;
  }
  // ---- 这张卡读哪些世界书：角色卡绑定的 + 角色卡附加的 + 聊天世界书 + 小手机里给这张卡勾的（+ 可选：酒馆全局开着的）
  var wiCache = { t: 0, v: null };
  async function stWorldInfo() {
    if (wiCache.v && Date.now() - wiCache.t < 30000) return wiCache.v;
    var v = { charLore: [], globalSelect: [], names: [] };
    try {
      if (W === P) {   // 扩展版：直接读酒馆正在用的世界书设置
        var m = await import('/scripts/world-info.js');
        v.charLore = (m.world_info && m.world_info.charLore) || [];
        v.globalSelect = Array.isArray(m.selected_world_info) ? m.selected_world_info.slice() : [];
        v.names = Array.isArray(m.world_names) ? m.world_names.slice() : [];
      } else throw new Error('script');
    } catch (e) {
      try {
        var r = await apiFetch('/api/settings/get', {}), j = await r.json(), st = {};
        try { st = JSON.parse(j.settings || '{}'); } catch (e2) {}
        var wi = st.world_info || {};
        v.charLore = wi.charLore || []; v.globalSelect = wi.globalSelect || []; v.names = Array.isArray(j.world_names) ? j.world_names : [];
      } catch (e3) {}
    }
    try { var gn = ST().getWorldInfoNames; if (typeof gn === 'function') { var n2 = gn(); if (n2 && n2.length) v.names = n2; } } catch (e) {}
    wiCache = { t: Date.now(), v: v };
    return v;
  }
  function cardBooksCfg() { var cfg = cardCfg(); if (!Array.isArray(cfg.books)) { var s = settings(); cfg.books = /碎影/.test(cardName()) ? String(s.wbBooks || '').split(/[,，\n]/).map(function (x) { return x.trim(); }).filter(Boolean) : []; } return cfg; }
  async function bookSources() {
    var c = ST(), cfg = cardBooksCfg(), ch = curChar(), wi = await stWorldInfo(), out = [];
    function add(name, from) { name = String(name || '').trim(); if (!name || out.some(function (x) { return x.name === name; })) return; out.push({ name: name, from: from }); }
    try { add(ch && ch.data && ch.data.extensions && ch.data.extensions.world, 'card'); } catch (e) {}
    var stem = String((ch && ch.avatar) || '').replace(/\.[^.]+$/, '');
    (wi.charLore || []).forEach(function (x) { if (x && x.name === stem && Array.isArray(x.extraBooks)) x.extraBooks.forEach(function (n) { add(n, 'cardx'); }); });
    try { add(c.chatMetadata && c.chatMetadata.world_info, 'chat'); } catch (e) {}
    cfg.books.forEach(function (n) { add(n, 'pick'); });
    if (cfg.wbGlobal) (wi.globalSelect || []).forEach(function (n) { add(n, 'global'); });
    return out;
  }
  async function cardBookNames() { return (await bookSources()).map(function (x) { return x.name; }); }
  // ---- 每本世界书读哪些条目：默认 = 酒馆里开着的条目（旧的「不读的条目」名单里的默认不勾），手动勾选会记住
  function wbLegacyEx() { return String(settings().wbExclude || '').split(/[,，\n]/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function entKey(e, k) { return String(e && e.uid != null ? e.uid : k); }
  function entDefault(e) {
    if (!e || e.disable || !String(e.content || '').trim()) return false;
    var cm = String(e.comment || '');
    return !wbLegacyEx().some(function (x) { return cm.indexOf(x) >= 0; });
  }
  function entOn(book, e, k) {
    if (!e || !String(e.content || '').trim()) return false;
    var m = (settings().wbEnt || {})[book], key = entKey(e, k);
    if (m && m[key] !== undefined) return !!m[key];
    return entDefault(e);
  }
  function entSet(book, e, k, on) {
    var s = settings(); if (!s.wbEnt || typeof s.wbEnt !== 'object') s.wbEnt = {};
    var m = s.wbEnt[book] || (s.wbEnt[book] = {}), key = entKey(e, k);
    if (!!on === entDefault(e)) delete m[key]; else m[key] = on ? 1 : 0;
    if (!Object.keys(m).length) delete s.wbEnt[book];
    saveSettings();
  }
  function entName(e, k) { var n = String(e.comment || '').trim() || (Array.isArray(e.key) && e.key.filter(Boolean).slice(0, 3).join('、')) || ''; return n || ('条目 ' + entKey(e, k)); }
  async function worldInfoText(scanText) {
    var s = settings(), c = ST();
    var names = await cardBookNames();
    var limit = +s.wbLimit || 20000, out = [], used = 0;
    var picked = [];
    for (var i = 0; i < names.length; i++) {
      var book = await loadBook(names[i]), bn = names[i];
      if (!book) continue;
      var es = Object.keys(book.entries).map(function (k) { return { e: book.entries[k], k: k }; });
      es.sort(function (a, b) { return ((b.e && b.e.order) || 0) - ((a.e && a.e.order) || 0); });
      es.forEach(function (x) {
        var e = x.e;
        if (!entOn(bn, e, x.k)) return;
        var hit = !!e.constant || (Array.isArray(e.key) && e.key.some(function (k) { return keyHit(k, scanText); }));
        if (hit) picked.push(e);
      });
    }
    picked.forEach(function (e) {
      var t = stParams(e.content).trim();
      if (!t || used + t.length > limit) return;
      out.push(t); used += t.length;
    });
    return out.join('\n\n');
  }
  function bbsApi() { try { return P.STBaiBaiBook || W.STBaiBaiBook || null; } catch (e) { return null; } }
  function storyTime() {
    var b = bbsApi(); if (!b) return '';
    try { var st = b.getSnapshot().state; return (st && st.time) || ''; } catch (e) { return ''; }
  }
  async function buildContext() {
    var s = settings(), c = ST(), parts = [];
    var last = lastMesid(), n = Math.max(1, +s.rawFloors || 2), raws = [];
    for (var i = Math.max(0, last - n + 1); i <= last; i++) {
      var m = c.chat[i]; if (!m || m.is_system) continue;
      var tx = cleanText(m.mes); if (!tx) continue;
      raws.push('〔第' + i + '楼 · ' + (m.is_user ? (c.name1 || 'user') : (m.name || '旁白')) + '〕\n' + tx);
    }
    var recent = raws.join('\n\n');
    var wi = await worldInfoText(recent);
    if (wi) parts.push('【世界观与论坛设定】\n' + wi);
    var persona = stParams('{{persona}}');
    if (persona && persona.indexOf('{{') < 0 && persona.trim()) parts.push('【' + (c.name1 || 'user') + ' 的人设】\n' + persona.trim());
    if (s.useBbs) {
      var b = bbsApi();
      if (b) {
        try { var hst = b.getInjectedHistory(); if (hst && hst.relativeText) parts.push('【前情摘要】\n' + String(hst.relativeText).slice(-8000)); } catch (e) {}
        try {
          var snap = b.getSnapshot(), st = snap.state || {};
          parts.push('【当前状态】故事时间：' + (st.time || '未知') + '；地点：' + (st.location || '未知'));
          if (s.bbsNpc && Array.isArray(snap.npcs)) {
            var npcs = snap.npcs.filter(function (x) { return x.important || x.follow; }).slice(0, 16).map(function (x) {
              var t = x.name + (x.title ? '（' + x.title + '）' : '');
              if (s.bbsAffinity && (x.affinityOuter != null || x.affinityInner != null)) t += '［对user外在态度' + (x.affinityOuter != null ? x.affinityOuter : '?') + '/内心' + (x.affinityInner != null ? x.affinityInner : '?') + '］';
              return t;
            });
            if (npcs.length) parts.push('【主要人物】（仅供理解剧情；论坛' + V().who + '未必知道这些人的身份）\n' + npcs.join('；'));
          }
        } catch (e) {}
      }
    }
    parts.push('【最近正文】\n' + (recent || '（无）'));
    return parts.join('\n\n');
  }
  function SYS() {
    var d = data(), c = ST();
    var v = V();
    var s = [
      settingText(),
      '写作要求：',
      '- 口吻是现代网络论坛：口语、网络梗、缩写、颜文字，语气词，长短交错。评论要短：多数在50字以内，单条评论（含楼中楼）绝对不超过' + (+settings().maxLen || 100) + '字，不要长篇大论；主楼可以长一些。',
      '- 每个ID的口吻、立场都不同；ID风格多样（乐子型、中二型、文艺型、连续剧型、反差型、生活型……）；世界观里的知名' + v.who + '可以偶尔出没并符合其档案，不要每帖都是熟面孔。',
      '- 信息边界：论坛' + v.who + '只知道公开事件、自己亲眼所见、别人发帖爆料的内容。' + v.npc + '的隐藏身份、真名、秘密在剧情公开揭露前，' + v.who + '不知道，只能瞎猜且不能被证实。私密场景里发生的事，除非当事人自己发帖说出，论坛不知道。',
      '- 大号与马甲：用大号发言时，大家认得这个ID，按其知名度和风评来反应（粉丝捧场、黑子阴阳、路人围观）；马甲是没人认识的新号，被当作普通陌生网友对待。',
      '- 不要编造会改变主线剧情的重大官方消息（' + v.noBig + '）。',
      '- 只输出一个JSON对象，不要输出任何解释、前言或代码块标记。'
    ];
    if (d.blacklist.length) s.push('- 禁止使用这些ID：' + d.blacklist.join('、'));
    if (d.follows.length) s.push('- 以下是' + (c.name1 || 'user') + '关注的' + v.who + '，适当提高他们的出镜率：' + d.follows.join('、'));
    var ep = String(settings().extraPrompt || '').trim();
    if (ep) s.push('【额外要求】\n' + ep);
    var mine = allIds(d).map(function (i) { return i.name; });
    var al = statusAlias(); if (al && mine.indexOf(al) < 0) mine.push(al);
    s.push('- 【铁律】以下ID属于' + (c.name1 || 'user') + '本人，只由TA亲自操作：' + mine.join('、') + '。任何情况下都不要用这些ID发帖、评论或楼中楼回复，也不要冒充、代替TA说话或表态。TA发的帖子里，楼主就是TA本人，楼主不会在评论区下场。');
    return s.join('\n');
  }
  function serializePost(p, maxFloors) {
    function pic(x) { return x && x.img && x.img.desc ? ' [配图：' + x.img.desc + ']' : ''; }
    var lines = ['〔帖子〕[' + p.tag + ']' + p.title + '（楼主：' + p.author + '，浏览' + fmtN(p.heat) + '）', '1楼 ' + p.author + '：' + (p.body || '').replace(/\n+/g, ' ') + pic(p)];
    var fl = p.floors, start = Math.max(0, fl.length - (maxFloors || 40));
    if (start > 0) lines.push('……（中间省略' + start + '层）');
    for (var i = start; i < fl.length; i++) {
      var f = fl[i];
      if (f.deleted) continue;
      lines.push((i + 2) + '楼 ' + f.author + '：' + String(f.text).replace(/\n+/g, ' ') + pic(f) + (f.likes ? '（赞' + f.likes + '）' : ''));
      (f.replies || []).forEach(function (r) { lines.push('    └ ' + r.author + (r.to && r.to !== f.author ? ' 回复 ' + r.to : '') + '：' + String(r.text).replace(/\n+/g, ' ')); });
    }
    return lines.join('\n');
  }
  function identityDesc(idt) {
    var d = data();
    var isMain = idt === d.ids.main;
    var fame = fameName(idt.fame);
    if (isMain) {
      var past = allPosts().filter(function (p) { return p.author === idt.name; }).slice(0, 3).map(function (p) { return '「' + p.title + '」'; }).join('');
      return '发言ID「' + idt.name + '」是大号，Lv.' + (idt.lv || 1) + '，知名度：' + fame + (idt.rep ? '，风评：' + idt.rep : '') + (idt.sign ? '，签名：' + idt.sign : '') + '。论坛' + V().who + '认得这个ID。' + (past ? 'TA发过的帖：' + past + '。' : '');
    }
    return '发言ID「' + idt.name + '」是马甲（小号），没人知道背后是谁，大家把TA当作普通陌生网友' + ((+idt.fame || 0) > 0 ? '（这个马甲自己也攒了点名气：' + fame + (idt.rep ? '，风评' + idt.rep : '') + '）' : '') + '。';
  }
  var COMMENT_SCHEMA = '{"comments":[{"author":"ID","lv":数字1-20,"floor":null或要回复的楼层号,"to":"被回复的ID或null","text":"内容","likes":数字}]}';
  function autoTask(mesid) {
    var s = settings(), rc = range(s.autoComments, 4, 8), v = V();
    var titles = allPosts().sort(sortDesc).slice(0, 15).map(function (p) { return '[' + p.tag + ']' + p.title; }).join('\n');
    return '【已有帖子标题（不要重复这些话题）】\n' + (titles || '（暂无）') + '\n\n【任务】\n' +
      '根据最近正文，判断这一轮有没有值得在论坛上讨论的「公开可见」的事：' + v.autoEx + '。\n' +
      '- 有：生成1~' + (+s.maxPosts || 3) + '个帖子。热度（浏览量）按话题爆点自己判断，几百到几万都可以；每帖' + nTxt(rc) + '评论，可带楼中楼。\n' +
      '- 没有：worth 设为 false，posts 为空；或者最多给1个与本轮无关的日常帖（' + v.daily + '），宁缺毋滥。\n' +
      '- 私密场景、只有当事人知道的事，不能被路人' + v.who + '发帖讨论。\n' + fImgHint() + '\n' +
      '输出JSON：{"worth":true,"posts":[{"tag":"攻略|讨论|吐槽|八卦|求助|组队|交易|爆料|水贴|公告","title":"标题","author":"楼主ID","lv":数字1-20,"heat":浏览量数字,"body":"主楼正文","comments":[{"author":"ID","lv":数字,"text":"内容","likes":数字,"replies":[{"author":"ID","to":"被回复ID","text":"内容"}]}]}]}';
  }

  // ---------------------------------------------------------------- 每张卡自己的设定
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  var PRESET = {
    game: {
      label: '网游', who: '玩家', npc: 'NPC', crowd: '江湖网友', compose: '说说你的江湖见闻……',
      autoEx: '当街冲突、悬赏告示、城中传闻、官方动态、其他玩家亲历后可能发帖的事等', daily: '攻略、水帖、组队、吐槽官方',
      ref1: '主要写其他玩家自己在游戏里的经历、见闻和讨论', ref2: '可以聊世界观里的NPC、门派、地点和剧情，但只能用公开信息和玩家看得到的外在表现',
      idHint: '大号是论坛玩家都认识的游戏 ID；马甲没人知道是谁。身份跟着这个聊天存。', noBig: '版本大更新、封号公示等',
      setting: '你是网游官方论坛「{论坛名}」的帖子与评论生成器。\n论坛是玩家专属的系统功能：发言的只有玩家ID和官方账号，游戏里的NPC不会出现在论坛里，也不知道论坛存在。',
      forum: { title: '游戏论坛', name: '{游戏名} · 官方论坛', sub: '', seal: '论' }, groups: ['game'], apps: ['forum', 'voice', 'calendar', 'album']
    },
    modern: {
      label: '现代', who: '网友', npc: '角色', crowd: '网友', compose: '说点什么……',
      autoEx: '街头见闻、热点新闻、公开活动、八卦传闻、其他网友亲历后可能发帖的事等', daily: '吐槽、求助、分享、水帖',
      ref1: '主要写其他网友自己的生活经历、见闻和讨论', ref2: '可以聊世界观里的公众人物、地点和事件，但只能用公开信息和网友看得到的外在表现',
      idHint: '大号是大家都认识的 ID；马甲没人知道是谁。身份跟着这个聊天存。', noBig: '重大官方通告等',
      setting: '你是「{论坛名}」的帖子与评论生成器。\n这是一个现代的综合网络论坛，发言的是形形色色的网友（学生、上班族、宝妈、乐子人、键盘侠、营销号……），偶尔有官方或认证账号。故事里的公众人物可以被网友讨论；普通人的私事，只有当事人自己发帖或被爆料，论坛才会知道。',
      forum: { title: '论坛', name: '论坛', sub: '', seal: '' }, groups: ['modern'], apps: null, money: '元'
    },
    xianxia: {
      label: '修仙', who: '道友', npc: '人物', crowd: '道友们', compose: '说说你的修行见闻……',
      autoEx: '宗门大比、秘境开启、天材地宝出世、魔修作乱、坊市传闻、其他道友亲历后可能发帖的事等', daily: '修炼心得、丹方求助、组队历练、吐槽师门',
      ref1: '主要写其他修士自己的修行经历、见闻和讨论', ref2: '可以聊世界观里的宗门、前辈高人、地点和事件，但只能用公开信息和道友们看得到的外在表现',
      idHint: '大号是道友们都认识的道号；马甲没人知道是谁。身份跟着这个聊天存。', noBig: '宗门覆灭、飞升大典等',
      setting: '你是修真界论坛「{论坛名}」的帖子与评论生成器。\n这是修士们用传讯玉简交流的论坛，发言的是各宗门弟子、散修、炼丹师、器修、乐子人修士……偶尔有宗门或坊市的官方账号。凡人不会出现在论坛里，也不知道它存在。',
      forum: { title: '论坛', name: '修真界 · 论坛', sub: '', seal: '道' }, groups: ['xianxia'], apps: null, money: '灵石'
    }
  };
  PRESET.ancient = {
      label: '古代', who: '看客', npc: '人物', crowd: '看客们', compose: '说说坊间见闻……',
      autoEx: '街头冲突、官府告示、科考放榜、商铺开张、世家婚丧嫁娶、江湖传闻、其他人亲历后可能投书的事等', daily: '市井琐事、打听求助、诗词唱和、吐槽东家',
      ref1: '主要写其他投书人自己的生活经历、见闻和议论', ref2: '可以议论世界观里的朝堂、世家、江湖名人、地点和事件，但只能用坊间听得到的公开消息和外人看得到的表现',
      idHint: '大号是坊间都认得的名号；马甲没人知道是谁。身份跟着这个聊天存。', noBig: '圣旨诏令、改元大赦等',
      setting: '你是「{论坛名}」的帖子与评论生成器。\n这是古代世界里的一处「坊间消息簿」：茶楼、驿站、书肆都设有投书匣，市井百姓、书生、商贩、镖师、江湖客、各府的丫鬟小厮……都能匿名投书，书肆誊抄挂出后，众人在下面批注回帖。全是古人口吻：没有任何现代物品、现代概念和网络用语，称呼、物价、器物、时辰都合古代风俗。朝堂大事、世家名门、江湖名人可以被议论；寻常人家的私事，只有当事人自己投书或被人爆料，才会传开。',
      forum: { title: '消息簿', name: '坊间 · 消息簿', sub: '', seal: '坊' }, groups: ['ancient'], apps: null, money: '文'
  };
  PRESET.game.money = '两';
  var APP_NAMES = { ancient: { wechat: '鸿雁', call: '传话', voice: '雅集', takeout: '食盒', shop: '市集', wallet: '荷包', peek: '信匣', calendar: '黄历', album: '丹青', weibo: '坊间', settings: '机巧' }, xianxia: { wechat: '玉简', call: '传音', voice: '秘境组队', takeout: '灵膳坊', shop: '万宝阁', wallet: '储物袋', peek: '窥天镜', calendar: '仙历', album: '留影石', weibo: '风闻', settings: '灵枢' } };
  var SUIYING = {
    setting: '你是游戏《碎影江湖》官方「江湖论坛」的帖子与评论生成器。\n论坛是玩家（异人）专属的系统功能：发言的只有玩家ID和官方账号（碎影江湖运营组、GM·小雾），土著NPC永远不会出现在论坛里，也不知道论坛存在。',
    forum: { title: '江湖论坛', name: '碎影江湖 · 江湖论坛', sub: '资料片 V3.03「刃影迷局」', seal: '碎影' }
  };
  function curChar() { var c = ST(); try { return (c.characters && c.characterId != null) ? c.characters[c.characterId] : null; } catch (e) { return null; } }
  function cardName() { var ch = curChar(); return (ch && ch.name) || ST().name2 || ''; }
  function cardKey() { var c = ST(); if (c.groupId) return 'group:' + c.groupId; var ch = curChar(); return ch ? (ch.avatar || ch.name || 'char') : 'none'; }
  function presetForum(p) { var f = clone(PRESET[p].forum); f.name = f.name.replace('{游戏名}', cardName() || '游戏'); return f; }
  function presetApps(p) { return (PRESET[p].apps || APPS.map(function (a) { return a.id; })).filter(function (id) { return id !== 'settings'; }); }
  function defaultCard() {
    var hasForum = false;
    try { var md = ST().chatMetadata; hasForum = !!(md && md[META_KEY] && md[META_KEY].posts && md[META_KEY].posts.length); } catch (e) {}
    if (/碎影/.test(cardName()) || hasForum) return { preset: 'modern', forum: clone(SUIYING.forum), setting: SUIYING.setting, groups: ['game'], apps: presetApps('modern') };
    return { preset: 'modern', forum: presetForum('modern'), setting: PRESET.modern.setting, groups: ['modern'], apps: presetApps('modern') };
  }
  function cardCfg() {
    var s = settings(), k = cardKey(), cfg = s.cards[k];
    if (!cfg || typeof cfg !== 'object') { cfg = defaultCard(); s.cards[k] = cfg; saveSettings(); }
    if (!PRESET[cfg.preset] || cfg.preset === 'game') cfg.preset = 'modern';   // 网游世界观并进现代通用；碎影江湖的论坛名、设定、话题分组都留着
    if (!cfg.forum || typeof cfg.forum !== 'object') cfg.forum = presetForum(cfg.preset);
    if (!cfg._v4) { if (cfg.forum.name === '综合论坛') cfg.forum.name = '论坛'; if (cfg.forum.seal === '论') cfg.forum.seal = ''; cfg._v4 = 1; }
    if (!Array.isArray(cfg.apps)) cfg.apps = presetApps(cfg.preset);
    if (!cfg._v5) {   // 早期碎影江湖存的是旧「网游套装」（只有论坛、开黑、日历、相册），换成和其他卡一样的全部 app
      if (cfg.apps.indexOf('wechat') < 0 && cfg.apps.length <= 5) { var full = presetApps(cfg.preset); cfg.apps = cfg.apps.filter(function (a) { return full.indexOf(a) >= 0; }).concat(full.filter(function (a) { return cfg.apps.indexOf(a) < 0; })); }
      cfg._v5 = 1;
    }
    if (!Array.isArray(cfg.groups)) cfg.groups = PRESET[cfg.preset].groups.slice();
    if (typeof cfg.setting !== 'string') cfg.setting = PRESET[cfg.preset].setting;
    if (!cfg.names || typeof cfg.names !== 'object') cfg.names = {};
    return cfg;
  }
  // 论坛定位模板：一键套用（古代还没有单独的世界观，先有模板）
  var FORUM_TPL = [
    { k: 'modern', name: '现代', groups: ['modern'], text: function () { return PRESET.modern.setting; } },
    { k: 'xianxia', name: '修真', groups: ['xianxia'], text: function () { return PRESET.xianxia.setting; } },
    { k: 'ancient', name: '古代', groups: ['ancient'], text: function () { return PRESET.ancient.setting; } }
  ];
  function defaultSettingFor(cfg) { return (cfg.preset === 'modern' && /碎影/.test(cardName())) ? SUIYING.setting : PRESET[cfg.preset].setting; }
  function V() { return PRESET[cardCfg().preset] || PRESET.modern; }
  function settingText() { var cfg = cardCfg(); return String(cfg.setting || defaultSettingFor(cfg)).replace(/\{论坛名\}/g, cfg.forum.name || cfg.forum.title || '论坛'); }
  function switchPreset(cfg, p) {
    var old = cfg.preset; if (old === p) return;
    var suiy = p === 'modern' && /碎影/.test(cardName());
    if (!cfg.setting || cfg.setting === PRESET[old].setting || cfg.setting === SUIYING.setting) cfg.setting = suiy ? SUIYING.setting : PRESET[p].setting;
    var sy = /碎影/.test(cardName()), dg = function (x) { return (sy && x === 'modern') ? ['game'] : PRESET[x].groups.slice(); };
    if (JSON.stringify(cfg.groups) === JSON.stringify(dg(old)) || JSON.stringify(cfg.groups) === JSON.stringify(PRESET[old].groups)) cfg.groups = dg(p);
    var f = JSON.stringify(cfg.forum);
    if (f === JSON.stringify(SUIYING.forum) || f === JSON.stringify(presetForum(old))) cfg.forum = suiy ? clone(SUIYING.forum) : presetForum(p);
    if (JSON.stringify(cfg.apps.slice().sort()) === JSON.stringify(presetApps(old).sort())) cfg.apps = presetApps(p);
    cfg.preset = p; saveSettings(); styleFab();
  }

  var TOPICS_VER = 2;
  var TOPICS = [
    '攻略心得：武学搭配、副本打法、隐藏机制',
    '逃课攻略：卡地形、骗AI、省钱省药的野路子',
    '剧情讨论：伏笔考据、阴谋论、猜后续',
    '聊某个NPC：人设、过往、只有细心玩家才发现的小细节',
    '惊艳时刻：某段剧情或某个人设写得太好了',
    '舔颜：某个NPC太帅/太美了，贴截图尖叫',
    '风景打卡：好看的地方、季节天气限定美景',
    '美食探店：哪家酒楼的菜、哪个摊的面最好吃',
    '吐槽策划：平衡性、改版、维护补偿',
    '欧非之争：掉落、奇遇、晒装备晒战绩',
    '捏脸外观：捏脸数据、穿搭、时装分享',
    '组队招人 / 帮会招新 / 门派入门心得',
    '交易摆摊：收货出货、讨价还价',
    'BUG与离谱：穿模、卡墙、NPC的迷惑行为',
    '彩蛋与奇遇：隐藏任务、意外触发的剧情',
    '江湖怪谈：深夜帖、都市传说、细思极恐',
    '玩家八卦：情缘、修罗场、谁和谁掰了',
    '挂人避雷：吐槽其他玩家的骚操作',
    '萌新求助 / 老玩家回忆杀',
    '整活发疯：行为艺术、抽象文学',
    '同人二创：画图、写文、做表情包',
    'NPC日常观察：跟拍某个NPC一天的作息',
    '删号重练心碎实录：删号重来再去找他，NPC已经不认识你了（例：「删号重练回去找他，他看我的眼神像看陌生人」）',
    '天道谐音翻车：跟NPC说游戏术语被听成别的意思（例：「跟NPC说我要下线，他以为我要归隐，给我饯行了」）',
    'NPC悼念楼：某个NPC死了，玩家自发点蜡、回忆、吵架（例：「给某某点根蜡，这游戏的NPC死了是真的不会回来」）',
    '百晓阁榜单讨论：江湖风月录、杀手榜等新榜单（例：「江湖风月录新榜出了，第三名凭什么是他」）',
    '武举备考：异人也能考武举，报名、押题、吐槽考官（例：「异人能考武举了！有没有一起报名的」）',
    '悬赏榜分析：谁的身价涨了、谁被撤榜（例：「盘点本月身价涨得最快的通缉犯」）',
    'NPC好感攻略经验：怎么让冷脸NPC搭理你（例：「如何让冰块脸NPC对你笑一下，亲测有效」）',
    'NPC语录收集：名台词合集（例：「本周名台词合集，第五条我听完愣了好久」）',
    'NPC太真的哲学讨论：对NPC好算不算真心、他们会不会难过（例：「凌晨三点突然想到，我们对NPC好，到底算不算真心」）',
    'CP站队：NPC之间的关系、萌新求科普、评论区吵起来（例：「萌新求问，这两位NPC是什么关系，为什么评论区打起来了」）',
    '养成记录：救下的孩子、收的徒弟、喂过的小动物慢慢长大（例：「我救下的那个小乞丐，现在会给我留烧饼了」）',
    '生活技能：钓鱼、做饭、酿酒、打铁、种地（例：「钓鱼佬永不空军，在月牙湖钓了三天」）',
    '摆摊经济学：物价涨跌、囤货、市场分析（例：「最近金创药涨价三倍，谁在囤货？」）',
    '节日活动：灯会、庙会、节日限定玩法攻略（例：「上元节神都灯会攻略，几点去河边放灯最好看」）',
    '截图摄影教程：机位、构图、时辰光线（例：「教你拍出醉仙居窗边那张神图的角度」）',
    '古风圈吟诗：对对子、写诗，被乐子人接龙玩坏（例：「今天在城楼上对了个对子，被乐子人接成了顺口溜」）',
    '结义婚礼现场：玩家结拜、成亲、名场面（例：「三个人桃园结义，结到一半帮主掉线了」）',
    '主播翻车切片：直播间名场面、弹幕比主播还急（例：「某主播直播瞎眼开局，弹幕比他还急」）',
    '圈子战争：沉浸扮演党、乐子人、硬核党互相看不顺眼（例：「沉浸扮演党和乐子人能不能互相尊重一下」）',
    '投票帖：最想拜谁为师、最想打的BOSS、最想嫁的NPC（例：「最想让他当师父的NPC，投票结果出乎意料」）',
    '深夜树洞：游戏里被治愈、和NPC之间的小温暖（例：「玩了半年，这个游戏比现实温柔」）',
    '现实摸鱼：上班上课偷玩、被抓包（例：「上班偷玩被老板看见屏幕，他问我这是哪个电视剧」）',
    '版本前瞻：资料片爆料、猜下个版本开什么地图'
  ];

  var TOPICS_MODERN = [
    '职场吐槽：奇葩领导、加班、摸鱼（例：「领导凌晨两点发消息说在吗，我该回吗」）',
    '恋爱求助：暧昧、表白、分手、该不该复合（例：「暧昧三个月他还不表白，我是不是在自作多情」）',
    '情感树洞：深夜emo、说不出口的心事（例：「今天在地铁上突然很想哭」）',
    '八卦吃瓜：明星绯闻、圈内传闻、塌房现场（例：「某顶流被拍到深夜送人回家，是谁我不说」）',
    '同城见闻：街头趣事、路人奇遇、本地新闻（例：「刚在楼下看到一个大爷遛乌龟，速度感人」）',
    '美食探店：网红店踩雷、宝藏小店、夜宵推荐（例：「排了两小时的网红店，难吃到想退钱」）',
    '好物与避雷：买过最值和最后悔的东西（例：「这个月最后悔的一笔消费，求大家骂醒我」）',
    '租房生活：奇葩房东、合租室友、搬家（例：「合租室友把我的酸奶喝了还说是猫喝的」）',
    '校园生活：考试周、宿舍、社团、导师（例：「室友每天凌晨三点打游戏，还开麦」）',
    '家长里短：催婚、亲戚、过年回家（例：「过年回家被七大姑问工资，我反手问她养老金」）',
    '宠物日常：晒猫狗、宠物迷惑行为（例：「我家猫半夜把我拖鞋叼到了阳台，它想干嘛」）',
    '追剧追星：剧情讨论、磕CP、应援（例：「这部剧男二凭什么不能是男主」）',
    '游戏开黑：上分、队友、组队招人（例：「排位连跪十把，求一个不骂人的队友」）',
    '健身减肥：打卡、翻车、身材焦虑（例：「健身第三天，我的腿已经不属于我了」）',
    '旅游打卡：攻略、风景、踩坑（例：「假期出游人从众，我在景区只看到了后脑勺」）',
    '穿搭美妆：OOTD、化妆翻车、求链接（例：「第一次画眼线，男朋友问我是不是被打了」）',
    '数码科技：新手机、装机、求推荐（例：「预算三千，求一个拍照好的手机」）',
    '搞笑沙雕：沙雕日常、抽象发言、神回复（例：「今天把收到打成了受到，老板回了个惊恐」）',
    '社会热议：热点新闻、观点争论（例：「月薪三千该不该存钱，评论区吵起来了」）',
    '求助问答：生活难题、常识、急求（例：「快递被别人签收了怎么办，急」）',
    '匿名爆料：身边的离谱事、公司内幕（例：「匿名说一下我们公司年会的离谱抽奖」）',
    '随手拍：天空、晚霞、街景（例：「下班路上的晚霞，好像在给我加油」）',
    '投票帖：选择困难、站队（例：「豆腐脑甜的还是咸的，今天必须分个高下」）',
    '深夜食堂：凌晨饿了、夜宵、外卖（例：「凌晨一点点了炸鸡，现在很后悔也很快乐」）',
    '城市怪谈：都市传说、细思极恐（例：「我们小区13楼的灯为什么永远亮着」）',
    '人物讨论：聊聊世界里的知名人物，只用公开信息（例：「有没有人觉得那位最近状态不太对」）',
    '相亲奇遇：相亲翻车、奇葩对象（例：「相亲对象第一句话问我有几套房」）',
    '打工日常：兼职、服务业见闻、奇葩顾客（例：「咖啡店打工，遇到点冰的热美式的客人」）',
    '天气吐槽：下雨、降温、回南天（例：「回南天来了，我的墙在流泪」）',
    '小确幸：今天发生的一件好事（例：「楼下包子店老板多给了我一个包子」）'
  ];
  var TOPICS_XIANXIA = [
    '修炼心得：功法瓶颈、突破经验、走火入魔预警（例：「卡在筑基后期三年了，求前辈指点」）',
    '宗门八卦：哪个宗门又内斗了、长老秘闻（例：「听说某宗大师兄和魔门圣女有一腿，真的假的」）',
    '秘境攻略：秘境开启时间、机关、宝物分布（例：「上古剑冢下层机关攻略，亲测能活着出来」）',
    '炼丹交流：丹方求助、炸炉现场（例：「第三次炸炉了，师尊的眉毛没了」）',
    '炼器心得：法宝锻造、材料替代（例：「没有玄铁，用寒铁能不能凑合炼飞剑」）',
    '坊市行情：灵石物价、拍卖会、捡漏（例：「拍卖会上一株千年灵芝拍出三万灵石，疯了吧」）',
    '组队历练：招队友、猎妖兽、护送（例：「招两个能扛的体修，去黑风岭猎妖狼」）',
    '天骄榜讨论：谁上榜了、排名争议（例：「新一期天骄榜，第三名凭什么是他」）',
    '渡劫围观：雷劫现场、渡劫经验（例：「后山有人在渡元婴劫，雷都劈了七道了」）',
    '散修日常：没靠山的辛酸、捡漏奇遇（例：「散修的命也是命，今天又被宗门弟子截胡」）',
    '道侣求助：双修、表白、道侣吵架（例：「道侣说我修炼太慢配不上他，我该怎么办」）',
    '前辈语录：大能名言、师尊迷惑发言（例：「我师尊说道心不稳就去扫一百年地，是认真的吗」）',
    '魔修出没：魔道作乱、预警（例：「东边三个镇子的人一夜失踪，是不是魔修干的」）',
    '灵兽萌宠：契约灵兽、灵宠迷惑行为（例：「我的灵狐又把师兄的丹药偷吃了」）',
    '宗门招新：入门考核、选宗门（例：「凡人测出三灵根，进哪个宗门比较好」）',
    '灵膳探店：灵膳坊推荐、辟谷吐槽（例：「辟谷十年第一次吃灵膳，哭了」）',
    '法宝炫耀：晒新法宝、开光（例：「师尊赏的本命飞剑到了，帅不帅」）',
    '修真怪谈：古墓、闹鬼的洞府、细思极恐（例：「我住的洞府半夜总有人敲石门」）',
    '宗门大比：比赛预测、赛后复盘（例：「宗门大比决赛那一剑，你们看清了吗」）',
    '凡间见闻：下山历练、凡人趣事（例：「下山历练被凡人当成算命先生了」）',
    '飞升传说：飞升者、仙界传闻（例：「三千年没人飞升了，仙界是不是关门了」）',
    '吐槽师门：师兄师姐、长老、门规（例：「门规第三百条：禁止在藏经阁烤鸡」）',
    '投票帖：选本命法宝、最想拜的师尊（例：「剑修和丹修，哪个更容易找道侣」）',
    '深夜树洞：修行孤独、寿元焦虑（例：「同期入门的都结丹了，只有我还在筑基」）',
    '天机榜热议：天机阁的新预言、榜单（例：「天机阁说百年内有大劫，是真的吗」）'
  ];
  var TOPICS_ANCIENT = [
    '市井八卦：街坊邻里、茶楼酒肆听来的闲话（例：「东街豆腐西施又被人提亲了，这是第几个了」）',
    '科举备考：温书、押题、考场见闻（例：「明年春闱，谁有前几科的策论题目」）',
    '放榜热议：中举、落第、榜下捉婿（例：「今年榜下捉婿太凶了，新科进士被三家同时抢」）',
    '官场传闻：升迁、贬谪、上头的风向（例：「听说知府大人要调走了，新来的是什么来头」）',
    '宫闱秘闻：只敢小声说的宫里事（例：「宫里放出来的嬷嬷说，贵妃娘娘最近不大得宠」）',
    '江湖轶事：侠客、镖局、比武（例：「城外那场比武，白衣少侠三招就赢了」）',
    '酒楼探店：酒楼、茶肆、点心铺推荐（例：「新开的那家点心铺，桂花糕比老字号还好」）',
    '物价行情：米价、布价、当铺（例：「米价又涨了三文，今年怕是收成不好」）',
    '衣饰妆容：时兴的衣料、发髻、胭脂（例：「京里今年时兴什么颜色的褙子」）',
    '节令出游：上元灯会、踏青、重阳登高（例：「上元灯会哪条街的灯最好看」）',
    '婚嫁说亲：媒人、聘礼、相看（例：「媒婆给我说了门亲，对方家里开绸缎庄的，靠谱吗」）',
    '宅门吐槽：婆媳、妯娌、嫡庶（例：「我那妯娌又在婆母面前给我上眼药」）',
    '奇闻怪谈：闹鬼的宅子、山精野怪（例：「城西那座空宅，半夜总有人弹琴」）',
    '书肆话本：新出的话本、说书先生（例：「茶馆最近说的那段书，结局太气人了」）',
    '诗会雅集：诗社、斗诗、文人轶事（例：「昨日诗会那首咏梅，听说是位闺秀写的」）',
    '行商见闻：走南闯北路上的见闻（例：「跑了一趟江南，那边的丝绸便宜一半」）',
    '寻人寻物：走失、失物、悬赏（例：「谁见过一只白猫，脖子上系着红绳」）',
    '求医问药：郎中、偏方、药铺（例：「城南那位老郎中治咳嗽真灵」）',
    '衙门公案：判案、告状、冤情（例：「县衙今天审的那桩案子，你们怎么看」）',
    '书院学堂：先生、同窗、课业（例：「书院先生布置的文章，三天了还没写出来」）',
    '农事天时：收成、旱涝、节气（例：「今年雨水多，麦子怕是要糟」）',
    '戏班梨园：名角、新戏、捧角（例：「新来的那个小生，扮相真俊」）',
    '赁屋置宅：租房、买宅、邻里（例：「想在城里赁个小院，哪片清净又不贵」）',
    '投票帖：最想去的酒楼、最好看的花灯（例：「京城四大酒楼，你最喜欢哪家」）',
    '深夜树洞：心事、思乡、愁绪（例：「出门在外三年了，今晚特别想家」）'
  ];
  var GROUP_DEFS = [
    { id: 'game', name: '网游 · 碎影江湖', ver: TOPICS_VER, topics: TOPICS },
    { id: 'modern', name: '现代通用', ver: 1, topics: TOPICS_MODERN },
    { id: 'xianxia', name: '修仙通用', ver: 1, topics: TOPICS_XIANXIA },
    { id: 'ancient', name: '古代通用', ver: 1, topics: TOPICS_ANCIENT }
  ];
  function groupById(id) { return settings().topicGroups.filter(function (g) { return g.id === id; })[0] || null; }
  function topicPool() {
    var cfg = cardCfg(), on = [];
    settings().topicGroups.forEach(function (g) {
      if (cfg.groups.indexOf(g.id) < 0) return;
      g.list.forEach(function (x) { if (x.on && x.t && on.indexOf(x.t) < 0) on.push(x.t); });
    });
    return on.length ? on : ({ game: TOPICS, modern: TOPICS_MODERN, xianxia: TOPICS_XIANXIA, ancient: TOPICS_ANCIENT }[cfg.preset] || TOPICS_MODERN);
  }
  function pickTopics(n) {
    var pool = topicPool().slice(), out = [];
    while (pool.length && out.length < n) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    return out;
  }
  var refreshing = false;
  async function manualRefresh() {
    if (refreshing) return;
    if (!apiReady()) { toast('先去桌面上的「设置」填好副 API', true); return; }
    var s = settings(), rn = range(s.refreshCount, 3, 4), n = rn[0] + Math.floor(Math.random() * (rn[1] - rn[0] + 1));
    var rc = range(s.autoComments, 4, 8), topics = pickTopics(n), cid = chatId();
    var titles = allPosts().sort(sortDesc).slice(0, 20).map(function (p) { return '[' + p.tag + ']' + p.title; }).join('\n');
    refreshing = true; setBusy(1);
    try {
      var ctx = await buildContext();
      var task = '【已有帖子标题（不要重复这些话题）】\n' + (titles || '（暂无）') + '\n\n【任务】用户手动刷新了论坛首页。请生成' + n + '个新帖子，每帖分别对应下面一个方向（顺序随意，不要两帖撞同一个方向）：\n' +
        topics.map(function (t, i) { return (i + 1) + '. ' + t; }).join('\n') + '\n要求：\n' +
        '- 不必和最近正文直接相关，' + V().ref1 + '，让论坛像一个活着的社区。\n' +
        '- ' + V().ref2 + '，遵守信息边界。\n' +
        '- 每帖' + nTxt(rc) + '评论，可带楼中楼；热度（浏览量）按话题自己判断。\n' + fImgHint() + '\n' +
        '输出JSON：{"posts":[{"tag":"攻略|讨论|吐槽|八卦|求助|组队|交易|爆料|水贴","title":"标题","author":"楼主ID","lv":数字1-20,"heat":浏览量数字,"body":"主楼正文","comments":[{"author":"ID","lv":数字,"text":"内容","likes":数字,"replies":[{"author":"ID","to":"被回复ID","text":"内容"}]}]}]}';
      var out = await callJSON([{ role: 'system', content: SYS() }, { role: 'user', content: ctx + '\n\n' + task }]);
      if (chatId() !== cid) return;
      var d = data(), last = lastMesid();
      var ms = meSet(d);
      var posts = listOf(out, ['posts', '帖子', 'data', 'threads']).map(normP).filter(function (x) { return x && x.title && d.blacklist.indexOf(x.author) < 0 && !byMe(x.author, ms); })
        .map(function (x) { var po = buildPost(x, last, curSwipe(last), d); po.src = 'manual'; return po; });
      fImgCap(posts);
      posts.forEach(function (po) { d.posts.push(po); });
      maintain(); fImgKick();
      toast(posts.length ? '刷出 ' + posts.length + ' 个新帖' : '这次没刷出新帖，再试一次');
    } catch (e) {
      console.warn('[江湖论坛] 刷新失败', e);
      toast('刷新失败：' + e.message, true);
    } finally { refreshing = false; setBusy(-1); refresh(); }
  }

  // ---------------------------------------------------------------- 副 API
  var directFailed = false;
  function apiBase(u) { return String(u || '').trim().replace(/\/+$/, '').replace(/\/chat\/completions$/, ''); }
  function curApi() { var s = settings(); return s.apis[s.apiIdx] || s.apis[0]; }
  function apiReady() { var a = curApi(); return !!(a && a.url && a.model); }
  function withTimeout(ms) { var ac = new AbortController(); var t = setTimeout(function () { ac.abort(); }, ms); return { signal: ac.signal, done: function () { clearTimeout(t); } }; }
  async function direct(a, body) {
    var to = withTimeout(180000), res;
    try {
      res = await fetch(apiBase(a.url) + '/chat/completions', { method: 'POST', signal: to.signal, headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (a.key || '') }, body: JSON.stringify(body) });
    } catch (e) { to.done(); var er = new Error(e.name === 'AbortError' ? '请求超时' : '连不上接口（可能是跨域限制）'); er.isNetwork = e.name !== 'AbortError'; throw er; }
    to.done();
    var txt = await res.text();
    if (!res.ok) { var e2 = new Error('接口返回 ' + res.status + '：' + txt.slice(0, 160)); e2.status = res.status; throw e2; }
    var j; try { j = JSON.parse(txt); } catch (e) { throw new Error('接口返回的不是JSON：' + txt.slice(0, 120)); }
    var ct = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (!ct) throw new Error('接口没有返回内容：' + txt.slice(0, 160));
    return ct;
  }
  async function proxy(a, body) {
    var s = settings();
    var b = Object.assign({}, body);
    delete b.response_format;
    b.chat_completion_source = 'custom';
    b.custom_url = apiBase(a.url);
    b.custom_include_headers = a.key ? 'Authorization: Bearer ' + a.key : '';
    if (s.json && body.response_format) b.custom_include_body = 'response_format:\n  type: json_object';
    var res = await apiFetch('/api/backends/chat-completions/generate', b);
    var txt = await res.text();
    if (!res.ok) { var e = new Error('酒馆转发失败 ' + res.status + '：' + txt.slice(0, 160)); e.status = res.status; throw e; }
    var j; try { j = JSON.parse(txt); } catch (e3) { throw new Error('转发返回的不是JSON：' + txt.slice(0, 120)); }
    if (j.error) throw new Error('转发出错：' + (j.error.message || JSON.stringify(j.error)).slice(0, 160));
    var ct = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (!ct) throw new Error('转发没有返回内容：' + txt.slice(0, 160));
    return ct;
  }
  async function callAPI(messages, a2) {
    var s = settings(), a = a2 || curApi();
    if (!(a && a.url && a.model)) throw new Error('还没填接口：桌面上的「设置 → 副 API」');
    var body = { model: a.model, messages: messages, temperature: +s.temp || 1, max_tokens: +s.maxTokens || 4096, stream: false };
    if (s.json) body.response_format = { type: 'json_object' };
    var mode = s.mode === 'auto' ? (directFailed ? 'proxy' : 'direct') : s.mode;
    if (mode === 'direct') {
      try { return await direct(a, body); }
      catch (e) {
        if (e.status === 400 && body.response_format) { delete body.response_format; return await direct(a, body); }
        if (s.mode === 'auto' && e.isNetwork) { directFailed = true; return await proxy(a, body); }
        throw e;
      }
    }
    try { return await proxy(a, body); }
    catch (e) { if (e.status === 400 && body.response_format) { delete body.response_format; return await proxy(a, body); } throw e; }
  }
  function parseJSON(t) {
    t = String(t || '').trim().replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
    var fa = t.indexOf('['), fo = t.indexOf('{');
    if (fa >= 0 && (fo < 0 || fa < fo)) {
      var ja = t.lastIndexOf(']'), sa = t.slice(fa, ja + 1);
      try { return JSON.parse(sa); } catch (e) { return JSON.parse(sa.replace(/,\s*([}\]])/g, '$1')); }
    }
    var i = fo, j = t.lastIndexOf('}');
    if (i < 0 || j < i) throw new Error('AI没有按格式返回');
    var s = t.slice(i, j + 1);
    try { return JSON.parse(s); } catch (e) { return JSON.parse(s.replace(/,\s*([}\]])/g, '$1')); }
  }
  async function callJSON(messages, a2) {
    for (var t = 0; t < 2; t++) {
      var out = await callAPI(messages, a2);
      try { return parseJSON(out); }
      catch (e) { console.warn('[江湖论坛] 第' + (t + 1) + '次解析失败，原文：', out); }
    }
    throw new Error('AI连着两次没按格式返回，等会儿再刷一次试试');
  }
  function pick(x, keys) { for (var i = 0; i < keys.length; i++) if (x && x[keys[i]] != null && x[keys[i]] !== '') return x[keys[i]]; return ''; }
  function listOf(out, keys) { if (Array.isArray(out)) return out; for (var i = 0; i < keys.length; i++) if (out && Array.isArray(out[keys[i]])) return out[keys[i]]; return []; }
  function imgDesc(x) { var v = pick(x, ['image', 'img', 'pic', 'picture', '配图', '图片']); if (v && typeof v === 'object') v = v.desc || v.text || ''; v = cleanStr(v); return /^(无|没有|none|null|false)$/i.test(v) ? '' : v.slice(0, 120); }
  function normC(x) {
    if (!x || typeof x !== 'object') return null;
    return { author: pick(x, ['author', 'name', 'id', 'user', '作者', '昵称', 'ID']), lv: pick(x, ['lv', 'level', '等级']), text: pick(x, ['text', 'content', 'body', '内容', '评论']),
      likes: pick(x, ['likes', 'like', '点赞', '赞']), floor: pick(x, ['floor', 'reply_floor', '楼层']), to: pick(x, ['to', 'reply_to', '回复']), image: imgDesc(x), replies: listOf(x, ['replies', '楼中楼', 'sub']).map(normC).filter(Boolean) };
  }
  function normP(x) {
    if (!x || typeof x !== 'object') return null;
    return { tag: pick(x, ['tag', '标签', 'type']), title: pick(x, ['title', '标题']), author: pick(x, ['author', '楼主', 'name']), lv: pick(x, ['lv', 'level', '等级']),
      heat: pick(x, ['heat', 'views', '热度', '浏览']), body: pick(x, ['body', 'content', '主楼', '正文']), image: imgDesc(x), comments: listOf(x, ['comments', '评论', 'replies', 'floors']).map(normC).filter(Boolean) };
  }
  async function listModels(a) {
    try {
      var r = await fetch(apiBase(a.url) + '/models', { headers: { 'Authorization': 'Bearer ' + (a.key || '') } });
      if (r.ok) { var j = await r.json(); var arr = (j.data || j.models || []).map(function (x) { return x.id || x.name || x; }); if (arr.length) return arr; }
    } catch (e) {}
    var r2 = await apiFetch('/api/backends/chat-completions/status', { chat_completion_source: 'custom', custom_url: apiBase(a.url), custom_include_headers: a.key ? 'Authorization: Bearer ' + a.key : '' });
    var j2 = await r2.json();
    return (j2.data || []).map(function (x) { return x.id || x; });
  }

  // ---------------------------------------------------------------- 生成
  var busy = 0, busyPosts = {};
  function setBusy(delta) { busy = Math.max(0, busy + delta); if (fabEl) fabEl.classList.toggle('busy', busy > 0); if (ui.open && !ui.stack.length) refresh(); }
  var inflight = {};
  function cleanStr(s) { return String(s == null ? '' : s).trim(); }
  // 超出字数上限时，尽量在句末断开，不行再截断加省略号
  function capText(t) {
    t = cleanStr(t); var cap = +settings().maxLen || 0;
    if (!cap || t.length <= cap) return t;
    var cut = t.slice(0, cap), m = cut.match(/^[\s\S]*[。！？!?…~～）)」』]/);
    if (m && m[0].length >= cap * 0.5) return m[0];
    return cut.replace(/[，,、；;：:\s]+$/, '') + '…';
  }
  function buildFloor(x, d) {
    var a = cleanStr(x.author) || '匿名少侠';
    regUser(a, x.lv);
    var ms = meSet(d);
    return { author: a, lv: lvOf(a, d), text: capText(x.text), likes: heatNum(x.likes), img: x.image ? { desc: x.image, st: 'wait' } : null, replies: (Array.isArray(x.replies) ? x.replies : []).filter(function (r) { return r && r.text && d.blacklist.indexOf(r.author) < 0 && !byMe(r.author, ms); }).map(function (r) {
      var ra = cleanStr(r.author) || '匿名少侠'; regUser(ra, r.lv);
      return { author: ra, lv: lvOf(ra, d), to: cleanStr(r.to).replace(/^[@＠]/, ''), text: capText(r.text) };
    }) };
  }
  function buildPost(x, mesid, sw, d) {
    var a = cleanStr(x.author) || '匿名少侠';
    regUser(a, x.lv);
    var tag = normTag(x.tag);
    if (tag === '公告' && !isOfficial(a)) tag = '讨论';
    return {
      id: uid(), src: 'auto', mesid: mesid, swipe: sw, tag: tag, title: cleanStr(x.title) || '无题', author: a, alv: lvOf(a, d),
      heat: heatNum(x.heat) || (200 + hashN(x.title) % 3000), body: cleanStr(x.body), img: x.image ? { desc: x.image, st: 'wait' } : null, time: storyTime(), ts: Date.now(),
      floors: (Array.isArray(x.comments) ? x.comments : []).filter(function (f) { return f && f.text && d.blacklist.indexOf(f.author) < 0 && !byMe(f.author, meSet(d)); }).map(function (f) { return buildFloor(f, d); }),
      star: false, joined: false, mine: false
    };
  }
  async function autoGen(mesid) {
    var s = settings();
    if (!s.autoGen || !apiReady()) return;
    var c = ST(), m = c.chat[mesid];
    if (!m || m.is_user || m.is_system || mesid === 0) return;
    if (/<forum\s*>/i.test(m.mes || '')) { walletJudge(mesid); return; }
    var sw = m.swipe_id || 0, cid = chatId(), key = cid + ':' + mesid + ':' + sw;
    if (inflight[key]) return;
    var d = data();
    if (d.posts.some(function (p) { return p.src === 'auto' && p.mesid === mesid && p.swipe === sw; })) return;
    inflight[key] = 1; setBusy(1);
    try {
      var ctx = await buildContext();
      var out = await callJSON([{ role: 'system', content: SYS() }, { role: 'user', content: ctx + '\n\n' + autoTask(mesid) + walletHint(mesid) + calHint(mesid) }]);
      if (chatId() !== cid || !ST().chat[mesid] || curSwipe(mesid) !== sw) return;
      try { walletApply(mesid, sw, out); } catch (e) { console.warn('[小手机] 记账', e); }
      try { calApply(out, { mes: mesid, sw: sw }); } catch (e) { console.warn('[小手机] 日历', e); }
      var d2 = data();
      var ms2 = meSet(d2);
      var posts = listOf(out, ['posts', '帖子', 'data', 'threads']).map(normP).filter(Boolean).filter(function (x) { return x && x.title && d2.blacklist.indexOf(x.author) < 0 && !byMe(x.author, ms2); }).slice(0, +s.maxPosts || 3).map(function (x) { return buildPost(x, mesid, sw, d2); });
      d2.posts = d2.posts.filter(function (p) { return !(p.src === 'auto' && p.mesid === mesid && p.swipe !== sw && !protectedPost(p)); });
      fImgCap(posts);
      posts.forEach(function (p) { d2.posts.push(p); });
      maintain(); refresh(); fImgKick();
      if (posts.length) forumNotify(posts);
    } catch (e) {
      console.warn('[江湖论坛] 自动出帖失败', e);
      toast('自动出帖失败：' + e.message, true);
    } finally { delete inflight[key]; setBusy(-1); }
  }
  function applyComments(p, comments, d) {
    var added = [], ms = meSet(d), lzMine = p.mine || isMe(p.author, d), imgLeft = fImgMax();
    (Array.isArray(comments) ? comments : []).forEach(function (x) {
      if (!x || !x.text) return;
      var a = cleanStr(x.author) || '匿名少侠';
      if (d.blacklist.indexOf(a) >= 0 || isMe(a, d) || byMe(a, ms)) return;
      if (lzMine && /^(楼主|lz|op)$/i.test(normName(a))) return;
      regUser(a, x.lv);
      var fl = parseInt(x.floor, 10), to = cleanStr(x.to).replace(/^[@＠]/, '');
      var node;
      if (fl >= 2 && fl - 2 < p.floors.length && !p.floors[fl - 2].deleted) {
        var f = p.floors[fl - 2];
        node = { author: a, lv: lvOf(a, d), to: to || f.author, text: capText(x.text) };
        f.replies.push(node);
        added.push({ node: node, floor: fl, parent: f });
      } else {
        node = { author: a, lv: lvOf(a, d), text: capText(x.text), likes: heatNum(x.likes), img: x.image && imgLeft-- > 0 ? { desc: x.image, st: 'wait' } : null, replies: [] };
        if (to && to !== p.author && node.text.indexOf('@' + to) < 0) node.text = '@' + to + ' ' + node.text;
        p.floors.push(node);
        added.push({ node: node, floor: p.floors.length + 1, parent: null });
      }
      p.heat = (p.heat || 0) + 30 + hashN(node.text) % 170;
    });
    // 通知：回复了我的楼、@了我、回了我的楼中楼、回复了我的帖子
    added.forEach(function (ad) {
      var n = ad.node, me = null;
      if (n.to && isMe(n.to, d)) me = n.to;
      else if (ad.parent && ad.parent.mine) me = ad.parent.author;
      else { allIds(d).forEach(function (i) { if (!me && n.text.indexOf('@' + i.name) >= 0) me = i.name; }); }
      if (!me && !ad.parent && p.mine) me = p.author;
      if (me) d.notifs.unshift({ id: uid(), postId: p.id, floor: ad.floor, from: n.author, to: me, text: n.text.slice(0, 80), t: Date.now(), read: false });
    });
    if (d.notifs.length > 200) d.notifs.length = 200;
    return added.length;
  }
  async function genComments(p, mode, extra) {
    var s = settings();
    if (!apiReady()) { toast('先去桌面上的「设置」填好副 API', true); return; }
    if (busyPosts[p.id]) return;
    var cid = chatId();
    busyPosts[p.id] = 1; setBusy(1); refresh();
    try {
      var ctx = await buildContext();
      var task, rc;
      if (mode === 'reply') {
        rc = range(s.replyCount, 6, 6);
        task = '【任务】' + extra.who + '\n刚刚' + extra.where + '发言：「' + extra.text + '」\n请生成' + nTxt(rc) + '新的回复：有人直接回应这条发言，有人借题发挥或互相抬杠' + ((p.mine || isMe(p.author, data())) ? '。这是玩家本人的帖子，楼主不会下场，所有回复都来自其他网友' : '，楼主可能下场') + '。回应时注意这个ID是大号还是马甲。';
      } else if (mode === 'new') {
        rc = range(s.newPostCount, 8, 14);
        task = '【任务】这是刚发布的新帖。' + extra.who + '\n请生成第一批' + nTxt(rc) + '回复，可以有楼中楼（floor 填本批里前面已经出现的楼层号：新楼层从2楼开始依次编号），要有抢沙发、认真回答、歪楼、杠精等不同反应。这是玩家本人发的帖，楼主不会下场，评论全部来自其他网友。';
      } else {
        rc = range(s.replyCount, 6, 6);
        task = '【任务】帖子过了一阵，又有新的网友路过。请生成' + nTxt(rc) + '新回复，可以是新楼层，也可以回复已有楼层（floor 填楼层号）。';
      }
      var msg = ctx + '\n\n' + serializePost(p, 40) + '\n\n' + task + '\n- floor 为 null 表示盖新楼；填已有楼层号表示在那层楼下回复（楼中楼）。\n- 不要替以下ID发言：' + allIds(data()).map(function (i) { return i.name; }).join('、') + '\n' + fImgHint(true) + '\n输出JSON：' + COMMENT_SCHEMA;
      var fpics = [];
      if (visionOn()) {
        var cand = [];
        if (p.img && p.img.st === 'done') cand.push({ path: p.img.path, desc: p.img.desc, who: '楼主' + p.author });
        p.floors.slice().reverse().forEach(function (f, k) { if (!f.deleted && f.img && f.img.st === 'done') cand.push({ path: f.img.path, desc: f.img.desc, who: f.author }); });
        fpics = await picsFrom(cand, 2);
      }
      var out = await callJSONPics(SYS(), msg, fpics, PIC_NOTE_FORUM);
      if (chatId() !== cid) return;
      var live = findPost(p.id) || p;
      var n = applyComments(live, listOf(out, ['comments', 'replies', '评论', 'data']).map(normC).filter(Boolean), data());
      setTimeout(fImgKick, 0);
      bumpMyLikes(live);
      saveData();
      if (!n) toast('这次没有新回复');
    } catch (e) {
      console.warn('[江湖论坛] 生成回复失败', e);
      toast('生成回复失败：' + e.message, true);
    } finally { delete busyPosts[p.id]; setBusy(-1); refresh(); }
  }
  function bumpMyLikes(p) {
    var d = data();
    p.floors.forEach(function (f) {
      if (!f.mine) return;
      var idt = myIdOf(f.author, d); var fame = idt ? (+idt.fame || 0) : 0;
      f.likes = (f.likes || 0) + Math.round((2 + hashN(f.text + p.floors.length) % 12) * (1 + fame * 1.5));
    });
  }

  // ---------------------------------------------------------------- DOM 小工具
  var ICON = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    list: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    fire: '<path d="M12 3c1 3.5 5 5.4 5 10a5 5 0 0 1-10 0c0-2.2 1-3.6 2.2-4.8.3 1.6 1 2.6 2 3 0-3 .3-5.8.8-8.2z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    person: '<circle cx="12" cy="8.2" r="3.7"/><path d="M5 20.5c0-4.1 3.1-6.8 7-6.8s7 2.7 7 6.8"/>',
    people3: '<circle cx="12" cy="7.6" r="2.9"/><path d="M6.9 19.5c0-3.2 2.3-5.5 5.1-5.5s5.1 2.3 5.1 5.5"/><circle cx="5.4" cy="9.8" r="2.2"/><path d="M1.6 18.6c0-2.5 1.6-4.2 3.8-4.2.9 0 1.7.3 2.3.8"/><circle cx="18.6" cy="9.8" r="2.2"/><path d="M22.4 18.6c0-2.5-1.6-4.2-3.8-4.2-.9 0-1.7.3-2.3.8"/>',
    spark: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1-5.1-1.9 5.1-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    minus: '<path d="M5 12h14"/>',
    at: '<circle cx="12" cy="12" r="3.6"/><path d="M15.6 12v1.4a2.4 2.4 0 0 0 4.8 0V12a8.4 8.4 0 1 0-3.3 6.7"/>',
    user: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    msg: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 20 12z"/>',
    up: '<path d="M7 11v9H4v-9h3zm0 0 4-8c1.3 0 2.3 1 2.3 2.3V9h5.3a2 2 0 0 1 2 2.4l-1.4 7A2 2 0 0 1 17.2 20H7"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
    more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    chup: '<path d="M6 15l6-6 6 6"/>',
    chdn: '<path d="M6 9l6 6 6-6"/>',
    swap: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    ban: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
    mask: '<path d="M3 8c3-2 15-2 18 0 0 6-3 10-9 10S3 14 3 8z"/><circle cx="9" cy="11" r="1.3"/><circle cx="15" cy="11" r="1.3"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>',
    join: '<path d="M4 6h16v10H9l-5 4z"/>',
    phone: '<rect x="7" y="2.8" width="10" height="18.4" rx="2.2"/><path d="M11 18h2"/>',
    sort: '<path d="M8 5v14M4 15l4 4 4-4M16 19V5M12 9l4-4 4 4"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.5M4 13a8 8 0 0 0 14.6 4.5"/><path d="M5 3v4h4M19 21v-4h-4"/>',
    home: '<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/>',
    chat2: '<path d="M9.5 4.5c-4 0-7 2.6-7 5.8 0 1.9 1 3.5 2.6 4.6l-.6 2.3 2.7-1.4c.7.2 1.5.3 2.3.3"/><path d="M15 9c3.6 0 6.5 2.3 6.5 5.2 0 1.6-.9 3-2.3 4l.5 2-2.4-1.2c-.7.2-1.5.3-2.3.3-3.6 0-6.5-2.3-6.5-5.1S11.4 9 15 9z"/>',
    tel: '<path d="M5 4h4l1.5 4.5-2.3 1.4a11 11 0 0 0 5.9 5.9l1.4-2.3L20 15v4a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4z"/>',
    headset: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
    bowl: '<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M8 7c0-1.5 1-1.5 1-3M12 7c0-1.5 1-1.5 1-3M16 7c0-1.5 1-1.5 1-3"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 9.5h13M16 13.5h2"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    img: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    plane: '<path d="M21.5 2.8L2.8 10.3l7.1 2.9 2.9 7.1z"/><path d="M21.5 2.8L9.9 13.2"/>',
    cut: '<circle cx="6.5" cy="7" r="2.6"/><circle cx="6.5" cy="17" r="2.6"/><path d="M8.6 8.6L19 17.5M8.6 15.4L19 6.5"/>',
    cam: '<path d="M3.5 8.2h3.6l1.6-2.4h6.6l1.6 2.4h3.6v11.3h-17z"/><circle cx="12" cy="13.6" r="3.6"/>',
    check: '<path d="M5 12.5l4.6 4.6L19.2 7.4"/>',
    down: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
    layers: '<rect x="8.5" y="3.5" width="12" height="12" rx="2.2"/><path d="M5.5 8.5h-0.3a1.7 1.7 0 0 0-1.7 1.7v8.6c0 1 .8 1.7 1.7 1.7h8.6c1 0 1.7-.8 1.7-1.7v-.3"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l1 13h9l1-13"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.3 14.2c1 1.5 2.2 2.2 3.7 2.2s2.7-.7 3.7-2.2"/><path d="M9 9.6v.6M15 9.6v.6"/>',
    pluso: '<circle cx="12" cy="12" r="9"/><path d="M12 7.8v8.4M7.8 12h8.4"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    hongbao: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M5 8.5c2.2 1.6 4.5 2.4 7 2.4s4.8-.8 7-2.4"/><circle cx="12" cy="11.6" r="1.8"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11"/><path d="M12 9c-1.5-3.5-5.5-4.5-5.5-2S10 9 12 9zM12 9c1.5-3.5 5.5-4.5 5.5-2S14 9 12 9z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
    brush: '<path d="M14 4l6 6-8.5 8.5a3 3 0 0 1-4.2 0l-1.8-1.8a3 3 0 0 1 0-4.2z"/><path d="M4 20c2-1 3-2.5 3-4"/>'
  };
  function icon(n) { var s = PD.createElement('span'); s.style.display = 'contents'; s.innerHTML = '<svg class="i" viewBox="0 0 24 24">' + ICON[n] + '</svg>'; return s; }
  function h(tag, props) {
    var e = PD.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'style') e.setAttribute('style', v);
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      if (Array.isArray(c)) c.forEach(function (x) { if (x != null && x !== false) e.appendChild(typeof x === 'string' ? PD.createTextNode(x) : x); });
      else e.appendChild(typeof c === 'string' ? PD.createTextNode(c) : c);
    }
    return e;
  }
  function avatar(name, size, idt) {
    var d = data();
    idt = idt || myIdOf(name, d);
    var st = size ? 'width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size * 0.42) + 'px;' : '';
    var em = size ? 'font-size:' + Math.round(size * 0.58) + 'px;' : '';
    if (idt && idt.avatar) return h('div', { class: 'av', style: st + 'background-image:url("' + idt.avatar + '")' });
    if (idt && idt.avk && idt.avk.t === 'emoji') return h('div', { class: 'av emo', style: st + em + 'background:' + (idt.avk.bg || PASTEL[0]), text: idt.avk.e });
    if (idt && idt.avk && idt.avk.t === 'bf') return bfDiv(st, idt.avk.k, size);
    if (idt && idt.key === 'main') return bfDiv(st, idt.bf, size);
    if (isOfficial(name)) return h('div', { class: 'av', style: st + 'background:#b23a3a', text: '官' });
    var hs = hashN(name);
    if (hs % 2 === 0) return h('div', { class: 'av emo', style: st + em + 'background:' + PASTEL[(hs >>> 7) % PASTEL.length], text: ANI[(hs >>> 1) % ANI.length] });
    var ch = (String(name || '').replace(/[\s@＠【】\[\]()（）·._\-~～!！?？]/g, '').charAt(0)) || '侠';
    return h('div', { class: 'av', style: st + 'background:' + AVC[(hs >>> 3) % AVC.length], text: ch });
  }
  function lvChip(lv) { return h('span', { class: 'chip lv' + (lv >= 12 ? ' hi' : ''), text: 'Lv.' + lv }); }
  function tagChip(t) { return h('span', { class: 'chip tag', style: 'color:' + (TAGC[t] || TAGC['讨论']), text: t }); }
  var toastBox = null;
  function toast(msg, err) {
    if (!toastBox) return;
    var t = h('div', { class: 'toast' + (err ? ' err' : ''), text: msg });
    toastBox.appendChild(t);
    setTimeout(function () { t.remove(); }, err ? 4200 : 2400);
  }

  // ---------------------------------------------------------------- 挂载
  var host = null, root = null, fabEl = null, badgeEl = null, panel = null, winEl = null, wrap = null;
  var LS_WIN = 'jhlt_phone_win2', win = null;
  var ui = { open: false, app: (function () { try { return P.localStorage.getItem(LS_APP) || null; } catch (e) { return null; } })(), tab: 'cur', stack: [], histAsc: false, onlyLz: false, rev: false, target: null, composeKey: null, expanded: {}, draft: '' };
  function isMobile() { return P.innerWidth < 720; }
  function mount() {
    var old = PD.getElementById(HOST_ID); if (old) old.remove();
    host = PD.createElement('div'); host.id = HOST_ID;
    PD.body.appendChild(host);
    root = host.attachShadow({ mode: 'open' });
    var st = PD.createElement('style'); st.textContent = CSS; root.appendChild(st);
    wrap = h('div', { class: 'wrap' });
    root.appendChild(wrap);
    fabEl = h('div', { class: 'fab-phone', title: '小手机' }, icon('phone'));
    badgeEl = h('span', { class: 'badge', style: 'display:none' });
    fabEl.appendChild(badgeEl);
    wrap.appendChild(fabEl);
    var grip = h('div', { class: 'grip', title: '按住拖动，双击放大/还原' });
    var rsz = h('div', { class: 'rsz', title: '按住调整大小' });
    panel = h('div', { class: 'pbody' });
    panel.addEventListener('focusout', function () { setTimeout(function () { if (pendingRender && !typing()) render(true); }, 80); });
    winEl = h('div', { class: 'panel hide' }, grip, panel, h('div', { class: 'pfoot' }, h('button', { class: 'hpill', title: '回到桌面', onclick: function () { goHome(); } }), rsz));
    wrap.appendChild(winEl);
    // 刚打开的一小会儿里不接点击，双保险
    winEl.addEventListener('click', function (e) { if (Date.now() - (ui.openedAt || 0) < 200) { e.stopPropagation(); e.preventDefault(); } }, true);
    loadWin(); dragWin(grip); resizeWin(rsz);
    panel.addEventListener('focusin', function () { setTimeout(fitPanel, 350); });
    panel.addEventListener('focusout', function () { setTimeout(fitPanel, 350); });
    toastBox = h('div', { class: 'toasts' });
    wrap.appendChild(toastBox);
    placeFab(); dragFab();
    if (busy > 0) fabEl.classList.add('busy');
    var vv = P.visualViewport;
    if (vv) { vv.addEventListener('resize', fitPanel); vv.addEventListener('scroll', fitPanel); }
    P.addEventListener('resize', onResize);
    updateBadge();
  }
  function fabSz() { var n = parseInt(settings().fabSize, 10); return isNaN(n) ? 42 : Math.max(28, Math.min(64, n)); }
  function fabAl() { var n = parseInt(settings().fabAlpha, 10); return isNaN(n) ? 90 : Math.max(15, Math.min(100, n)); }
  function styleFab() {
    if (!fabEl) return;
    var z = fabSz();
    fabEl.style.setProperty('--fs', z + 'px');
    fabEl.style.setProperty('--fi', Math.round(z * 0.48) + 'px');
    fabEl.style.setProperty('--fa', String(fabAl() / 100));
    var T = TH()[curTheme()] || TH().flat;
    fabEl.classList.toggle('stk', !!T.fab);
    fabEl.style.backgroundImage = T.fab ? 'url("' + T.fab + '")' : '';
  }
  function placeFab() {
    styleFab();
    var pos = null; try { pos = JSON.parse(P.localStorage.getItem(LS_POS) || 'null'); } catch (e) {}
    var vw = P.innerWidth, vh = P.innerHeight;
    var z = fabSz() + 6;
    var x = pos ? pos.x * vw : vw - z - 8, y = pos ? pos.y * vh : vh * 0.42;
    x = Math.max(6, Math.min(vw - z, x)); y = Math.max(6, Math.min(vh - z, y));
    fabEl.style.left = x + 'px'; fabEl.style.top = y + 'px';
  }
  function dragFab() {
    var sx, sy, ox, oy, moved = false, down = false, dragged = false;
    fabEl.addEventListener('pointerdown', function (e) {
      down = true; moved = false; dragged = false; sx = e.clientX; sy = e.clientY;
      ox = parseFloat(fabEl.style.left) || 0; oy = parseFloat(fabEl.style.top) || 0;
      try { fabEl.setPointerCapture(e.pointerId); } catch (er) {}
    });
    fabEl.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      moved = true;
      var vw = P.innerWidth, vh = P.innerHeight;
      var z = fabSz() + 6;
      fabEl.style.left = Math.max(6, Math.min(vw - z, ox + dx)) + 'px';
      fabEl.style.top = Math.max(6, Math.min(vh - z, oy + dy)) + 'px';
    });
    fabEl.addEventListener('pointerup', function () {
      if (!down) return; down = false;
      if (moved) {
        dragged = true;
        try { P.localStorage.setItem(LS_POS, JSON.stringify({ x: (parseFloat(fabEl.style.left) || 0) / P.innerWidth, y: (parseFloat(fabEl.style.top) || 0) / P.innerHeight })); } catch (e) {}
      }
    });
    // 等这一下点击在按钮上结束了再打开，免得手指抬起时“点穿”到刚弹出来的帖子上
    fabEl.addEventListener('click', function (e) {
      e.stopPropagation();
      if (dragged) { dragged = false; return; }
      togglePanel();
    });
    fabEl.addEventListener('pointercancel', function () { down = false; });
  }
  function defWin() {
    var vw = P.innerWidth, vh = P.innerHeight;
    if (isMobile()) { var w = Math.min(vw - 16, 440), hh = Math.min(Math.round(vh * 0.82), 820); return { x: Math.round((vw - w) / 2), y: Math.round((vh - hh) / 2), w: w, h: hh, max: false }; }
    var h2 = Math.min(860, vh - 48); return { x: vw - 424, y: vh - h2 - 24, w: 400, h: h2, max: false };
  }
  // 记下的位置和大小只在你拖动、调大小时才改；键盘弹出、屏幕变化都只影响显示
  function loadWin() {
    var saved = null; try { saved = JSON.parse(P.localStorage.getItem(LS_WIN) || 'null'); } catch (e) {}
    win = defWin();
    if (saved && typeof saved.x === 'number' && typeof saved.y === 'number') {
      win.x = saved.x; win.y = saved.y; win.max = !!saved.max;
      if (saved.w >= 300 && saved.h >= 380) { win.w = saved.w; win.h = saved.h; }
    }
  }
  function saveWin() { try { P.localStorage.setItem(LS_WIN, JSON.stringify(win)); } catch (e) {} }
  function onResize() { fitPanel(); }
  function fitPanel() {
    if (!winEl || !win) return;
    var vv = P.visualViewport, vt = vv ? vv.offsetTop : 0, vl = vv ? vv.offsetLeft : 0;
    var vh = vv ? vv.height : P.innerHeight, vw = vv ? vv.width : P.innerWidth;
    winEl.classList.toggle('max', !!win.max);
    var x, y, w, hh;
    if (win.max) { x = vl; y = vt; w = vw; hh = vh; }
    else {
      // 这里只算显示位置，不改 win 本身，键盘收起后自然回到原位
      w = Math.min(win.w, P.innerWidth); hh = Math.min(win.h, P.innerHeight);
      x = Math.max(80 - w, Math.min(P.innerWidth - 80, win.x));
      y = Math.max(0, win.y);
      if (y + hh > vt + vh) { y = Math.max(vt, vt + vh - hh); if (y + hh > vt + vh) hh = vt + vh - y; }
      if (y < vt) y = vt;
    }
    winEl.style.left = x + 'px'; winEl.style.top = y + 'px'; winEl.style.width = w + 'px'; winEl.style.height = hh + 'px';
  }
  function dragWin(grip) {
    var sx, sy, ox, oy, down = false, moved = false, lastTap = 0;
    grip.addEventListener('pointerdown', function (e) { down = true; moved = false; sx = e.clientX; sy = e.clientY; ox = win.x; oy = win.y; try { grip.setPointerCapture(e.pointerId); } catch (er) {} });
    grip.addEventListener('pointermove', function (e) {
      if (!down || win.max) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
      moved = true;
      win.x = Math.max(80 - win.w, Math.min(P.innerWidth - 80, ox + dx));
      win.y = Math.max(0, Math.min(P.innerHeight - 40, oy + dy));
      fitPanel();
    });
    grip.addEventListener('pointerup', function () {
      if (!down) return; down = false;
      if (moved) { saveWin(); return; }
      var now = Date.now();
      if (now - lastTap < 350) { win.max = !win.max; lastTap = 0; saveWin(); fitPanel(); } else lastTap = now;
    });
    grip.addEventListener('pointercancel', function () { down = false; });
  }
  function resizeWin(rsz) {
    var sx, sy, ow, oh, down = false;
    rsz.addEventListener('pointerdown', function (e) { e.preventDefault(); down = true; sx = e.clientX; sy = e.clientY; ow = win.w; oh = win.h; try { rsz.setPointerCapture(e.pointerId); } catch (er) {} });
    rsz.addEventListener('pointermove', function (e) {
      if (!down) return;
      win.w = Math.max(300, Math.min(P.innerWidth - Math.max(0, win.x), ow + e.clientX - sx));
      win.h = Math.max(380, Math.min(P.innerHeight - Math.max(0, win.y), oh + e.clientY - sy));
      fitPanel();
    });
    rsz.addEventListener('pointerup', function () { if (down) { down = false; saveWin(); } });
    rsz.addEventListener('pointercancel', function () { down = false; });
  }
  function togglePanel(force) {
    ui.open = force != null ? force : !ui.open;
    winEl.classList.toggle('hide', !ui.open);
    if (ui.open) { ui.openedAt = Date.now(); ui.stack = []; ui.target = null; ui.composeKey = null; ui.idDraft = null; fitPanel(); try { maintain(); } catch (e) {} render(true); }
  }
  function forumNotify(posts) {
    var n = posts.length, a = appById('forum');
    pingFab();
    if (!ui.open || !winEl) return;
    var old = winEl.querySelector('.nbanner'); if (old) old.remove();
    var first = posts[0];
    var b = h('div', { class: 'nbanner', onclick: function () {
      b.remove();
      ui.app = 'forum'; ui.tab = 'all'; ui.stack = n === 1 && first ? [{ v: 'post', id: first.id }] : []; ui.target = null; saveApp(); render(true);
    } }, appIconEl(a, 'nbic'),
      h('div', { class: 'nbm' }, h('div', { class: 'nbt' }, h('b', { text: appName(a) }), h('span', { text: '现在' })),
        h('div', { class: 'nbx', text: '新增 ' + n + ' 帖' + (first ? '：' + first.title : '') })));
    winEl.appendChild(b);
    setTimeout(function () { b.classList.add('show'); }, 20);
    setTimeout(function () { b.classList.remove('show'); setTimeout(function () { b.remove(); }, 350); }, 5200);
  }
  function pingFab() {
    if (!fabEl) return;
    fabEl.classList.remove('ping'); void fabEl.offsetWidth; fabEl.classList.add('ping');
    setTimeout(function () { fabEl.classList.remove('ping'); }, 2600);
  }
  function updateBadge() {
    if (!badgeEl) return;
    var n = badgeCount() + wxUnread();
    badgeEl.textContent = n > 99 ? '99+' : String(n);
    badgeEl.style.display = n ? '' : 'none';
  }
  var pendingRender = false;
  function typing() { var a = root && root.activeElement; return !!(a && /^(TEXTAREA|INPUT)$/.test(a.tagName)); }
  function refresh() { updateBadge(); try { styleFab(); } catch (e) {} if (!ui.open) return; if (typing()) { pendingRender = true; return; } render(true); }
  function push(v) { ui.stack.push(v); ui.target = null; ui.topicEdit = null; ui.topicPanel = null; if (v.v === 'post') ui.composeKey = null; render(); }
  function saveApp() { try { if (ui.app) P.localStorage.setItem(LS_APP, ui.app); else P.localStorage.removeItem(LS_APP); } catch (e) {} }
  function openApp(id) { ui.calSel = ui.calAt = null; ui.app = id; ui.stack = []; ui.target = null; saveApp(); render(true); }
  function goHome() { if (!ui.app && !ui.stack.length) return; ui.app = null; ui.stack = []; ui.target = null; saveApp(); render(true); }
  function homeBtn() { return h('button', { class: 'ib', title: '回到桌面', onclick: goHome }, icon('back')); }
  function pop() { ui.stack.pop(); ui.target = null; render(true); }

  // ---------------------------------------------------------------- 渲染
  var lastScroll = {};
  function viewKey() {
    var t = ui.stack[ui.stack.length - 1], a = (ui.app || 'home') + '|';
    if (t) return a + t.v + ':' + (t.id || t.name || t.kind || t.key || ((t.scope || '') + '/' + (t.sec || '') + '/' + (t.gid || '')));
    return a + (ui.app === 'forum' ? 'tab:' + ui.tab : 'root');
  }
  // 顶栏标题居中：左右两边按钮宽度不一样时（比如右边多一个＋），给标题补一边的留白，让字落在整条顶栏的正中间
  function balanceBars(root) {
    try {
      Array.prototype.forEach.call(root.querySelectorAll('.topbar'), function (bar) {
        var c = null; Array.prototype.forEach.call(bar.children, function (x) { if (!c && x.classList.contains('c')) c = x; });
        if (!c) return;
        c.style.paddingLeft = c.style.paddingRight = '';
        var br = bar.getBoundingClientRect(), cr = c.getBoundingClientRect();
        if (!br.width || !cr.width) return;
        var left = cr.left - br.left, right = br.right - cr.right, d = Math.round(right - left);
        if (!d) return;
        // 补留白不能把字挤成省略号：先量一下标题本来要多宽，最多只补到放得下为止
        var probe = c.cloneNode(true);
        probe.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:auto;max-width:none;flex:none;padding:0;white-space:nowrap';
        bar.appendChild(probe); var need = Math.ceil(probe.getBoundingClientRect().width) + 2; probe.remove();
        var pad = Math.min(Math.abs(d), Math.max(0, Math.floor(cr.width - need)));
        if (pad <= 0) return;
        if (d > 0) c.style.paddingLeft = pad + 'px'; else c.style.paddingRight = pad + 'px';
      });
    } catch (e) {}
  }
  function render(keepScroll) {
    if (!panel || !ui.open) return;
    var oldSc = panel.querySelector('.scroll');
    if (oldSc) lastScroll[panel.dataset.vk || ''] = oldSc.scrollTop;
    var wasBottom = !oldSc || oldSc.scrollTop + oldSc.clientHeight >= oldSc.scrollHeight - 80, oldVk = panel.dataset.vk;
    var vk = viewKey();
    var draftEl = panel.querySelector('.inrow textarea');
    ui.draft = (draftEl && panel.dataset.vk === vk) ? draftEl.value : (panel.dataset.vk === vk ? ui.draft : '');
    pendingRender = false;
    panel.innerHTML = '';
    panel.dataset.vk = vk;
    var top = ui.stack[ui.stack.length - 1], view;
    try {
      if (!top) {
        if (!ui.app) view = homeView();
        else if (ui.app === 'settings') view = settingsView(null, 'phone', true);
        else if (!chatId()) view = h('div', { class: 'view' }, h('div', { class: 'topbar' }, homeBtn(), h('div', { class: 'c', text: appName(appById(ui.app)) }), xBtn()), h('div', { class: 'scroll' }, h('div', { class: 'empty', text: '先打开一个聊天，这里才有内容哦' })));
        else if (ui.app === 'forum') view = tabView();
        else if (ui.app === 'wechat') view = wxHome();
        else if (ui.app === 'album') view = albumView(null);
        else if (ui.app === 'wallet') view = walletView(true);
        else if (ui.app === 'calendar') view = calView();
        else view = appStub(ui.app);
      }
      else if (!chatId()) view = simpleView('小手机', h('div', { class: 'empty', text: '先打开一个聊天哦' }), false);
      else if (top.v === 'post') view = postView(top.id);
      else if (top.v === 'user') view = userView(top.name);
      else if (top.v === 'list') view = listView(top.kind);
      else if (top.v === 'ids') view = idsView();
      else if (top.v === 'idEdit') view = idEditView(top.key);
      else if (top.v === 'avatar') view = avatarView(top.key, top.draft);
      else if (top.v === 'settings') view = settingsView(top.sec, top.scope, false, top.gid);
      else if (top.v === 'new') view = newView();
      else if (top.v === 'search') view = searchView();
      else if (top.v === 'wxChat') view = wxChatView(top.id);
      else if (top.v === 'wxProfile') view = wxProfileView(top.id);
      else if (top.v === 'wxEdit') view = wxEditView(top.key);
      else if (top.v === 'wxBbs') view = wxBbsView();
      else if (top.v === 'wxMeEdit') view = wxMeEditView();
      else if (top.v === 'wxSet') view = wxSetView();
      else if (top.v === 'wxStk') view = wxStkView();
      else if (top.v === 'wxStkEdit') view = wxStkEditView(top.sid);
      else if (top.v === 'album') view = albumView(top.pick);
      else if (top.v === 'photo') view = photoView(top.id, top.pick);
      else if (top.v === 'camera') view = cameraView();
      else if (top.v === 'pic') view = picView();
      else if (top.v === 'imgSend') view = imgSendView();
      else if (top.v === 'wxPay') view = wxPayView(top.id, top.kind);
      else if (top.v === 'wxLoc') view = wxLocView(top.id);
      else if (top.v === 'wallet') view = walletView(false);
      else if (top.v === 'walletAdd') view = walletAddView();
      else if (top.v === 'memBook') view = memBookView(top.id);
      else if (top.v === 'memItem') view = memItemView(top.id, top.key);
      else if (top.v === 'memText') view = memTextView(top.id);
      else if (top.v === 'memTrace') view = memTraceView(top.id, top.tr);
      else if (top.v === 'memVec') view = memVecView();
      else if (top.v === 'wxGroups') view = wxGroupsView();
      else if (top.v === 'lookBatch') view = lookBatchView();
      else if (top.v === 'calEdit') view = calEditView();
      else if (top.v === 'calSet') view = calSetView();
      else if (top.v === 'wxGroupNew') view = wxGroupNewView();
      else if (top.v === 'wxGroupAI') view = wxGroupAIView();
      else if (top.v === 'wxGroupInfo') view = wxGroupInfoView(top.id);
      else if (top.v === 'wxMember') view = wxMemberView(top.gid, top.mid);
      else view = tabView();
    } catch (e) {
      console.error('[江湖论坛]', e);
      view = simpleView('出错了', h('div', { class: 'empty', text: '界面出错：' + e.message }), false);
    }
    panel.appendChild(view);
    balanceBars(panel);
    var sc = panel.querySelector('.scroll');
    if (sc && keepScroll && lastScroll[vk] != null) sc.scrollTop = lastScroll[vk];
    if (sc && top && top.v === 'wxChat' && (wasBottom || oldVk !== vk)) { sc.scrollTop = sc.scrollHeight; setTimeout(function () { sc.scrollTop = sc.scrollHeight; }, 30); }
    var ta = panel.querySelector('.inrow textarea');
    if (ta && ui.draft) { ta.value = ui.draft; autoGrow(ta); syncSend(); }
  }
  function xBtn() { return h('button', { class: 'ib', title: '关闭小手机', onclick: function () { togglePanel(false); } }, icon('close')); }
  function backBtn() { return h('button', { class: 'ib', onclick: pop }, icon('back')); }
  function simpleView(title, body, isRoot) {
    return h('div', { class: 'view' },
      h('div', { class: 'topbar' }, isRoot ? h('div', { style: 'width:36px' }) : backBtn(), h('div', { class: 'c', text: title }), xBtn()),
      h('div', { class: 'scroll' }, body));
  }
  function tabbar() {
    var t = [['all', 'list', '全部'], ['cur', 'fire', '当前'], ['hist', 'clock', '历史'], ['me', 'user', '我的']];
    return h('div', { class: 'tabbar' }, t.map(function (x) {
      return h('button', { class: 'tab' + (ui.tab === x[0] ? ' on' : ''), onclick: function () {
        if (ui.tab === x[0] && !ui.stack.length) { var sc = panel.querySelector('.scroll'); if (sc) { try { sc.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { sc.scrollTop = 0; } } return; }
        ui.tab = x[0]; render(true);
      } }, icon(x[1]), x[2]);
    }));
  }
  function postCard(p, isHotCard) {
    var d = data();
    var right = h('span', { class: 'tagpos' }, p.src === 'zw' ? h('span', { class: 'chip src', text: '正文' }) : null, p.compressed ? h('span', { class: 'chip cmp', text: '已精简' }) : null, tagChip(p.tag));
    var meta = [p.time, p.mesid >= 0 ? p.mesid + '楼' : ''].filter(Boolean).join(' · ');
    return h('div', { class: 'card', onclick: function () { push({ v: 'post', id: p.id }); } },
      h('div', { class: 'uh' }, avatar(p.author),
        h('div', { style: 'min-width:0' }, h('div', { class: 'un' }, h('span', { class: 'nm', text: p.author }), isOfficial(p.author) ? h('span', { class: 'chip gf', text: '官方' }) : lvChip(p.alv || lvOf(p.author, d)), isMe(p.author, d) ? h('span', { class: 'chip me', text: '我' }) : null),
          h('div', { class: 'um', text: meta })), right),
      h('div', { class: 'ct' }, isNewPost(p, d) ? h('span', { class: 'chip new', text: '新' }) : null, (isHotCard || p.heat >= 10000) && p.tag !== '公告' ? h('span', { class: 'chip hot', text: '爆' }) : null, p.title),
      p.body ? h('div', { class: 'cp', text: p.body }) : null,
      p.img ? fImgBox(p.img, 'thumb') : null,
      h('div', { class: 'cf' }, h('span', null, icon('eye'), fmtN(p.heat)), h('span', null, icon('msg'), String(p.origCount || replyCount(p))),
        h('span', null, icon('up'), String(p.floors.reduce(function (s, f) { return s + (f.likes || 0); }, 0)))));
  }
  var HOT_MIN = 5000;
  var TAG_LIST = ['公告', '攻略', '讨论', '吐槽', '八卦', '求助', '组队', '交易', '爆料', '水贴'];
  function isOffiPost(p) { return p.tag === '公告' || isOfficial(p.author); }
  function markSeen(d) {
    if (d.posts.some(function (p) { return p.src === 'auto' && (p.ts || 0) > (d.seenTs || 0); })) { d.seenTs = Date.now(); saveData(); setTimeout(updateBadge, 0); }
  }
  function tabView() {
    var d = data();
    if (ui.tab === 'me') return meView();
    var list = allPosts(), parts = partition(list), body = [], offi = [], hotList = [];
    var fcfg = cardCfg().forum;
    var head = h('div', { class: 'bar-head' }, fcfg.seal ? h('div', { class: 'seal', text: fcfg.seal }) : h('div', { class: 'seal ico' }, icon('msg')),
      h('div', null, h('div', { class: 'bh-name', text: fcfg.name || fcfg.title || '论坛' }), h('div', { class: 'bh-sub', text: (fcfg.sub ? fcfg.sub + ' · ' : '') + '本局 ' + list.length + ' 帖' })));
    body.push(head);
    var shown;
    if (ui.tab === 'cur') {
      var cur = parts.cur;
      offi = cur.filter(isOffiPost).sort(sortDesc).slice(0, 3);
      hotList = cur.filter(function (p) { return !isOffiPost(p) && (p.heat || 0) >= HOT_MIN; }).sort(function (a, b) { return (b.heat || 0) - (a.heat || 0); }).slice(0, 3);
      shown = cur.filter(function (p) { return offi.indexOf(p) < 0; });   // 热搜里的帖子下面也照常显示，卡片上带个「爆」
      body.push(h('div', { class: 'sect' }, h('b', { text: '当前' }), h('span', { text: '近' + (settings().recentFloors || 10) + '楼 + 爆帖' })));
      if (offi.length || hotList.length) body.push(h('div', { class: 'pins' },
        offi.length ? h('div', { class: 'pgt' }, '官方') : null,
        offi.map(function (p) { return h('div', { class: 'pin', onclick: function () { push({ v: 'post', id: p.id }); } }, h('span', { class: 'chip top', text: '官方' }), h('span', { class: 'tt', text: p.title })); }),
        hotList.length ? h('div', { class: 'pgt' + (offi.length ? ' sep' : '') }, '热搜') : null,
        hotList.map(function (p, i) {
          var lab = p.heat >= 20000 ? ['爆', 'bao'] : (isNewPost(p, d) ? ['新', 'xin'] : (p.heat >= 10000 ? ['热', 're'] : null));
          return h('div', { class: 'pin hs', onclick: function () { push({ v: 'post', id: p.id }); } },
            h('span', { class: 'rk r' + Math.min(i + 1, 4), text: String(i + 1) }), h('span', { class: 'tt', text: p.title }),
            lab ? h('span', { class: 'hl ' + lab[1], text: lab[0] }) : null, h('span', { class: 'hv', text: fmtN(p.heat) }));
        })));
      markSeen(d);
    } else {
      var base;
      if (ui.tab === 'hist') {
        base = parts.hist.slice().sort(sortDesc); if (ui.histAsc) base.reverse();
        body.push(h('div', { class: 'sect' }, h('b', { text: '历史' }), h('button', { class: 'sort', onclick: function () { ui.histAsc = !ui.histAsc; render(); } }, icon('sort'), ui.histAsc ? '正序（从早到晚）' : '倒序（从新到旧）')));
      } else {
        base = list.slice().sort(sortDesc);
        body.push(h('div', { class: 'sect' }, h('b', { text: '全部' }), h('span', { text: list.length + ' 帖' })));
        markSeen(d);
      }
      shown = base;
    }
    if (!shown.length && !offi.length && !hotList.length) body.push(h('div', { class: 'empty', text: ui.tab === 'hist' ? '历史里还没有帖子' : '这里还空空的\n正文里刷到论坛、或者每轮正文结束后，帖子会出现在这里' }));
    shown.forEach(function (p) { body.push(postCard(p, hotList.indexOf(p) >= 0)); });
    var unread = d.notifs.some(function (x) { return !x.read; });
    return h('div', { class: 'view' },
      h('div', { class: 'topbar' }, homeBtn(), h('div', { class: 't', text: fcfg.title || '论坛' }), busy > 0 ? h('span', { style: 'display:inline-flex;align-items:center;gap:5px;font-size:12px;color:#2f7cf6' }, h('span', { class: 'spin' }), '生成中') : null,
        h('div', { class: 'r' },
          h('button', { class: 'ib', title: '搜索', onclick: function () { ui.searchFocus = true; push({ v: 'search' }); } }, icon('search')),
          h('button', { class: 'ib' + (refreshing ? ' spinning' : ''), title: '刷新：刷几个新帖', onclick: function () { manualRefresh(); } }, icon('refresh')),
          h('button', { class: 'ib', title: '消息', onclick: function () { push({ v: 'list', kind: 'notifs' }); } }, icon('bell'), unread ? h('span', { class: 'dotr' }) : null),
          xBtn())),
      h('div', { class: 'scroll' }, body),
      tabbar(),
      h('button', { class: 'fab-new', title: '发新帖', onclick: function () { push({ v: 'new' }); } }, icon('plus')));
  }

  // ---------- 桌面
  var APPS = [
    { id: 'forum', name: '论坛', color: '#2f7cf6', icon: 'msg', ready: true },
    { id: 'wechat', name: '微信', color: '#1fb859', icon: 'chat2', ready: true },
    { id: 'call', name: '通话', color: '#34c759', icon: 'tel', plan: ['语音 / 视频通话界面，带计时', '文字版通话，挂断后留通话记录'] },
    { id: 'voice', name: '开黑', color: '#7c5cff', icon: 'headset', plan: ['文字版语音房，和卡里的角色一起开黑', '开麦闭麦、队友发言、战绩'] },
    { id: 'takeout', name: '外卖', color: '#ffb000', icon: 'bowl', plan: ['点外卖、看订单进度', '给 char 点一份，送达后分享到微信'] },
    { id: 'shop', name: '购物', color: '#ff6a00', icon: 'bag', plan: ['给 char 挑礼物、下单、看物流', '到货后分享到微信，看他的反应'] },
    { id: 'wallet', name: '钱包', color: '#14a8a0', icon: 'wallet', ready: true, plan: ['余额和账单', '微信红包、转账的记录都在这里'] },
    { id: 'peek', name: '查手机', color: '#ff5c8a', icon: 'eye', plan: ['偷看 char 的手机', '他和别人的聊天、搜索记录、相册、备忘录'] },
    { id: 'calendar', name: '日历', color: '#ff3b30', icon: 'cal', ready: true, plan: ['剧情里的日子、纪念日、约会提醒', 'char 也会记得这些日子'] },
    { id: 'album', name: '相册', color: '#ff9500', icon: 'img', ready: true, plan: ['聊天里发过的图、分享过的卡片都收在这里', '以后可以接 NAI 生图'] },
    { id: 'weibo', name: '微博', color: '#e6452d', icon: 'trend', plan: ['世界里的新闻和热搜榜', '公众人物、营销号、路人的动态，转评赞'] },
    { id: 'settings', name: '设置', color: '#8e8e93', icon: 'gear', ready: true }
  ];
  function appById(id) { return APPS.filter(function (a) { return a.id === id; })[0] || APPS[0]; }
  function defaultAppName(a) { return a.id === 'forum' ? (cardCfg().forum.title || '论坛') : ((APP_NAMES[cardCfg().preset] || {})[a.id] || a.name); }
  function appName(a) {
    var n = cardCfg().names[a.id]; if (n && String(n).trim()) return String(n).trim();
    var T = TH()[curTheme()], tn = T && T.names && T.names[a.id];
    return (a.id !== 'forum' && tn) ? tn : defaultAppName(a);
  }
  var BUILTIN_THEMES = {
    flat: { id: 'flat', name: '纯色', builtin: true },
    bunny: { id: 'bunny', name: '兔兔', builtin: true, icons: BUNNY.icons, wall: BUNNY.wall, stickers: [BUNNY.envelope], fab: BUNNY.phone, weather: BUNNY.sun, spare: BUNNY.bow,
      wallBottom: '#dadb8f', wallTop: '#fdf6ea',
      vars: { ink: '#2d3a63', ink2: '#3a4a78', accent: '#e0483d', wa: '#c3d7f2', wb: '#cddff6', tape1: 'rgba(238,120,118,.8)', tape2: 'rgba(255,255,255,.85)', dock: 'rgba(255,255,255,.3)', dockbd: 'rgba(255,255,255,.75)', lab: '#2d3a63' },
      wx: { tabs: BUNNY.wx.tabs, wall: BUNNY.wx.wall, pattern: 'gingham', shape: 'square', serif: false,
        vars: { ink: '#2d3a63', sub: '#8790ab', accent: '#45648f', bar1: '#cddcf3', bar2: '#ffffff', line: '#9fb5d8', card: '#ffffff', cardbd: '#dfe6f2', bubble: '#dbe8fb', bubblebd: '#b3c8ea', them: '#ffffff', thembd: '#e4e8f0', bg: '#faf4e7' } } }
  };
  var THEME_KEY = 'jhlt_phone_themes';
  function themeStore() {
    var c = ST(); if (!c.extensionSettings) c.extensionSettings = {};
    var t = c.extensionSettings[THEME_KEY];
    if (!t || typeof t !== 'object' || !t.list || typeof t.list !== 'object') { t = { list: {} }; c.extensionSettings[THEME_KEY] = t; }
    return t;
  }
  function TH() { var out = {}, k; for (k in BUILTIN_THEMES) out[k] = BUILTIN_THEMES[k]; var l = themeStore().list; for (k in l) if (!out[k]) out[k] = l[k]; return out; }
  function curTheme() {
    var s = settings(), cfg = cardCfg(), all = TH();
    if (cfg.theme && all[cfg.theme]) return cfg.theme;
    var id = s.worldTheme[cfg.preset]; return all[id] ? id : 'flat';
  }
  function themeVars(T) {
    var v = T.vars || {}, out = '';
    ['ink', 'ink2', 'accent', 'wa', 'wb', 'tape1', 'tape2', 'dock', 'dockbd', 'lab'].forEach(function (k) { if (v[k] && /^[#a-zA-Z0-9(),.\s%-]+$/.test(v[k])) out += '--' + k + ':' + v[k] + ';'; });
    return out;
  }
  function appIconEl(a, cls) {
    var th = curTheme(), T = TH()[th], src = (settings().customIcons[th] || {})[a.id] || (T.icons && T.icons[a.id]);
    if (src) return h('div', { class: 'hic img ' + (cls || ''), style: 'background-image:url("' + src + '")' });
    return h('div', { class: 'hic ' + (cls || ''), style: 'background:' + a.color }, icon(a.icon));
  }
  var WALLS = {
    p0: 'linear-gradient(160deg,#a8c0ff 0%,#f5c6ec 100%)', p1: 'linear-gradient(160deg,#b7e4c7 0%,#e9f5db 100%)', p2: 'linear-gradient(160deg,#ffd6a5 0%,#fdffb6 100%)',
    p3: 'linear-gradient(160deg,#5a7bb5 0%,#2c3e66 100%)', p4: 'linear-gradient(160deg,#3a3d4a 0%,#16171d 100%)', p5: 'linear-gradient(160deg,#f6d5e5 0%,#d9d4f7 100%)'
  };
  function wallKey() { var s = settings(); if (s.wall === 'img' && s.wallImg) return 'img'; if (s.wall === 'theme' || !WALLS[s.wall]) return TH()[curTheme()].wall ? 'theme' : 'p0'; return s.wall; }
  function wallCss() {
    var s = settings(), k = wallKey();
    if (k === 'img') return 'background:#222 url("' + s.wallImg + '") center/cover no-repeat;';
    if (k === 'theme') {
      var T = TH()[curTheme()];
      // 主题壁纸往上提一点，让底部的画面露在 dock 上方，dock 下面接一段同色的地面
      if (T.wallBottom) return 'background:url("' + T.wall + '") center calc(100% - 84px)/100% auto no-repeat,linear-gradient(to top,' + T.wallBottom + ' 0,' + T.wallBottom + ' 92px,' + T.wallTop + ' 92px);';
      return 'background:#fef6eb url("' + T.wall + '") center bottom/cover no-repeat;';
    }
    return 'background:' + WALLS[k] + ';';
  }
  function storyWeather() {
    var chat = ST().chat || [];
    for (var i = chat.length - 1, n = 0; i >= 0 && n < 15; i--, n++) {
      var t = (chat[i] && !chat[i].is_user && chat[i].mes) || '';
      var m = /<天气>\s*([^<\n]{1,24}?)\s*<\/天气>/.exec(t) || /天气\s*[：:]\s*([^\n<|｜]{1,24})/.exec(t);
      if (m) return m[1].trim();
    }
    return '';
  }
  function badgeCount() {
    var d = data();
    return d.notifs.filter(function (x) { return !x.read; }).length + d.posts.filter(function (p) { return visible(p) && p.src === 'auto' && (p.ts || 0) > (d.seenTs || 0); }).length;
  }
  var DOCK = ['wechat', 'call', 'album', 'settings'];
  function homeView() {
    var cfg = cardCfg(), now = new Date(), pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var th = curTheme(), T = TH()[th];
    var hh = pad(now.getHours()), mm = pad(now.getMinutes());
    var date = (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + '周' + '日一二三四五六'.charAt(now.getDay());
    var shown = APPS.filter(function (a) { return a.id === 'settings' || cfg.apps.indexOf(a.id) >= 0; });
    var nb = chatId() ? badgeCount() : 0;
    function appBtn(a, inDock) {
      var ic = appIconEl(a);
      if (a.id === 'forum' && nb) ic.appendChild(h('span', { class: 'badge', text: nb > 99 ? '99+' : String(nb) }));
      var wn = a.id === 'wechat' && chatId() ? wxUnread() : 0;
      if (wn) ic.appendChild(h('span', { class: 'badge', text: wn > 99 ? '99+' : String(wn) }));
      if (!a.ready) ic.appendChild(h('span', { class: 'wip' }));
      return h('button', { class: 'happ', title: appName(a), onclick: function () { openApp(a.id); } }, ic, inDock ? null : h('div', { class: 'hn', text: appName(a) }));
    }
    var dockApps = DOCK.map(appById).filter(function (a) { return shown.indexOf(a) >= 0; });
    var gridApps = shown.filter(function (a) { return dockApps.indexOf(a) < 0; });
    var who = cardName(), wx = storyWeather(), calLine = calHomeLine();
    var wxEl = wx ? h('div', { class: 'hwx' }, T.weather ? h('img', { src: T.weather, alt: '' }) : icon('sun'), h('span', { text: wx })) : null;
    var stk = T.stickers && T.stickers.length ? T.stickers[Math.floor(Math.random() * T.stickers.length)] : null;
    var widget = h('div', { class: 'hwidget' }, T.icons ? h('i', { class: 'tape' }) : null,
      h('div', { class: 'hwl' }, h('div', { class: 'ht' }, hh, h('span', { class: 'colon', text: ':' }), mm), h('div', { class: 'hd', text: date + (who ? ' · ' + who : '') }), wxEl),
      stk ? h('img', { class: 'hstk', src: stk, alt: '' }) : null);
    var k = wallKey(), light = k === 'theme' || ['p0', 'p1', 'p2', 'p5'].indexOf(k) >= 0;
    return h('div', { class: 'view home' + (light ? ' light' : '') + (T.icons ? ' th-img' : ''), style: wallCss() + themeVars(T) },
      h('div', { class: 'hbar' }, h('span', { class: 'hclock', text: hh + ':' + mm }),
        calLine ? h('button', { class: 'hcal', title: '打开日历', onclick: function () { openApp('calendar'); } }, h('i', { class: 'hcald' }), h('span', { text: calLine })) : null,
        h('div', { class: 'r' }, xBtn())),
      h('div', { class: 'scroll' }, widget, h('div', { class: 'hgrid' }, gridApps.map(function (a) { return appBtn(a, false); }))),
      dockApps.length ? h('div', { class: 'hdock' }, dockApps.map(function (a) { return appBtn(a, true); })) : null);
  }
  function appStub(id) {
    var a = appById(id);
    return h('div', { class: 'view' },
      h('div', { class: 'topbar' }, homeBtn(), h('div', { class: 'c', text: appName(a) }), xBtn()),
      h('div', { class: 'scroll' }, h('div', { class: 'stub' },
        appIconEl(a, 'big'),
        h('div', { class: 'st-t', text: appName(a) + ' · 施工中' }),
        h('div', { class: 'st-s', text: '先占个位置，接下来一个个装修～' }),
        h('div', { class: 'st-l' }, (a.plan || []).map(function (x) { return h('div', { class: 'st-i', text: x }); })))));
  }

    // ================================================================ 微信 / 玉简
  // 联系人和聊天记录跟着聊天存（chatMetadata.jhlt_wechat），设置是全局的（settings().wx）
  var WX_KEY = 'jhlt_wechat';
  var WX_MEM_KEY = 'jhlt_wechat_memory';
  var WXV = {
    modern: { chats: '微信', contacts: '通讯录', discover: '发现', moments: '朋友圈', me: '我', add: '添加朋友', send: '发送', reply: '回复', hint: '点按发送，对方开始回复……', typing: '对方正在输入…', msgWord: '微信', loc: '位置', gift: '礼物', world: '' },
    xianxia: { chats: '传讯', contacts: '道友', discover: '发现', moments: '道友圈', me: '我', add: '结交道友', send: '传讯', reply: '回信', hint: '点按传讯，对方开始回信……', typing: '对方正在凝神传讯…', msgWord: '玉简传讯', loc: '方位', gift: '赠礼',
      world: '这是修仙世界，玉简是修士之间远程传讯用的法器，用起来就像手机聊天。' }
  };
  WXV.ancient = { chats: '书信', contacts: '故交', discover: '见闻', moments: '近况', me: '我', add: '结识新友', send: '寄出', reply: '回信', hint: '寄出后，对方开始回信……', typing: '对方正在提笔…', msgWord: '书信', loc: '所在', gift: '赠礼',
    world: '这是古代世界，没有手机和网络。「鸿雁」是这里人人都用的传书法子：写好的信笺片刻就能送到对方手里，用起来就像手机聊天。称呼、时辰、物价、器物都要合古代风俗，不要出现现代的东西和网络用语。' };
  WXV.game = WXV.modern;
  function WXW() { return WXV[cardCfg().preset] || WXV.modern; }
  function wxS() {
    var s = settings();
    if (!s.wx || typeof s.wx !== 'object') s.wx = {};
    var d = { inject: true, injectN: 8, auto: false, delay: 4, replyCount: '1-3', history: 50, stkAI: true, vision: true, pro: true, pic: true, gReplyCount: '3-8', gSpeakers: 4, gHistory: 60 };
    Object.keys(d).forEach(function (k) { if (s.wx[k] === undefined) s.wx[k] = d[k]; });
    if (!s.wx._h50) { if (+s.wx.history === 30) s.wx.history = 50; s.wx._h50 = 1; }   // 有了记忆本以后，原文默认从 30 条改成 50 条
    return s.wx;
  }
  function wxEmpty() { return { v: 1, me: { name: '', avatar: '', sign: '' }, contacts: [], threads: {}, seq: 0 }; }
  function wxData() {
    var c = ST(), md = c.chatMetadata;
    if (!md || !chatId()) return wxEmpty();
    if (!md[WX_KEY] || typeof md[WX_KEY] !== 'object') md[WX_KEY] = wxEmpty();
    var d = md[WX_KEY], e = wxEmpty();
    Object.keys(e).forEach(function (k) { if (d[k] === undefined) d[k] = e[k]; });
    if (!Array.isArray(d.contacts)) d.contacts = [];
    if (!d.threads || typeof d.threads !== 'object') d.threads = {};
    if (!d.me || typeof d.me !== 'object') d.me = e.me;
    return d;
  }
  function wxId() { var d = wxData(); d.seq = (d.seq || 0) + 1; return 'w' + Date.now().toString(36) + d.seq; }
  function wxContact(id) { return wxData().contacts.filter(function (x) { return x.id === id; })[0] || null; }
  function wxThread(id) { var d = wxData(); if (!d.threads[id]) d.threads[id] = { msgs: [], unread: 0, draft: '' }; return d.threads[id]; }
  function wxUnread() {
    if (!chatId()) return 0;
    var d = wxData(), n = 0;
    d.contacts.forEach(function (ct) { var t = d.threads[ct.id]; if (t) n += t.unread || 0; });
    (Array.isArray(d.groups) ? d.groups : []).forEach(function (g) { var t = d.threads[g.id]; if (t) n += t.unread || 0; });
    return n;
  }
  function wxMeReal() { return ST().name1 || '我'; }
  function wxMeName() { var d = wxData(); return String(d.me.name || '').trim() || wxMeReal(); }
  // 酒馆里当前 user 人设的头像
  // 酒馆当前用的 user 头像：扩展版直接读 personas.js 里的 user_avatar（不用先打开人设面板）
  var personaMod = null;
  if (W === P) { try { import('/scripts/personas.js').then(function (m) { personaMod = m; try { refresh(); } catch (e) {} }).catch(function () {}); } catch (e) {} }
  function personaAvatarUrl() {
    var c = ST(), f = '';
    try { if (personaMod && typeof personaMod.user_avatar === 'string') f = personaMod.user_avatar; } catch (e) {}
    try { if (!f && typeof c.user_avatar === 'string') f = c.user_avatar; } catch (e) {}
    try { if (!f && typeof P.user_avatar === 'string') f = P.user_avatar; } catch (e) {}
    try { if (!f && c.chatMetadata && typeof c.chatMetadata.persona === 'string') f = c.chatMetadata.persona; } catch (e) {}
    // 还拿不到：按名字去人设列表里找（同名的人设不止一个时，优先默认人设）
    try {
      var pu = c.powerUserSettings, ps = pu && pu.personas;
      if (!f && ps && c.name1) {
        if (pu.default_persona && ps[pu.default_persona] === c.name1) f = pu.default_persona;
        else { var ks = Object.keys(ps).filter(function (k) { return ps[k] === c.name1; }); if (ks.length) f = ks[0]; }
      }
    } catch (e) {}
    if (f) return '/thumbnail?type=persona&file=' + encodeURIComponent(f);
    try {
      var img = PD.querySelector('#user_avatar_block .avatar-container.selected img');
      if (!img) { var all = PD.querySelectorAll('#chat .mes[is_user="true"] .avatar img'); img = all[all.length - 1]; }
      if (img && img.getAttribute('src')) return img.getAttribute('src');
    } catch (e) {}
    return '';
  }
  function userPersona() { var t = stParams('{{persona}}'); return (t && t.indexOf('{{') < 0) ? String(t).trim() : ''; }
  function wxMeAvatar() { var d = wxData(); return d.me.avatar || personaAvatarUrl(); }
  // 点一下 / 长按：图片点开看大图，长按（或右键）才出 ✂️
  function tapOrHold(el, onTap, onHold) {
    var tm = null, held = false, sx = 0, sy = 0;
    function clear() { if (tm) { clearTimeout(tm); tm = null; } }
    el.addEventListener('pointerdown', function (e) { held = false; sx = e.clientX; sy = e.clientY; clear(); tm = setTimeout(function () { tm = null; held = true; onHold(e); }, 450); });
    el.addEventListener('pointermove', function (e) { if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 10) clear(); });
    el.addEventListener('pointerup', clear); el.addEventListener('pointercancel', clear); el.addEventListener('pointerleave', clear);
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); clear(); if (!held) { held = true; onHold(e); } });
    el.addEventListener('click', function (e) { e.stopPropagation(); if (held) { held = false; return; } onTap(e); });
    return el;
  }
  function wxDisp(ct) { return String(ct.remark || '').trim() || String(ct.nick || '').trim() || ct.name; }
  function wxLast(th) { return th && th.msgs.length ? th.msgs[th.msgs.length - 1] : null; }
  function curWxChat() { var t = ui.stack[ui.stack.length - 1]; return (ui.open && ui.app === 'wechat' && t && t.v === 'wxChat') ? t.id : null; }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function cardAvatarUrl() { var ch = curChar(); return ch && ch.avatar ? '/thumbnail?type=avatar&file=' + encodeURIComponent(ch.avatar) : ''; }
  var wxAvatar = function (name, src, size, extra) {
    size = size || 40;
    var st = 'width:' + size + 'px;height:' + size + 'px;';
    if (src) return h('div', { class: 'wxav ' + (extra || ''), style: st + 'background-image:url("' + src + '")' });
    // 头像字：跳过「一」这种看着像减号的字
    var chs = Array.from(String(name || '?').trim()), ch0 = chs.filter(function (x) { return '一丨丶乙\u3000 ·.-_'.indexOf(x) < 0; })[0] || chs[0] || '?';
    return h('div', { class: 'wxav txt ' + (extra || ''), style: st + 'background:' + AVC[hashN(name) % AVC.length] + ';font-size:' + Math.round(size * 0.42) + 'px', text: ch0 });
  }
  var wxTime = function (t) {
    var d = new Date(t), now = new Date(), pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var hm = pad(d.getHours()) + ':' + pad(d.getMinutes());
    if (d.toDateString() === now.toDateString()) return hm;
    var y = new Date(now); y.setDate(now.getDate() - 1);
    if (d.toDateString() === y.toDateString()) return '昨天 ' + hm;
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + hm;
  }
  function actionSheet(title, items) {
    var view = panel.querySelector('.view'); if (!view) return;
    var mask = h('div', { class: 'sheet-mask', onclick: function (e) { if (e.target === mask) mask.remove(); } });
    mask.appendChild(h('div', { class: 'sheet' }, title ? h('div', { class: 'st', text: title }) : null,
      items.filter(Boolean).map(function (it) { return h('button', { class: it.red ? 'red' : '', onclick: function () { mask.remove(); it.fn(); } }, it.text); }),
      h('button', { onclick: function () { mask.remove(); } }, '取消')));
    view.appendChild(mask);
  }

  // ---------------------------------------------------------------- 表情包（全局，所有卡共用）
  var STK_KEY = 'jhlt_phone_stickers';
  var STK_SRC_RE = /^(https?:\/\/[^\s"'<>()]+|data:image\/[\w+.-]+;base64,[A-Za-z0-9+\/=]+)$/;
  // 颜文字按情绪分组：它们是直接插进输入框的文字，AI 读得懂，不用另外写说明
  var KAO = [
    ['开心', ["˙ᵕ˙ᰔ", "(｡•ᴗ•｡)", "(*´▽`*)", "(≧▽≦)", "٩(ˊᗜˋ*)و", "(๑•̀ㅂ•́)و✧", "( •̀ ω •́ )✧", "(￣▽￣)ノ"]],
    ['撒娇', ["◐⩊◑", "(•͈˽•͈)", "₍ᐢ‥ᐢ₎", "(｡･ω･｡)ﾉ♡", "ฅ^•ﻌ•^ฅ", "(ﾉ>ω<)ﾉ", "(っ´ω`)ﾉ", "( ´▽` )ﾉ♪"]],
    ['害羞', ["(⁄ ⁄•⁄ω⁄•⁄ ⁄)", "(〃'▽'〃)", "( ˘•ω•˘ )", "ヾ(•ω•`)o"]],
    ['委屈', ["(｡ŏ﹏ŏ)", "(｡>﹏<｡)", "(╥﹏╥)", "(つд⊂)"]],
    ['生气 · 无语', ["(｀へ´)", "(눈_눈)", "(・_・;)", "(´-ω-`)"]],
    ['震惊 · 摆烂', ["Σ(っ °Д °;)っ", "_(:3」∠)_"]]
  ];
  var MOODS = ['开心', '撒娇', '害羞', '委屈', '生气', '无语', '安慰', '疑惑', '震惊', '晚安', '得意', '摆烂'];
  var SCOPES = [['all', '通用', '你和所有角色都能用'], ['user', '仅 user', '只有你自己能发'], ['char', '仅 char', '只有角色能发，你的面板里不显示'], ['pick', '指定 char', '只有勾选的角色能用']];
  function stkNorm(x) {
    if (!x || typeof x !== 'object') return x;
    if (typeof x.mood !== 'string') x.mood = '';
    if (typeof x.desc !== 'string') x.desc = '';
    return x;
  }
  function grpNorm(g) {
    if (!g.scope || !SCOPES.some(function (z) { return z[0] === g.scope; })) g.scope = 'all';
    if (!Array.isArray(g.chars)) g.chars = [];
    g.name = String(g.name || '').trim().slice(0, 16) || '未命名小组';
    return g;
  }
  function grpId() { return 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function stkStore() {
    var es = ST().extensionSettings;
    if (!es[STK_KEY] || typeof es[STK_KEY] !== 'object') es[STK_KEY] = { list: [] };
    var st = es[STK_KEY];
    if (!Array.isArray(st.list)) st.list = [];
    if (!Array.isArray(st.groups)) st.groups = [];
    st.groups = st.groups.filter(function (g) { return g && typeof g === 'object' && g.id; }).map(grpNorm);
    // 旧版（权限挂在单个表情包上）→ 按原来的权限分到「未分组」小组里
    st.list.forEach(function (x) {
      if (!x || (x.gid && st.groups.some(function (g) { return g.id === x.gid; }))) return;
      var sc = x.scope || 'all', ch = Array.isArray(x.chars) ? x.chars : [], key = sc + '|' + ch.join('/');
      var g = st.groups.filter(function (y) { return y._mig === key; })[0];
      if (!g) {
        var lab = (SCOPES.filter(function (z) { return z[0] === sc; })[0] || SCOPES[0])[1];
        g = grpNorm({ id: grpId(), name: '未分组' + (sc === 'all' ? '' : '·' + (sc === 'pick' && ch.length ? ch.slice(0, 2).join('、') : lab)), scope: sc, chars: ch.slice(), _mig: key });
        st.groups.push(g);
      }
      x.gid = g.id; delete x.scope; delete x.chars;
    });
    st.groups.forEach(function (g) { delete g._mig; });
    return st;
  }
  function stkGroups() { return stkStore().groups; }
  function stkGroup(x) { var gs = stkGroups(); return gs.filter(function (g) { return g.id === x.gid; })[0] || gs[0] || { scope: 'all', chars: [] }; }
  function stkNewGroup(name) { var st = stkStore(), g = grpNorm({ id: grpId(), name: name || ('新小组' + (st.groups.length + 1)), scope: 'all', chars: [] }); st.groups.push(g); return g; }
  function stkList() { return stkStore().list.filter(function (x) { return x && STK_SRC_RE.test(x.src || ''); }).map(stkNorm); }
  function userCan(g) { return g.scope === 'all' || g.scope === 'user'; }
  function charCan(g, ct) {
    if (g.scope === 'all' || g.scope === 'char') return true;
    if (g.scope !== 'pick' || !ct) return false;
    var names = [ct.name, ct.nick, ct.remark].filter(Boolean);
    return g.chars.some(function (n) { return names.indexOf(n) >= 0; });
  }
  // 你自己的面板里能看到的
  function stkMine() { return stkList().filter(function (x) { return userCan(stkGroup(x)); }); }
  // 某个角色能发的
  function stkFor(ct) { return stkList().filter(function (x) { return charCan(stkGroup(x), ct); }); }
  function stkCleanName(n) { return String(n || '').replace(/[\[\]【】:：|｜\r\n]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16); }
  function stkAdd(name, src, meta, gid) {
    src = String(src || '').trim();
    if (!STK_SRC_RE.test(src)) return false;
    var st = stkStore(); if (st.list.some(function (x) { return x.src === src; })) return false;
    meta = meta || {};
    if (!gid || !st.groups.some(function (g) { return g.id === gid; })) gid = (st.groups[0] || stkNewGroup('默认')).id;
    st.list.push({ id: 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), gid: gid, name: stkCleanName(name) || ('表情' + (st.list.length + 1)), src: src,
      mood: String(meta.mood || '').trim().slice(0, 12), desc: String(meta.desc || '').trim().slice(0, 120) });
    return true;
  }
  // 导入表情包文件：新格式按小组带权限；老格式 / 纯列表放进 gid 这个小组
  function stkImport(text, gid) {
    var j = null, n = 0, total = 0, groups = 0;
    try { j = JSON.parse(String(text || '')); } catch (e) {}
    if (j && Array.isArray(j.groups)) {
      j.groups.forEach(function (gg) {
        if (!gg || !Array.isArray(gg.list)) return;
        var g = stkNewGroup(stkCleanName(gg.name) || undefined); groups++;
        if (gg.scope && SCOPES.some(function (z) { return z[0] === gg.scope; })) g.scope = gg.scope;
        if (Array.isArray(gg.chars)) g.chars = gg.chars.map(String).slice(0, 30);
        gg.list.forEach(function (x) { if (!x) return; total++; if (stkAdd(x.name, x.src || x.url, x, g.id)) n++; });
        if (!stkStore().list.some(function (x) { return x.gid === g.id; })) { var st = stkStore(); st.groups = st.groups.filter(function (y) { return y !== g; }); groups--; }
      });
      return { n: n, total: total, groups: groups };
    }
    var arr = stkParse(text); total = arr.length;
    arr.forEach(function (x) { if (stkAdd(x.name, x.src, x, gid)) n++; });
    return { n: n, total: total, groups: 0 };
  }
  function stkFind(m) {
    var L = stkList();
    return L.filter(function (x) { return x.id === m.sid; })[0] || L.filter(function (x) { return x.name === m.name; })[0] || (m.url && STK_SRC_RE.test(m.url) ? { name: m.name, src: m.url, mood: '', desc: '' } : null);
  }
  function stkMsg(s) { var o = { type: 'sticker', sid: s.id, name: s.name, text: '[表情包：' + s.name + ']' }; if (/^https?:/.test(s.src)) o.url = s.src; return o; }
  // 给 AI 看的一条消息：表情包带上情绪和介绍
  function msgTxt(m) {
    var pt = payTxt(m); if (pt) return pt;
    if (m.type !== 'sticker') return String(m.text || '');
    var x = stkFind(m), info = x ? [x.mood, x.desc].filter(Boolean).join('：') : '';
    return '[表情包：' + m.name + ']' + (info ? '（' + info + '）' : '');
  }
  // 文字导入：每行「名称|情绪|介绍：链接」，情绪和介绍可以不写；也认 JSON
  function stkParse(t) {
    t = String(t || '').trim(); var out = [];
    function obj(x) { return { name: x.name || x.title || '', mood: x.mood || x.emotion || x['情绪'] || '', desc: x.desc || x.description || x.intro || x['介绍'] || '', src: x.src || x.url || x.link || '', scope: x.scope, chars: x.chars }; }
    try {
      var j = JSON.parse(t), arr = Array.isArray(j) ? j : (j && Array.isArray(j.list) ? j.list : null);
      if (arr) arr.forEach(function (x) { if (x && typeof x === 'object') out.push(obj(x)); else if (typeof x === 'string') out.push({ name: '', src: x }); });
      else if (j && typeof j === 'object') Object.keys(j).forEach(function (k) { if (typeof j[k] === 'string') out.push({ name: k, src: j[k] }); });
      return out;
    } catch (e) {}
    t.split(/\r?\n/).forEach(function (line) {
      var m = line.match(/(https?:\/\/[^\s"'<>()]+|data:image\/[\w+.-]+;base64,[A-Za-z0-9+\/=]+)/); if (!m) return;
      var rest = line.replace(m[0], '').replace(/^[\s:：,，=\-—·]+|[\s:：,，=\-—·]+$/g, ''), f = rest.split(/\s*[|｜]\s*/);
      out.push({ name: f[0] || '', mood: f[1] || '', desc: f.slice(2).join('，'), src: m[0] });
    });
    return out;
  }
  // 上传的图：动图小于 300KB 原样留着（保住动画），其它压到 240px
  function readSticker(file, cb) {
    var rd = new FileReader();
    rd.onload = function () {
      var url = String(rd.result || '');
      if (/^data:image\/gif/.test(url) && file.size <= 300 * 1024) { cb(url); return; }
      var img = new Image();
      img.onload = function () {
        var M = 240, sc = Math.min(1, M / Math.max(img.width, img.height)), w = Math.max(1, Math.round(img.width * sc)), hh = Math.max(1, Math.round(img.height * sc));
        var cv = PD.createElement('canvas'); cv.width = w; cv.height = hh; cv.getContext('2d').drawImage(img, 0, 0, w, hh);
        var out = cv.toDataURL('image/webp', 0.86); if (out.indexOf('data:image/webp') !== 0) out = cv.toDataURL('image/png');
        cb(out);
      };
      img.onerror = function () { cb(''); };
      img.src = url;
    };
    rd.onerror = function () { cb(''); };
    rd.readAsDataURL(file);
  }
  function stkPrompt(ct) {
    if (!wxS().stkAI) return '';
    var seen = {}, L = stkFor(ct).filter(function (x) { if (seen[x.name]) return false; seen[x.name] = 1; return true; }).slice(0, 60);
    if (!L.length) return '';
    return '- 可以发表情包：单独一条消息只写 [表情包：名称]，名称必须原样从下面的列表里选。看情绪和介绍挑合适的，按心情和人设偶尔发，不要每轮都发。对方发来的表情包，括号里是它的情绪和意思。\n可用表情包（名称〔情绪〕介绍）：\n' +
      L.map(function (x) { return '  · ' + x.name + (x.mood ? '〔' + x.mood + '〕' : '') + (x.desc ? x.desc.slice(0, 50) : ''); }).join('\n');
  }
  // AI 回复里的 [表情包：名称] 拆成单独的表情消息；这个角色用不了的、列表里没有的直接丢掉
  function wxSplitStk(text, ct) {
    var L = stkFor(ct), out = [], re = /\[(?:表情包?|sticker)\s*[：:]\s*([^\]\n]{1,24})\]\s*(?:[（(][^）)\n]{0,80}[）)])?/g, last = 0, m;
    while ((m = re.exec(text))) {
      var before = text.slice(last, m.index).trim(); if (before) out.push({ type: 'text', text: before });
      var nm = m[1].trim(), hit = L.filter(function (x) { return x.name === nm; })[0] || L.filter(function (x) { return x.name.indexOf(nm) >= 0 || nm.indexOf(x.name) >= 0; })[0];
      if (hit) out.push(stkMsg(hit));
      last = re.lastIndex;
    }
    var rest = text.slice(last).trim(); if (rest) out.push({ type: 'text', text: rest });
    return out;
  }
  function insertAt(ta, str) {
    var a = ta.selectionStart != null ? ta.selectionStart : ta.value.length, b = ta.selectionEnd != null ? ta.selectionEnd : a;
    ta.value = ta.value.slice(0, a) + str + ta.value.slice(b);
    try { ta.selectionStart = ta.selectionEnd = a + str.length; } catch (e) {}
  }
  function wxSendStk(id, s) {
    var t = wxThread(id);
    t.msgs.push(Object.assign({ id: wxId(), from: 'me', t: Date.now() }, stkMsg(s)));
    saveData(); wxInject(); render(true);
    if (wxS().auto && apiReady()) wxQueue(id);
  }

  // ---------------------------------------------------------------- 正文记忆：把最近的私聊塞进主 AI 的提示
  function wxInject() {
    var c = ST(); if (!c || typeof c.setExtensionPrompt !== 'function') return;
    var s = wxS(), txt = '';
    if (s.inject && chatId()) {
      var d = wxData(), me = wxMeReal(), W = WXW();
      var ths = d.contacts.map(function (ct) { return { ct: ct, th: d.threads[ct.id] }; }).concat((Array.isArray(d.groups) ? d.groups : []).map(function (g) { return { ct: grpCt(g), th: d.threads[g.id], g: g }; })).filter(function (x) { return x.th && x.th.msgs.length; })
        .sort(function (a, b) { return wxLast(b.th).t - wxLast(a.th).t; }).slice(0, 3);
      if (ths.length) {
        txt = '【' + me + '在' + W.msgWord + '上的最近私聊】这些是剧情里真实发生过的聊天，聊天双方都记得；正文不需要复述这些内容。\n' + ths.map(function (x) {
          return (x.g ? '· 群聊「' + x.g.name + '」：\n' : '· 和' + x.ct.name + '：\n') + x.th.msgs.slice(-(+s.injectN || 8)).map(function (m) { return '  ' + (m.from === 'sys' ? '系统' : m.from === 'me' ? me : x.g ? (wxMember(m.who) ? wxMember(m.who).name : '某人') : x.ct.name) + '：' + msgTxt(m).replace(/\s+/g, ' ').slice(0, 120); }).join('\n');
        }).join('\n');
      }
    }
    try { c.setExtensionPrompt(WX_MEM_KEY, txt, 1, 4, false, 0); } catch (e) { console.warn('[小手机] 正文记忆注入失败', e); }
  }

  // ---------------------------------------------------------------- 生成
  var wxBusy = {}, wxTimers = {}, wxAgain = {};
  function wxQueue(id) {
    clearTimeout(wxTimers[id]);
    wxTimers[id] = setTimeout(function () { wxReply(id, 'reply'); }, Math.max(0, +wxS().delay || 0) * 1000);
  }
  function wxSys(ct) {
    var W = WXW(), me = wxMeReal(), nick = wxMeName();
    return [
      '你在扮演「' + ct.name + '」，正在用' + W.msgWord + '和' + me + '私聊。' + (nick !== me ? me + '的' + W.msgWord + '昵称是「' + nick + '」。' : ''),
      W.world,
      '要求：',
      '- 完全以' + ct.name + '的身份、性格和口吻说话，符合人设和你们现在的关系，像真人在手机上打字。',
      '- 这是文字聊天：口语、短句，一条消息一般不超过40字；符合人设的话可以用表情或颜文字。不要写动作、神态、心理和旁白，不要加引号，不要在消息前写名字。',
      '- 只知道' + ct.name + '自己经历过、听说过的事，记得剧情里和' + me + '之间发生过的事；不知道的不要编。',
      stkPrompt(ct),
      payPrompt(ct),
      actPrompt(ct),
      '- 绝对不要替' + me + '说话，也不要生成' + me + '的消息。',
      '- 只输出一个JSON对象，不要输出任何解释或代码块标记。'
    ].filter(Boolean).join('\n');
  }
  function cleanWx(t, ct) {
    t = String(t || '').trim();
    t = t.replace(new RegExp('^(' + ct.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '|' + wxDisp(ct).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\s*[：:]\\s*'), '');
    t = t.replace(/^[「“"]|[」”"]$/g, '').trim();
    return t.slice(0, 300);
  }
  function bbsNpc(name) {
    var b = bbsApi(); if (!b) return null;
    try { var snap = b.getSnapshot(); return (snap.npcs || []).filter(function (x) { return x && x.name === name; })[0] || null; } catch (e) { return null; }
  }
  // ---- 识图：把最近的图片本身也带给副 API（模型能看图时，TA 就是照着真实画面回你）
  var visionBadKey = '';
  function visionKey() { var a = curApi(); return (a && (a.url + '|' + a.model)) || ''; }
  function visionBad() { return visionBadKey && visionBadKey === visionKey(); }
  function markVisionBad() { visionBadKey = visionKey(); }
  // 识图是整台手机的开关（设置 → 副 API → 文字）
  function visionOn() { var s = settings(); if (s.vision === undefined) s.vision = (s.wx && s.wx.vision === false) ? false : true; return !!s.vision && !visionBad(); }
  // 带图调用：pics = [{url, desc, who}]；接口不收图就退回纯文字，并记住这个接口不再带图
  // 图是 AI 画的，细节常常不准：一切以文字说明为准，图只用来感受画面和氛围，对不上的细节不许拿来讨论
  var PIC_NOTE_WX = '下面是聊天里最近发的图。这些图是 AI 画出来的，细节常常画得不准：一切以每张图的文字说明为准，图只用来感受画面、人物和氛围。图里和说明或世界观对不上的细节（比如古代画出了西式带把手的茶杯、多画或少画了东西），一律当作没看见，绝对不要拿来讨论、追问或吐槽。';
  var PIC_NOTE_FORUM = '下面是帖子里配的图。这些图是 AI 画出来的，细节可能不准：以帖子里写的配图说明为准，评论可以聊画面和氛围；和说明、世界观对不上的细节当作没看见，不要挑这些毛病。';
  async function callJSONPics(system, user, pics, note) {
    if (!pics || !pics.length) return callJSON([{ role: 'system', content: system }, { role: 'user', content: user }]);
    var content = [{ type: 'text', text: user + '\n\n【附图】' + (note || '下面是相关的图（AI 画的，细节可能不准），以文字说明为准，图只用来感受画面。') }];
    pics.forEach(function (x) { content.push({ type: 'text', text: '（' + (x.who ? x.who + '发的' : '') + '图：' + (x.desc || '一张图') + '）' }); content.push({ type: 'image_url', image_url: { url: x.url } }); });
    try { return await callJSON([{ role: 'system', content: system }, { role: 'user', content: content }]); }
    catch (e) {
      if (!(e.status >= 400 && e.status < 500)) throw e;
      var out = await callJSON([{ role: 'system', content: system }, { role: 'user', content: user }]);
      markVisionBad(); toast('这个接口好像不支持带图，先只发文字说明（设置 → 副 API → 文字 里可以测一下识图）', true);
      return out;
    }
  }
  async function picsFrom(list, max) {
    var out = [];
    for (var i = 0; i < list.length && out.length < (max || 2); i++) {
      var x = list[i]; if (!x || !x.path) continue;
      var url = await toSmallJpeg(x.path); if (url) out.push({ url: url, desc: x.desc, who: x.who });
    }
    return out;
  }
  function toSmallJpeg(src) {
    return new Promise(function (res) {
      var img = new Image();
      img.onload = function () {
        try {
          var M = 1024, sc = Math.min(1, M / Math.max(img.width, img.height)), w = Math.max(1, Math.round(img.width * sc)), hh = Math.max(1, Math.round(img.height * sc));
          var cv = PD.createElement('canvas'); cv.width = w; cv.height = hh; var cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, hh); cx.drawImage(img, 0, 0, w, hh);
          res(cv.toDataURL('image/jpeg', 0.82));
        } catch (e) { res(''); }
      };
      img.onerror = function () { res(''); };
      img.src = src;
    });
  }
  // 最近 10 条消息里最多带 2 张图，更早的图只留文字说明，省额度
  async function wxPicsFor(hist) {
    var me = wxMeReal();
    return picsFrom(hist.slice(-10).filter(function (m) { return m.type === 'image' && m.path; }).slice(-2).map(function (m) { return { path: m.path, desc: m.name || '一张照片', who: m.from === 'me' ? me : 'TA' }; }), 2);
  }
  async function wxVisionTest() {
    var cv = PD.createElement('canvas'); cv.width = 96; cv.height = 96; var cx = cv.getContext('2d'); cx.fillStyle = '#e53935'; cx.fillRect(0, 0, 96, 96);
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(48, 48, 22, 0, Math.PI * 2); cx.fill();
    var url = cv.toDataURL('image/png');
    var r = await callAPI([{ role: 'user', content: [{ type: 'text', text: '这张图是什么颜色、画了什么形状？请只回复这段JSON：{"color":"底色","shape":"形状"}' }, { type: 'image_url', image_url: { url: url } }] }]);
    return String(r || '');
  }
  async function wxReply(id, mode) {
    if (wxGroup(id)) return wxGroupReply(id, mode);
    if (!apiReady()) { toast('先去「' + appName(appById('settings')) + ' → 副 API」填好接口', true); return; }
    if (wxBusy[id]) { wxAgain[id] = mode; return; }
    var ct = wxContact(id); if (!ct) return;
    var s = wxS(), cid = chatId();
    wxBusy[id] = 1; setBusy(1); refresh();
    try {
      var ctx = await buildContext();
      var th = wxThread(id), me = wxMeReal(), W = WXW();
      if (mode === 'regen') { var lk = -1; th.msgs.forEach(function (x, k) { if (x.from === 'me') lk = k; }); var drop = th.msgs.slice(lk + 1); payDrop(id, drop); calDropMsgs(drop); th.msgs.length = lk + 1; saveData(); refresh(); }
      var hist = wxHistFor(id);
      var mb = { text: '', trace: null };
      try { mb = await memBlock(id, ct, hist); } catch (e) { console.warn('[小手机] 记忆本', e); }
      var transcript = hist.map(function (m) { return (m.from === 'sys' ? '系统' : m.from === 'me' ? me : ct.name) + '：' + msgTxt(m); }).join('\n');
      var rc = range(s.replyCount, 1, 3);
      var npc = bbsNpc(ct.name), aff = '';
      if (npc && (npc.affinityInner != null || npc.affinityOuter != null)) aff = '\n（柏宝书记录：' + ct.name + '对' + me + '外在态度' + (npc.affinityOuter != null ? npc.affinityOuter : '?') + '，内心' + (npc.affinityInner != null ? npc.affinityInner : '?') + '）';
      var ph = mode === 'pro' ? wxProHint[id] : null; if (ph) delete wxProHint[id];
      var task = ph ? '【任务】' + ct.name + '主动给' + me + '发' + W.msgWord + '。\n（只有你心里清楚的背景：' + ph + '。）\n用' + ct.name + '平时说话的口吻开口，让这件事从聊天里自己冒出来——比如确认时间地点、说自己已经在准备了、催一催、逗一逗、分享和这件事有关的小事，全看' + ct.name + '的性格。别像日程提醒那样直说「今天是我们约好的日子」，也别提日历。如果从剧情看' + ct.name + '此刻就在' + me + '身边当面说着话，就输出 {"messages":[]}。'
        : mode === 'pro'
        ? '【任务】' + ct.name + '主动给' + me + '发' + W.msgWord + '。结合最近剧情和你们的关系，想想' + ct.name + '此刻会因为什么找' + me + '（分享看到的东西、想' + me + '了、有事要说、接着之前没聊完的……）。如果从剧情看' + ct.name + '此刻就在' + me + '身边当面说着话，或者实在没理由发消息，就输出 {"messages":[]}。'
        : mode === 'first'
        ? '【任务】' + ct.name + '主动给' + me + '发' + W.msgWord + '，开启一段聊天。结合最近剧情和你们的关系，想想' + ct.name + '此刻会因为什么找' + me + '。'
        : '【任务】' + me + '刚发来了消息（聊天记录最后几条），请以' + ct.name + '的身份回复。';
      var extra = String(wxData().me.extra || '').trim();
      var user = ctx + (extra ? '\n\n【' + me + '在' + W.msgWord + '里的补充设定】\n' + extra : '') + '\n\n【' + ct.name + ' 的人设】\n' + (ct.persona || '（没有整理过人设，请依据世界书和剧情把握）') + (ct.relation ? '\n和' + me + '的关系：' + ct.relation : '') + aff +
        (mb.text ? '\n\n' + mb.text : '') + (function () { var cb = calBlock(); return cb ? '\n\n' + cb : ''; })() +
        '\n\n【' + W.msgWord + '聊天记录（最近）】\n' + (transcript || '（还没有聊过）') + '\n\n' + task +
        calWxRule() +
        '\n输出JSON：{"messages":["第一条","第二条"]}，' + nTxt(rc) + '消息，每条是一个聊天气泡。';
      var pics = visionOn() ? await wxPicsFor(hist) : [];
      var out = await callJSONPics(wxSys(ct), user, pics, PIC_NOTE_WX);
      if (chatId() !== cid) return;
      var arr = listOf(out, ['messages', 'msgs', 'replies', '消息', 'data']).map(function (x) { return typeof x === 'string' ? x : (x && (x.text || x.content)) || ''; });
      if (!arr.length && out && typeof out.text === 'string') arr = [out.text];
      arr = arr.map(function (x) { return cleanWx(x, ct); }).filter(Boolean).slice(0, rc[1] + 1);
      var parts = [];
      arr.forEach(function (x) { wxSplitAll(x, ct).forEach(function (pt) { if (pt.type !== 'text' || (pt.text = cleanWx(pt.text, ct))) parts.push(pt); }); });
      if (!parts.length) { if (mode !== 'pro') toast(wxDisp(ct) + ' 这次没回出东西，再试一次', true); return; }
      var trId = null, firstLen = wxThread(id).msgs.length;
      if (mb.trace) { trId = memSaveTrace(id, mb.trace, null, arr.join(' / ')); }
      for (var i = 0; i < parts.length; i++) {
        if (i && parts[i].type !== 'act') await sleep(450 + Math.min(1400, (parts[i].type === 'text' ? parts[i].text.length : 8) * 35));
        if (chatId() !== cid || !wxContact(id)) return;
        wxPushPart(id, ct, parts[i]);
        if (trId) { var th3 = wxThread(id), nm = th3.msgs[th3.msgs.length - 1]; if (nm && nm.from === 'them' && th3.msgs.length > firstLen) { nm.trace = trId; trId = null; } }
        saveData(); wxInject(); refresh();
        if (parts[i].type === 'photo') wxImgKick();
      }
      var fm0 = wxThread(id).msgs[firstLen]; if (fm0) calApply(out, { wx: id, wxm: fm0.id });
    } catch (e) {
      console.warn('[小手机] 微信回复失败', e);
      toast('回复失败：' + e.message, true);
    } finally {
      delete wxBusy[id]; setBusy(-1); refresh();
      var again = wxAgain[id]; delete wxAgain[id];
      if (again) wxReply(id, again); else memMaybe(id);
    }
  }
  function wxSend(id, text) {
    text = String(text || '').trim(); if (!text) return;
    var t = wxThread(id);
    t.msgs.push({ id: wxId(), from: 'me', type: 'text', text: text, t: Date.now() });
    t.draft = ''; saveData(); wxInject(); render(true);
    if (wxS().auto && apiReady()) wxQueue(id);
  }
  // 空着点发送键 = 让对方现在就回
  function wxGen(id) {
    clearTimeout(wxTimers[id]); delete wxTimers[id];
    if (wxBusy[id]) return;
    wxReply(id, 'reply');
  }

  // ---------------------------------------------------------------- 让 AI 整理人设
  async function bookNames() { return cardBookNames(); }
  async function loreAbout(name) {
    var c = ST(), out = [], used = 0, LIM = 14000;
    function add(label, t) { t = stParams(String(t || '')).trim(); if (!t || used > LIM) return; t = t.slice(0, LIM - used); out.push('〔' + label + '〕\n' + t); used += t.length; }
    var ch = curChar();
    if (ch) {
      var dd = ch.data || ch, fields = [['角色卡描述', dd.description || ch.description], ['角色性格', dd.personality || ch.personality], ['场景', dd.scenario || ch.scenario]];
      fields.forEach(function (f) {
        var t = String(f[1] || ''); if (!t) return;
        if (ch.name === name) { add(f[0], t); return; }
        var paras = t.split(/\n\s*\n|\n(?=[【\[<#])/).filter(function (p) { return p.indexOf(name) >= 0; });
        if (paras.length) add(f[0] + '里提到' + name + '的部分', paras.join('\n\n'));
      });
    }
    var names = await bookNames();
    for (var i = 0; i < names.length; i++) {
      var book = await loadBook(names[i]); if (!book) continue;
      Object.keys(book.entries).map(function (k) { return book.entries[k]; }).forEach(function (e) {
        if (!e || !e.content) return;
        var keys = Array.isArray(e.key) ? e.key.join('、') : '';
        var hit = keys.indexOf(name) >= 0 || String(e.comment || '').indexOf(name) >= 0 || String(e.content).indexOf(name) >= 0;
        if (hit) add('世界书「' + names[i] + '」· ' + (e.comment || keys || '条目'), e.content);
      });
    }
    var npc = bbsNpc(name);
    if (npc) add('柏宝书人物记录', npc.name + (npc.title ? '（' + npc.title + '）' : ''));
    var last = lastMesid(), raws = [];
    for (var j = Math.max(0, last - 2); j <= last; j++) { var m = c.chat[j]; if (m && !m.is_system && String(m.mes).indexOf(name) >= 0) raws.push(cleanText(m.mes)); }
    if (raws.length) add('最近正文里提到' + name + '的楼层', raws.join('\n\n'));
    return out.join('\n\n');
  }
  async function wxDigest(name, relation) {
    var me = wxMeReal();
    var lore = await loreAbout(name);
    if (!lore) throw new Error('角色卡和世界书里都没找到「' + name + '」');
    var up = userPersona(); if (up) lore += '\n\n〔' + me + '（用户）的人设，用来判断你们的关系和称呼〕\n' + up.slice(0, 3000);
    var out = await callJSON([
      { role: 'system', content: '你是角色设定整理助手。只根据给出的资料整理，资料里没有的写“未知”，不要编造。只输出一个JSON对象。' },
      { role: 'user', content: '【资料】\n' + lore + '\n\n【任务】为「' + name + '」整理一份用于手机私聊扮演的人设卡，150~350字，包含：身份、性格、说话方式与口头禅、和' + me + '的关系与对' + me + '的称呼、聊天习惯（回消息快慢、爱不爱用表情、标点习惯）。另外按人设给TA起一个' + WXW().msgWord + '昵称和一句个性签名。' +
        (relation ? '用户补充的关系：' + relation + '。' : '') + '\n另外判断' + name + '在私聊里有多主动（active）：话少、高冷、内敛、和' + me + '不熟或有距离感→克制；热情、黏人、很在意' + me + '→粘人；其他→正常。' +
        '\n输出JSON：{"persona":"人设卡正文","relation":"一句话概括和' + me + '的关系","nick":"昵称","sign":"个性签名","active":"克制/正常/粘人 选一个"}' }
    ]);
    var p = out && (out.persona || out['人设'] || out.text);
    if (!p) throw new Error('AI 没整理出来，再试一次');
    return { persona: String(p).trim(), relation: String((out && (out.relation || out['关系'])) || '').trim(), nick: String((out && (out.nick || out['昵称'])) || '').trim().slice(0, 20), sign: String((out && (out.sign || out['签名'])) || '').trim().slice(0, 40), active: actParse(out && (out.active || out['主动程度'])) };
  }

  // ---------------------------------------------------------------- 外观（跟着主题走）
  function wxSkin() { var T = TH()[curTheme()] || {}; return T.wx && typeof T.wx === 'object' ? T.wx : null; }
  function wxViewAttrs(extra) {
    var T = TH()[curTheme()] || {}, sk = wxSkin(), cls = 'view wx' + (extra ? ' ' + extra : ''), st = '';
    if (sk) {
      cls += ' skin ' + (sk.pattern === 'dots' ? 'pat-dots' : 'pat-gingham') + (sk.shape === 'round' ? ' round' : '') + (sk.serif ? ' serif' : '');
      var v = sk.vars || {};
      ['ink', 'sub', 'accent', 'bar1', 'bar2', 'line', 'card', 'cardbd', 'bubble', 'bubblebd', 'them', 'thembd', 'bg'].forEach(function (k) { if (v[k] && /^[#a-zA-Z0-9(),.\s%-]+$/.test(v[k])) st += '--w-' + k + ':' + v[k] + ';'; });
      if (typeof sk.wall === 'string' && /^data:image\/[\w+.-]+;base64,[A-Za-z0-9+\/=]+$/.test(sk.wall)) st += '--w-wall:url("' + sk.wall + '");';
    } else {
      var tv = T.vars || {};
      if (tv.wa) st += '--w-bubble:' + tv.wa + ';';
    }
    return { class: cls, style: st };
  }
  function wxTitle(text, sub) {
    var T = TH()[curTheme()] || {}, sk = wxSkin();
    return h('div', { class: 'c wxtitle' }, h('div', { class: 'tt' }, h('span', { text: text }), sk && T.spare ? h('img', { class: 'ttl-stk', src: T.spare, alt: '' }) : null), sub || null);
  }
  var WXPAL = [['#e3f1dc', '#9cc58a', '#3f6b35'], ['#dde9fb', '#93b4e3', '#35558a'], ['#eee3f5', '#c4a6d9', '#6d4a86'], ['#fbe3e6', '#e6a3ad', '#8e3e4b'], ['#fbf0d6', '#e3c47e', '#7a5b1c'], ['#dcf1ee', '#8cc9bf', '#2f6b63']];
  // 皮肤下的字母头像：浅底 + 虚线边
  var _wxAvatarPlain = wxAvatar;
  wxAvatar = function (name, src, size, extra) {
    if (src || !wxSkin()) return _wxAvatarPlain(name, src, size, extra);
    var sk = wxSkin(), pal = Array.isArray(sk.palette) && sk.palette.length && sk.palette.every(function (x) { return Array.isArray(x) && x.length === 3; }) ? sk.palette : WXPAL;
    var el = _wxAvatarPlain(name, '', size, extra), c = pal[hashN(name) % pal.length];
    el.style.background = c[0]; el.style.borderColor = c[1]; el.style.color = c[2]; el.classList.add('pastel');
    return el;
  };
  function shichen(d, detail) {
    var hr = d.getHours(), name = '子丑寅卯辰巳午未申酉戌亥'.charAt(Math.floor(((hr + 1) % 24) / 2)) + '时';
    return detail ? name + (hr % 2 === 1 ? '初' : '正') : name;
  }
  var _wxTimeClock = wxTime;
  wxTime = function (t, detail) {
    if (cardCfg().preset !== 'xianxia' && cardCfg().preset !== 'ancient') return _wxTimeClock(t);
    var d = new Date(t), now = new Date(), y = new Date(now); y.setDate(now.getDate() - 1);
    if (d.toDateString() === now.toDateString()) return shichen(d, detail);
    if (d.toDateString() === y.toDateString()) return '昨日 ' + shichen(d, false);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + shichen(d, false);
  };
  function wxMoney() { return fmtMoney(wallet().bal); }
  // 「我」页面里那几行的小图标：主题里有对应 app 图标就用图，没有就用纯色方块
  function wxRowIcon(appId, svg, color) {
    var T = TH()[curTheme()] || {}, src = wxSkin() && T.icons && T.icons[appId];
    if (src) return h('div', { class: 'ic img', style: 'background-image:url("' + src + '")' });
    return h('div', { class: 'ic', style: 'background:' + color }, icon(svg));
  }

  // ---------------------------------------------------------------- 界面
  function wxTabbar() {
    var W = WXW(), n = wxUnread(), sk = wxSkin();
    var t = [['chats', 'chat2', W.chats], ['contacts', 'user', W.contacts], ['discover', 'globe', W.discover], ['me', 'home', W.me]];
    return h('div', { class: 'tabbar wx' }, t.map(function (x) {
      var img = sk && sk.tabs && sk.tabs[x[0]];
      return h('button', { class: 'tab' + ((ui.wxTab || 'chats') === x[0] ? ' on' : ''), onclick: function () { ui.wxTab = x[0]; render(true); } },
        h('span', { class: 'tico' }, img ? h('img', { src: img, alt: '' }) : icon(x[1]), x[0] === 'chats' && n ? h('span', { class: 'badge', text: n > 99 ? '99+' : String(n) }) : null), x[2]);
    }));
  }
  function wxHome() {
    var tab = ui.wxTab || 'chats', W = WXW(), d = wxData(), body;
    var title = appName(appById('wechat'));
    if (tab === 'chats') {
      var rows = d.contacts.map(function (ct) { return { ct: ct, th: d.threads[ct.id] }; }).concat((Array.isArray(d.groups) ? d.groups : []).map(function (g) { return { ct: grpCt(g), th: d.threads[g.id], g: g }; })).filter(function (x) { return x.th && (x.th.msgs.length || wxBusy[x.ct.id]); })
        .sort(function (a, b) { return ((wxLast(b.th) || {}).t || 0) - ((wxLast(a.th) || {}).t || 0); });
      body = rows.length ? h('div', { class: 'wxlist' }, rows.map(function (x) {
        var lm = wxLast(x.th), un = x.th.unread || 0;
        return h('div', { class: 'wxrow', onclick: function () { push({ v: 'wxChat', id: x.ct.id }); } },
          h('div', { class: 'wxavw' }, x.g ? grpAvatar(x.g, 46) : wxAvatar(wxDisp(x.ct), x.ct.avatar, 46), un ? h('span', { class: 'badge', text: un > 99 ? '99+' : String(un) }) : null),
          h('div', { class: 'wxmid' }, h('div', { class: 'wxn', text: x.g ? grpTitle(x.g) : wxDisp(x.ct) }), h('div', { class: 'wxp' + (wxBusy[x.ct.id] ? ' typing' : ''), text: wxBusy[x.ct.id] ? W.typing : (lm ? ((x.g && lm.from === 'them' && wxMember(lm.who) ? wxDisp(wxMember(lm.who)) + '：' : '') + (lm.type === 'sticker' ? '[表情包]' : lm.type === 'image' ? '[图片]' : (payPreview(lm) || lm.text))) : '') })),
          h('div', { class: 'wxt', text: lm ? wxTime(lm.t) : '' }));
      })) : h('div', { class: 'empty', text: '还没有聊天\n去「' + W.contacts + '」加个好友，点「发消息」就能开聊' });
    } else if (tab === 'contacts') {
      var list = d.contacts.slice().sort(function (a, b) { return wxDisp(a).localeCompare(wxDisp(b), 'zh'); });
      body = [h('div', { class: 'group wxgroup' },
        h('div', { class: 'row', onclick: function () {
          actionSheet('新朋友', [
            { text: '从柏宝书添加', fn: function () { push({ v: 'wxBbs' }); } },
            { text: '手动添加', fn: function () { ui.wxDraft = { name: '', remark: '', nick: '', sign: '', avatar: '', relation: '', persona: '' }; push({ v: 'wxEdit', key: 'new' }); } }
          ]);
        } }, h('div', { class: 'ic wxsimp nf' }, icon('person')), '新朋友', h('div', { class: 'rt' }, icon('chev'))),
        h('div', { class: 'row', onclick: function () { push({ v: 'wxGroups' }); } }, h('div', { class: 'ic wxsimp gp' }, icon('people3')), '群聊', h('div', { class: 'rt' }, wxGroups().length ? h('span', { class: 'n', text: wxGroups().length + ' 个' }) : null, icon('chev')))),
        list.length ? h('div', { class: 'grp-t', text: W.contacts + ' · ' + list.length }) : null,
        list.length ? h('div', { class: 'wxlist' }, list.map(function (ct) {
          return h('div', { class: 'wxrow sm', onclick: function () { push({ v: 'wxProfile', id: ct.id }); } }, wxAvatar(wxDisp(ct), ct.avatar, 38), h('div', { class: 'wxmid' }, h('div', { class: 'wxn', text: wxDisp(ct) }), wxDisp(ct) !== ct.name ? h('div', { class: 'wxp', text: ct.name }) : null));
        })) : h('div', { class: 'empty', text: '一个好友都还没有～\n单人卡可以手动添加角色本人；多人卡可以从柏宝书里挑' })];
    } else if (tab === 'discover') {
      body = h('div', { class: 'group wxgroup' }, h('div', { class: 'row', onclick: function () { toast(W.moments + '还在施工中，下一版就来'); } }, wxRowIcon('album', 'img', '#ff6a3d'), W.moments, h('div', { class: 'rt' }, h('span', { class: 'chip cmp', text: '施工中' }), icon('chev'))));
    } else body = wxMeBody();
    var a = wxViewAttrs();
    return h('div', a,
      h('div', { class: 'topbar' }, homeBtn(), wxTitle(title + (wxUnread() && tab === 'chats' ? '（' + wxUnread() + '）' : '')),
        h('div', { class: 'r' }, h('button', { class: 'ib', title: W.add, onclick: function () { ui.wxDraft = { name: '', remark: '', nick: '', sign: '', avatar: '', relation: '', persona: '' }; push({ v: 'wxEdit', key: 'new' }); } }, icon('plus')), xBtn())),
      h('div', { class: 'scroll' }, body), wxTabbar());
  }
  function wxMeBody() {
    var d = wxData(), W = WXW(), T = TH()[curTheme()] || {}, sk = wxSkin();
    var card = h('div', { class: 'wxmecard2', onclick: function () { push({ v: 'wxMeEdit' }); } },
      wxAvatar(wxMeName(), wxMeAvatar(), 64, 'me'),
      h('div', { class: 'wxmeinfo' }, h('div', { class: 'wxmenick', text: wxMeName() }), h('div', { class: 'wxmesign', text: d.me.sign || '还没有签名' })),
      sk && T.weather ? h('img', { class: 'wxme-stk', src: T.weather, alt: '' }) : h('div', { class: 'rt' }, icon('chev')));
    return [card,
      h('div', { class: 'group wxgroup' },
        h('div', { class: 'row', onclick: function () { push({ v: 'wallet' }); } }, wxRowIcon('wallet', 'wallet', '#14a8a0'), '账户', h('div', { class: 'rt' }, h('span', { class: 'n', text: '余额 ' + wxMoney() }), icon('chev'))),
        h('div', { class: 'row', onclick: function () { toast(W.moments + '还在施工中，下一版就来'); } }, wxRowIcon('album', 'img', '#ff6a3d'), W.moments, h('div', { class: 'rt' }, h('span', { class: 'chip cmp', text: '施工中' }), icon('chev'))),
        h('div', { class: 'row', onclick: function () { push({ v: 'wxSet' }); } }, wxRowIcon('settings', 'gear', '#8e8e93'), '设置', h('div', { class: 'rt' }, icon('chev'))))];
  }
  function wxMeEditView() {
    var d = wxData(), W = WXW();
    var afile = h('input', { type: 'file', accept: 'image/*', style: 'display:none', onchange: function () { readImage(afile, function (u) { d.me.avatar = u; saveData(); render(true); }); } });
    var nameIn = h('input', { type: 'text', placeholder: wxMeReal(), value: d.me.name || '', oninput: function () { d.me.name = nameIn.value; saveData(); } });
    var signIn = h('input', { type: 'text', placeholder: '写一句个性签名', value: d.me.sign || '', oninput: function () { d.me.sign = signIn.value; saveData(); } });
    var pav = personaAvatarUrl();
    function pickAvatar() {
      actionSheet('换头像', [
        { text: '上传图片', fn: function () { afile.click(); } },
        pav ? { text: '用酒馆里的人设头像', fn: function () { d.me.avatar = ''; saveData(); render(true); } } : null
      ]);
    }
    var up = userPersona(), exIn = h('textarea', { rows: '3', placeholder: '只在' + W.msgWord + '里用的补充，比如：微信上话多、爱发颜文字、和谁是网友……', oninput: function () { d.me.extra = exIn.value; saveData(); } });
    exIn.value = d.me.extra || '';
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('编辑资料'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'wxmecard2 edit' }, h('div', { class: 'wxmeav', onclick: pickAvatar }, wxAvatar(wxMeName(), wxMeAvatar(), 66, 'me'), h('span', { class: 'cam' }, icon('img'))), afile,
          h('div', { class: 'wxmeinfo' }, h('div', { class: 'wxmenick', text: wxMeName() }), h('div', { class: 'wxmesign', text: '点头像换图' }))),
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('label', { text: '昵称' }), nameIn, h('div', { class: 'hint', text: '空着就用酒馆里的人设名「' + wxMeReal() + '」' })),
          h('div', { class: 'fi' }, h('label', { text: '个性签名' }), signIn),
          (function () {
            var b = bbiChars().filter(function (x) { return x.name === wxMeReal(); })[0];
            var el = h('textarea', { rows: '2', placeholder: b && b.tag ? '空着就用柏宝绘里的：' + b.tag : '英文 tag，比如：1girl, brown hair, ponytail, hoodie' });
            el.value = d.me.look || ''; el.addEventListener('input', function () { d.me.look = el.value; saveData(); });
            var me0 = lookPeople().filter(function (x) { return x.key === 'me'; })[0];
            return h('div', { class: 'fi' }, h('label', { text: '我的外貌 tag（自拍、合照用，可选）' }), el,
              h('div', { class: 'btnrow' }, h('button', { class: 'btn', onclick: function () { lookOne(me0, function (t) { el.value = t; d.me.look = t; saveData(); }); } }, 'AI 整理外貌')),
              h('div', { class: 'hint', text: 'AI 整理会读你的 user 人设和柏宝书里主角的外貌、衣着。' }));
          })(),
          (d.me.avatar || d.me.name) ? h('div', { class: 'btnrow' }, h('button', { class: 'btn', onclick: function () { d.me.avatar = ''; d.me.name = ''; saveData(); render(true); toast('换回酒馆里的头像和名字了'); } }, '恢复成酒馆里的头像和名字')) : null),
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('div', { class: 'lab', text: '我的人设（读的是酒馆里当前的人设）' }),
            h('div', { class: 'wxpersona mine', text: up ? (up.length > 160 ? up.slice(0, 160) + '……' : up) : '没读到人设：酒馆里当前人设的描述是空的' }),
            h('div', { class: 'hint', text: '对方回消息、AI 整理好友人设时都会带上这份人设，所以 TA 们知道你是谁。' })),
          h('div', { class: 'fi' }, h('label', { text: '补充设定（可选）' }), exIn)),
        h('div', { class: 'grp-t', text: '头像、昵称、签名、补充设定跟着这个聊天存；默认就是你在酒馆里当前的人设。' })));
  }
  function wxSetView() {
    var s = wxS(), W = WXW();
    function tog(label, k, hint) {
      var t = h('button', { class: 'tog' + (s[k] ? ' on' : ''), onclick: function () { s[k] = !s[k]; t.classList.toggle('on', s[k]); saveSettings(); wxInject(); } });
      return h('div', { class: 'fi' }, h('div', { class: 'sw' }, label, t), hint ? h('div', { class: 'hint', text: hint }) : null);
    }
    function inp(label, k, type, hint) {
      var el = h('input', { type: type || 'text', value: s[k] != null ? String(s[k]) : '', oninput: function () { s[k] = type === 'number' ? (parseFloat(el.value) || 0) : el.value; saveSettings(); wxInject(); } });
      return h('div', { class: 'fi' }, h('label', { text: label }), el, hint ? h('div', { class: 'hint', text: hint }) : null);
    }
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('设置'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'group wxgroup' }, h('div', { class: 'row', onclick: function () { push({ v: 'wxStk' }); } }, h('div', { class: 'ic', style: 'background:#f5a524' }, icon('smile')), '表情包', h('div', { class: 'rt' }, h('span', { class: 'n', text: stkList().length + ' 个' }), icon('chev')))),
        h('div', { class: 'form wxform' },
          tog('正文记忆', 'inject', '把最近的私聊悄悄带进正文的提示里，正文里的角色也记得你们聊过什么'),
          inp('每个人带几条', 'injectN', 'number', '最多带最近聊过的 3 个人')),
        h('div', { class: 'form wxform' },
          tog('发完自动回复', 'auto', '默认关：你发完消息，空着输入框点小飞机，对方才开始回，打字慢也不怕被抢话。打开后，你停下不打字一段时间，对方会自己回。'),
          inp('自动回复前等几秒', 'delay', 'number', '只在打开自动回复时有用；你还在输入框里打字的话会一直等'),
          inp('每次回几条', 'replyCount', 'text', '写成 1-3 这样的范围'),
          inp('发给 AI 的聊天原文条数', 'history', 'number', '默认 50。还没整理进记忆本的消息会一直带着原文，不会漏。')),
        h('div', { class: 'grp-t', text: '群聊' }),
        h('div', { class: 'form wxform' },
          inp('群里每轮一共回几条', 'gReplyCount', 'text', '写成 3-8 这样的范围；人多的群可以调大'),
          inp('每轮最多几个人开口', 'gSpeakers', 'number', '不会每个人都说话，按人设决定谁开口'),
          inp('发给 AI 的群聊记录条数', 'gHistory', 'number', '默认 60')),
        h('div', { class: 'grp-t', text: '记忆本' }),
        (function () {
          var c = memS();
          return h('div', { class: 'form wxform' },
            h('div', { class: 'fi' }, h('label', { text: '攒多少条新消息整理一次' }), h('div', { class: 'moodchips' }, [30, 50, 70, 100].map(function (n) { return h('button', { class: 'chip' + ((+c.every || 70) === n ? ' on' : ''), onclick: function () { c.every = n; saveSettings(); render(true); } }, n + ' 条'); })),
              h('div', { class: 'hint', text: '整理时更新「最近在聊」、记下新的事、更新「我眼里的你」、按剧情日子归档。越频繁，副 API 用得越多。' })),
            h('div', { class: 'fi' }, h('label', { text: '每轮最多按话题想起几条' }), h('div', { class: 'moodchips' }, [4, 6, 8, 12].map(function (n) { return h('button', { class: 'chip' + ((+c.pick || 8) === n ? ' on' : ''), onclick: function () { c.pick = n; saveSettings(); render(true); } }, n + ' 条'); })),
              h('div', { class: 'hint', text: '「一直记得」和「转折点」不算在里面，每轮都读。' })),
            h('div', { class: 'row wxmemset', onclick: function () { push({ v: 'settings', sec: 'mem', scope: 'phone' }); } }, h('span', { style: 'flex:1', text: '记忆的 API 和向量记忆' }), h('span', { class: 'rv', text: (+c.api >= 0 ? (memApi().name || '单独接口') : '同文字') + ' · ' + (memVecOn() ? '向量开' : (c.vec && !c.key ? '向量没填密钥' : '关键词检索')) }), icon('chev')),
            h('div', { class: 'hint', text: '在 ' + appName(appById('settings')) + ' › 副 API › 记忆 里，也能找到这一页。' }));
        })(),
        h('div', { class: 'grp-t', text: 'TA 主动' }),
        h('div', { class: 'form wxform' },
          tog('TA 会主动找你', 'pro', '正文每回一轮，好友有机会主动发' + W.msgWord + '给你：「粘人」的比较常来，「正常」的偶尔，「克制」的不会主动开口。每个人的主动程度在资料里改，聊天右上角「…」也能切。'),
          tog('TA 可以发照片', 'pic', '借柏宝绘出图，照片会先占个位、出好了自动换上。' + (bbiStatus().ok ? '' : '现在柏宝绘还没就绪，开着也不会发。'))),
        h('div', { class: 'grp-t', text: '这些设置整台手机共用' }),
        h('div', { class: 'form wxform' }, h('div', { class: 'fi' }, h('div', { class: 'lab', text: '本聊天的' + W.msgWord + '数据' }),
          h('div', { class: 'btnrow' }, h('button', { class: 'btn red', onclick: function (e) {
            var b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = '再点一次，好友和聊天全清空'; return; }
            ST().chatMetadata[WX_KEY] = wxEmpty(); saveData(); wxInject(); toast('清空了'); ui.stack = []; ui.wxTab = 'chats'; render();
          } }, '清空好友和聊天记录'))))));
  }
  function wxChatView(id) {
    var grp = wxGroup(id), ct = grp ? grpCt(grp) : wxContact(id), W = WXW(), T = TH()[curTheme()] || {}, sk = wxSkin();
    if (grp) grpFix(grp);
    if (!ct) return simpleView(appName(appById('wechat')), h('div', { class: 'empty', text: '这个好友不见了' }), false);
    var th = wxThread(id), me = wxMeName(), meAv = wxMeAvatar();
    if (th.unread) { th.unread = 0; saveData(); setTimeout(updateBadge, 0); }
    var items = [], lastT = 0, lastMe = -1;
    th.msgs.forEach(function (m, k) { if (m.from === 'me') lastMe = k; });
    var ed = ui.wxEdit && ui.wxEdit.id === id ? ui.wxEdit : null;
    function copyTxt(t) { try { P.navigator.clipboard.writeText(t).then(function () { toast('复制好了'); }); } catch (e) { toast('复制失败', true); } }
    function delFrom(k) {
      var n = th.msgs.length - k;
      clearTimeout(wxTimers[id]); delete wxTimers[id];
      payDrop(id, th.msgs.slice(k)); calDropMsgs(th.msgs.slice(k)); th.msgs.splice(k, n); saveData(); wxInject(); render(true); toast(n > 1 ? '删掉了 ' + n + ' 条' : '删掉了');
    }
    function startEdit(m) { ui.wxEdit = { id: id, mid: m.id }; render(true); }
    th.msgs.forEach(function (m, i) {
      if (!lastT || m.t - lastT > 5 * 60 * 1000) items.push(h('div', { class: 'wxtime' }, h('i'), h('span', { text: wxTime(m.t, true) }), h('i')));
      lastT = m.t;
      if (m.type === 'sys') { items.push(h('div', { class: 'wxsys', text: m.text })); return; }
      var gm = grp && m.from !== 'me' ? wxMember(m.who) : null;
      var mine = m.from === 'me', stk = m.type === 'sticker' ? stkFind(m) : null, isImg = m.type === 'image' && m.path, pend = m.type === 'image' && !m.path && m.img, special = m.type === 'hongbao' || m.type === 'transfer' || m.type === 'loc', row;
      // ✂️：点一下消息才出现；编辑 / 复制 / 删除这一条
      function cut() {
        var lastRound = !mine && !th.msgs.slice(i + 1).some(function (x) { return x.from === 'me'; }) && lastMe < 0;
        actionSheet(null, [
          isImg ? { text: '查看大图', fn: function () { openPic({ src: m.path, cap: m.name }); } } : null,
          !mine && m.trace ? { text: '本轮依据（TA 想起了什么）', fn: function () { push({ v: 'memTrace', id: id, tr: m.trace }); } } : null,
          stk || isImg || pend || special ? null : { text: '编辑', fn: function () { startEdit(m); } },
          stk || isImg || pend || special ? null : { text: '复制', fn: function () { copyTxt(m.text); } },
          lastRound ? { text: '重roll 这一轮', fn: function () { wxReply(id, 'regen'); } } : null,
          { text: '删除这一条', red: true, fn: function () { var k = th.msgs.indexOf(m); if (k >= 0) { payDrop(id, [m]); calDropMsgs([m]); th.msgs.splice(k, 1); } saveData(); wxInject(); render(true); } }
        ]);
      }
      // 🔄：我最新的一条一直挂着；重roll / 编辑 / 删除（连同后面的）
      function roll() {
        var after = th.msgs.length - 1 - i;
        actionSheet(null, [
          { text: '重roll（重新生成 TA 的回复）', fn: function () { if (!apiReady()) { toast('先去「' + appName(appById('settings')) + ' → 副 API」填好接口', true); return; } wxReply(id, 'regen'); } },
          stk || isImg || pend || special ? null : { text: '编辑', fn: function () { startEdit(m); } },
          { text: after ? '删除（连同后面 ' + after + ' 条）' : '删除', red: true, fn: function () {
            if (!after) { delFrom(i); return; }
            actionSheet('删掉这条和后面的 ' + after + ' 条消息？删了就找不回来了', [{ text: '删除', red: true, fn: function () { delFrom(i); } }]);
          } }
        ]);
      }
      function pick(e) {
        if (e) e.stopPropagation();
        var on = !row.classList.contains('sel');
        Array.prototype.forEach.call(chatEl.querySelectorAll('.wxm.sel'), function (x) { x.classList.remove('sel'); });
        if (on) row.classList.add('sel');
      }
      var bubble;
      if (ed && ed.mid === m.id && !stk) {
        var eta = h('textarea', { class: 'wxedit', rows: '2' }); eta.value = m.text;
        setTimeout(function () { try { autoGrow(eta); eta.focus(); eta.setSelectionRange(eta.value.length, eta.value.length); } catch (e) {} }, 30);
        eta.addEventListener('input', function () { autoGrow(eta); });
        bubble = h('div', { class: 'wxeditw' + (mine ? ' me' : '') }, eta, h('div', { class: 'wxeditb' },
          h('button', { class: 'btn', onclick: function () { ui.wxEdit = null; render(true); } }, '取消'),
          h('button', { class: 'btn solid', onclick: function () {
            var v = eta.value.trim(); if (!v) { toast('不能改成空的，想删掉就用删除', true); return; }
            m.text = v; m.edited = 1; ui.wxEdit = null; saveData(); wxInject(); render(true);
          } }, '保存')));
      } else bubble = pend ? wxImgBox(m, pick)
        : special ? payBubble(m, id, ct, mine, pick)
        : isImg ? tapOrHold(h('div', { class: 'wximg', title: m.name }, h('img', { src: m.path, alt: m.name || '' })), function () { var al = m.aid ? albumGet(m.aid) : null; openPic({ src: m.path, cap: m.name, prompt: (m.img && m.img.prompt) || (al && al.prompt) || '' }); }, pick)
        : stk ? h('div', { class: 'wxstk', title: m.name, onclick: pick }, h('img', { src: stk.src, alt: m.name }))
        : h('div', { class: 'wxb' + (mine ? ' me' : ''), onclick: pick }, m.text);
      var cutB = h('button', { class: 'wxcut', title: '编辑 / 删除', onclick: function (e) { e.stopPropagation(); row.classList.remove('sel'); cut(); } }, icon('cut'));
      var rollB = mine && i === lastMe && !(ed && ed.mid === m.id) ? h('button', { class: 'wxroll', title: '重roll / 编辑 / 删除', onclick: function (e) { e.stopPropagation(); roll(); } }, icon('refresh')) : null;
      row = h('div', { class: 'wxm' + (mine ? ' me' : '') + (ed && ed.mid === m.id ? ' editing' : ''), 'data-mid': m.id },
        mine ? null : grp ? h('div', { onclick: function () { if (gm) push({ v: 'wxMember', gid: id, mid: m.who }); } }, wxAvatar(gm ? wxDisp(gm) : '?', gm && gm.avatar, 38))
          : h('div', { onclick: function () { push({ v: 'wxProfile', id: id }); } }, wxAvatar(wxDisp(ct), ct.avatar, 38)),
        mine ? h('div', { class: 'wxside' }, cutB, rollB) : null,
        grp && !mine ? h('div', { class: 'wxgcol' }, h('div', { class: 'wxwho' }, h('span', { text: gm ? wxDisp(gm) : '已退群的人' }), gm && grpRole(grp, m.who) ? h('em', { text: '管理员' }) : null), bubble) : bubble,
        mine ? null : h('div', { class: 'wxside' }, cutB),
        mine ? wxAvatar(me, meAv, 38, 'me') : null);
      items.push(row);
    });
    if (!th.msgs.length) items.push(h('div', { class: 'empty', text: grp ? '群里还没人说话～\n点右上角「…」让大家先聊起来' : '和' + wxDisp(ct) + '的聊天从这里开始～\n也可以点右上角「…」让 TA 先开口' }));
    if (wxBusy[id]) items.push(h('div', { class: 'wxm' }, grp ? grpAvatar(grp, 38) : wxAvatar(wxDisp(ct), ct.avatar, 38), h('div', { class: 'wxb dots' }, h('i'), h('i'), h('i'))));
    var ta = h('textarea', { rows: '1', class: 'wxin', placeholder: W.hint, oninput: function () {
      th.draft = ta.value; autoGrow(ta); syncBtn();
      if (wxTimers[id]) wxQueue(id);   // 还在打字就先别回
    } });
    ta.value = th.draft || '';
    var sendB = h('button', { class: 'wxsend', onclick: function () {
      var v = ta.value;
      if (!v.trim()) { if (!apiReady()) { toast('先去「' + appName(appById('settings')) + ' → 副 API」填好接口', true); return; } wxGen(id); return; }
      ta.value = ''; wxSend(id, v);
    } }, icon('plane'));
    function syncBtn() {
      var has = !!ta.value.trim();
      sendB.title = has ? W.send : W.reply;
      sendB.classList.toggle('gen', !has);
      sendB.disabled = !has && !!wxBusy[id];
    }
    syncBtn();
    setTimeout(function () { autoGrow(ta); }, 0);
    var more = h('button', { class: 'ib', onclick: function () {
      if (grp) {
        actionSheet(grp.name, [
          { text: '群聊信息', fn: function () { push({ v: 'wxGroupInfo', id: id }); } },
          { text: '让大家先聊起来', fn: function () { wxReply(id, 'first'); } },
          { text: '清空聊天记录', red: true, fn: function () { th.msgs = []; saveData(); wxInject(); render(true); } }
        ]);
        return;
      }
      actionSheet(wxDisp(ct), [
        { text: '让 TA 先开口', fn: function () { wxReply(id, 'first'); } },
        { text: '记忆本', fn: function () { push({ v: 'memBook', id: id }); } },
        { text: '主动程度：' + ACT[actOf(ct)], fn: function () { actSheet(ct); } },
        { text: '查看资料', fn: function () { push({ v: 'wxProfile', id: id }); } },
        { text: '清空聊天记录', red: true, fn: function () { th.msgs = []; saveData(); wxInject(); render(true); } }
      ]);
    } }, icon('more'));
    // ---- 表情 / 加号面板（状态存在 ui 里，来新消息重绘也不会收起）
    var emB = h('button', { class: 'wxtool emo', title: '表情', onclick: function () { togglePanel('emoji'); } }, icon('smile'));
    var plB = h('button', { class: 'wxtool plus', title: '更多', onclick: function () { togglePanel('plus'); } }, icon('pluso'));
    var pan = h('div', { class: 'wxpanel' }), chatEl = h('div', { class: 'scroll wxchat', onclick: function () { Array.prototype.forEach.call(chatEl.querySelectorAll('.wxm.sel'), function (x) { x.classList.remove('sel'); }); } }, items);
    ta.addEventListener('focus', function () { if (ui.wxPanel) { ui.wxPanel = null; fillPanel(); } });
    function togglePanel(mode) {
      var cur = ui.wxPanel && ui.wxPanel.id === id ? ui.wxPanel.mode : null;
      if (cur === mode) ui.wxPanel = null;
      else { ui.wxPanel = { id: id, mode: mode, tab: (ui.wxPanel && ui.wxPanel.tab) || 'stk' }; try { ta.blur(); } catch (e) {} }
      fillPanel();
    }
    function fillPanel() {
      var st = ui.wxPanel && ui.wxPanel.id === id ? ui.wxPanel : null;
      pan.innerHTML = ''; pan.className = 'wxpanel' + (st ? ' on ' + st.mode : '');
      emB.classList.toggle('on', !!st && st.mode === 'emoji'); plB.classList.toggle('on', !!st && st.mode === 'plus');
      if (!st) return;
      (st.mode === 'plus' ? plusPanel() : emojiPanel(st)).forEach(function (x) { pan.appendChild(x); });
      setTimeout(function () { chatEl.scrollTop = chatEl.scrollHeight; }, 0);
    }
    function emojiPanel(st) {
      var all = stkList(), gs = stkGroups().map(function (g) { return { g: g, L: all.filter(function (x) { return x.gid === g.id; }) }; }).filter(function (x) { return userCan(x.g) && x.L.length; });
      if (st.tab !== 'kao' && !gs.some(function (x) { return x.g.id === st.tab; })) st.tab = gs.length ? gs[0].g.id : (st.tab === 'kao' ? 'kao' : 'stk');
      var body;
      if (st.tab === 'kao') {
        body = []; KAO.forEach(function (g) { body.push(h('div', { class: 'wxkaot', text: g[0] }), h('div', { class: 'wxkao' }, g[1].map(function (k) { return h('button', { onclick: function () { insertAt(ta, k); th.draft = ta.value; autoGrow(ta); syncBtn(); } }, k); }))); });
      } else if (gs.length) {
        var cur = gs.filter(function (x) { return x.g.id === st.tab; })[0];
        body = [h('div', { class: 'wxkaot', text: cur.g.name }), h('div', { class: 'wxstkgrid' }, cur.L.map(function (x) {
          return h('button', { title: x.name + (x.mood ? ' · ' + x.mood : ''), onclick: function () { wxSendStk(id, x); } }, h('img', { src: x.src, alt: x.name, loading: 'lazy' }));
        }))];
      } else body = h('div', { class: 'wxpempty' }, h('div', { text: all.length ? '你能发的表情包是空的～现在的小组都设成了只给角色用（仅 char / 指定 char）' : '还没有表情包～可以上传图片，或者导入整理好的表情包文件' }), h('button', { class: 'btn', onclick: function () { push({ v: 'wxStk' }); } }, all.length ? '去管理表情包' : '去导入表情包'));
      var tabs = [h('button', { class: 'tx' + (st.tab === 'kao' ? ' on' : ''), onclick: function () { st.tab = 'kao'; fillPanel(); } }, '颜文字')];
      if (gs.length) gs.forEach(function (x) { tabs.push(h('button', { class: 'gt' + (st.tab === x.g.id ? ' on' : ''), title: x.g.name, onclick: function () { st.tab = x.g.id; fillPanel(); } }, h('img', { src: x.L[0].src, alt: x.g.name }))); });
      else tabs.push(h('button', { class: 'tx' + (st.tab !== 'kao' ? ' on' : ''), onclick: function () { st.tab = 'stk'; fillPanel(); } }, '表情包'));
      return [h('div', { class: 'wxpbody' }, body), h('div', { class: 'wxptabs' }, h('div', { class: 'gts' }, tabs),
        h('button', { class: 'mg', onclick: function () { push({ v: 'wxStk' }); } }, icon('gear'), '管理'))];
    }
    function plusPanel() {
      var tk = appName(appById('takeout')), sh = appName(appById('shop'));
      if (grp) return [h('div', { class: 'wxplus' }, [
        [appName(appById('album')), 'img', function () { wxPhotoMenu(id); }],
        [W.loc, 'pin', function () { ui.wxPanel = null; push({ v: 'wxLoc', id: id }); }],
        ['@ 某人', 'at', function () { grpAtSheet(id, ta, function () { th.draft = ta.value; autoGrow(ta); syncBtn(); ui.wxPanel = null; fillPanel(); setTimeout(function () { try { ta.focus(); } catch (e) {} }, 30); }); }]
      ].map(function (t) { return h('button', { class: 'wxpt', onclick: t[2] }, h('span', { class: 'pic' }, icon(t[1])), h('span', { class: 'lb', text: t[0] })); }))];
      var tiles = [
        [appName(appById('album')), 'img', function () { wxPhotoMenu(id); }],
        [W.loc, 'pin', function () { ui.wxPanel = null; push({ v: 'wxLoc', id: id }); }],
        [payWord('hongbao'), 'hongbao', function () { wxPayMenu(id); }],
        [W.gift, 'gift', function () {
          actionSheet('送' + wxDisp(ct) + '一份' + W.gift, [
            { text: '从「' + tk + '」里挑', fn: function () { toast('「' + tk + '」还在施工中，做好了就能从这里挑'); } },
            { text: '从「' + sh + '」里挑', fn: function () { toast('「' + sh + '」还在施工中，做好了就能从这里挑'); } }
          ]);
        }]
      ];
      return [h('div', { class: 'wxplus' }, tiles.map(function (t) { return h('button', { class: 'wxpt', onclick: t[2] }, h('span', { class: 'pic' }, icon(t[1])), h('span', { class: 'lb', text: t[0] })); }))];
    }
    var v = h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle(grp ? grpTitle(grp) : wxDisp(ct), wxBusy[id] ? h('div', { class: 'wxtyping', text: grp ? '有人正在输入…' : W.typing }) : null), h('div', { class: 'r', style: 'margin-left:0' }, more, xBtn())),
      grp && grp.notice ? h('div', { class: 'wxnotice', onclick: function () { push({ v: 'wxGroupInfo', id: id }); } }, icon('pin'), h('span', { text: '群公告：' + grp.notice })) : null,
      chatEl,
      h('div', { class: 'wxcomp' }, emB, h('div', { class: 'wxinw' }, ta), plB, sendB),
      pan);
    fillPanel();
    return v;
  }
  function wxProfileView(id) {
    var ct = wxContact(id), W = WXW(), T = TH()[curTheme()] || {}, sk = wxSkin();
    if (!ct) return simpleView('资料', h('div', { class: 'empty', text: '这个好友不见了' }), false);
    var stk = sk && T.stickers && T.stickers[0];
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('资料'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'wxprofcard' },
          h('div', { class: 'wxprof' }, wxAvatar(wxDisp(ct), ct.avatar, 64), h('div', { class: 'pinfo' }, h('div', { class: 'pn', text: wxDisp(ct) }),
            (ct.nick && wxDisp(ct) !== ct.nick) ? h('div', { class: 'ps', text: '昵称：' + ct.nick }) : null,
            wxDisp(ct) !== ct.name ? h('div', { class: 'ps', text: '名字：' + ct.name }) : null,
            ct.sign ? h('div', { class: 'ps sign', text: '「' + ct.sign + '」' }) : null),
            stk ? h('img', { class: 'prof-stk', src: stk, alt: '' }) : null),
          h('div', { class: 'psrc', text: ({ bbs: '从柏宝书添加', manual: '手动添加' }[ct.source] || '') + (ct.relation ? ' · ' + ct.relation : '') }),
          h('div', { class: 'pdiv' }),
          h('div', { class: 'phd' }, h('b', { text: '人设' }), h('span', { text: '（副 API 扮演 TA 时用）' })),
          h('div', { class: 'wxpersona', text: ct.persona || '还没有人设。点「编辑资料」，可以让 AI 从角色卡和世界书里整理一份。' }),
          h('div', { class: 'pdiv' }),
          h('div', { class: 'wxmemrow', onclick: function () { push({ v: 'memBook', id: id }); } }, h('b', { text: '记忆本' }), h('span', { text: memLive(memOf(id)).length + ' 条记忆' + (memOf(id).view.text ? ' · 有「我眼里的你」' : '') }), icon('chev'))),
        h('div', { class: 'btncol' },
          h('button', { class: 'btn solid big wxprimary', onclick: function () { ui.wxTab = 'chats'; ui.stack = ui.stack.filter(function (x) { return x.v !== 'wxProfile' && x.v !== 'wxChat'; }); push({ v: 'wxChat', id: id }); } }, stk ? h('img', { class: 'btn-stk', src: stk, alt: '' }) : null, '发消息'),
          h('button', { class: 'btn big wxsecond', onclick: function () { ui.wxDraft = { name: ct.name, remark: ct.remark || '', nick: ct.nick || '', sign: ct.sign || '', avatar: ct.avatar || '', relation: ct.relation || '', active: actOf(ct), persona: ct.persona || '', look: ct.look || '' }; push({ v: 'wxEdit', key: ct.id }); } }, '编辑资料'),
          h('button', { class: 'btn red big wxdanger', onclick: function (e) {
            var b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = '再点一次，删掉好友和聊天记录'; return; }
            var d = wxData(); d.contacts = d.contacts.filter(function (x) { return x.id !== id; }); delete d.threads[id]; saveData(); wxInject();
            ui.stack = ui.stack.filter(function (x) { return x.id !== id; }); ui.wxTab = 'contacts'; render(); toast('删掉了');
          } }, '删除好友'))));
  }
  function scopeLabel(g) { return g.scope === 'pick' ? (g.chars.length ? '仅 ' + g.chars.slice(0, 2).join('、') + (g.chars.length > 2 ? ' 等' : '') : '指定 char（还没选人）') : (SCOPES.filter(function (z) { return z[0] === g.scope; })[0] || SCOPES[0])[1]; }
  // 收起来的下拉
  function ddPick(key, cur, desc, opts, onPick) {
    var open = ui.dd === key, wrap = h('div', { class: 'scopep' });
    wrap.appendChild(h('button', { class: 'scope-cur' + (open ? ' open' : ''), onclick: function () { ui.dd = open ? null : key; render(true); } },
      h('span', { class: 'v', text: cur }), h('span', { class: 'd', text: desc || '' }), icon(open ? 'chup' : 'chdn')));
    if (open) wrap.appendChild(h('div', { class: 'scope-opts' }, opts.map(function (o) {
      return h('button', { class: o.on ? 'on' : '', onclick: function () { ui.dd = null; onPick(o.v); } }, h('b', { text: o.label }), h('span', { text: o.desc || '' }));
    })));
    return wrap;
  }
  // 小组的使用权限：四选一，选「指定 char」再勾角色
  function scopeBody(g) {
    function save() { saveSettings(); }
    var box = h('div', { class: 'scopep' });
    box.appendChild(h('div', { class: 'scope-opts' }, SCOPES.map(function (z) {
      return h('button', { class: z[0] === g.scope ? 'on' : '', onclick: function () { g.scope = z[0]; save(); if (z[0] !== 'pick') ui.stkScope = null; render(true); } }, h('b', { text: z[1] }), h('span', { text: z[2] }));
    })));
    if (g.scope === 'pick') {
      var names = [];
      wxData().contacts.forEach(function (ct) { if (names.indexOf(ct.name) < 0) names.push(ct.name); });
      g.chars.forEach(function (n) { if (names.indexOf(n) < 0) names.push(n); });
      var inp = h('input', { type: 'text', placeholder: '不在通讯录里的角色，写名字加进来' });
      box.appendChild(h('div', { class: 'scope-chars' },
        h('div', { class: 'scope-tip', text: g.chars.length ? '已选 ' + g.chars.length + ' 个角色，只有 TA 们能用这组' : '还没勾选角色：勾上的角色才能用这组' }),
        names.length ? h('div', { class: 'chkrow' }, names.map(function (n) {
          var on = g.chars.indexOf(n) >= 0;
          return h('button', { class: 'chk' + (on ? ' on' : ''), onclick: function () { if (on) g.chars = g.chars.filter(function (y) { return y !== n; }); else g.chars.push(n); save(); render(true); } }, h('i'), n);
        })) : null,
        h('div', { class: 'scope-add' }, inp, h('button', { class: 'btn', onclick: function () { var n = stkCleanName(inp.value); if (!n) return; if (g.chars.indexOf(n) < 0) g.chars.push(n); save(); render(true); } }, '加上')),
        h('div', { class: 'btnrow' }, h('button', { class: 'btn solid', onclick: function () { ui.stkScope = null; render(true); } }, '好了'))));
    }
    return box;
  }
  function stkDownload(groups, fname) {
    var all = stkList(), pkg = { type: '小手机表情包', format: 3, groups: groups.map(function (g) {
      return { name: g.name, scope: g.scope, chars: g.chars, list: all.filter(function (x) { return x.gid === g.id; }).map(function (x) { return { name: x.name, mood: x.mood, desc: x.desc, src: x.src }; }) };
    }).filter(function (g) { return g.list.length; }) };
    if (!pkg.groups.length) { toast('没有表情包可以导出', true); return; }
    try {
      var blob = new P.Blob([JSON.stringify(pkg)], { type: 'application/json' });
      var a = PD.createElement('a'); a.href = P.URL.createObjectURL(blob); a.download = fname;
      PD.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); P.URL.revokeObjectURL(a.href); }, 1500);
      toast('导出了 ' + pkg.groups.length + ' 个小组');
    } catch (e) { toast('导出失败：' + e.message, true); }
  }
  function wxStkView() {
    var s = wxS(), st = stkStore(), gs = st.groups, all = stkList();
    var tgt = ui.stkTarget === 'new' || !gs.length ? 'new' : (gs.some(function (g) { return g.id === ui.stkTarget; }) ? ui.stkTarget : gs[0].id);
    var newName = h('input', { type: 'text', maxlength: '16', placeholder: '新小组的名字，比如：兔兔日常', oninput: function () { ui.stkNewName = newName.value; } });
    newName.value = ui.stkNewName || '';
    function targetGid() { if (tgt !== 'new') return tgt; var g = stkNewGroup(stkCleanName(newName.value) || undefined); ui.stkTarget = g.id; ui.stkNewName = ''; return g.id; }
    function done(r, gid) {
      var st2 = stkStore();
      if (gid && !st2.list.some(function (x) { return x.gid === gid; })) { st2.groups = st2.groups.filter(function (g) { return g.id !== gid; }); if (ui.stkTarget === gid) ui.stkTarget = null; }
      saveSettings(); render(true);
      toast(r.n ? '加了 ' + r.n + ' 个表情包' + (r.groups ? '，' + r.groups + ' 个小组' : '') + (r.total > r.n ? '（' + (r.total - r.n) + ' 个重复或读不了，跳过了）' : '') : '没加上：都重复了，或者不是图片', !r.n);
    }
    var file = h('input', { type: 'file', accept: 'image/*', multiple: true, style: 'display:none', onchange: function () {
      var fs = Array.prototype.slice.call(file.files || []); file.value = ''; if (!fs.length) return;
      var gid = targetGid(), n = 0, left = fs.length; toast('正在读 ' + fs.length + ' 张图……');
      fs.forEach(function (f) { readSticker(f, function (src) { if (src && stkAdd(f.name.replace(/\.[^.]+$/, ''), src, null, gid)) n++; if (--left === 0) done({ n: n, total: fs.length }, gid); }); });
    } });
    var jfile = h('input', { type: 'file', accept: '.json,.txt,application/json,text/plain', style: 'display:none', onchange: function () {
      var f = jfile.files && jfile.files[0]; jfile.value = ''; if (!f) return;
      var rd = new FileReader(); rd.onload = function () {
        var isGroups = false; try { isGroups = Array.isArray(JSON.parse(rd.result).groups); } catch (e) {}
        var gid = isGroups ? null : targetGid(); done(stkImport(rd.result, gid), gid);
      }; rd.readAsText(f);
    } });
    var txt = h('textarea', { rows: '4', placeholder: '一行一个：名称|情绪|介绍：链接\n摸摸头|安慰|兔兔伸手摸头，用来哄人：https://……/a.gif\n情绪和介绍可以先不写，导入后再补' });
    var pasteOpen = !!ui.stkPaste;
    var tg = h('button', { class: 'tog' + (s.stkAI ? ' on' : ''), onclick: function () { s.stkAI = !s.stkAI; tg.classList.toggle('on', s.stkAI); saveSettings(); } });
    var tgOpts = gs.map(function (g) { return { v: g.id, label: g.name, desc: all.filter(function (x) { return x.gid === g.id; }).length + ' 个 · ' + scopeLabel(g), on: g.id === tgt }; });
    tgOpts.push({ v: 'new', label: '＋ 新建小组', desc: '导入的时候顺便建一个', on: tgt === 'new' });
    var tgG = gs.filter(function (g) { return g.id === tgt; })[0];
    var kb = Math.round(JSON.stringify(st.list).length / 1024), noDesc = all.filter(function (x) { return !x.desc; }).length;
    var fold = ui.stkFold || (ui.stkFold = {});
    var secs = gs.map(function (g) {
      var L = all.filter(function (x) { return x.gid === g.id; }), open = !fold[g.id], scOpen = ui.stkScope === g.id, moOpen = ui.stkMore === g.id;
      var head = h('div', { class: 'sgh' },
        h('button', { class: 'sgn', onclick: function () { fold[g.id] = open; render(true); } }, icon(open ? 'chdn' : 'chev'), h('b', { text: g.name }), h('span', { class: 'c', text: String(L.length) })),
        h('button', { class: 'scb2 s-' + g.scope + (scOpen ? ' open' : ''), title: '使用权限，点一下修改', onclick: function () { ui.stkScope = scOpen ? null : g.id; ui.stkMore = null; render(true); } }, h('span', { text: scopeLabel(g) }), icon(scOpen ? 'chup' : 'chdn')),
        h('button', { class: 'ib sgm', title: '改名 / 导出 / 删除', onclick: function () { ui.stkMore = moOpen ? null : g.id; ui.stkScope = null; render(true); } }, icon('more')));
      var more = null;
      if (moOpen) {
        var rn = h('input', { type: 'text', maxlength: '16', value: g.name, onchange: function () { var v = stkCleanName(rn.value); if (v) { g.name = v; saveSettings(); render(true); } } });
        more = h('div', { class: 'sgmore' }, h('div', { class: 'scope-add' }, rn, h('button', { class: 'btn', onclick: function () { var v = stkCleanName(rn.value); if (v) { g.name = v; saveSettings(); } ui.stkMore = null; render(true); } }, '改名')),
          h('div', { class: 'btnrow' },
            h('button', { class: 'btn', onclick: function () { stkDownload([g], '小手机 表情包 ' + g.name + '.json'); } }, '导出这组'),
            h('button', { class: 'btn red', onclick: function (e) {
              var b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = L.length ? '再点一次，连同 ' + L.length + ' 个表情包一起删' : '再点一次删掉'; return; }
              var st2 = stkStore(); st2.list = st2.list.filter(function (x) { return x.gid !== g.id; }); st2.groups = st2.groups.filter(function (y) { return y !== g; }); ui.stkMore = null; saveSettings(); render(true); toast('删掉了「' + g.name + '」');
            } }, '删除这组')));
      }
      var body = !open ? null : (L.length ? h('div', { class: 'stkgrid' }, L.map(function (x) {
        return h('button', { class: 'stkcell', onclick: function () { push({ v: 'wxStkEdit', sid: x.id }); } },
          h('img', { src: x.src, alt: x.name, loading: 'lazy' }), h('span', { class: 'nm', text: x.name }),
          x.mood ? h('span', { class: 'md', text: x.mood }) : (x.desc ? null : h('span', { class: 'md none', text: '没写介绍' })));
      })) : h('div', { class: 'sgempty', text: '这组还是空的，在上面选「导入到：' + g.name + '」就能往里加' }));
      return h('div', { class: 'form wxform sgrp' + (open ? '' : ' folded') }, head, scOpen ? scopeBody(g) : null, more, body);
    });
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('表情包'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('label', { text: '导入到' }),
            ddPick('stkTarget', tgt === 'new' ? '＋ 新建小组' : tgG.name, tgt === 'new' ? '' : scopeLabel(tgG), tgOpts, function (v) { ui.stkTarget = v; render(true); }),
            tgt === 'new' ? h('div', { style: 'margin-top:8px' }, newName) : null,
            h('div', { class: 'btnrow' },
              h('button', { class: 'btn solid', onclick: function () { file.click(); } }, '上传图片'),
              h('button', { class: 'btn', onclick: function () { jfile.click(); } }, '导入表情包文件'),
              h('button', { class: 'btn' + (pasteOpen ? ' on' : ''), onclick: function () { ui.stkPaste = !pasteOpen; render(true); } }, '粘贴链接')), file, jfile,
            pasteOpen ? h('div', { class: 'pastebox' }, txt, h('div', { class: 'btnrow' }, h('button', { class: 'btn solid', onclick: function () {
              if (!stkParse(txt.value).length) { toast('没认出链接：一行写一个「名称|情绪|介绍：https://……」', true); return; }
              var gid = targetGid(); done(stkImport(txt.value, gid), gid);
            } }, '导入'))) : null,
            h('div', { class: 'hint', text: '图片可以一次选好几张，文件名就是名称；动图小于 300KB 会保留动画。整理好的表情包文件自带小组和权限，直接导入就行。' }))),
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('div', { class: 'sw' }, '角色也会发表情包', tg), h('div', { class: 'hint', text: 'AI 是看「名称 + 情绪 + 介绍」挑表情包的。抽象的表情包一定要写介绍：画面里是什么、什么时候用。' }))),
        h('div', { class: 'grp-t sgt' }, h('span', { text: gs.length ? gs.length + ' 个小组 · ' + all.length + ' 个表情包 · 约 ' + kb + 'KB' + (noDesc ? ' · ' + noDesc + ' 个没写介绍' : '') : '还没有表情包' }),
          all.length ? h('button', { class: 'lnk', onclick: function () { stkDownload(stkGroups(), '小手机 表情包 全部.json'); } }, '全部导出') : null),
        secs,
        h('div', { class: 'grp-t', text: '小组名旁边的标签是这组的使用权限，点一下就能改。表情包整台手机共用；上传的图片存在酒馆设置里，太多会让设置文件变大，能用链接的尽量用链接。' })));
  }
  function wxStkEditView(sid) {
    var st = stkStore(), x = st.list.filter(function (y) { return y && y.id === sid; })[0];
    if (!x) return simpleView('表情包', h('div', { class: 'empty', text: '这个表情包已经删掉了' }), false);
    stkNorm(x);
    var g = stkGroup(x);
    function save() { saveSettings(); }
    var nm = h('input', { type: 'text', value: x.name, maxlength: '16', placeholder: '比如：摸摸头', oninput: function () { var v = stkCleanName(nm.value); if (v) { x.name = v; save(); } } });
    var md = h('input', { type: 'text', value: x.mood, maxlength: '12', placeholder: '这张表情包的情绪', oninput: function () { x.mood = md.value.trim().slice(0, 12); save(); syncChips(); } });
    var ds = h('textarea', { rows: '3', maxlength: '120', placeholder: '画面里是什么、什么时候用。\n比如：兔兔捂着脸从指缝里偷看，表示害羞但又很想看' });
    ds.value = x.desc; ds.addEventListener('input', function () { x.desc = ds.value.trim().slice(0, 120); save(); });
    var chips = h('div', { class: 'moodchips' }, MOODS.map(function (m) {
      return h('button', { class: 'chip', onclick: function () { x.mood = x.mood === m ? '' : m; md.value = x.mood; save(); syncChips(); } }, m);
    }));
    function syncChips() { Array.prototype.forEach.call(chips.children, function (c) { c.classList.toggle('on', c.textContent === x.mood); }); }
    syncChips();
    var all = stkList();
    var gOpts = stkGroups().map(function (y) { return { v: y.id, label: y.name, desc: all.filter(function (z) { return z.gid === y.id; }).length + ' 个 · ' + scopeLabel(y), on: y.id === x.gid }; });
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('编辑表情包'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'stkhero' }, h('img', { src: x.src, alt: x.name })),
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('label', { text: '名称（AI 发的时候用这个名字）' }), nm),
          h('div', { class: 'fi' }, h('label', { text: '情绪' }), md, chips),
          h('div', { class: 'fi' }, h('label', { text: '介绍' }), ds, h('div', { class: 'hint', text: '写得越具体，AI 越不会乱用。比如「狗头」可以写：表示开玩笑、别当真。' }))),
        h('div', { class: 'form wxform' }, h('div', { class: 'fi' }, h('label', { text: '所属小组' }),
          ddPick('stkMove', g.name, scopeLabel(g), gOpts, function (v) { x.gid = v; save(); render(true); }),
          h('div', { class: 'hint', text: '使用权限跟着小组走：现在是「' + scopeLabel(g) + '」。要改权限，回表情包页点小组名旁边的标签。' }))),
        h('div', { class: 'btncol' }, h('button', { class: 'btn red big wxdanger', onclick: function (e) {
          var b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = '再点一次，删掉这个表情包'; return; }
          st.list = st.list.filter(function (y) { return y !== x; }); saveSettings(); pop(); toast('删掉了');
        } }, '删除这个表情包'))));
  }
  function wxEditView(key) {
    var isNew = key === 'new', d = wxData(), W = WXW();
    var dr = ui.wxDraft || (ui.wxDraft = { name: '', remark: '', nick: '', sign: '', avatar: '', relation: '', persona: '', look: '' });
    var afile = h('input', { type: 'file', accept: 'image/*', style: 'display:none', onchange: function () { readImage(afile, function (u) { dr.avatar = u; render(true); }); } });
    function field(label, k, ph, area) {
      var el = h(area ? 'textarea' : 'input', area ? { rows: '7', placeholder: ph || '' } : { type: 'text', placeholder: ph || '' });
      el.value = dr[k] || ''; el.addEventListener('input', function () { dr[k] = el.value; });
      return h('div', { class: 'fi' }, h('label', { text: label }), el);
    }
    var cav = cardAvatarUrl();
    var digestB = h('button', { class: 'btn' + (ui.wxDigesting ? ' spinning' : ''), onclick: function () {
      var nm = String(dr.name || '').trim(); if (!nm) { toast('先填名字', true); return; }
      if (!apiReady()) { toast('先去「' + appName(appById('settings')) + ' → 副 API」填好接口', true); return; }
      if (ui.wxDigesting) return;
      ui.wxDigesting = true; render(true); toast('正在翻角色卡和世界书……');
      wxDigest(nm, dr.relation).then(function (r) {
        dr.persona = r.persona; if (!String(dr.relation || '').trim() && r.relation) dr.relation = r.relation;
        if (!String(dr.nick || '').trim() && r.nick) dr.nick = r.nick; if (!String(dr.sign || '').trim() && r.sign) dr.sign = r.sign;
        if (r.active && !dr.activeSet) dr.active = r.active;
        toast('人设整理好了，可以再改改');
      }).catch(function (e) { toast('整理失败：' + e.message, true); }).then(function () { ui.wxDigesting = false; render(true); });
    } }, ui.wxDigesting ? '整理中…' : '让 AI 整理');
    var save = h('button', { class: 'pub', onclick: function () {
      var nm = String(dr.name || '').trim(); if (!nm) { toast('名字不能空着', true); return; }
      var ct;
      if (isNew) {
        if (d.contacts.some(function (x) { return x.name === nm; })) { toast('已经有叫「' + nm + '」的好友了', true); return; }
        ct = { id: wxId(), name: nm, created: Date.now(), source: dr.source || 'manual' }; d.contacts.push(ct);
      } else { ct = wxContact(key); if (!ct) return; ct.name = nm; }
      ct.remark = String(dr.remark || '').trim(); ct.nick = String(dr.nick || '').trim(); ct.sign = String(dr.sign || '').trim(); ct.avatar = dr.avatar || ''; ct.relation = String(dr.relation || '').trim(); ct.active = ACT[dr.active] ? dr.active : 'mid'; ct.persona = String(dr.persona || '').trim(); ct.look = String(dr.look || '').trim();
      saveData(); wxInject(); ui.wxDraft = null;
      toast(isNew ? '加好友了' : '保存了');
      ui.stack = ui.stack.filter(function (x) { return x.v !== 'wxEdit' && x.v !== 'wxBbs'; });
      if (isNew) { ui.wxTab = 'contacts'; push({ v: 'wxProfile', id: ct.id }); } else render(true);
    } }, '保存');
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, h('button', { class: 'cancel', onclick: function () { ui.wxDraft = null; pop(); } }, '取消'), wxTitle(isNew ? W.add : '编辑资料'), save, xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('label', { text: '头像' }), h('div', { class: 'avedit' }, wxAvatar(dr.name || '?', dr.avatar, 56),
            h('div', { class: 'btnrow', style: 'margin:0' },
              h('button', { class: 'btn', onclick: function () { afile.click(); } }, '上传'),
              cav ? h('button', { class: 'btn', onclick: function () { dr.avatar = cav; render(true); } }, '用角色卡头像') : null,
              dr.avatar ? h('button', { class: 'btn', onclick: function () { dr.avatar = ''; render(true); } }, '清除') : null)), afile),
          field('名字（和剧情里一致）', 'name', '比如：林深'),
          field('昵称（可选）', 'nick', 'TA 自己起的' + W.msgWord + '昵称'),
          field('个性签名（可选）', 'sign', ''),
          field('备注（可选）', 'remark', '你给 TA 的备注，列表里优先显示'),
          field('和你的关系（可选）', 'relation', '比如：青梅竹马 / 师尊 / 刚认识的同事'),
          (function () {
            var a = ACT[dr.active] ? dr.active : 'mid';
            return h('div', { class: 'fi' }, h('label', { text: '主动程度' }),
              h('div', { class: 'moodchips actchips' }, ['low', 'mid', 'high'].map(function (k) { return h('button', { class: 'chip' + (k === a ? ' on' : ''), onclick: function () { dr.active = k; dr.activeSet = true; render(true); } }, ACT[k]); })),
              h('div', { class: 'hint', text: ACT_DESC[a] + '。「让 AI 整理」会按人设帮你判断，聊天右上角「…」也能随时切。' }));
          })(),
          (function () {
            var b = bbiChars().filter(function (x) { return x.name === String(dr.name || '').trim(); })[0];
            var el = h('textarea', { rows: '2', placeholder: b && b.tag ? '空着就用柏宝绘里的：' + b.tag : '英文 tag，比如：1boy, black hair, long hair, golden eyes, white robe' });
            el.value = dr.look || ''; el.addEventListener('input', function () { dr.look = el.value; });
            var aiB = h('button', { class: 'btn', onclick: function () {
              var nm = String(dr.name || '').trim(); if (!nm) { toast('先填名字', true); return; }
              lookOne({ key: 'draft', name: nm, kind: '好友', info: [String(dr.persona || '').slice(0, 500), dr.relation ? '关系：' + dr.relation : '', bbsInfoText(bbsNpc(nm))].filter(Boolean).join('\n') }, function (t) { el.value = t; dr.look = t; });
            } }, 'AI 整理外貌');
            return h('div', { class: 'fi' }, h('label', { text: '外貌 tag（拍照、发图用，可选）' }), el, h('div', { class: 'btnrow' }, aiB),
              h('div', { class: 'hint', text: b && b.tag ? '柏宝绘角色库里有 TA，空着就跟着柏宝绘（柏宝书改了也会跟着变）；填了就以这里为准。' : '柏宝绘角色库里还没有 TA。填一份，照片里 TA 就一直是这张脸。' }));
          })()),
        h('div', { class: 'grp-t', text: '人设' }),
        h('div', { class: 'form wxform' }, field('', 'persona', '身份、性格、说话方式、口头禅、怎么称呼你……\n不想自己写就点下面的按钮', true),
          h('div', { class: 'fi' }, h('div', { class: 'btnrow', style: 'margin:0' }, digestB),
            h('div', { class: 'hint', text: '会去翻当前的角色卡、世界书（整本搜名字）、柏宝书和最近几楼正文，整理成一份人设卡。整理完可以自己改。' })))));
  }
  function wxBbsView() {
    var b = bbsApi(), d = wxData(), list = [];
    try { list = (b && b.getSnapshot().npcs) || []; } catch (e) { list = []; }
    list = list.filter(function (x) { return x && x.name; }).sort(function (a, c2) { return (c2.important ? 1 : 0) - (a.important ? 1 : 0); });
    var rows = list.map(function (x) {
      var had = d.contacts.some(function (ct) { return ct.name === x.name; });
      return h('div', { class: 'wxrow sm', onclick: function () {
        if (had) { toast('已经是好友了'); return; }
        ui.wxDraft = { name: x.name, remark: '', nick: '', sign: '', avatar: '', relation: x.title || '', persona: '', look: lookTagOf(x.name), source: 'bbs' }; push({ v: 'wxEdit', key: 'new' });
      } }, wxAvatar(x.name, '', 38), h('div', { class: 'wxmid' }, h('div', { class: 'wxn', text: x.name }), x.title ? h('div', { class: 'wxp', text: x.title }) : null),
        x.important && !had ? h('span', { class: 'chip gf', text: '重要' }) : null,
        h('span', { class: 'chip ' + (had ? 'cmp' : 'add'), text: had ? '已添加' : '添加' }));
    });
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('从柏宝书添加'), xBtn()),
      h('div', { class: 'scroll' }, b ? (rows.length ? [h('div', { class: 'grp-t', text: '柏宝书记着的人物，点一下就能加' }), h('div', { class: 'wxlist' }, rows)] : h('div', { class: 'empty', text: '柏宝书还没记录到人物' }))
        : h('div', { class: 'empty', text: '没找到柏宝书\n可以回去用「手动添加」' })));
  }


    // ================================================================ 相册 / 相机（生图借柏宝绘）
  // 相册按角色卡分（extensionSettings.jhlt_phone_album.cards[卡]），图片本体存在酒馆 user/images/小手机_<卡名>/
  var ALBUM_KEY = 'jhlt_phone_album';
  function albumStore() {
    var es = ST().extensionSettings;
    if (!es[ALBUM_KEY] || typeof es[ALBUM_KEY] !== 'object') es[ALBUM_KEY] = { cards: {} };
    if (!es[ALBUM_KEY].cards || typeof es[ALBUM_KEY].cards !== 'object') es[ALBUM_KEY].cards = {};
    return es[ALBUM_KEY];
  }
  function albumList() { var st = albumStore(), k = cardKey(); if (!Array.isArray(st.cards[k])) st.cards[k] = []; return st.cards[k]; }
  function albumGet(id) { return albumList().filter(function (x) { return x.id === id; })[0] || null; }
  function imgS() {
    var s = settings();
    if (!s.img || typeof s.img !== 'object') s.img = {};
    var d = { api: -1, extra: '', size: 'portrait' };
    Object.keys(d).forEach(function (k) { if (s.img[k] === undefined) s.img[k] = d[k]; });
    return s.img;
  }
  function imgApi() { var s = settings(), i = +imgS().api; return (i >= 0 && s.apis[i]) ? s.apis[i] : curApi(); }
  function imgApiReady() { var a = imgApi(); return !!(a && a.url && a.model); }

  // ---- 柏宝绘公开接口
  function bbi() { try { var a = P.STBaiBaiImage; return a && a.apiVersion === 1 && typeof a.generate === 'function' ? a : null; } catch (e) { return null; } }
  function bbiStatus() {
    var a = bbi();
    if (!a) return { ok: false, reason: '没检测到柏宝绘：要先装好柏宝绘、在里面配好 NAI，小手机才能拍照' };
    try {
      var s = a.getBackendStatus();
      var why = s.reason || '';
      // 柏宝绘装好后默认渠道是 ComfyUI；新装的酒馆（比如 TT酒馆）没切过就会报「工作流 JSON」之类，看不懂
      if (!s.configured && s.backend === 'comfyui') why = '柏宝绘现在的出图渠道是 ComfyUI（柏宝绘的默认）。用 NAI 的话：去柏宝绘「渠道」页把出图渠道切到 NAI、填好 key。每个酒馆里的柏宝绘设置是分开的，换了设备或新装的酒馆要再配一次。' + (why ? '（柏宝绘原话：' + why + '）' : '');
      return { ok: !!s.configured, reason: why, model: s.model || '', chars: !!s.supportsCharacters, backend: s.backend || '', ver: a.pluginVersion || '' };
    } catch (e) { return { ok: false, reason: '柏宝绘接口出错：' + e.message }; }
  }
  // 柏宝绘冬雪二创：顶栏导演模式切到「漫画分镜」时，公开接口出的图也会被强制分格（接口没给关掉的开关）
  function bbiComic() { try { var b = ST().extensionSettings.baibai_image, dp = b && b.autoTag && b.autoTag.directorPresets; return !!(dp && dp.activeModeId === 'comic'); } catch (e) { return false; } }
  function bbiChars() { var a = bbi(); try { return (a && a.getCharacters().characters) || []; } catch (e) { return []; } }
  // 外貌：好友资料里手填的优先，没填就跟着柏宝绘的角色库（柏宝书同步过来的也在里面）
  function lookFor(name) {
    if (!name) return null;
    var d = wxData(), me = [wxMeReal(), wxMeName()];
    var ct = d.contacts.concat(Array.isArray(d.people) ? d.people : []).filter(function (x) { return x.name === name || x.nick === name || x.remark === name; })[0];
    var own = ct ? String(ct.look || '').trim() : (me.indexOf(name) >= 0 ? String(d.me.look || '').trim() : '');
    var real = ct ? ct.name : name;
    if (own) return { name: real, tag: own, nl: '', from: 'mine' };
    var ls = lookStore()[real]; if (ls && String(ls.tag || '').trim()) return { name: real, tag: String(ls.tag).trim(), nl: '', from: 'store' };
    var b = bbiChars().filter(function (x) { return x.name === real || (ct && (x.name === ct.nick || x.name === ct.remark)); })[0];
    if (b && b.tag) return { name: real, tag: b.tag, nl: b.nl || '', from: 'bbi' };
    return null;
  }
  function knownChars() {
    var d = wxData(), names = [wxMeReal()];
    d.contacts.concat(Array.isArray(d.people) ? d.people : []).forEach(function (ct) { if (names.indexOf(ct.name) < 0) names.push(ct.name); });   // 群里认识、还不是好友的人也算
    Object.keys(lookStore()).forEach(function (n) { if (names.indexOf(n) < 0) names.push(n); });
    bbiChars().forEach(function (x) { if (x.name && names.indexOf(x.name) < 0) names.push(x.name); });
    return names.slice(0, 30).map(function (n) { var lk = lookFor(n); return { name: n, tag: lk ? lk.tag : '', me: n === wxMeReal() }; });
  }

  // ---- 便签 → NAI 提示词（走「生图 → 提示词 API」）
  async function notePrompt(note, opt) {
    opt = opt || {};
    var me = wxMeReal(), preset = cardCfg().preset, fo = opt.forum, wx = opt.wx;
    var style = { modern: '现代都市日常，像手机随手拍的照片', game: '网游 / 武侠世界，人物服饰和场景符合游戏里的武侠江湖', xianxia: '古风仙侠修真世界，服饰、建筑、器物都是古代仙侠风格，没有现代物品', ancient: '古代古风世界（没有仙侠法术），服饰、发型、建筑、器物都是古代的，没有现代物品，也没有法术特效；照片就像一幅写实的古风画面' }[preset] || '';
    var bs = '', last = '';
    try { var b = bbsApi(); if (b) { var sn = b.getSnapshot(); if (sn && sn.state) bs = [sn.state.time, sn.state.location].filter(Boolean).join('，'); } } catch (e) {}
    try { var c = ST(), lm = lastMesid(); for (var j = lm; j >= 0 && j > lm - 3; j--) { var m = c.chat[j]; if (m && !m.is_system && !m.is_user) { last = cleanText(m.mes).slice(-500); break; } } } catch (e) {}
    var chars = knownChars();
    var out = await callJSON([
      { role: 'system', content: '你是 NovelAI 生图提示词助手。把用户写在相机便签上的中文，转换成 NovelAI 用的英文 danbooru 风格 tag。只输出一个 JSON 对象，不要解释。' },
      { role: 'user', content:
        (style ? '【世界观】' + style + '\n' : '') +
        (bs ? '【剧情此刻】' + bs + '\n' : '') +
        (last ? '【最近剧情片段】\n' + last + '\n' : '') +
        (fo ? '【这张图】论坛网友「' + fo.author + '」在帖子「' + fo.title + '」里配的图，拍的人是这个网友，不是' + me + '。\n' : '') +
        (wx ? '【这张图】' + wx.name + '用手机拍了发给' + me + '的照片，拍照的人是' + wx.name + '：自拍的话' + wx.name + '本人出镜；' + me + '不在照片里，除非描述里明确说了。\n' : '') +
        '【已知人物】' + (fo ? '' : '（拍照的人是' + (wx ? wx.name : me) + '）') + '\n' + chars.map(function (x) { return '- ' + x.name + (x.me ? '（' + me + '本人）' : '') + '：' + (x.tag ? '外貌已记录' : '外貌没有记录'); }).join('\n') +
        (fo || wx ? '\n\n【画面描述】' : '\n\n【便签】') + note +
        '\n\n【要求】\n1. 判断画面里有哪些已知人物（只能从上面列表里选，最多 3 个；' + (fo || wx ? '描述里没明确提到的已知人物不要放；陌生路人、' + V().npc + '不在列表里，就把他们的人数、性别和外貌直接写进 prompt' : '便签说的是风景、食物、物品，就不要放人') + '）。\n' +
        '2. prompt 写画面：开头写人数 tag（如 1girl / 1boy / 1boy, 1girl / no humans），再写场景、构图、光线、氛围、镜头感（像手机拍的照片，按内容选 selfie、pov、from above、close-up、wide shot 等）。不要写人物外貌，外貌会自动补上；不要写画风、画师和质量词。\n' +
        '3. 每个出镜人物写一小串这一张里的动作、表情、姿势 tag（服装变化也写这里）。\n' +
        '4. 判断画幅：人像、自拍多用 portrait；风景、多人合照可以 landscape。\n' +
        '输出JSON：{"prompt":"英文 tag，逗号分隔","characters":[{"name":"人物名","action":"英文 tag"}],"orientation":"portrait 或 landscape","caption":"一句中文，说这张照片拍了什么"}' }
    ], imgApi());
    var p = { prompt: String((out && (out.prompt || out.tags || out.tag)) || '').trim(), characters: [], orientation: out && /landscape|横/.test(String(out.orientation || '')) ? 'landscape' : 'portrait', caption: String((out && out.caption) || '').trim().slice(0, 60) };
    if (!p.prompt) throw new Error('提示词 API 没写出 tag，再按一次试试');
    var names = chars.map(function (x) { return x.name; });
    (Array.isArray(out.characters) ? out.characters : []).forEach(function (x) {
      var n = String((x && (x.name || x['名字'])) || x || '').trim(); if (!n) return;
      var hit = names.filter(function (y) { return y === n; })[0] || names.filter(function (y) { return y.indexOf(n) >= 0 || n.indexOf(y) >= 0; })[0];
      if (hit && !p.characters.some(function (z) { return z.name === hit; })) p.characters.push({ name: hit, action: String((x && (x.action || x.tags || x.tag)) || '').trim() });
    });
    p.characters = p.characters.slice(0, 3);
    return p;
  }
  function camRequest(p, seed, size) {
    var st = bbiStatus(), chars = [], loose = [];
    p.characters.forEach(function (c) {
      var lk = lookFor(c.name), tag = [lk ? lk.tag : '', c.action].filter(Boolean).join(', ');
      if (!tag) return;
      if (st.chars) chars.push({ name: c.name, tag: tag, nl: lk ? lk.nl : '' }); else loose.push(tag);
    });
    var prompt = [p.prompt].concat(loose, [String(imgS().extra || '').trim()]).filter(Boolean).join(', ');
    var req = { prompt: prompt, size: size || p.orientation || imgS().size, save: false };
    if (chars.length) req.characters = chars;
    if (seed) req.seed = seed;
    return req;
  }
  var camAbort = null;
  var PHASE = { queued: '排队中…', generating: '显影中…', 'queued-remote': '排队中…', retrying: '被限流了，等一下再试…', saving: '快好了…' };
  async function camGenerate(p, seed) {
    var c = ui.cam, req = camRequest(p, seed, c.size);
    camAbort = new AbortController();
    var r = await bbi().generate(req, { signal: camAbort.signal, onProgress: function (x) { if (ui.cam === c) { c.phase = PHASE[x.phase] || '显影中…'; camPaint(); } } });
    return { dataUrl: r.dataUrl, format: r.format || 'png', seed: r.seed, prompt: req.prompt, chars: p.characters.map(function (x) { return x.name; }), size: req.size, note: c.note, caption: p.caption, t: Date.now() };
  }
  function camErr(e) {
    if (e && e.code === 'aborted') return;
    var m = e && e.message || String(e);
    if (e && e.code === 'rate_limited') m = '被 NAI 限流了，过一会儿再拍';
    toast('没拍成：' + m, true);
  }
  async function camShoot(mode, sure) {
    var c = ui.cam; if (!c || c.busy) return;
    var st = bbiStatus(); if (!st.ok) { toast(st.reason, true); return; }
    var note = String(c.note || '').trim();
    if (mode !== 'reroll' && !note) { toast('先在便签上写点想拍的', true); return; }
    if ((mode === 'new' || !c.p) && !imgApiReady()) { toast('先去「' + appName(appById('settings')) + ' → 副 API → 生图」选好提示词 API', true); return; }
    c.busy = true; c.tools = false; c.phase = '在想怎么拍…'; render(true);
    setBusy(1);
    try {
      if (mode === 'prompt') { c.p = await notePrompt(note); c.pNote = note; if (!c.sizeSet) c.size = c.p.orientation; toast('提示词重新写好了'); return; }
      if (mode !== 'reroll' && mode !== 'edited' && (!c.p || c.pNote !== note)) { c.p = await notePrompt(note); c.pNote = note; if (!c.sizeSet) c.size = c.p.orientation; }
      if (!c.p) throw new Error('还没有提示词');
      c.phase = '显影中…'; camPaint();
      var shot = await camGenerate(c.p, mode === 'reroll' || c.shots.length ? Math.floor(Math.random() * 4294967294) + 1 : 0);
      if (ui.cam !== c) return;
      c.shots.push(shot); c.cur = c.shots.length - 1; c.show = 'photo';
    } catch (e) { camErr(e); }
    finally { setBusy(-1); camAbort = null; if (ui.cam === c) { c.busy = false; c.phase = ''; } render(true); }
  }
  // 只刷新「显影中」那行字，不整页重画
  function camPaint() { var el = panel && panel.querySelector('.camphase'); if (el && ui.cam) el.textContent = ui.cam.phase || ''; }
  function b64of(dataUrl) { var i = String(dataUrl).indexOf(','); return i >= 0 ? dataUrl.slice(i + 1) : ''; }
  function safeFolder(n) { return String(n || '小手机').replace(/[\\/:*?"<>|\s]+/g, '_').slice(0, 40) || '小手机'; }
  async function uploadImg(dataUrl, format, prefix) {
    var res = await apiFetch('/api/images/upload', { image: b64of(dataUrl), format: format || 'png', ch_name: '小手机_' + safeFolder(cardName()), filename: (prefix || 'shot_') + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) });
    var txt = await res.text();
    if (!res.ok) throw new Error('存图失败 ' + res.status + '：' + txt.slice(0, 120));
    var path = ''; try { path = JSON.parse(txt).path || ''; } catch (e) {}
    if (!path) throw new Error('存图失败：酒馆没返回路径');
    return path;
  }
  async function albumSave(shot) {
    var path = await uploadImg(shot.dataUrl, shot.format, 'shot_');
    var it = { id: 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), path: path, note: shot.note || '', caption: shot.caption || '', prompt: shot.prompt || '', chars: shot.chars || [], seed: shot.seed || 0, size: shot.size || 'portrait', t: Date.now() };
    albumList().unshift(it); saveSettings();
    return it;
  }
  function pathInUse(path) {
    try {
      var d = data(), used = d.posts.some(function (p) { return (p.img && p.img.path === path) || (p.floors || []).some(function (f) { return f.img && f.img.path === path; }); });
      if (used) return true;
      var w = wxData(); return Object.keys(w.threads).some(function (k) { return (w.threads[k].msgs || []).some(function (m) { return m.path === path; }); });
    } catch (e) { return true; }
  }
  async function albumDelete(it) {
    var L = albumList(), k = L.indexOf(it); if (k >= 0) L.splice(k, 1); saveSettings();
    if (/^data:/.test(it.path) || it.from === 'forum' || pathInUse(it.path)) return false;
    var p = it.path; try { p = decodeURIComponent(p); } catch (e) {}
    try { await apiFetch('/api/images/delete', { path: p.replace(/^\/+/, '') }); } catch (e) { console.warn('[小手机] 删图文件失败', e); }
    return true;
  }
  function saveToDevice(src, name) {
    try {
      var a = PD.createElement('a'); a.href = src; a.download = name || ('小手机_' + Date.now() + '.png');
      PD.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 800);
      toast('开始保存了；没反应的话，点开大图长按保存');
    } catch (e) { toast('保存失败：' + e.message, true); }
  }
  function photoName(t) { var d = new Date(t || Date.now()), p = function (n) { return (n < 10 ? '0' : '') + n; }; return '小手机_' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '_' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) + '.png'; }
  function photoDate(t) { var d = new Date(t); return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + (cardCfg().preset === 'xianxia' || cardCfg().preset === 'ancient' ? shichen(d, true) : ((d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes())); }

  // ---------------------------------------------------------------- 相册界面
  function albumView(pick) {
    var L = albumList(), title = appName(appById('album'));
    var forPost = pick === '@forum', ct = pick && !forPost ? wxPeer(pick) : null;
    var grid = L.length ? h('div', { class: 'algrid' }, L.map(function (it) {
      return h('button', { class: 'alcell', onclick: function () { push({ v: 'photo', id: it.id, pick: pick || '' }); } }, h('img', { src: it.path, alt: it.caption || it.note || '', loading: 'lazy' }));
    })) : h('div', { class: 'alempty' }, h('div', { class: 'ico' }, icon('cam')), h('div', { text: '这里还空空的～\n在便签上写下想记录的，按一下快门就能拍' }), h('button', { class: 'btn solid', onclick: function () { camOpen(pick); } }, '去拍第一张'));
    return h('div', { class: 'view album' },
      h('div', { class: 'topbar' }, ui.stack.length ? backBtn() : homeBtn(), h('div', { class: 'c', text: ct ? '选一张发给' + wxDisp(ct) : forPost ? '选一张配图' : title }),
        h('div', { class: 'r' }, h('button', { class: 'ib', title: '相机', onclick: function () { camOpen(pick); } }, icon('cam')), xBtn())),
      h('div', { class: 'scroll' }, L.length ? h('div', { class: 'alhead', text: L.length + ' 张' + (ct ? ' · 点一张，看大图再发送' : forPost ? ' · 点一张，看大图再决定' : '') }) : null, grid),
      h('div', { class: 'almode' }, h('div', { class: 'campill' }, h('button', { class: 'on' }, '相册'), h('button', { onclick: function () { camOpen(pick); } }, '相机'))));
  }
  function photoView(id, pick) {
    var it = albumGet(id);
    if (!it) return simpleView(appName(appById('album')), h('div', { class: 'empty', text: '这张照片已经删掉了' }), false);
    var forPost = pick === '@forum', ct = pick && !forPost ? wxPeer(pick) : null, showP = !!ui.photoPrompt;
    return h('div', { class: 'view photo' },
      h('div', { class: 'topbar dark' }, backBtn(), h('div', { class: 'c', text: photoDate(it.t) }), xBtn()),
      h('div', { class: 'phbody' }, h('img', { src: it.path, alt: it.caption || '' })),
      h('div', { class: 'phinfo' },
        it.caption || it.note ? h('div', { class: 'phcap', text: it.caption || it.note }) : null,
        it.note && it.caption ? h('div', { class: 'phnote', text: '便签：' + it.note }) : null,
        showP ? h('div', { class: 'phprompt', text: it.prompt || '（没有记录提示词）' }) : null),
      h('div', { class: 'phbar' },
        h('button', { title: '保存到手机', onclick: function () { saveToDevice(it.path, photoName(it.t)); } }, icon('down'), h('span', { text: '保存' })),
        h('button', { class: showP ? 'on' : '', title: '提示词', onclick: function () { ui.photoPrompt = !showP; render(true); } }, icon('list'), h('span', { text: '提示词' })),
        ct ? h('button', { class: 'send', onclick: function () { wxSendImg(pick, it); } }, icon('plane'), h('span', { text: '发给' + wxDisp(ct) })) : null,
        forPost ? h('button', { class: 'send', onclick: function () {
          ui.newImg = { path: it.path, desc: it.caption || it.note || '', prompt: it.prompt || '' };
          ui.stack = ui.stack.filter(function (x) { return x.v !== 'album' && x.v !== 'photo' && x.v !== 'camera'; }); render(true);
        } }, icon('check'), h('span', { text: '用这张配图' })) : null,
        h('button', { class: 'del', title: '删除', onclick: function (e) {
          var b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = '1'; b.querySelector('span').textContent = '再点删除'; return; }
          albumDelete(it).then(function (gone) { toast(gone === false ? '从' + appName(appById('album')) + '里拿掉了（论坛或微信里还用着这张，图片文件先留着）' : '删掉了'); });
          pop();
        } }, icon('trash'), h('span', { text: '删除' }))));
  }
  function camOpen(pick, sendTo) {
    if (!ui.cam) ui.cam = { note: '', p: null, pNote: '', shots: [], cur: -1, busy: false, phase: '', tools: false, drawer: null, show: 'note', size: imgS().size, sizeSet: false, pick: pick || '' };
    ui.cam.sendTo = sendTo || '';
    push({ v: 'camera' });
  }
  function camLeave(go) {
    var c = ui.cam;
    function out() { if (camAbort) { try { camAbort.abort(); } catch (e) {} } ui.cam = null; go(); }
    if (c && c.shots.length) {
      actionSheet('还有 ' + c.shots.length + ' 张没打勾保存，退出就没了', [{ text: '不要了，退出', red: true, fn: out }]);
      return;
    }
    out();
  }
  function cameraView() {
    var c = ui.cam;
    if (!c) { setTimeout(pop, 0); return simpleView('相机', h('div', { class: 'empty', text: '' }), false); }
    var shot = c.cur >= 0 ? c.shots[c.cur] : null, showPhoto = shot && c.show === 'photo';
    var st = bbiStatus(), L = albumList();
    var ta = h('textarea', { class: 'camnote', placeholder: '写下你想记录的内容……', maxlength: '300', oninput: function () { c.note = ta.value; } });
    ta.value = c.note || '';
    var vf = h('div', { class: 'camvf ' + (c.size === 'landscape' ? 'land' : 'port') + (showPhoto ? ' has-photo' : '') },
      showPhoto ? h('img', { class: 'camimg', src: shot.dataUrl, alt: '', onclick: function () { c.show = 'note'; render(true); } })
        : h('div', { class: 'campaper' }, h('span', { class: 'tape' }),
            h('div', { class: 'cap', text: 'record the moment' }), ta, h('div', { class: 'star' })),
      c.busy ? h('div', { class: 'camdev' }, h('div', { class: 'spin' }), h('div', { class: 'camphase', text: c.phase || '显影中…' })) : null,
      !st.ok && !c.busy ? h('div', { class: 'camwarn', text: st.reason }) : null);
    var star = vf.querySelector('.star'); if (star) star.innerHTML = '<svg viewBox="0 0 40 40"><path d="M20 2C21 14 26 19 38 20C26 21 21 26 20 38C19 26 14 21 2 20C14 19 19 14 20 2Z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
    var tools = c.tools ? [
      h('button', { title: '提示词', onclick: function () { c.drawer = c.drawer === 'prompt' ? null : 'prompt'; render(true); } }, icon('list')),
      h('button', { title: '保存到手机', onclick: function () { if (!shot) { toast('还没拍呢', true); return; } saveToDevice(shot.dataUrl, photoName(shot.t)); } }, icon('down')),
      h('button', { title: '这次拍过的', onclick: function () { c.drawer = c.drawer === 'hist' ? null : 'hist'; render(true); } }, icon('layers'))
    ] : [];
    var top = h('div', { class: 'camtop' },
      shot && !c.busy ? h('button', { class: 'camok', title: '就要这张', onclick: function () {
        var keep = c.shots[c.cur]; if (!keep || c.saving) return;
        c.saving = true; toast(c.sendTo ? '正在发送…' : '正在存进' + appName(appById('album')) + '…');
        albumSave(keep).then(function (it) {
          var to = c.sendTo; ui.cam = null;
          if (to && wxPeer(to)) { wxSendImg(to, it); toast('发出去了，也存进' + appName(appById('album')) + '了'); }
          else { toast('存好了'); pop(); }
        }).catch(function (e) { c.saving = false; toast(e.message, true); });
      } }, icon('check')) : h('button', { class: 'camback', title: '返回', onclick: function () { camLeave(pop); } }, icon('back')),
      h('div', { class: 'campillr' + (c.tools ? ' open' : '') }, tools,
        h('button', { title: '生图设置', onclick: function () { push({ v: 'settings', sec: 'img', scope: 'phone' }); } }, icon('gear')),
        h('button', { title: '更多', onclick: function () { c.tools = !c.tools; render(true); } }, icon('more'))));
    var chips = h('div', { class: 'camchips' },
      [['portrait', '竖'], ['landscape', '横']].map(function (z) { return h('button', { class: c.size === z[0] ? 'on' : '', onclick: function () { c.size = z[0]; c.sizeSet = true; render(true); } }, z[1]); }),
      shot ? h('button', { class: 'sw' + (showPhoto ? '' : ' on'), onclick: function () { c.show = showPhoto ? 'note' : 'photo'; render(true); } }, showPhoto ? '✎ 便签' : '▣ 照片') : null);
    var last = shot ? shot.dataUrl : (L[0] ? L[0].path : '');
    var bar = h('div', { class: 'cambar' },
      h('button', { class: 'camthumb', title: appName(appById('album')), onclick: function () { camLeave(pop); } }, last ? h('img', { src: last, alt: '' }) : null),
      h('button', { class: 'shutter' + (c.busy ? ' busy' : ''), title: '拍', disabled: c.busy ? true : null, onclick: function () { camShoot('new'); } }, h('i')),
      h('button', { class: 'camroll', title: '重roll（同样的提示词再拍一张）', disabled: !c.p || c.busy ? true : null, onclick: function () { camShoot('reroll'); } }, icon('refresh')));
    var mode = h('div', { class: 'cammode' }, h('div', { class: 'campill' }, h('button', { onclick: function () { camLeave(pop); } }, '相册'), h('button', { class: 'on' }, '相机')));
    var drawer = null;
    if (c.drawer === 'prompt') {
      var pt = h('textarea', { rows: '5', placeholder: '还没有提示词：在便签上写好，按快门就会生成' }); pt.value = c.p ? c.p.prompt : '';
      pt.addEventListener('input', function () { if (c.p) c.p.prompt = pt.value; });
      drawer = h('div', { class: 'camdrawer' }, h('div', { class: 'dh' }, h('b', { text: '本轮提示词' }), h('button', { class: 'ib', onclick: function () { c.drawer = null; render(true); } }, icon('close'))),
        c.p && c.p.caption ? h('div', { class: 'dcap', text: c.p.caption }) : null,
        pt,
        c.p && c.p.characters.length ? h('div', { class: 'dchars' }, c.p.characters.map(function (x) {
          var lk = lookFor(x.name);
          return h('div', { class: 'dchar' }, h('b', { text: x.name }), h('span', { text: (lk ? (lk.from === 'bbi' ? '外貌来自柏宝绘' : '外貌来自好友资料') : '没有外貌记录') + (x.action ? ' · ' + x.action : '') }));
        })) : null,
        h('div', { class: 'btnrow' },
          h('button', { class: 'btn', disabled: c.busy ? true : null, onclick: function () { if (!String(c.note || '').trim()) { toast('便签是空的', true); return; } camShoot('prompt'); } }, '重新生成提示词'),
          h('button', { class: 'btn solid', disabled: c.busy || !c.p ? true : null, onclick: function () { c.drawer = null; camShoot('edited'); } }, '按这串 tag 拍')),
        h('div', { class: 'hint', text: '外貌、画师串、负面提示词会在出图时自动加上，这里只放画面内容。' }));
    } else if (c.drawer === 'hist') {
      drawer = h('div', { class: 'camdrawer' }, h('div', { class: 'dh' }, h('b', { text: '这次拍过的 · ' + c.shots.length + ' 张' }), h('button', { class: 'ib', onclick: function () { c.drawer = null; render(true); } }, icon('close'))),
        c.shots.length ? h('div', { class: 'dhist' }, c.shots.map(function (x, i) {
          return h('button', { class: i === c.cur ? 'on' : '', onclick: function () { c.cur = i; c.show = 'photo'; c.drawer = null; render(true); } }, h('img', { src: x.dataUrl, alt: '' }), h('span', { text: String(i + 1) }));
        })) : h('div', { class: 'hint', text: '这次还没拍过' }),
        h('div', { class: 'hint', text: '点左上角 ✓ 只会保存正在看的那一张，其它的会丢掉。' }));
    }
    var v = h('div', { class: 'view cam' }, top, h('div', { class: 'camstage' }, vf), chips, bar, mode, drawer);
    // 打字时键盘把面板压扁：收起下面的按钮，便签铺满，字就不会被挤成竖排
    ta.addEventListener('focus', function () { v.classList.add('typing'); });
    ta.addEventListener('blur', function () { setTimeout(function () { if (PD.activeElement !== ta && (!root || root.activeElement !== ta)) v.classList.remove('typing'); }, 120); });
    return v;
  }
  // 微信里发图
  function wxSendImg(id, it) {
    var t = wxThread(id), desc = it.caption || it.note || '一张照片';
    t.msgs.push({ id: wxId(), from: 'me', t: Date.now(), type: 'image', aid: it.id, path: it.path, name: desc, text: '[图片：' + desc + ']' });
    t.draft = ''; saveData(); wxInject();
    ui.stack = ui.stack.filter(function (x) { return x.v !== 'album' && x.v !== 'photo' && x.v !== 'camera'; });
    ui.wxPanel = null; render(true);
    if (wxS().auto && apiReady()) wxQueue(id);
  }

  // ================================================================ 论坛配图
  function fImgOn() { return settings().fImg !== false && bbiStatus().ok; }
  function fImgMax() { var n = parseInt(settings().fImgMax, 10); return isNaN(n) ? 2 : Math.max(0, Math.min(6, n)); }
  function fImgHint(cm) {
    if (!fImgOn() || !fImgMax()) return '';
    return '- 配图（可选）：只在内容真的需要图的时候才配，比如偷拍到好看的路人或' + V().npc + '、风景好看的打卡点、晒穿搭、晒吃的、晒刚到手的东西、现场照片……就在那个' + (cm ? '评论' : '帖子或评论') + '里加 "image":"一句中文画面描述"（拍的是什么、人物的外貌和穿着、场景）。大多数' + (cm ? '评论' : '帖子和评论') + '不配图，这一批最多' + fImgMax() + '张，没有合适的就一张都不配。\n';
  }
  function fImgCap(posts) {
    var left = fImgOn() ? fImgMax() : 0;
    posts.forEach(function (p) {
      [p].concat(p.floors || []).forEach(function (x) { if (x.img && x.img.st === 'wait') { if (left > 0) left--; else x.img = null; } });
    });
  }
  function fImgNext() {
    var d = data(), now = Date.now(), out = null;
    d.posts.some(function (p) {
      return [{ o: p, author: p.author }].concat((p.floors || []).map(function (f) { return { o: f, author: f.author }; })).some(function (c) {
        var im = c.o.img;
        if (im && (im.st === 'wait' || (im.st === 'run' && now - (im.t0 || 0) > 180000))) { out = { img: im, author: c.author, title: p.title }; return true; }
        return false;
      });
    });
    return out;
  }
  var fImgBusy = false;
  async function fImgKick() {
    if (fImgBusy || !chatId()) return;
    fImgBusy = true;
    try {
      for (var guard = 0; guard < 30; guard++) {
        var cid = chatId(), job = fImgNext(); if (!job) break;
        var bs = bbiStatus();
        if (!bs.ok) { job.img.st = 'fail'; job.img.err = bs.reason; saveData(); refresh(); continue; }
        if (!imgApiReady()) { job.img.st = 'fail'; job.img.err = '还没设置生图的提示词 API'; saveData(); refresh(); continue; }
        job.img.st = 'run'; job.img.t0 = Date.now(); saveData(); refresh();
        try {
          var pr = await notePrompt(job.img.desc, { forum: { author: job.author, title: job.title } });
          var req = camRequest(pr, 0, pr.orientation);
          var r = await bbi().generate(req, {});
          if (chatId() !== cid) break;
          job.img.path = await uploadImg(r.dataUrl, r.format, 'forum_');
          job.img.prompt = req.prompt; job.img.st = 'done'; delete job.img.err;
        } catch (e) {
          if (chatId() !== cid) break;
          job.img.st = 'fail'; job.img.err = (e && e.code === 'rate_limited') ? '被 NAI 限流了' : ((e && e.message) || String(e)).slice(0, 80);
        }
        saveData(); refresh();
      }
    } finally { fImgBusy = false; }
  }
  function fImgBox(img, cls) {
    if (!img) return null;
    if (img.st === 'done' && img.path) return h('div', { class: 'fimg ' + (cls || ''), onclick: function (e) { e.stopPropagation(); openPic({ src: img.path, cap: img.desc, prompt: img.prompt }); } }, h('img', { src: img.path, alt: img.desc || '', loading: 'lazy' }));
    if (img.st === 'fail') return h('div', { class: 'fimg ph fail ' + (cls || ''), onclick: function (e) { e.stopPropagation(); img.st = 'wait'; delete img.err; saveData(); render(true); fImgKick(); } },
      h('b', { text: '配图没出来 · 点一下重试' }), img.err ? h('small', { text: img.err }) : null);
    return h('div', { class: 'fimg ph ' + (cls || '') }, h('i', { class: 'spin' }), h('b', { text: img.st === 'run' ? '配图显影中…' : '配图排队中…' }), img.desc ? h('small', { text: img.desc }) : null);
  }
  function openPic(o) { ui.pic = o; push({ v: 'pic', id: 'p' + Date.now().toString(36) }); }
  function picView() {
    var o = ui.pic || {}, showP = !!ui.photoPrompt;
    return h('div', { class: 'view photo' },
      h('div', { class: 'topbar dark' }, backBtn(), h('div', { class: 'c', text: '图片' }), xBtn()),
      h('div', { class: 'phbody' }, h('img', { src: o.src, alt: o.cap || '' })),
      h('div', { class: 'phinfo' }, o.cap ? h('div', { class: 'phcap', text: o.cap }) : null, showP ? h('div', { class: 'phprompt', text: o.prompt || '（没有记录提示词）' }) : null),
      h('div', { class: 'phbar' },
        h('button', { onclick: function () { saveToDevice(o.src, photoName()); } }, icon('down'), h('span', { text: '保存' })),
        h('button', { onclick: function (e) {
          if (albumList().some(function (x) { return x.path === o.src; })) { toast('已经在' + appName(appById('album')) + '里了'); return; }
          albumList().unshift({ id: 'a' + Date.now().toString(36), path: o.src, note: '', caption: o.cap || '', prompt: o.prompt || '', chars: [], seed: 0, size: 'portrait', t: Date.now(), from: 'forum' });
          saveSettings(); toast('存进' + appName(appById('album')) + '了');
        } }, icon('img'), h('span', { text: '存进' + appName(appById('album')) })),
        h('button', { class: showP ? 'on' : '', onclick: function () { ui.photoPrompt = !showP; render(true); } }, icon('list'), h('span', { text: '提示词' }))));
  }

  // ================================================================ 微信发图：手机相册 / 默认相册 / 拍照
  function wxPhotoMenu(id) {
    var ct = wxPeer(id), alb = appName(appById('album'));
    var file = h('input', { type: 'file', accept: 'image/*', style: 'display:none', onchange: function () {
      var f = file.files && file.files[0]; file.value = ''; file.remove(); if (!f) return;
      toast('正在读图……');
      readPhoto(f, function (url) {
        if (!url) { toast('这张图读不了，换一张试试', true); return; }
        ui.imgSend = { id: id, dataUrl: url, cap: '' }; ui.wxPanel = null; push({ v: 'imgSend' });
      });
    } });
    PD.body.appendChild(file);
    actionSheet('发图给' + (ct ? wxDisp(ct) : 'TA'), [
      { text: '手机相册', fn: function () { file.click(); } },
      { text: '默认' + alb, fn: function () { file.remove(); ui.wxPanel = null; push({ v: 'album', pick: id }); } },
      { text: '拍照', fn: function () { file.remove(); ui.wxPanel = null; camOpen(null, id); } }
    ]);
  }
  // 手机里的真照片：长边压到 1280，jpg 0.85，免得把酒馆存图撑爆
  function readPhoto(f, cb) {
    var rd = new FileReader();
    rd.onload = function () {
      var img = new Image();
      img.onload = function () {
        var M = 1280, sc = Math.min(1, M / Math.max(img.width, img.height)), w = Math.max(1, Math.round(img.width * sc)), hh = Math.max(1, Math.round(img.height * sc));
        var cv = PD.createElement('canvas'); cv.width = w; cv.height = hh; var cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, hh); cx.drawImage(img, 0, 0, w, hh);
        cb(cv.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = function () { cb(''); };
      img.src = rd.result;
    };
    rd.onerror = function () { cb(''); };
    rd.readAsDataURL(f);
  }
  function imgSendView() {
    var o = ui.imgSend, ct = o && wxPeer(o.id);
    if (!o || !ct) { setTimeout(pop, 0); return simpleView('发图', h('div', { class: 'empty', text: '' }), false); }
    var cap = h('input', { type: 'text', maxlength: '60', placeholder: '这张图拍的是什么？（TA 看不到图，只看得到这句）', oninput: function () { o.cap = cap.value; } });
    cap.value = o.cap || '';
    var sendB = h('button', { class: 'send', onclick: function () {
      if (o.sending) return;
      var desc = String(cap.value || '').trim() || '一张照片';
      o.sending = true; sendB.querySelector('span').textContent = '发送中…';
      uploadImg(o.dataUrl, 'jpg', 'wx_').then(function (path) {
        ui.imgSend = null;
        ui.stack = ui.stack.filter(function (x) { return x.v !== 'imgSend'; });
        wxSendImg(o.id, { id: '', path: path, caption: desc, note: '' });
      }).catch(function (e) { o.sending = false; sendB.querySelector('span').textContent = '发给' + wxDisp(ct); toast(e.message, true); });
    } }, icon('plane'), h('span', { text: '发给' + wxDisp(ct) }));
    return h('div', { class: 'view photo' },
      h('div', { class: 'topbar dark' }, h('button', { class: 'ib', onclick: function () { ui.imgSend = null; pop(); } }, icon('back')), h('div', { class: 'c', text: '发图' }), xBtn()),
      h('div', { class: 'phbody' }, h('img', { src: o.dataUrl, alt: '' })),
      h('div', { class: 'phinfo' }, h('div', { class: 'capin' }, cap)),
      h('div', { class: 'phbar' }, sendB));
  }

    // ================================================================ 钱包 / 红包 / 转账 / 位置
  // 钱包跟着聊天存（剧情里的钱），在 wxData().wallet
  function moneyUnit() { var p = cardCfg().preset; return p === 'xianxia' ? '灵石' : p === 'ancient' ? '文' : '元'; }
  // 给 AI 看的单位说明（古代：一律按「文」记，一两银子 = 一千文）
  function moneyNote() { return cardCfg().preset === 'ancient' ? '文（一两银子=一千文，一律换算成文来写数字）' : moneyUnit(); }
  function fmtMoney(n) {
    n = Math.round((+n || 0) * 100) / 100;
    var p = cardCfg().preset;
    if (p === 'xianxia') return (n % 1 ? n.toFixed(2) : String(n)) + ' 灵石';
    if (p === 'ancient') {
      var a = Math.round(Math.abs(n)), liang = Math.floor(a / 1000), wen = a % 1000;
      return (n < 0 ? '-' : '') + (liang ? liang + '两' : '') + (wen || !liang ? wen + '文' : '');
    }
    return '¥' + n.toFixed(2);
  }
  function isOldWorld() { var p = cardCfg().preset; return p === 'xianxia' || p === 'ancient'; }
  function hasWallet() { var d = wxData(); return !!(d.wallet && typeof d.wallet === 'object'); }
  function wallet() {
    var d = wxData();
    if (!d.wallet || typeof d.wallet !== 'object') {
      // 新钱包：能用副 API 就让 AI 按人设估一个初始资金，否则先给个默认数
      var ai = memApiReady();
      d.wallet = { bal: ai ? 0 : ({ xianxia: 500, ancient: 5000 }[cardCfg().preset] || 2000), bills: [], fresh: ai };
      if (ai) setTimeout(function () { walletEstimate(false); }, 30);
    }
    if (!Array.isArray(d.wallet.bills)) d.wallet.bills = [];
    if (!d.wallet._yz) { d.wallet.bills.forEach(function (b) { if (b.title === '初始资金（AI 估算）') b.title = '初始资金（验资）'; else if (b.title === '按 AI 估算调整') b.title = '按验资结果调整'; }); d.wallet._yz = 1; }
    d.wallet.bal = Math.round((+d.wallet.bal || 0) * 100) / 100;
    return d.wallet;
  }
  function billAdd(amt, title, kind, extra) {
    var w = wallet(); w.bal = Math.round((w.bal + amt) * 100) / 100;
    var b = { id: 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), amt: Math.round(amt * 100) / 100, title: title, kind: kind || '', t: Date.now() };
    var stt = storyTime(); if (stt) b.st = String(stt).slice(0, 40);
    if (extra) Object.keys(extra).forEach(function (k) { if (extra[k] != null && extra[k] !== '') b[k] = extra[k]; });
    w.bills.unshift(b);
    if (w.bills.length > 500) w.bills.length = 500;
    return b;
  }
  function billDrop(b) {
    var w = wallet(), k = w.bills.indexOf(b); if (k < 0) return;
    w.bal = Math.round((w.bal - b.amt) * 100) / 100; w.bills.splice(k, 1);
  }
  function payWord(kind) { var p = cardCfg().preset; return kind === 'hongbao' ? ({ xianxia: '灵石红包', ancient: '红封' }[p] || '红包') : kind === 'transfer' ? ({ xianxia: '灵石转赠', ancient: '银票' }[p] || '转账') : ({ xianxia: '方位', ancient: '所在' }[p] || '位置'); }
  function sysMsg(id, text, undo) {
    var t = wxThread(id), m = { id: wxId(), from: 'sys', type: 'sys', text: text, t: Date.now() };
    if (undo) m.undo = undo;
    t.msgs.push(m);
  }
  // 重roll 时把 AI 那一轮的收/退撤销掉
  function payUndo(id, m) {
    if (!m || !m.undo) return;
    var th = wxThread(id), x = th.msgs.filter(function (y) { return y.id === m.undo.mid; })[0];
    if (x) x.st = 'new';
    if (m.undo.bill) { var w = wallet(), k = -1; w.bills.forEach(function (b, i) { if (b.id === m.undo.bill) k = i; }); if (k >= 0) { w.bal = Math.round((w.bal - w.bills[k].amt) * 100) / 100; w.bills.splice(k, 1); } }
  }
  // 发给 AI 看的文字
  function payTxt(m) {
    var me = m.from === 'me';
    if (m.type === 'hongbao') return '[红包 ' + fmtMoney(m.amt) + (m.note ? '「' + m.note + '」' : '') + ({ new: me ? '（对方还没领）' : '（还没领）', open: '（已领取）', back: '（已退回）' }[m.st] || '') + ']';
    if (m.type === 'transfer') return '[转账 ' + fmtMoney(m.amt) + (m.note ? '「' + m.note + '」' : '') + ({ new: me ? '（对方还没收）' : '（还没收）', got: '（已收款）', back: '（已退回）' }[m.st] || '') + ']';
    if (m.type === 'loc') return '[位置：' + m.place + (m.addr ? '（' + m.addr + '）' : '') + ']';
    if (m.type === 'sys') return '（' + m.text + '）';
    return null;
  }
  function payPrompt(ct) {
    var u = moneyNote(), me = wxMeReal();
    return '- 可以发特殊消息（单独一条消息只写这一项）：[红包：金额：祝福语]、[转账：金额：备注]、[位置：地点名]，金额是数字，单位是' + u + '。只在剧情和关系合适的时候偶尔用（比如哄人、请客、还钱、约见面告诉对方在哪），不要每轮都发，金额要符合' + ct.name + '的身份和财力。\n' +
      '- ' + me + '发来的红包或转账如果还没处理，可以单独一条只写 [收下] 或 [退回]（按人设决定收不收），再接着正常说话。';
  }
  // 把一条 AI 回复里的特殊标记拆出来（表情包也在这里一起认）
  function wxSplitAll(text, ct) {
    var L = stkFor(ct), out = [], last = 0, m;
    var re = /\[(表情包?|sticker|红包|红封|灵石红包|转账|银票|灵石转赠|位置|所在|方位|照片|图片|自拍|收下|收款|领取|退回|退还)(?:\s*[：:]\s*([^\]\n]{0,80}))?\]\s*(?:[（(]([^）)\n]{0,80})[）)])?/g;
    while ((m = re.exec(text))) {
      var before = text.slice(last, m.index).trim(); if (before) out.push({ type: 'text', text: before });
      var kind = ({ 红封: '红包', 灵石红包: '红包', 银票: '转账', 灵石转赠: '转账', 所在: '位置', 方位: '位置' })[m[1]] || m[1], arg = String(m[2] || '').trim();
      if (/^(表情包?|sticker)$/.test(kind)) {
        var hit = L.filter(function (x) { return x.name === arg; })[0] || L.filter(function (x) { return arg && (x.name.indexOf(arg) >= 0 || arg.indexOf(x.name) >= 0); })[0];
        if (hit) out.push(stkMsg(hit));
      } else if (kind === '红包' || kind === '转账') {
        var f = arg.split(/\s*[：:]\s*/), amt = parseFloat(String(f[0] || '').replace(/[^\d.]/g, ''));
        if (amt > 0) { amt = Math.min(99999, Math.round(amt * 100) / 100); var note = f.slice(1).join('：').trim().slice(0, 30); out.push({ type: kind === '红包' ? 'hongbao' : 'transfer', amt: amt, note: note, st: 'new' }); }
      } else if (kind === '照片' || kind === '图片' || kind === '自拍') {
        if (arg || kind === '自拍') out.push({ type: 'photo', desc: (kind === '自拍' && arg.indexOf('自拍') < 0 ? '自拍：' : '') + (arg || '一张自拍') });
      } else if (kind === '位置') {
        if (arg) { var lp = arg.split(/\s*[：:]\s*/); out.push({ type: 'loc', place: lp[0].slice(0, 30), addr: String(lp.slice(1).join('：') || m[3] || '').trim().slice(0, 40) }); }
      } else out.push({ type: 'act', act: /退/.test(kind) ? 'back' : 'take' });
      last = re.lastIndex;
    }
    var rest = text.slice(last).trim(); if (rest) out.push({ type: 'text', text: rest });
    return out;
  }
  // 删消息 / 重roll 时把钱的事一起撤回（要在真正删掉之前调用）
  function payDrop(id, list) {
    list.slice().reverse().forEach(function (m) {
      if (m.type === 'sys' && m.undo) payUndo(id, m);
      else if (m.from === 'me' && (m.type === 'hongbao' || m.type === 'transfer') && m.st !== 'back') { billAdd(m.amt, '撤回的' + payWord(m.type), 'back'); m.st = 'back'; }
    });
  }
  // TA 处理你最近一个没处理的红包 / 转账
  function payAct(id, ct, act) {
    var th = wxThread(id), m = null;
    for (var i = th.msgs.length - 1; i >= 0; i--) { var x = th.msgs[i]; if (x.from === 'me' && (x.type === 'hongbao' || x.type === 'transfer') && x.st === 'new') { m = x; break; } }
    if (!m) return;
    var who = wxDisp(ct), w = payWord(m.type);
    if (act === 'take') { m.st = m.type === 'hongbao' ? 'open' : 'got'; sysMsg(id, who + (m.type === 'hongbao' ? ' 领取了你的' + w : ' 已收下你的' + w), { mid: m.id }); }
    else { m.st = 'back'; billAdd(m.amt, who + ' 退回的' + w, 'back'); sysMsg(id, who + ' 退回了你的' + w + '，' + fmtMoney(m.amt) + ' 已回到' + appName(appById('wallet')), { mid: m.id, bill: wallet().bills[0].id }); }
  }
  // 往聊天里塞一段 AI 回复
  function wxPushPart(id, ct, pt) {
    var t2 = wxThread(id), base = { id: wxId(), from: 'them', t: Date.now() };
    if (pt.type === 'act') { payAct(id, ct, pt.act); return; }
    if (pt.type === 'sticker') t2.msgs.push(Object.assign(base, pt));
    else if (pt.type === 'hongbao' || pt.type === 'transfer') t2.msgs.push(Object.assign(base, pt, { text: payTxt(Object.assign({ from: 'them' }, pt)) }));
    else if (pt.type === 'photo') t2.msgs.push(Object.assign(base, wxPhotoMsg(pt.desc)));
    else if (pt.type === 'loc') t2.msgs.push(Object.assign(base, pt, { text: payTxt(Object.assign({ from: 'them' }, pt)) }));
    else t2.msgs.push(Object.assign(base, { type: 'text', text: pt.text }));
    if (curWxChat() !== id) t2.unread = (t2.unread || 0) + 1;
  }
  function payPreview(m) { return m.type === 'hongbao' ? '[' + payWord('hongbao') + '] ' + (m.note || '') : m.type === 'transfer' ? '[' + payWord('transfer') + '] ' + fmtMoney(m.amt) : m.type === 'loc' ? '[位置] ' + m.place : m.type === 'sys' ? m.text : null; }

  // ---------------------------------------------------------------- 聊天里的卡片
  function payBubble(m, id, ct, mine, pick) {
    if (m.type === 'hongbao') {
      var done = m.st !== 'new';
      var lab = done ? (m.st === 'back' ? '已退回' : mine ? '已被领取' : '已领取') : (mine ? '' : '点开领取');
      return h('div', { class: 'paycard hb' + (done ? ' done' : ''), onclick: function (e) { if (!mine && m.st === 'new') { e.stopPropagation(); hbOpen(id, ct, m); } else pick(e); } },
        h('div', { class: 'pc-top' }, h('span', { class: 'pc-ic' }, icon('hongbao')), h('div', { class: 'pc-t' }, h('b', { text: m.note || '恭喜发财，大吉大利' }), lab ? h('span', { text: lab }) : null)),
        h('div', { class: 'pc-ft', text: payWord('hongbao') }));
    }
    if (m.type === 'transfer') {
      var dn = m.st !== 'new';
      var lb = dn ? (m.st === 'back' ? '已退回' : '已收款') : (mine ? '待对方收款' : '点一下收款');
      return h('div', { class: 'paycard tf' + (dn ? ' done' : ''), onclick: function (e) { if (!mine && m.st === 'new') { e.stopPropagation(); tfOpen(id, ct, m); } else pick(e); } },
        h('div', { class: 'pc-top' }, h('span', { class: 'pc-ic' }, icon('swap')), h('div', { class: 'pc-t' }, h('b', { text: fmtMoney(m.amt) }), h('span', { text: m.note || lb }))),
        h('div', { class: 'pc-ft', text: payWord('transfer') + (m.note ? ' · ' + lb : '') }));
    }
    if (m.type === 'loc') {
      return h('div', { class: 'loccard', onclick: pick },
        h('div', { class: 'lc-t' }, h('b', { text: m.place }), m.addr ? h('span', { text: m.addr }) : null),
        h('div', { class: 'lc-map' }, h('span', { class: 'pin' }, icon('pin'))));
    }
    return null;
  }
  function hbOpen(id, ct, m) {
    var view = panel.querySelector('.view'); if (!view) return;
    var mask = h('div', { class: 'hbmask', onclick: function (e) { if (e.target === mask) mask.remove(); } });
    var card = h('div', { class: 'hbcard' },
      h('div', { class: 'hb-who' }, wxAvatar(wxDisp(ct), ct.avatar, 44), h('div', { text: wxDisp(ct) + ' 的' + payWord('hongbao') })),
      h('div', { class: 'hb-note', text: m.note || '恭喜发财，大吉大利' }));
    var btn = h('button', { class: 'hb-open', onclick: function () {
      if (m.st !== 'new') return;
      btn.classList.add('spin');
      setTimeout(function () {
        m.st = 'open'; billAdd(m.amt, '收到 ' + wxDisp(ct) + ' 的' + payWord('hongbao'), 'hb');
        sysMsg(id, '你领取了 ' + wxDisp(ct) + ' 的' + payWord('hongbao'), { mid: m.id, bill: wallet().bills[0].id });
        saveData(); wxInject();
        card.innerHTML = '';
        card.appendChild(h('div', { class: 'hb-who' }, wxAvatar(wxDisp(ct), ct.avatar, 44), h('div', { text: wxDisp(ct) + ' 的' + payWord('hongbao') })));
        card.appendChild(h('div', { class: 'hb-amt', text: fmtMoney(m.amt) }));
        card.appendChild(h('div', { class: 'hb-tip', text: '已存入' + appName(appById('wallet')) }));
        card.appendChild(h('button', { class: 'hb-close', onclick: function () { mask.remove(); render(true); } }, '好的'));
      }, 650);
    } }, isOldWorld() ? (cardCfg().preset === 'ancient' ? '拆' : '收') : '開');
    card.appendChild(btn);
    mask.appendChild(card); view.appendChild(mask);
  }
  function tfOpen(id, ct, m) {
    actionSheet(wxDisp(ct) + ' 转给你 ' + fmtMoney(m.amt) + (m.note ? '「' + m.note + '」' : ''), [
      { text: '收款', fn: function () { m.st = 'got'; billAdd(m.amt, '收到 ' + wxDisp(ct) + ' 的' + payWord('transfer'), 'tf'); sysMsg(id, '你已收下 ' + wxDisp(ct) + ' 的' + payWord('transfer'), { mid: m.id, bill: wallet().bills[0].id }); saveData(); wxInject(); render(true); } },
      { text: '退还', red: true, fn: function () { m.st = 'back'; sysMsg(id, '你退还了 ' + wxDisp(ct) + ' 的' + payWord('transfer'), { mid: m.id }); saveData(); wxInject(); render(true); } }
    ]);
  }

  // ---------------------------------------------------------------- 发红包 / 转账 / 位置
  function wxPayMenu(id) {
    actionSheet(null, [
      { text: '发' + payWord('hongbao'), fn: function () { ui.wxPanel = null; push({ v: 'wxPay', id: id, kind: 'hongbao' }); } },
      { text: payWord('transfer'), fn: function () { ui.wxPanel = null; push({ v: 'wxPay', id: id, kind: 'transfer' }); } }
    ]);
  }
  function wxPayView(id, kind) {
    var ct = wxContact(id), w = wallet(), hb = kind === 'hongbao', xian = cardCfg().preset === 'xianxia' || cardCfg().preset === 'ancient';
    if (!ct) return simpleView('转账', h('div', { class: 'empty', text: '这个好友不见了' }), false);
    var amt = h('input', { type: 'number', inputmode: 'decimal', min: '0', step: xian ? '1' : '0.01', placeholder: '0' + (xian ? '' : '.00') });
    var note = h('input', { type: 'text', maxlength: '30', placeholder: hb ? '恭喜发财，大吉大利' : '添加转账说明（可选）' });
    var big = h('div', { class: 'payamt', text: fmtMoney(0) });
    amt.addEventListener('input', function () { big.textContent = fmtMoney(parseFloat(amt.value) || 0); });
    var go = h('button', { class: 'btn solid big paygo' + (hb ? ' hb' : ''), onclick: function () {
      var a = Math.round((parseFloat(amt.value) || 0) * 100) / 100;
      if (!(a > 0)) { toast('先填金额', true); return; }
      if (a > wallet().bal) { toast(appName(appById('wallet')) + '里只有 ' + fmtMoney(wallet().bal) + '，不够', true); return; }
      var nt = String(note.value || '').trim();
      billAdd(-a, (hb ? '发给 ' : '转给 ') + wxDisp(ct) + ' 的' + payWord(kind), hb ? 'hb' : 'tf');
      var th = wxThread(id), m = { id: wxId(), from: 'me', t: Date.now(), type: kind, amt: a, note: nt, st: 'new' };
      m.text = payTxt(m); th.msgs.push(m);
      saveData(); wxInject();
      ui.stack = ui.stack.filter(function (x) { return x.v !== 'wxPay'; }); render(true);
      if (wxS().auto && apiReady()) wxQueue(id);
    } }, hb ? '塞进' + payWord('hongbao') : payWord('transfer'));
    return h('div', wxViewAttrs('pay'),
      h('div', { class: 'topbar' }, backBtn(), wxTitle(hb ? '发' + payWord('hongbao') : payWord('transfer') + '给' + wxDisp(ct)), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('label', { text: '金额（' + moneyUnit() + '）' }), amt),
          h('div', { class: 'fi' }, h('label', { text: hb ? '祝福语' : '转账说明' }), note)),
        big,
        h('div', { class: 'btncol' }, go),
        h('div', { class: 'grp-t', text: appName(appById('wallet')) + '余额 ' + fmtMoney(w.bal) + (hb ? ' · TA 可以领，也可能退回' : ' · TA 可以收，也可能退回') })));
  }
  function wxLocView(id) {
    var ct = wxPeer(id);
    if (!ct) return simpleView('位置', h('div', { class: 'empty', text: '这个好友不见了' }), false);
    var place = h('input', { type: 'text', maxlength: '30', placeholder: '地点名字，比如：醉仙居二楼' });
    var addr = h('input', { type: 'text', maxlength: '40', placeholder: '补充一句（可选），比如：靠窗那桌' });
    var sugg = [];
    try { var b = bbsApi(); if (b) { var sn = b.getSnapshot(); if (sn && sn.state && sn.state.location) sugg.push(String(sn.state.location).split(/[·・,，]/).pop().trim() || sn.state.location); } } catch (e) {}
    wxThread(id).msgs.slice().reverse().forEach(function (m) { if (m.type === 'loc' && sugg.indexOf(m.place) < 0) sugg.push(m.place); });
    sugg = sugg.filter(Boolean).slice(0, 6);
    var send = h('button', { class: 'btn solid big', onclick: function () {
      var p = String(place.value || '').trim(); if (!p) { toast('先写地点', true); return; }
      var th = wxThread(id), m = { id: wxId(), from: 'me', t: Date.now(), type: 'loc', place: p, addr: String(addr.value || '').trim() };
      m.text = payTxt(m); th.msgs.push(m); saveData(); wxInject();
      ui.stack = ui.stack.filter(function (x) { return x.v !== 'wxLoc'; }); render(true);
      if (wxS().auto && apiReady()) wxQueue(id);
    } }, '发送' + payWord('loc'));
    return h('div', wxViewAttrs('pay'),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('发' + payWord('loc') + '给' + wxDisp(ct)), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'locprev' }, h('span', { class: 'pin' }, icon('pin'))),
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('label', { text: '地点' }), place,
            sugg.length ? h('div', { class: 'moodchips' }, sugg.map(function (s) { return h('button', { class: 'chip', onclick: function () { place.value = s; } }, s); })) : null),
          h('div', { class: 'fi' }, h('label', { text: '补充（可选）' }), addr)),
        h('div', { class: 'btncol' }, send)));
  }

  // ---------------------------------------------------------------- 钱包：AI 估算初始资金
  var walletEstBusy = false;
  async function walletEstimate(force) {
    if (walletEstBusy || !memApiReady() || !chatId() || !hasWallet()) return;
    var w0 = wallet(); if (!force && !w0.fresh) return;
    walletEstBusy = true; var cid = chatId(); render(true);
    try {
      var me = wxMeReal(), ctx = await buildContext();
      var out = await callJSON([{ role: 'system', content: '你是角色扮演里的记账助手，只输出JSON。' },
        { role: 'user', content: ctx + '\n\n【任务】根据' + me + '的人设、身份和最近剧情，估算' + me + '现在手头「可动用的资产」：随身带的、账户里能直接花的钱，不算房产田地这类不动产。单位是' + moneyNote() + '，要符合世界观和身份（学生、打工人、富家子弟、外门弟子……差别很大）。\n输出JSON：{"amount":数字,"reason":"一句话说明怎么估的，30字以内"}' }], memApi());
      if (chatId() !== cid) return;
      var raw = out && (out.amount != null ? out.amount : (out['金额'] != null ? out['金额'] : out.money));
      var amt = Math.round(Math.max(0, parseFloat(String(raw == null ? '' : raw).replace(/[^\d.]/g, '')) || 0) * 100) / 100;
      if (!(amt >= 0) || raw == null) throw new Error('没估出数字');
      var w = wallet(), why = String((out && (out.reason || out['理由'])) || '').trim().slice(0, 60);
      var diff = Math.round((amt - w.bal) * 100) / 100;
      billAdd(diff, w.fresh ? '初始资金（验资）' : '按验资结果调整', 'init', { note: why });
      w.est = { amt: amt, reason: why, t: Date.now() }; w.fresh = false;
      saveData(); wxInject();
      toast(appName(appById('wallet')) + '：' + fmtMoney(amt) + (why ? '，' + why : ''));
    } catch (e) {
      if (chatId() === cid) toast('验资失败：' + e.message, true);
    } finally { walletEstBusy = false; render(true); }
  }

  // ---------------------------------------------------------------- 钱包：跟着正文记账（每楼一次；swipe 换回去也能对上）
  function walletTrackOn() { return settings().walletAuto !== false && hasWallet(); }
  var WCATS_OUT = ['餐饮', '购物', '交通', '娱乐', '人情', '其他'], WCATS_IN = ['工资', '红包', '意外之财', '其他'];
  function walletHint(mesid) {
    if (!walletTrackOn()) return '';
    var me = wxMeReal();
    return '\n\n【另外：记账】判断最新一楼正文' + (mesid != null ? '（第' + mesid + '楼）' : '') + '里，' + me + '自己的钱有没有实际变化：付钱、收钱、发工钱、被偷、捡到、输赢……只算这一楼正文里真实发生的。手机里发的红包、转账已经记过账，不要重复；别人的钱、只是谈到价格都不算。' +
      '在同一个JSON里加上 "wallet":[{"amt":数字（花出去为负，进账为正，单位' + moneyNote() + '）,"note":"十个字以内","cat":"' + WCATS_OUT.concat(WCATS_IN.slice(0, 3)).join('/') + '"}]，没有变化就写 []。';
  }
  function walletApply(mesid, sw, out) {
    if (!walletTrackOn()) return;
    var L = out && (Array.isArray(out.wallet) ? out.wallet : Array.isArray(out['记账']) ? out['记账'] : null);
    if (!L) return;
    var es = L.map(function (x) {
      if (!x || typeof x !== 'object') return null;
      var a = parseFloat(String(x.amt != null ? x.amt : (x.amount != null ? x.amount : x['金额'])).replace(/[^\d.\-]/g, ''));
      if (!a || !isFinite(a) || Math.abs(a) > 1e8) return null;
      return { amt: Math.round(a * 100) / 100, note: String(x.note || x['说明'] || '').trim().slice(0, 20), cat: String(x.cat || x['分类'] || '').trim().slice(0, 6) };
    }).filter(Boolean).slice(0, 6);
    var w = wallet(); if (!w.story || typeof w.story !== 'object') w.story = {};
    (w.story[mesid] = w.story[mesid] || {})[sw] = es;
    walletSync(mesid);
    saveData(); wxInject(); refresh();
    if (es.length) toast(appName(appById('wallet')) + '：' + es.map(function (x) { return (x.note || '记一笔') + ' ' + (x.amt > 0 ? '+' : '') + fmtMoney(x.amt).replace('¥-', '-¥'); }).join('，'));
  }
  function walletSync(mesid) {
    if (!hasWallet()) return;
    var w = wallet(), c = ST();
    w.bills.filter(function (b) { return b.kind === 'story' && b.mesid === mesid; }).forEach(billDrop);
    var m = c.chat && c.chat[mesid]; if (!m) return;
    var L = w.story && w.story[mesid] && w.story[mesid][m.swipe_id || 0];
    (L || []).forEach(function (x) { billAdd(x.amt, x.note || (x.amt < 0 ? '正文里的花销' : '正文里的进账'), 'story', { mesid: mesid, cat: x.cat }); });
  }
  function walletPrune() {
    if (!hasWallet()) return;
    var w = wallet(), n = (ST().chat || []).length;
    w.bills.filter(function (b) { return b.kind === 'story' && b.mesid >= n; }).forEach(billDrop);
    if (w.story) Object.keys(w.story).forEach(function (k) { if (+k >= n) delete w.story[k]; });
    saveData();
  }
  // 论坛自动出帖关着（或这楼不出帖）时，单独问一次
  var walletJudging = {};
  async function walletJudge(mesid) {
    var doW = walletTrackOn(), doC = calTrackOn();
    if ((!doW && !doC) || !memApiReady()) return;
    var c = ST(), m = c.chat && c.chat[mesid]; if (!m || m.is_user || m.is_system) return;
    var sw = m.swipe_id || 0, key = chatId() + ':' + mesid + ':' + sw;
    if (doW) { var w = wallet(); if (w.story && w.story[mesid] && w.story[mesid][sw]) doW = false; }
    if (doC && calDone(mesid, sw)) doC = false;
    if ((!doW && !doC) || walletJudging[key]) return;
    walletJudging[key] = 1;
    try {
      var cid = chatId(), me = wxMeReal(), txt = [];
      for (var i = Math.max(0, mesid - 1); i <= mesid; i++) { var x = c.chat[i]; if (x && !x.is_system) txt.push('〔第' + i + '楼 · ' + (x.is_user ? (c.name1 || 'user') : (x.name || '旁白')) + '〕\n' + String(x.mes || '').slice(0, 4000)); }
      var out = await callJSON([{ role: 'system', content: '你是角色扮演里的记账助手，只输出JSON。' },
        { role: 'user', content: '【' + me + '】是主角。\n' + txt.join('\n\n') + (doW ? walletHint(mesid) : '') + (doC ? calHint(mesid) : '') + '\n只输出JSON：{' + [doW ? '"wallet":[...]' : '', doC ? '"plans":[...]' : ''].filter(Boolean).join(',') + '}' }], memApi());
      if (chatId() !== cid || !ST().chat[mesid] || (ST().chat[mesid].swipe_id || 0) !== sw) return;
      if (doW) walletApply(mesid, sw, out);
      if (doC) calApply(out, { mes: mesid, sw: sw });
    } catch (e) { console.warn('[小手机] 记账失败', e); }
    finally { delete walletJudging[key]; }
  }

  // ---------------------------------------------------------------- 钱包 app
  function billIcon(b) { return { hb: 'hongbao', tf: 'swap', back: 'swap', adj: 'gear', init: 'wallet', story: 'doc' }[b.kind] || (b.amt > 0 ? 'down' : 'wallet'); }
  function billColor(b) { return b.kind === 'hb' ? '#f25a47' : b.kind === 'adj' ? '#8e8e93' : b.kind === 'story' ? '#6f7bd6' : b.kind === 'init' ? '#14a8a0' : b.kind === 'manual' ? '#f0a020' : '#f0a020'; }
  function billSub(b) {
    var bits = [];
    if (b.cat) bits.push(b.cat);
    if (b.kind === 'story' && b.mesid != null) bits.push('正文第 ' + b.mesid + ' 楼');
    if (b.kind === 'manual') bits.push('手动记的');
    bits.push(b.st || photoDate(b.t));
    return bits.join(' · ');
  }
  function walletView(isRoot) {
    if (!chatId()) return simpleView(appName(appById('wallet')), h('div', { class: 'empty', text: '先打开一个聊天哦' }), false);
    var w = wallet(), name = appName(appById('wallet')), editing = !!ui.walletEdit, tab = ui.walletTab || 'all';
    var inp = h('input', { type: 'number', inputmode: 'decimal', step: '0.01', value: String(w.bal) });
    var est = walletEstBusy;
    var card = h('div', { class: 'wcard' },
      h('div', { class: 'wl', text: ({ xianxia: '灵石', ancient: '银钱' }[cardCfg().preset] || '余额') }),
      h('div', { class: 'wb', text: est && w.fresh ? '验资中…' : fmtMoney(w.bal) }),
      w.est && w.est.reason ? h('div', { class: 'wwhy', text: '验资结果：' + w.est.reason }) : null,
      editing ? h('div', { class: 'wedit' }, inp, h('button', { class: 'btn solid', onclick: function () {
        var v = Math.round((parseFloat(inp.value) || 0) * 100) / 100, diff = Math.round((v - w.bal) * 100) / 100;
        if (diff) billAdd(diff, '手动调整余额', 'adj');
        w.fresh = false; ui.walletEdit = false; saveData(); wxInject(); render(true);
      } }, '好了')) : h('div', { class: 'wbtns' },
        h('button', { class: 'btn wbtn', onclick: function () { ui.walletEdit = true; render(true); } }, '改余额'),
        h('button', { class: 'btn wbtn', disabled: est || !memApiReady() ? 'disabled' : null, onclick: function () {
          actionSheet('按人设和最近剧情重新验一次资？余额会变成验出来的数，差额记一笔账。', [{ text: '重新验资', fn: function () { walletEstimate(true); } }]);
        } }, est ? '验资中…' : (w.est ? '重新验资' : '验资')),
        h('button', { class: 'btn wbtn wfollow' + (settings().walletAuto !== false ? ' on' : ''), title: '正文每回一轮，顺便看看你的钱有没有变化，有就直接记上；swipe 换回复，账也跟着换', onclick: function () {
          var s2 = settings(); s2.walletAuto = s2.walletAuto === false; saveSettings(); render(true);
          toast(s2.walletAuto !== false ? '跟着正文记账：开' : '跟着正文记账：关（之前记的账不动）');
        } }, h('i', { class: 'wck' }), '跟着正文')));
    var all = w.bills, outs = all.filter(function (b) { return b.amt < 0; }), ins = all.filter(function (b) { return b.amt > 0; });
    var sum = function (L) { return L.reduce(function (a, b) { return a + b.amt; }, 0); };
    var tabs = h('div', { class: 'wtabs' }, [['all', '全部'], ['out', '支出'], ['in', '收入']].map(function (t) {
      return h('button', { class: tab === t[0] ? 'on' : '', onclick: function () { ui.walletTab = t[0]; render(true); } }, t[1]);
    }));
    var tot = h('div', { class: 'wtot' }, h('span', { text: '支出 ' + fmtMoney(-sum(outs)) }), h('span', { class: 'in', text: '收入 ' + fmtMoney(sum(ins)) }));
    var L = tab === 'out' ? outs : tab === 'in' ? ins : all;
    var bills = L.length ? h('div', { class: 'group wbills' }, L.slice(0, 200).map(function (b) {
      return h('div', { class: 'row', onclick: function () {
        var canDel = /^(manual|story|init|adj)$/.test(b.kind);
        actionSheet(b.title + '　' + (b.amt > 0 ? '+' : '') + fmtMoney(b.amt).replace('¥-', '-¥') + (b.note ? '\n' + b.note : ''), canDel ? [
          { text: '删掉这笔（余额跟着改回来）', red: true, fn: function () {
            billDrop(b);
            if (b.kind === 'story' && w.story && w.story[b.mesid]) {
              var m = ST().chat[b.mesid], sw = m ? (m.swipe_id || 0) : 0, L0 = w.story[b.mesid][sw];
              if (L0) { var k = -1; L0.forEach(function (x, j) { if (k < 0 && x.amt === b.amt && (x.note || (x.amt < 0 ? '正文里的花销' : '正文里的进账')) === b.title) k = j; }); if (k >= 0) L0.splice(k, 1); }
            }
            saveData(); wxInject(); render(true);
          } }
        ] : []);
      } }, h('div', { class: 'ic', style: 'background:' + billColor(b) }, icon(billIcon(b))),
        h('div', { style: 'min-width:0;flex:1' }, h('div', { class: 'bt', text: b.title }), h('div', { class: 'rdesc', text: billSub(b) })),
        h('div', { class: 'bamt' + (b.amt > 0 ? ' in' : ''), text: (b.amt > 0 ? '+' : '') + fmtMoney(b.amt).replace('¥-', '-¥') }));
    })) : h('div', { class: 'empty', text: tab === 'all' ? '还没有账单' : tab === 'out' ? '还没有支出' : '还没有收入' });
    return h('div', { class: 'view wallet' },
      h('div', { class: 'topbar' }, isRoot ? homeBtn() : backBtn(), h('div', { class: 'c', text: name }),
        h('button', { class: 'ib', title: '记一笔', onclick: function () { push({ v: 'walletAdd' }); } }, icon('plus')), xBtn()),
      h('div', { class: 'scroll' }, card, tabs, tot, bills));
  }
  function walletAddView() {
    var f = ui.walletNew || (ui.walletNew = { dir: 'out', amt: '', note: '', cat: '' });
    var cats = f.dir === 'out' ? WCATS_OUT : WCATS_IN;
    var amt = h('input', { type: 'number', inputmode: 'decimal', min: '0', step: '0.01', placeholder: '0', value: f.amt });
    amt.addEventListener('input', function () { f.amt = amt.value; });
    var note = h('input', { type: 'text', maxlength: '20', placeholder: f.dir === 'out' ? '比如：醉仙居一顿饭' : '比如：师门月例', value: f.note });
    note.addEventListener('input', function () { f.note = note.value; });
    var save = function () {
      var a = Math.round((parseFloat(f.amt) || 0) * 100) / 100;
      if (!(a > 0)) { toast('先填金额', true); return; }
      var t = String(f.note || '').trim() || f.cat || (f.dir === 'out' ? '一笔支出' : '一笔收入');
      billAdd(f.dir === 'out' ? -a : a, t, 'manual', { cat: f.cat });
      ui.walletNew = null; saveData(); wxInject(); pop();
      toast('记好了');
    };
    return h('div', { class: 'view wallet' },
      h('div', { class: 'topbar' }, h('button', { class: 'cancel', onclick: function () { ui.walletNew = null; pop(); } }, '取消'), h('div', { class: 'c', text: '记一笔' }), h('button', { class: 'pub', onclick: save }, '保存'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'wtabs wdir' }, [['out', '支出'], ['in', '收入']].map(function (t) { return h('button', { class: f.dir === t[0] ? 'on' : '', onclick: function () { f.dir = t[0]; f.cat = ''; render(true); } }, t[1]); })),
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('label', { text: '金额（' + moneyUnit() + '）' }), amt),
          h('div', { class: 'fi' }, h('label', { text: '说明' }), note),
          h('div', { class: 'fi' }, h('label', { text: '分类' }), h('div', { class: 'moodchips' }, cats.map(function (c0) { return h('button', { class: 'chip' + (f.cat === c0 ? ' on' : ''), onclick: function () { f.cat = f.cat === c0 ? '' : c0; render(true); } }, c0); }))))));
  }

    // ================================================================ TA 主动：发照片、主动程度、正文之后主动找你
  var ACT = { low: '克制', mid: '正常', high: '粘人' };
  var ACT_DESC = { low: '很少主动分享，不会主动找你', mid: '偶尔分享照片、红包，偶尔主动找你', high: '爱分享，常常主动找你' };
  function actOf(ct) { return ct && ACT[ct.active] ? ct.active : 'mid'; }
  function actParse(v) {
    v = String(v || '');
    if (/粘|黏|high|热情|主动/.test(v)) return 'high';
    if (/克制|冷|low|被动|内敛/.test(v)) return 'low';
    if (/正常|mid|一般|中/.test(v)) return 'mid';
    return '';
  }
  function wxPicOn() { return wxS().pic !== false && bbiStatus().ok; }
  function actPrompt(ct) {
    var me = wxMeReal(), a = actOf(ct), lines = [];
    lines.push({
      low: '- ' + ct.name + '在私聊里比较克制：很少主动分享，一般不主动发照片、红包、位置，除非' + me + '开口要，或者剧情真的需要。',
      mid: '- ' + ct.name + '主动程度正常：聊到合适的地方，偶尔会分享照片、发红包或位置，不会每轮都发。',
      high: '- ' + ct.name + '很黏' + me + '：爱分享、爱找话题，看到什么都想拍给' + me + '看（自拍、吃的、路上看到的……），也会主动发红包、发位置约见面；可以比一般人多发，但一轮里不要堆一堆。'
    }[a]);
    if (wxPicOn()) lines.push('- 可以发照片（单独一条消息只写这一项）：[照片：中文画面描述]，写清楚拍的是什么、谁出镜、穿着、场景和光线，自拍就写明是自拍。一轮最多一张。');
    return lines.join('\n');
  }
  function actSheet(ct, done) {
    var a = actOf(ct);
    actionSheet(wxDisp(ct) + ' 的主动程度', ['low', 'mid', 'high'].map(function (k) {
      return { text: (k === a ? '✓ ' : '') + ACT[k] + ' · ' + ACT_DESC[k], fn: function () { ct.active = k; saveData(); toast(wxDisp(ct) + ' 现在是「' + ACT[k] + '」'); if (done) done(); else render(true); } };
    }));
  }

  // ---------------------------------------------------------------- TA 发来的照片：先占位，再借柏宝绘出图
  function wxPhotoMsg(desc) {
    desc = String(desc || '').trim().slice(0, 120) || '一张照片';
    return { type: 'image', name: desc, text: '[图片：' + desc + ']', img: { desc: desc, st: 'wait' } };
  }
  function wxImgBox(m, pick) {
    var img = m.img || {};
    if (img.st === 'fail') return h('div', { class: 'fimg ph fail wxpend', onclick: function (e) { e.stopPropagation(); img.st = 'wait'; delete img.err; saveData(); render(true); wxImgKick(); } },
      h('b', { text: '照片没出来 · 点一下重试' }), img.err ? h('small', { text: img.err }) : null, h('small', { text: img.desc || '' }));
    return h('div', { class: 'fimg ph wxpend', onclick: pick }, h('i', { class: 'spin' }), h('b', { text: img.st === 'run' ? '照片显影中…' : '照片排队中…' }), h('small', { text: img.desc || '' }));
  }
  function wxImgNext() {
    var d = wxData(), now = Date.now(), out = null;
    Object.keys(d.threads || {}).some(function (k) {
      var t = d.threads[k]; if (!t || !Array.isArray(t.msgs)) return false;
      return t.msgs.some(function (m) {
        var im = m.img;
        if (m.type === 'image' && !m.path && im && (im.st === 'wait' || (im.st === 'run' && now - (im.t0 || 0) > 180000))) {
          var ct = m.who ? wxMember(m.who) : wxContact(k); if (!ct) return false;   // 群里的照片：拍照的人是发图的那个成员
          out = { m: m, ct: ct }; return true;
        }
        return false;
      });
    });
    return out;
  }
  var wxImgBusy = false;
  async function wxImgKick() {
    if (wxImgBusy || !chatId()) return;
    wxImgBusy = true;
    try {
      for (var guard = 0; guard < 20; guard++) {
        var cid = chatId(), job = wxImgNext(); if (!job) break;
        var im = job.m.img, bs = bbiStatus();
        if (!bs.ok) { im.st = 'fail'; im.err = bs.backend === 'comfyui' ? '柏宝绘的出图渠道还不是 NAI' : String(bs.reason || '柏宝绘还没就绪').slice(0, 60); saveData(); refresh(); continue; }
        if (!imgApiReady()) { im.st = 'fail'; im.err = '还没设置生图的提示词 API'; saveData(); refresh(); continue; }
        im.st = 'run'; im.t0 = Date.now(); saveData(); refresh();
        try {
          var pr = await notePrompt(im.desc, { wx: { name: job.ct.name } });
          var req = camRequest(pr, 0, pr.orientation);
          var r = await bbi().generate(req, {});
          if (chatId() !== cid) break;
          job.m.path = await uploadImg(r.dataUrl, r.format, 'wx_');
          im.prompt = req.prompt; im.st = 'done'; delete im.err;
          if (pr.caption && job.m.name === im.desc) job.m.cap = pr.caption;
        } catch (e) {
          if (chatId() !== cid) break;
          im.st = 'fail'; im.err = (e && e.code === 'rate_limited') ? '被 NAI 限流了' : ((e && e.message) || String(e)).slice(0, 80);
        }
        saveData(); wxInject(); refresh();
      }
    } finally { wxImgBusy = false; }
  }

  // ---------------------------------------------------------------- 正文每回一轮，掷一次骰子：谁会主动来找你
  var PRO_P = { high: 0.35, mid: 0.08, low: 0 }, PRO_GAP = { high: 2, mid: 5, low: 999 };
  function wxProactive(mesid) {
    var s = wxS();
    if (!s.pro || !apiReady() || !chatId()) return;
    var c = ST(), m = c.chat && c.chat[mesid];
    if (!m || m.is_user || m.is_system) return;
    var d = wxData(); if (!d.contacts.length) return;
    if (d.proLast === mesid) return;   // 同一楼只掷一次：swipe、重新生成不会重复找你
    d.proLast = mesid;
    var cand = d.contacts.filter(function (ct) {
      var a = actOf(ct), th = d.threads[ct.id];
      if (!PRO_P[a] || wxBusy[ct.id] || curWxChat() === ct.id) return false;
      if (th && th.unread > 0) return false;   // 上次找你的还没看，不连环轰炸
      if (ct.proAt != null && mesid > ct.proAt && (mesid - ct.proAt) / 2 < PRO_GAP[a]) return false;
      var r = P.__proRoll != null ? +P.__proRoll : Math.random();
      return r < PRO_P[a];
    });
    if (!cand.length) { saveData(); return; }
    var ct = cand[Math.floor(Math.random() * cand.length)];
    ct.proAt = mesid; saveData();
    wxReply(ct.id, 'pro');
  }

    // ================================================================ 记忆本：每个好友一本
  // 短期：最近原文 + 「最近在聊」；中期：按剧情日子的每日归档、每月总结；长期：记忆条目、我眼里的你、相处习惯。
  var MEM_TYPE = { always: '一直记得', turn: '转折点', normal: '普通' };
  var MEM_ABOUT = { user: '关于你', ta: '关于TA', both: '共同', other: '关于他人' };
  var MEM_PRIV = { pub: '公开', priv: '私密', secret: '秘密' };
  var MEM_IMP = ['一般', '重要', '很重要'];
  var MEM_CATS = ['喜好', '约定', '经历', '习惯', '身份', '情绪', '禁忌', '其他'];
  function memS() {
    var s = settings(); if (!s.mem || typeof s.mem !== 'object') s.mem = {};
    var d = { api: -1, every: 70, pick: 8, vec: true, url: 'https://api.siliconflow.cn/v1', key: '', model: 'Qwen/Qwen3-Embedding-8B', dims: 1024, rr: false, rrUrl: '', rrKey: '', rrModel: 'Qwen/Qwen3-Reranker-4B' };
    Object.keys(d).forEach(function (k) { if (s.mem[k] === undefined) s.mem[k] = d[k]; });
    return s.mem;
  }
  // 记忆用的 API：-1 = 跟文字一样；否则是「副 API」配置列表里的第几个（和文字、生图共用同一个列表）
  function memApi() { var s = settings(), i = +memS().api; return (i >= 0 && s.apis[i]) ? s.apis[i] : curApi(); }
  function memApiReady() { var a = memApi(); return !!(a && a.url && a.model); }
  function memOf(id) {
    var d = wxData(); if (!d.mem || typeof d.mem !== 'object') d.mem = {};
    var m = d.mem[id]; if (!m || typeof m !== 'object') m = d.mem[id] = {};
    if (!m.roll || typeof m.roll !== 'object') m.roll = { topics: '', open: '', mood: '' };
    if (!Array.isArray(m.items)) m.items = [];
    if (!Array.isArray(m.days)) m.days = [];
    if (!Array.isArray(m.months)) m.months = [];
    if (!m.view || typeof m.view !== 'object') m.view = { text: '', locked: false };
    if (!Array.isArray(m.habits)) m.habits = [];
    if (!Array.isArray(m.traces)) m.traces = [];
    return m;
  }
  function memId() { return 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function memLive(m) { return m.items.filter(function (x) { return !x.merged; }); }

  // 每条微信发出时记下当时的剧情时间（柏宝书的 time）。老消息不知道当时是几时，标成空，不乱猜。
  function wxStamp() {
    var md; try { md = ST().chatMetadata; } catch (e) { return; }
    var d = md && md.jhlt_wechat; if (!d || !d.threads) return;
    var first = !d._stv1, st = null;
    Object.keys(d.threads).forEach(function (k) {
      var L = d.threads[k] && d.threads[k].msgs; if (!Array.isArray(L)) return;
      for (var i = L.length - 1; i >= 0; i--) {
        if (L[i].st !== undefined) break;
        if (first) { L[i].st = ''; continue; }
        if (st === null) st = String(storyTime() || '').slice(0, 40);
        L[i].st = st;
      }
    });
    d._stv1 = 1;
  }
  // 剧情时间 → 「哪一天」「哪个月」。去掉时辰、早晚这些，剩下的就是日子。
  function dayKey(st, t) {
    var s = String(st || '').trim();
    if (s) {
      var x = s.replace(/[\s,，、·]*[子丑寅卯辰巳午未申酉戌亥][时時正初].*$/, '')
        .replace(/[\s,，、·]*(凌晨|清晨|拂晓|黎明|早上|早晨|上午|中午|正午|午后|下午|傍晚|黄昏|日暮|晚上|晚间|夜里|夜间|深夜|半夜|午夜|入夜|夜晚|夜半|三更|五更|一更|二更|四更)\S*$/, '')
        .replace(/[\s,，、·]*\d{1,2}\s*[:：]\s*\d{2}.*$/, '').replace(/[\s,，、·]*\d{1,2}\s*[点時时]\S*$/, '').trim();
      return x || s;
    }
    var dt = new Date(t || Date.now());
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0') + '（现实）';
  }
  function monthKey(day) {
    var s = String(day || '');
    var m = s.match(/^(.*?月)/); if (m) return m[1];
    m = s.match(/^(\d{4}-\d{2})/); if (m) return m[1] + '（现实）';
    return '';
  }
  // 「已经整理到哪」：按消息时间，之后的都还没整理
  function memCut(th, m) {
    if (!m.uptoT) return 0;
    for (var i = 0; i < th.msgs.length; i++) if ((th.msgs[i].t || 0) > m.uptoT) return i;
    return th.msgs.length;
  }
  function memPending(id) { var th = wxThread(id); return th.msgs.length - memCut(th, memOf(id)); }
  // 发给 AI 的原文：至少最近 N 条，还没整理进记忆的也一直带着，不留空档
  function wxHistFor(id) {
    var th = wxThread(id), s = wxS(), n = Math.max(5, +s.history || 50), len = th.msgs.length;
    var start = Math.min(Math.max(0, len - n), memCut(th, memOf(id)));
    start = Math.max(start, len - n - (+memS().every || 70) - 10);
    return th.msgs.slice(Math.max(0, start));
  }

  // ---------------------------------------------------------------- 整理：最近在聊 + 新记忆 + 强化旧记忆 + 我眼里的你 + 相处习惯 + 每日归档
  var memBusy = {};
  function memMaybe(id) { try { if (!memBusy[id] && memApiReady() && memPending(id) >= (+memS().every || 70)) memDigest(id); } catch (e) {} }
  async function memDigest(id, force) {
    if (memBusy[id] || !memApiReady()) return;
    var ct = wxContact(id); if (!ct) return;
    var cid = chatId();
    memBusy[id] = 1; refresh();
    var did = 0;
    try {
      for (var round = 0; round < 6; round++) {
        var th = wxThread(id), m = memOf(id), k = memCut(th, m);
        var chunk = th.msgs.slice(k, k + 120);
        if (!chunk.length) break;
        if (!force && round === 0 && chunk.length < Math.min(+memS().every || 70, 120)) break;
        await memDigestChunk(id, ct, chunk);
        if (chatId() !== cid) return;
        did += chunk.length;
      }
      if (chatId() !== cid) return;
      await memMonths(id, ct);
      if (chatId() !== cid) return;
      if (memLive(memOf(id)).filter(function (x) { return x.type === 'normal'; }).length > 70) await memSettle(id, ct);
      if (did) { saveData(); if (force) toast('整理好了：' + did + ' 条聊天'); }
      else if (force) toast('没有新的聊天要整理');
    } catch (e) {
      console.warn('[小手机] 记忆整理失败', e);
      if (force) toast('整理失败：' + e.message, true);
    } finally { delete memBusy[id]; refresh(); }
  }
  async function memDigestChunk(id, ct, chunk) {
    var me = wxMeReal(), m = memOf(id), lastSt = null, lines = [];
    chunk.forEach(function (x) {
      var dk = x.st ? dayKey(x.st) : dayKey('', x.t);
      if (dk !== lastSt) { lines.push('—— ' + dk + (x.st && x.st !== dk ? '（' + x.st + '）' : '') + ' ——'); lastSt = dk; }
      lines.push((x.from === 'sys' ? '系统' : x.from === 'me' ? me : ct.name) + '：' + msgTxt(x));
    });
    var old = memLive(m).slice(-90).map(function (x) { return x.id + '｜' + MEM_TYPE[x.type] + '｜' + (x.title || '') + '：' + String(x.text || '').slice(0, 40); });
    var user = '【' + ct.name + ' 的人设（节选）】\n' + String(ct.persona || '（无）').slice(0, 700) +
      '\n\n【现在的「最近在聊」】\n近期话题：' + (m.roll.topics || '（空）') + '\n还没聊完的事：' + (m.roll.open || '（空）') + '\n关系和情绪：' + (m.roll.mood || '（空）') +
      '\n\n【已有的记忆（id｜类型｜标题：内容）】\n' + (old.join('\n') || '（还没有）') +
      '\n\n【现在的「我眼里的' + me + '」】\n' + (m.view.text || '（空）') +
      '\n\n【现在的相处习惯】\n' + (m.habits.join('\n') || '（空）') +
      '\n\n【这次要整理的聊天（—— 中间是剧情里的日子 ——）】\n' + lines.join('\n') +
      '\n\n【任务】用' + ct.name + '的视角整理这段' + WXW().msgWord + '：\n' +
      '1. recent：更新「最近在聊」，' + ct.name + '的口吻，各一两句：topics=近期话题；open=还没聊完、约好了还没做的事；mood=关系和情绪的变化。\n' +
      '2. new：值得长期记住的新事，没有就 []。每条 {"title":"八字以内","text":"一两句，写清谁、什么事、细节","type":"always|turn|normal","about":"user|ta|both|other","priv":"pub|priv|secret","cat":"' + MEM_CATS.join('/') + '"}。\n' +
      '   - always=生日、纪念日、禁忌、身份这类永远不能忘的；turn=关系的转折点（表白、吵架、和好、第一次……）；其余 normal。\n' +
      '   - about：关于' + me + '=user，关于' + ct.name + '自己=ta，两个人共同的=both，关于别人=other。\n' +
      '   - priv：pub=谁都可以知道；priv=两个人之间的事；secret=秘密，只在私下、对方先提起时才谈。\n' +
      '   - 已有记忆里有的不要重复写，把它的 id 放进 mentioned。闲聊寒暄不用记。\n' +
      '3. mentioned：这段聊天里又被提到、被强化的已有记忆 id。\n' +
      (m.view.locked ? '' : '4. view：「我眼里的' + me + '」，' + ct.name + '的口吻，120字以内，在旧的上面更新；没有新认识就原样返回。\n') +
      '5. habits：你们之间的相处习惯（比如「她说还好的时候，要多问一句」），最多6条，在旧的上面更新。\n' +
      '6. days：按上面标的剧情日子，每天一段归档，' + ct.name + '的口吻，两三句：[{"day":"照抄上面的日子","text":"……"}]。\n' +
      '输出JSON：{"recent":{"topics":"","open":"","mood":""},"new":[],"mentioned":[],"view":"","habits":[],"days":[]}';
    var out = await callJSON([{ role: 'system', content: '你是' + ct.name + '的记忆整理助手：站在' + ct.name + '的角度，把TA和' + me + '的' + WXW().msgWord + '整理进TA的记忆本。只输出JSON。' }, { role: 'user', content: user }], memApi());
    var m2 = memOf(id), th = wxThread(id), clock = th.msgs.length, now = Date.now(), lastStory = '';
    chunk.forEach(function (x) { if (x.st) lastStory = x.st; });
    var r = out && out.recent;
    if (r && typeof r === 'object') ['topics', 'open', 'mood'].forEach(function (f) { var v = String(r[f] || '').trim(); if (v) m2.roll[f] = v.slice(0, 200); });
    m2.roll.t = now;
    (Array.isArray(out && out.new) ? out.new : []).slice(0, 12).forEach(function (x) {
      if (!x || typeof x !== 'object') return;
      var text = String(x.text || x.content || '').trim(); if (!text) return;
      var it = { id: memId(), title: String(x.title || '').trim().slice(0, 16) || text.slice(0, 10), text: text.slice(0, 200),
        type: MEM_TYPE[x.type] ? x.type : 'normal', about: MEM_ABOUT[x.about] ? x.about : 'both', priv: MEM_PRIV[x.priv] ? x.priv : 'priv',
        cat: MEM_CATS.indexOf(x.cat) >= 0 ? x.cat : '其他', imp: x.type === 'always' || x.type === 'turn' ? 1 : 0,
        strength: 1, hits: 0, last: clock, st: lastStory, t: now, src: 'auto' };
      m2.items.push(it);
    });
    (Array.isArray(out && out.mentioned) ? out.mentioned : []).forEach(function (mid) {
      var it = m2.items.filter(function (x) { return x.id === String(mid).trim(); })[0]; if (!it) return;
      memTouch(it, clock, 0.6);
    });
    if (!m2.view.locked && out && typeof out.view === 'string' && out.view.trim()) { m2.view.text = out.view.trim().slice(0, 300); m2.view.t = now; }
    if (out && Array.isArray(out.habits) && out.habits.length) m2.habits = out.habits.map(function (x) { return String(x || '').trim().slice(0, 60); }).filter(Boolean).slice(0, 8);
    (Array.isArray(out && out.days) ? out.days : []).forEach(function (x) {
      if (!x || !x.text) return;
      var day = String(x.day || '').trim() || dayKey(lastStory, now), text = String(x.text).trim().slice(0, 400);
      var hit = m2.days.filter(function (y) { return y.day === day; })[0];
      if (hit) { if (hit.text.indexOf(text) < 0) hit.text = (hit.text + ' ' + text).slice(-600); hit.t = now; }
      else m2.days.push({ day: day, month: monthKey(day), text: text, t: now });
    });
    m2.uptoT = chunk[chunk.length - 1].t || now;
    saveData();
  }
  // 被提到 / 被读取：变强；反复被提起的自动升「重要」（不会自动变成每轮必读）
  function memTouch(it, clock, add) {
    it.strength = Math.min(5, memStrength(it, clock) + (add || 0.3));
    it.hits = (it.hits || 0) + 1; it.last = clock;
    if (it.hits >= 4 && (it.imp || 0) < 2 && it.type === 'normal') { it.imp = (it.imp || 0) + 1; it.hits = 0; }
  }
  // 遗忘曲线：按「聊了多少条」衰减（剧情暂停时不会自己忘），半衰期 300 条；一直记得永远不衰减
  function memStrength(it, clock) {
    if (it.type === 'always') return 5;
    var age = Math.max(0, (clock || 0) - (it.last || 0));
    return Math.max(0.15, (+it.strength || 1) * Math.pow(0.5, age / 300));
  }
  // 每月总结：一个剧情月份过完（出现了更新的月份）就整理一次
  async function memMonths(id, ct) {
    var m = memOf(id), keys = [];
    m.days.forEach(function (d) { if (d.month && keys.indexOf(d.month) < 0) keys.push(d.month); });
    if (keys.length < 2) return;
    for (var i = 0; i < keys.length - 1; i++) {
      var mk = keys[i];
      if (m.months.some(function (x) { return x.month === mk; })) continue;
      var ds = m.days.filter(function (d) { return d.month === mk; });
      var out = await callJSON([{ role: 'system', content: '你是' + ct.name + '的记忆整理助手，只输出JSON。' },
        { role: 'user', content: '下面是' + ct.name + '在「' + mk + '」里和' + wxMeReal() + '的每日归档：\n' + ds.map(function (d) { return d.day + '：' + d.text; }).join('\n') + '\n\n用' + ct.name + '的口吻写这个月的回顾，150到250字。输出JSON：{"text":"……"}' }], memApi());
      var tx = String((out && (out.text || out.summary)) || '').trim();
      if (tx) memOf(id).months.push({ month: mk, text: tx.slice(0, 500), t: Date.now(), days: ds.length });
    }
  }
  // 事实沉淀：零散的普通记忆超过 70 条，按主题合成带时间线的「事实」；原来的碎片收进「已沉淀」，不删
  async function memSettle(id, ct) {
    var m = memOf(id), L = memLive(m).filter(function (x) { return x.type === 'normal' && !x.fact; });
    if (L.length < 30) return;
    var out = await callJSON([{ role: 'system', content: '你是' + ct.name + '的记忆整理助手，只输出JSON。' },
      { role: 'user', content: '下面是' + ct.name + '记忆本里零散的记忆（id｜分类｜剧情时间｜内容）：\n' + L.map(function (x) { return x.id + '｜' + x.cat + '｜' + (x.st ? dayKey(x.st) : '?') + '｜' + x.title + '：' + x.text; }).join('\n') +
        '\n\n把讲同一件事、同一个主题的碎片合成「事实」，按时间线写（比如「她的工作：九月换工作 → 十月常加班 → ……」）。只合并真正相关的，至少两条才合；合不了的不用管。\n输出JSON：{"facts":[{"title":"八字以内","text":"带时间线的一两句","cat":"' + MEM_CATS.join('/') + '","from":["id",...],"imp":0到2}]}' }], memApi());
    var m2 = memOf(id), clock = wxThread(id).msgs.length, n = 0;
    (Array.isArray(out && out.facts) ? out.facts : []).forEach(function (f) {
      if (!f || !f.text || !Array.isArray(f.from)) return;
      var src = m2.items.filter(function (x) { return f.from.indexOf(x.id) >= 0 && !x.merged && x.type === 'normal'; });
      if (src.length < 2) return;
      var st = 0; src.forEach(function (x) { st = Math.max(st, memStrength(x, clock)); });
      m2.items.push({ id: memId(), title: String(f.title || '').trim().slice(0, 16) || '一件事', text: String(f.text).trim().slice(0, 300), type: 'normal', fact: true,
        about: src[0].about, priv: src.some(function (x) { return x.priv === 'secret'; }) ? 'secret' : src.some(function (x) { return x.priv === 'priv'; }) ? 'priv' : 'pub',
        cat: MEM_CATS.indexOf(f.cat) >= 0 ? f.cat : src[0].cat, imp: Math.max(0, Math.min(2, +f.imp || 0)), strength: Math.min(5, st + 0.5), hits: 0, last: clock,
        st: src[src.length - 1].st || '', t: Date.now(), src: 'fact', from: src.map(function (x) { return x.id; }) });
      src.forEach(function (x) { x.merged = true; }); n++;
    });
    if (n) toast(wxDisp(ct) + ' 的记忆本：沉淀出 ' + n + ' 条事实');
  }

  // ---------------------------------------------------------------- 检索：关键词 / 向量（可选 rerank）
  function bigrams(s) {
    s = String(s || '').toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, ' ');
    var out = {}, words = s.split(' ');
    words.forEach(function (w) {
      if (!w) return;
      if (/^[a-z0-9]+$/.test(w)) { if (w.length > 1) out[w] = 1; return; }
      for (var i = 0; i < w.length - 1; i++) out[w.slice(i, i + 2)] = 1;
    });
    return out;
  }
  function kwScore(qb, it) {
    var ib = bigrams(it.title + ' ' + it.text), n = 0, tot = 0;
    Object.keys(ib).forEach(function (k) { tot++; if (qb[k]) n++; });
    return tot ? n / Math.sqrt(tot) : 0;
  }
  var VDB = null;
  function vdb() {
    if (!VDB) VDB = new Promise(function (res, rej) {
      try { var r = P.indexedDB.open('jhlt_phone_vec', 1); r.onupgradeneeded = function () { r.result.createObjectStore('v'); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; } catch (e) { rej(e); }
    });
    return VDB;
  }
  async function vGet(keys) {
    var db = await vdb();
    return Promise.all(keys.map(function (k) { return new Promise(function (res) { try { var q = db.transaction('v').objectStore('v').get(k); q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { res(null); }; } catch (e) { res(null); } }); }));
  }
  async function vPut(pairs) {
    var db = await vdb();
    await new Promise(function (res) { try { var tx = db.transaction('v', 'readwrite'), st = tx.objectStore('v'); pairs.forEach(function (p) { st.put(p[1], p[0]); }); tx.oncomplete = res; tx.onerror = res; } catch (e) { res(); } });
  }
  function hashS(s) { var h0 = 5381; s = String(s); for (var i = 0; i < s.length; i++) h0 = ((h0 << 5) + h0 + s.charCodeAt(i)) | 0; return (h0 >>> 0).toString(36); }
  function memVecOn() { var c = memS(); return !!(c.vec && c.url && c.key && c.model); }
  async function embed(texts) {
    var c = memS(), url = String(c.url).replace(/\/+$/, '').replace(/\/embeddings$/i, '') + '/embeddings';
    var body = { model: c.model, input: texts };
    if (+c.dims > 0 && /qwen3-embedding/i.test(c.model) && !c.noDims) body.dimensions = +c.dims;
    var r = await P.fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + c.key }, body: JSON.stringify(body) });
    if (!r.ok && body.dimensions) { c.noDims = true; delete body.dimensions; r = await P.fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + c.key }, body: JSON.stringify(body) }); }
    if (!r.ok) throw new Error('向量接口返回 ' + r.status);
    var j = await r.json();
    if (!j || !Array.isArray(j.data)) throw new Error('向量接口没返回 data');
    return j.data.slice().sort(function (a, b) { return a.index - b.index; }).map(function (x) { return x.embedding; });
  }
  async function rerank(query, docs) {
    var c = memS(), base = String(c.rrUrl || c.url).replace(/\/+$/, '').replace(/\/rerank$/i, '');
    var r = await P.fetch(base + '/rerank', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (c.rrKey || c.key) }, body: JSON.stringify({ model: c.rrModel, query: query, documents: docs, top_n: docs.length }) });
    if (!r.ok) throw new Error('rerank 返回 ' + r.status);
    var j = await r.json();
    return (j && Array.isArray(j.results) ? j.results : []).map(function (x) { return { i: x.index, s: x.relevance_score }; });
  }
  function cos(a, b) { var d = 0, na = 0, nb = 0, n = Math.min(a.length, b.length); for (var i = 0; i < n; i++) { d += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; } return na && nb ? d / Math.sqrt(na * nb) : 0; }
  async function vecsFor(items) {
    var c = memS(), cid = chatId(), keys = items.map(function (it) { return cid + '|' + it.id + '|' + c.model + '|' + hashS(it.title + it.text); });
    var got = await vGet(keys), miss = [];
    got.forEach(function (v, i) { if (!v) miss.push(i); });
    for (var b = 0; b < miss.length; b += 32) {
      var part = miss.slice(b, b + 32), vs = await embed(part.map(function (i) { return items[i].title + '：' + items[i].text; }));
      var pairs = [];
      part.forEach(function (i, j) { if (vs[j]) { got[i] = vs[j]; pairs.push([keys[i], vs[j]]); } });
      await vPut(pairs);
    }
    return got;
  }
  // 选出这一轮要读的记忆：固定读取 + 按话题检索最多 N 条
  async function memPick(id, query) {
    var m = memOf(id), clock = wxThread(id).msgs.length, N = Math.max(0, +memS().pick || 8);
    var live = memLive(m);
    var fixed = live.filter(function (x) { return x.type === 'always' || x.type === 'turn'; }).slice(-16);
    var pool = live.filter(function (x) { return fixed.indexOf(x) < 0; }).map(function (x) { return { it: x, own: true }; });
    // 别的好友本子里标了「让所有角色知道」的
    var d = wxData();
    Object.keys(d.mem || {}).forEach(function (k) { if (k === id || !wxContact(k)) return; memLive(memOf(k)).forEach(function (x) { if (x.share) pool.push({ it: x, own: false, from: k }); }); });
    var picked = [], qb = bigrams(query), mode = 'kw';
    if (pool.length && N) {
      var scored = pool.map(function (p) { var w = p.own ? memStrength(p.it, clock) : 2; return { p: p, kw: kwScore(qb, p.it), w: w }; });
      if (memVecOn()) {
        try {
          var qv = (await embed([query.slice(-1500)]))[0];
          var vs = await vecsFor(scored.map(function (x) { return x.p.it; }));
          scored.forEach(function (x, i) { x.vec = vs[i] ? cos(qv, vs[i]) : 0; });
          mode = 'vec';
        } catch (e) { console.warn('[小手机] 向量检索失败，改用关键词', e); }
      }
      scored.forEach(function (x) {
        var rel = mode === 'vec' ? Math.max(0, x.vec - 0.25) * 2 + x.kw * 0.4 : x.kw;
        x.score = rel * (0.6 + 0.08 * x.w) + 0.06 * (x.p.it.imp || 0);
        x.why = mode === 'vec' && x.vec - 0.25 > x.kw * 0.2 ? '语义相近' : x.kw > 0.25 ? '关键词' : '话题相关';
      });
      var cand = scored.filter(function (x) { return mode === 'vec' ? x.vec > 0.35 || x.kw > 0.2 : x.kw > 0.12; }).sort(function (a, b) { return b.score - a.score; }).slice(0, Math.max(N * 2, 12));
      if (mode === 'vec' && memS().rr && cand.length > 1) {
        try {
          var rr = await rerank(query.slice(-1500), cand.map(function (x) { return x.p.it.title + '：' + x.p.it.text; }));
          rr.forEach(function (r) { if (cand[r.i]) { cand[r.i].score = r.s * (0.7 + 0.06 * cand[r.i].w); cand[r.i].why = '重排相关'; } });
          cand = cand.filter(function (x) { return x.score > 0.05; }).sort(function (a, b) { return b.score - a.score; });
        } catch (e) { console.warn('[小手机] rerank 失败', e); }
      }
      picked = cand.slice(0, N).map(function (x) { return { it: x.p.it, why: x.p.own ? x.why : '共享', from: x.p.from }; });
    }
    picked.forEach(function (p) { if (!p.from) memTouch(p.it, clock, 0.15); });
    return { fixed: fixed, picked: picked, mode: mode };
  }
  function memLine(it) {
    var tag = [];
    if (it.st) tag.push(dayKey(it.st));
    if (it.priv === 'secret') tag.push('秘密');
    if (it.noRaise) tag.push('别主动提，对方提起才回应');
    if (it.wrong) tag.push('这是误会，TA 还这么以为，直到聊开');
    return '- ' + it.title + '：' + it.text + (tag.length ? '（' + tag.join('；') + '）' : '');
  }
  // 拼进提示词的「记忆本」，顺便记下这一轮读了什么（核查用）
  async function memBlock(id, ct, hist) {
    var m = memOf(id), me = wxMeReal(), parts = [], trace = { t: Date.now(), rawN: hist.length, rawChars: 0, reads: [], fixed: [], picked: [] };
    hist.forEach(function (x) { trace.rawChars += String(msgTxt(x)).length; });
    var query = hist.slice(-8).map(function (x) { return msgTxt(x); }).join('\n');
    function add(k, text) { if (!text) return; parts.push(text); trace.reads.push({ k: k, n: text.length }); }
    if (m.view.text) add('我眼里的你', '【' + ct.name + '眼里的' + me + '】\n' + m.view.text);
    if (m.habits.length) add('相处习惯', '【相处习惯】\n' + m.habits.map(function (x) { return '- ' + x; }).join('\n'));
    var pk = { fixed: [], picked: [], mode: 'kw' };
    try { pk = await memPick(id, query); } catch (e) { console.warn('[小手机] 记忆检索', e); }
    if (pk.fixed.length) { add('一直记得 / 转折点', '【一直记得、转折点（每次都要记得）】\n' + pk.fixed.map(memLine).join('\n')); trace.fixed = pk.fixed.map(function (x) { return x.id; }); }
    var r = m.roll;
    if (r.topics || r.open || r.mood) add('最近在聊', '【最近在聊】\n' + (r.topics ? '近期话题：' + r.topics + '\n' : '') + (r.open ? '还没聊完的事：' + r.open + '\n' : '') + (r.mood ? '关系和情绪：' + r.mood : ''));
    if (pk.picked.length) {
      add('按话题想起的', '【这次聊天让' + ct.name + '想起的事】\n' + pk.picked.map(function (p) { return memLine(p.it) + (p.from ? '（' + wxDisp(wxContact(p.from)) + '那边也知道的事）' : ''); }).join('\n'));
      trace.picked = pk.picked.map(function (p) { return { id: p.it.id, why: p.why, from: p.from || '' }; });
    }
    // 中期：最近一个月的总结 + 最近两天的归档 + 话题相关的一天
    var mo = m.months[m.months.length - 1];
    if (mo) add('每月总结', '【' + mo.month + '的回顾】\n' + mo.text);
    var cutDay = hist.length && hist[0].st ? dayKey(hist[0].st) : '';
    var recentDays = m.days.filter(function (d) { return d.day !== cutDay; }).slice(-2);
    var qb = bigrams(query), extra = m.days.filter(function (d) { return recentDays.indexOf(d) < 0; }).map(function (d) { return { d: d, s: kwScore(qb, { title: d.day, text: d.text }) }; }).filter(function (x) { return x.s > 0.2; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 1).map(function (x) { return x.d; });
    var ds = extra.concat(recentDays);
    if (ds.length) add('相关归档', '【往日归档】\n' + ds.map(function (d) { return d.day + '：' + d.text; }).join('\n'));
    trace.mode = pk.mode;
    trace.total = parts.join('\n\n').length;
    return { text: parts.length ? '【' + ct.name + '的记忆本】\n' + parts.join('\n\n') : '', trace: trace };
  }
  function memSaveTrace(id, trace, firstMsgId, reply) {
    var m = memOf(id); trace.id = 'tr' + Date.now().toString(36); trace.msg = firstMsgId; trace.reply = String(reply || '').slice(0, 80);
    m.traces.unshift(trace); if (m.traces.length > 30) m.traces.length = 30;
    return trace.id;
  }

  // ---------------------------------------------------------------- 记忆本页面
  function memChip(text, cls) { return h('span', { class: 'mtag' + (cls ? ' ' + cls : ''), text: text }); }
  function memDots(it, clock) { var s = memStrength(it, clock), n = s >= 3 ? 3 : s >= 1.2 ? 2 : 1; return h('span', { class: 'mdots', title: '记忆强度' }, [0, 1, 2].map(function (i) { return h('i', { class: i < n ? 'on' : '' }); })); }
  function memRow(id, it, clock) {
    return h('div', { class: 'mrow' + (it.merged ? ' merged' : ''), onclick: function () { push({ v: 'memItem', id: id, key: it.id }); } },
      h('div', { class: 'mrt' }, h('b', { text: it.title }), memDots(it, clock)),
      h('div', { class: 'mrx', text: it.text }),
      h('div', { class: 'mrm' }, memChip(MEM_TYPE[it.type], 't-' + it.type), memChip(MEM_ABOUT[it.about] || ''), it.priv !== 'priv' ? memChip(MEM_PRIV[it.priv], 'p-' + it.priv) : null,
        it.fact ? memChip('事实', 'fact') : null, it.imp ? memChip(MEM_IMP[it.imp], 'imp') : null, it.share ? memChip('大家都知道') : null,
        h('span', { class: 'mst', text: (it.cat || '') + (it.st ? ' · ' + dayKey(it.st) : '') })));
  }
  function memBookView(id) {
    var ct = wxContact(id); if (!ct) return simpleView('记忆本', h('div', { class: 'empty', text: '这个好友不见了' }), false);
    var m = memOf(id), me = wxMeReal(), clock = wxThread(id).msgs.length, tab = ui.memTab || 'all', q = String(ui.memQ || '').trim();
    var live = memLive(m), pend = memPending(id), every = +memS().every || 70;
    function editBox(label, text, onSave, extraBtn) {
      return h('div', { class: 'mblk' }, h('div', { class: 'mbh' }, h('b', { text: label }), extraBtn || null,
        h('button', { class: 'mini', onclick: function () { ui.memEditText = { label: label, text: text, save: onSave }; push({ v: 'memText', id: id }); } }, '改')),
        h('div', { class: 'mbt' + (text ? '' : ' empty'), text: text || '还没有，聊多一些、整理一次就会有' }));
    }
    var L = live;
    if (tab === 'fixed') L = live.filter(function (x) { return x.type !== 'normal'; });
    else if (tab === 'user') L = live.filter(function (x) { return x.about === 'user'; });
    else if (tab === 'fact') L = live.filter(function (x) { return x.fact; });
    else if (tab === 'merged') L = m.items.filter(function (x) { return x.merged; });
    if (q) L = L.filter(function (x) { return (x.title + x.text + (x.cat || '')).indexOf(q) >= 0; });
    L = L.slice().sort(function (a, b) { return (b.t || 0) - (a.t || 0); });
    var qi = h('input', { type: 'text', class: 'mq', placeholder: '搜记忆…', value: ui.memQ || '' });
    qi.addEventListener('input', function () { ui.memQ = qi.value; var pos = qi.selectionStart; render(true); var q2 = panel.querySelector('.mq'); if (q2) { q2.focus(); try { q2.setSelectionRange(pos, pos); } catch (e) {} } });
    return h('div', wxViewAttrs('mem'),
      h('div', { class: 'topbar' }, backBtn(), wxTitle(wxDisp(ct) + ' 的本子'), h('button', { class: 'ib', title: '加一条记忆', onclick: function () { push({ v: 'memItem', id: id, key: 'new' }); } }, icon('plus')), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'mhead' }, wxAvatar(wxDisp(ct), ct.avatar, 46), h('div', { class: 'mhi' }, h('b', { text: wxDisp(ct) + ' 的本子' }),
          h('span', { text: '共 ' + live.length + ' 条记忆 · ' + (memBusy[id] ? '正在整理…' : pend ? '还有 ' + pend + ' 条聊天没整理（攒到 ' + every + ' 条自动整理）' : '聊天都整理过了') })),
          h('button', { class: 'btn mini2', disabled: memBusy[id] || !pend || !memApiReady() ? 'disabled' : null, onclick: function () { memDigest(id, true); } }, memBusy[id] ? '整理中' : '现在整理')),
        h('div', { class: 'grp-t', text: '我了解的你' }),
        editBox('我眼里的' + me, m.view.text, function (v) { m.view.text = v; },
          h('button', { class: 'mini' + (m.view.locked ? ' on' : ''), onclick: function () { m.view.locked = !m.view.locked; saveData(); render(true); toast(m.view.locked ? '锁定了：整理时不会再改' : '解锁了'); } }, m.view.locked ? '已锁定' : '锁定')),
        editBox('相处习惯', m.habits.join('\n'), function (v) { m.habits = String(v).split('\n').map(function (x) { return x.replace(/^[-·\s]+/, '').trim(); }).filter(Boolean).slice(0, 8); }),
        h('div', { class: 'grp-t', text: '最近在聊' }),
        editBox('近期话题', m.roll.topics, function (v) { m.roll.topics = v; }),
        editBox('还没聊完的事', m.roll.open, function (v) { m.roll.open = v; }),
        editBox('关系和情绪变化', m.roll.mood, function (v) { m.roll.mood = v; }),
        h('div', { class: 'grp-t', text: '我们的事' }),
        qi,
        h('div', { class: 'wtabs mtabs' }, [['all', '全部'], ['fixed', '一直记得'], ['user', '关于你'], ['fact', '事实'], ['merged', '已沉淀']].map(function (t) {
          return h('button', { class: tab === t[0] ? 'on' : '', onclick: function () { ui.memTab = t[0]; render(true); } }, t[1]);
        })),
        L.length ? h('div', { class: 'mlist' }, L.slice(0, 200).map(function (it) { return memRow(id, it, clock); })) : h('div', { class: 'empty', text: q ? '没搜到' : '这里还没有' }),
        h('div', { class: 'grp-t', text: '每月总结' }),
        m.months.length ? h('div', { class: 'mlist' }, m.months.slice().reverse().map(function (mo) {
          return h('div', { class: 'mrow', onclick: function () { ui.memEditText = { label: mo.month + '的回顾', text: mo.text, save: function (v) { mo.text = v; } }; push({ v: 'memText', id: id }); } }, h('div', { class: 'mrt' }, h('b', { text: mo.month })), h('div', { class: 'mrx full', text: mo.text }));
        })) : h('div', { class: 'empty small', text: '剧情里过完一个月，会把那个月的每日归档写成一段回顾' }),
        h('div', { class: 'grp-t', text: '每日归档（按剧情里的日子）' }),
        m.days.length ? h('div', { class: 'mlist' }, m.days.slice().reverse().slice(0, 60).map(function (dd) {
          return h('div', { class: 'mrow', onclick: function () { ui.memEditText = { label: dd.day, text: dd.text, save: function (v) { dd.text = v; } }; push({ v: 'memText', id: id }); } }, h('div', { class: 'mrt' }, h('b', { text: dd.day })), h('div', { class: 'mrx', text: dd.text }));
        })) : h('div', { class: 'empty small', text: '整理的时候按剧情里的日子归档' })));
  }
  function memTextView(id) {
    var e = ui.memEditText; if (!e) { pop(); return h('div'); }
    var ta = h('textarea', { rows: '10' }); ta.value = e.text || '';
    return h('div', wxViewAttrs('mem'),
      h('div', { class: 'topbar' }, h('button', { class: 'cancel', onclick: function () { ui.memEditText = null; pop(); } }, '取消'), wxTitle(e.label),
        h('button', { class: 'pub', onclick: function () { e.save(String(ta.value || '').trim()); ui.memEditText = null; saveData(); wxInject(); pop(); toast('改好了'); } }, '保存'), xBtn()),
      h('div', { class: 'scroll' }, h('div', { class: 'form wxform' }, h('div', { class: 'fi' }, ta))));
  }
  function memItemView(id, key) {
    var ct = wxContact(id), m = memOf(id); if (!ct) return simpleView('记忆', h('div', { class: 'empty', text: '这个好友不见了' }), false);
    var isNew = key === 'new', it = isNew ? null : m.items.filter(function (x) { return x.id === key; })[0];
    if (!isNew && !it) return simpleView('记忆', h('div', { class: 'empty', text: '这条记忆不见了' }), false);
    var f = ui.memDraft && ui.memDraft.key === key ? ui.memDraft : (ui.memDraft = isNew
      ? { key: key, title: '', text: '', type: 'normal', about: 'user', priv: 'priv', cat: '其他', imp: 0, share: false, noRaise: false, wrong: false }
      : { key: key, title: it.title, text: it.text, type: it.type, about: it.about, priv: it.priv, cat: it.cat, imp: it.imp || 0, share: !!it.share, noRaise: !!it.noRaise, wrong: !!it.wrong });
    function chips(label, k, map, hint) {
      var keys = Array.isArray(map) ? map.map(function (x, i) { return i; }) : Object.keys(map);
      return h('div', { class: 'fi' }, h('label', { text: label }), h('div', { class: 'moodchips' }, keys.map(function (kk) {
        var val = Array.isArray(map) ? kk : kk;
        return h('button', { class: 'chip' + (f[k] === val ? ' on' : ''), onclick: function () { f[k] = val; render(true); } }, Array.isArray(map) ? map[kk] : map[kk]);
      })), hint ? h('div', { class: 'hint', text: hint }) : null);
    }
    function sw(label, k, hint) {
      var b = h('button', { class: 'tog' + (f[k] ? ' on' : ''), onclick: function () { f[k] = !f[k]; b.classList.toggle('on', f[k]); } });
      return h('div', { class: 'fi' }, h('div', { class: 'sw' }, label, b), hint ? h('div', { class: 'hint', text: hint }) : null);
    }
    var ti = h('input', { type: 'text', maxlength: '16', value: f.title, placeholder: '八个字以内' }); ti.addEventListener('input', function () { f.title = ti.value; });
    var tx = h('textarea', { rows: '4', placeholder: '写清谁、什么事、细节' }); tx.value = f.text; tx.addEventListener('input', function () { f.text = tx.value; });
    var save = h('button', { class: 'pub', onclick: function () {
      var text = String(f.text || '').trim(); if (!text) { toast('先写内容', true); return; }
      var tgt = it;
      if (isNew) { tgt = { id: memId(), strength: 1.5, hits: 0, last: wxThread(id).msgs.length, st: storyTime() || '', t: Date.now(), src: 'manual' }; m.items.push(tgt); }
      tgt.title = String(f.title || '').trim().slice(0, 16) || text.slice(0, 10); tgt.text = text.slice(0, 300);
      ['type', 'about', 'priv', 'cat', 'imp', 'share', 'noRaise', 'wrong'].forEach(function (k) { tgt[k] = f[k]; });
      ui.memDraft = null; saveData(); pop(); toast(isNew ? '记下了' : '改好了');
    } }, '保存');
    var trs = !isNew ? m.traces.filter(function (t) { return (t.fixed || []).indexOf(key) >= 0 || (t.picked || []).some(function (p) { return p.id === key; }); }).length : 0;
    return h('div', wxViewAttrs('mem'),
      h('div', { class: 'topbar' }, h('button', { class: 'cancel', onclick: function () { ui.memDraft = null; pop(); } }, '取消'), wxTitle(isNew ? '加一条记忆' : '记忆详情'), save, xBtn()),
      h('div', { class: 'scroll' },
        !isNew ? h('div', { class: 'minfo' }, h('span', { text: (it.st ? '剧情时间：' + it.st + ' · ' : '') + ({ auto: '聊天里整理出来的', manual: '手动加的', fact: '由 ' + ((it.from || []).length) + ' 条碎片沉淀成的事实' }[it.src] || '') }),
          h('span', { text: '强度 ' + memStrength(it, wxThread(id).msgs.length).toFixed(1) + ' · 被想起 ' + (it.hits || 0) + ' 次' + (trs ? ' · 最近 ' + trs + ' 轮读到过' : '') })) : null,
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('label', { text: '标题' }), ti),
          h('div', { class: 'fi' }, h('label', { text: '内容' }), tx),
          chips('类型', 'type', MEM_TYPE, '一直记得、转折点每轮都会读；普通的按话题想起来，每轮最多 ' + (+memS().pick || 8) + ' 条。'),
          chips('关于谁', 'about', MEM_ABOUT),
          chips('私密度', 'priv', MEM_PRIV, '公开：群聊里也能提；私密：只在私聊里；秘密：只在私下、你先提起时才谈。'),
          chips('分类', 'cat', MEM_CATS.reduce(function (o, c) { o[c] = c; return o; }, {})),
          chips('重要程度', 'imp', MEM_IMP),
          sw('别主动提', 'noRaise', 'TA 记得，但不会主动说起，你先提了才回应。'),
          sw('让所有角色知道', 'share', '开着的话，别的好友聊到相关话题时也能想起这件事。'),
          sw('这是误会', 'wrong', 'TA 还是这么以为，直到你们聊开。')),
        !isNew ? h('div', { class: 'btncol' }, h('button', { class: 'btn red big', onclick: function (e) {
          var b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = '再点一次删掉'; return; }
          m.items = m.items.filter(function (x) { return x !== it; }); ui.memDraft = null; saveData(); pop(); toast('删掉了');
        } }, '删除这条记忆')) : null));
  }
  // 本轮依据：这条回复读了哪些记忆
  function memTraceView(id, trId) {
    var ct = wxContact(id), m = ct ? memOf(id) : null, tr = m && m.traces.filter(function (t) { return t.id === trId; })[0];
    if (!tr) return simpleView('本轮依据', h('div', { class: 'empty', text: '这条回复没有记录（只记最近 30 轮）' }), false);
    function find(mid, from) { var mm = from ? memOf(from) : m; return mm.items.filter(function (x) { return x.id === mid; })[0]; }
    function card(mid, tag, from) {
      var it = find(mid, from); if (!it) return null;
      return h('div', { class: 'mrow', onclick: function () { if (!from) push({ v: 'memItem', id: id, key: mid }); } }, h('div', { class: 'mrt' }, memChip(tag, 'why'), h('b', { text: it.title })), h('div', { class: 'mrx', text: it.text }));
    }
    var picked = (tr.picked || []).map(function (p) { return card(p.id, p.why, p.from); }).filter(Boolean);
    var fixed = (tr.fixed || []).map(function (mid) { var it = find(mid); return card(mid, it ? MEM_TYPE[it.type] : '固定'); }).filter(Boolean);
    return h('div', wxViewAttrs('mem'),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('本轮依据'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'mquote' }, h('span', { text: '回复原文' }), h('div', { text: tr.reply || '' })),
        h('div', { class: 'grp-t', text: '按话题想起的记忆 · ' + picked.length + ' 条' + (tr.mode === 'vec' ? '（语义检索）' : '（关键词检索）') }),
        picked.length ? h('div', { class: 'mlist' }, picked) : h('div', { class: 'empty small', text: '这一轮没有按话题想起什么' }),
        h('div', { class: 'grp-t', text: '每轮固定读取 · ' + fixed.length + ' 条' }),
        fixed.length ? h('div', { class: 'mlist' }, fixed) : h('div', { class: 'empty small', text: '还没有「一直记得」或「转折点」' }),
        h('div', { class: 'grp-t', text: '这一轮还读了' }),
        h('div', { class: 'group' }, [h('div', { class: 'row' }, h('span', { style: 'flex:1', text: '聊天原文' }), h('span', { class: 'rv', text: tr.rawN + ' 条 · ' + tr.rawChars + ' 字' }))].concat((tr.reads || []).map(function (r) {
          return h('div', { class: 'row' }, h('span', { style: 'flex:1', text: r.k }), h('span', { class: 'rv', text: r.n + ' 字' }));
        })).concat([h('div', { class: 'row' }, h('b', { style: 'flex:1', text: '记忆本合计' }), h('b', { class: 'rv', text: (tr.total || 0) + ' 字' }))])),
        h('div', { class: 'hint pad', text: '这里是发给 AI 的参考，不代表 TA 每一条都用上了。查看记录不会额外调用模型。' })));
  }
  // 语义检索设置（放在 设置 › 副 API › 记忆 里）
  function memVecForm() {
    var c = memS();
    function inp(label, k, ph, type) {
      var e = h('input', { type: type || 'text', value: c[k] == null ? '' : String(c[k]), placeholder: ph || '' });
      e.addEventListener('change', function () { c[k] = type === 'number' ? (+e.value || 0) : e.value.trim(); if (k === 'model' || k === 'url') c.noDims = false; saveSettings(); });
      return h('div', { class: 'fi' }, h('label', { text: label }), e);
    }
    function tg(label, k, hint) {
      var b = h('button', { class: 'tog' + (c[k] ? ' on' : ''), onclick: function () { c[k] = !c[k]; b.classList.toggle('on', !!c[k]); saveSettings(); } });
      return h('div', { class: 'fi' }, h('div', { class: 'sw' }, label, b), hint ? h('div', { class: 'hint', text: hint }) : null);
    }
    var st = h('div', { class: 'hint' });
    var test = h('button', { class: 'btn', onclick: async function () {
      st.textContent = '测试中…';
      try { var v = await embed(['测试一下']); st.textContent = '能用 ✓ 向量维度 ' + (v[0] ? v[0].length : '?'); }
      catch (e) { st.textContent = '不行：' + e.message; }
    } }, '测试向量接口');
    var open = !!ui.memRrOpen;
    return [
      h('div', { class: 'grp-t', text: '向量记忆（语义检索）' }),
      h('div', { class: 'form' },
        tg('用语义检索想起记忆', 'vec', '关着或者没填密钥，就用关键词检索。向量只存在这台手机里，丢了会自己重新算。'),
        inp('Embedding 地址', 'url', 'https://api.siliconflow.cn/v1'),
        inp('密钥', 'key', '自己填', 'password'),
        inp('模型', 'model', 'Qwen/Qwen3-Embedding-8B'),
        inp('向量维度（压缩存储，接口不支持会自动用默认）', 'dims', '1024', 'number'),
        h('div', { class: 'fi' }, h('div', { class: 'btnrow' }, test), st),
        h('div', { class: 'fi' }, h('button', { class: 'foldhd' + (open ? ' open' : ''), onclick: function () { ui.memRrOpen = !open; render(true); } },
          h('span', { text: 'Rerank 重排（可选）' }), h('span', { class: 'fv', text: c.rr ? '开 · ' + String(c.rrModel || '').split('/').pop() : '关' }), icon(open ? 'chup' : 'chdn'))),
        open ? tg('检索后再重排一次', 'rr', '更准一点，每轮多一次请求。') : null,
        open ? inp('地址（留空 = 跟 Embedding 一样）', 'rrUrl', '') : null,
        open ? inp('密钥（留空 = 跟 Embedding 一样）', 'rrKey', '', 'password') : null,
        open ? inp('模型', 'rrModel', 'Qwen/Qwen3-Reranker-4B') : null)
    ];
  }
  function memVecView() { ui.stack.pop(); push({ v: 'settings', sec: 'mem', scope: 'phone' }); return h('div'); }

    // ================================================================ 群聊
  // 群：wxData().groups；只在群里出现、还不是好友的人：wxData().people（加好友时整个人搬进通讯录，id 不变）
  function wxGroups() { var d = wxData(); if (!Array.isArray(d.groups)) d.groups = []; return d.groups; }
  function wxPeople() { var d = wxData(); if (!Array.isArray(d.people)) d.people = []; return d.people; }
  function wxGroup(id) { if (!id) return null; var d = wxData(); return (Array.isArray(d.groups) ? d.groups : []).filter(function (x) { return x.id === id; })[0] || null; }
  function grpCt(g) { return g ? { id: g.id, name: g.name, remark: '', nick: '', avatar: '', persona: '', isGroup: true } : null; }
  function wxPeer(id) { return wxContact(id) || grpCt(wxGroup(id)); }
  function wxMember(mid) { return wxContact(mid) || wxPeople().filter(function (x) { return x.id === mid; })[0] || null; }
  function grpFix(g) {
    ['members', 'admins', 'muted'].forEach(function (k) { if (!Array.isArray(g[k])) g[k] = []; });
    return g;
  }
  function grpMembers(g) { return grpFix(g).members.map(wxMember).filter(Boolean); }
  function grpRole(g, mid) { return g.admins.indexOf(mid) >= 0 ? '管理员' : ''; }
  function grpCanTalk(g, mid) { return g.muted.indexOf(mid) < 0 && (!g.allMuted || g.admins.indexOf(mid) >= 0); }
  function grpTitle(g) { return g.name + '（' + (grpFix(g).members.length + 1) + '）'; }
  function grpDefaultName(L) { var n = L.slice(0, 3).map(function (p) { return wxDisp(p); }).join('、'); return n + (L.length > 3 ? '…' : '') || '新的群聊'; }
  // 群头像：成员头像拼成的小格子
  function grpAvatar(g, size) {
    var L = grpMembers(g).slice(0, 4), n = Math.max(1, L.length), cell = n === 1 ? size : Math.floor((size - 3) / 2);
    return h('div', { class: 'wxgav n' + n, style: 'width:' + size + 'px;height:' + size + 'px' }, L.length ? L.map(function (p) { return wxAvatar(wxDisp(p), p.avatar, cell); }) : wxAvatar(g.name, '', size));
  }
  function grpNew(name, mids, notice) {
    var g = { id: 'grp' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: String(name || '').trim().slice(0, 30) || '新的群聊', notice: String(notice || '').trim().slice(0, 300), owner: 'me', admins: [], muted: [], allMuted: false, members: mids.slice(), t: Date.now() };
    wxGroups().unshift(g);
    var names = mids.map(function (x) { var p = wxMember(x); return p ? wxDisp(p) : ''; }).filter(Boolean);
    sysMsg(g.id, '你创建了群聊「' + g.name + '」，邀请了' + names.join('、') + '加入');
    saveData(); return g;
  }
  function grpSys(g, text) { sysMsg(g.id, text); saveData(); wxInject(); }

  // ---------------------------------------------------------------- 群里的回复：一次请求，几个人轮流冒泡
  async function wxGroupReply(gid, mode) {
    if (!apiReady()) { toast('先去「' + appName(appById('settings')) + ' → 副 API」填好接口', true); return; }
    if (wxBusy[gid]) { wxAgain[gid] = mode; return; }
    var g = wxGroup(gid); if (!g) return; grpFix(g);
    var s = wxS(), cid = chatId();
    wxBusy[gid] = 1; setBusy(1); refresh();
    try {
      var ctx = await buildContext(), th = wxThread(gid), me = wxMeReal(), W = WXW();
      if (mode === 'regen') { var lk = -1; th.msgs.forEach(function (x, k) { if (x.from === 'me') lk = k; }); calDropMsgs(th.msgs.slice(lk + 1)); th.msgs.length = lk + 1; saveData(); refresh(); }
      var hist = th.msgs.slice(-(+s.gHistory || 60));
      var who = function (m) { if (m.from === 'me') return me; if (m.from === 'sys') return '系统'; var p = wxMember(m.who); return p ? wxDisp(p) : '某人'; };
      var transcript = hist.map(function (m) { return who(m) + '：' + msgTxt(m); }).join('\n');
      var mem = grpMembers(g);
      if (!mem.length) { toast('群里还没有别人', true); return; }
      var roster = mem.map(function (p) {
        var tags = [grpRole(g, p.id), g.muted.indexOf(p.id) >= 0 ? '禁言中' : ''].filter(Boolean);
        var per = String(p.persona || p.relation || '').replace(/\s+/g, ' ').slice(0, 160);
        return '- ' + wxDisp(p) + (wxDisp(p) !== p.name ? '（本名' + p.name + '）' : '') + (tags.length ? '〔' + tags.join('、') + '〕' : '') + '：' + (per || '（没有整理过人设，按剧情和世界书把握）');
      }).join('\n');
      var rc = range(s.gReplyCount, 3, 8), maxSp = Math.max(1, +s.gSpeakers || 4);
      var task = mode === 'first'
        ? '【任务】群里冷场了，结合最近剧情和大家的关系，让群里自然地聊起来（可以是有人分享见闻、吐槽、约事情、接着之前的话题……）。'
        : '【任务】' + me + '刚在群里发了消息（聊天记录最后几条），群成员接着聊。';
      var gct = { id: gid, name: '', isGroup: true };
      var user = ctx + '\n\n【' + W.msgWord + '群聊「' + g.name + '」】' + (g.notice ? '\n群公告：' + g.notice : '') + '\n群主：' + me +
        '\n【群成员】\n' + roster +
        (function () { var cb = calBlock(); return cb ? '\n\n' + cb : ''; })() +
        '\n\n【群聊记录（最近）】\n' + (transcript || '（还没人说话）') + '\n\n' + task +
        '\n规则：\n- 不是每个人都要说话：按各自的人设、和' + me + '的关系、对这个话题感不感兴趣来决定谁开口，这一轮最多 ' + maxSp + ' 个人说话；话少的人可以一直潜水。' +
        '\n- 被 @ 到的人优先回应；@所有人 的时候大家都可能回。群成员之间也可以互相接话、@别人、拌嘴。' +
        '\n- 标着禁言中的人这一轮不能说话。' + (g.allMuted ? '\n- 现在是全员禁言：只有群主和管理员能说话。' : '') +
        '\n- 不要替' + me + '说话。每条就是一个聊天气泡，口语化，像真的群聊。' +
        '\n- 群里的操作（单独一条消息只写这一项，按人设和剧情偶尔用，不要每轮都用）：' +
        '\n  · 谁都可以：[拉人：名字]（只能拉上面成员名单以外、剧情里认识的人）、[退群]（真被气走了才用）' +
        (g.admins.length ? '\n  · 只有管理员（' + g.admins.map(function (x) { var p = wxMember(x); return p ? wxDisp(p) : ''; }).filter(Boolean).join('、') + '）可以：[禁言：名字]、[解除禁言：名字]、[踢出：名字]、[公告：新的群公告]，也可以在消息里 @所有人。管理员不能对群主' + me + '和其他管理员用禁言、踢人；以权谋私、看谁不顺眼就禁言也行，只要符合人设。' : '') +
        '\n' + stkPrompt(gct) +
        (wxPicOn() ? '\n- 可以发照片（单独一条只写这一项）：[照片：中文画面描述]，整轮最多一张。' : '') +
        calWxRule() +
        '\n输出JSON：{"messages":[{"from":"发言人名字（照抄成员名单里的名字）","text":"内容"}]}，一共' + nTxt(rc) + '条。';
      var sys = '你同时扮演一个' + W.msgWord + '群聊里的多位群成员，每个人都要符合自己的人设和说话方式。' + (W.world ? W.world : '') + ' 只输出JSON。';
      var pics = visionOn() ? await wxPicsFor(hist) : [];
      var out = await callJSONPics(sys, user, pics, PIC_NOTE_WX);
      if (chatId() !== cid || !wxGroup(gid)) return;
      var arr = listOf(out, ['messages', 'msgs', '消息', 'data']);
      var find = function (nm) {
        nm = String(nm || '').trim().replace(/^[@＠]/, ''); if (!nm) return null;
        var hit = mem.filter(function (p) { return wxDisp(p) === nm || p.name === nm || p.nick === nm || p.remark === nm; })[0];
        return hit || mem.filter(function (p) { return nm.indexOf(p.name) >= 0 || p.name.indexOf(nm) >= 0; })[0] || null;
      };
      var parts = [];
      arr.slice(0, rc[1] + 2).forEach(function (x) {
        if (!x || typeof x !== 'object') return;
        var p = find(x.from || x.name || x.author); if (!p || !grpCanTalk(g, p.id)) return;
        var tx = cleanWx(String(x.text || x.content || ''), p); if (!tx) return;
        tx = tx.replace(/\[(禁言|解除禁言|取消禁言|踢出|踢人|移出|公告|群公告|拉人|邀请|退群|退出群聊)(?:\s*[：:]\s*([^\]\n]{0,200}))?\]/g, function (all, k, arg) {
          parts.push({ type: 'gact', act: ({ 取消禁言: '解除禁言', 踢人: '踢出', 移出: '踢出', 群公告: '公告', 邀请: '拉人', 退出群聊: '退群' })[k] || k, arg: String(arg || '').trim(), who: p.id });
          return '';
        }).trim();
        if (!tx) return;
        wxSplitAll(tx, p).forEach(function (pt) {
          if (pt.type === 'text') { pt.text = cleanWx(pt.text, p); if (!pt.text) return; }
          else if (pt.type !== 'sticker' && pt.type !== 'photo') return;   // 群里先不收发红包、转账
          pt.who = p.id; parts.push(pt);
        });
      });
      if (!parts.length) { if (mode !== 'pro') toast('群里这次没人接话，再试一次', true); return; }
      var gFirst = wxThread(gid).msgs.length;
      for (var i = 0; i < parts.length; i++) {
        if (i) await sleep(400 + Math.min(1300, (parts[i].type === 'text' ? parts[i].text.length : 8) * 32));
        if (chatId() !== cid || !wxGroup(gid)) return;
        var pt = parts[i], t2 = wxThread(gid), base = { id: wxId(), from: 'them', who: pt.who, t: Date.now() };
        if (pt.type === 'gact') { grpAct(wxGroup(gid), pt); saveData(); wxInject(); refresh(); continue; }
        var gg = grpFix(wxGroup(gid)); if (gg.members.indexOf(pt.who) < 0 || !grpCanTalk(gg, pt.who)) continue;   // 这一轮中途被禁言 / 踢了的，后面的话就不说了
        if (pt.type === 'sticker') t2.msgs.push(Object.assign(base, pt));
        else if (pt.type === 'photo') { t2.msgs.push(Object.assign(base, wxPhotoMsg(pt.desc))); wxImgKick(); }
        else t2.msgs.push(Object.assign(base, { type: 'text', text: pt.text }));
        delete t2.msgs[t2.msgs.length - 1].desc;
        if (curWxChat() !== gid) t2.unread = (t2.unread || 0) + 1;
        saveData(); wxInject(); refresh();
      }
      var gm0 = wxThread(gid).msgs[gFirst]; if (gm0) calApply(out, { wx: gid, wxm: gm0.id });
    } catch (e) {
      console.warn('[小手机] 群聊回复失败', e);
      toast('群聊回复失败：' + e.message, true);
    } finally {
      delete wxBusy[gid]; setBusy(-1); refresh();
      var again = wxAgain[gid]; delete wxAgain[gid];
      if (again) wxGroupReply(gid, again);
    }
  }

  // 群成员自己做的操作：权限不够、对象不对的直接忽略
  function grpAct(g, a) {
    if (!g) return; grpFix(g);
    var actor = wxMember(a.who); if (!actor || g.members.indexOf(a.who) < 0) return;
    var an = wxDisp(actor), isAdmin = g.admins.indexOf(a.who) >= 0;
    var findIn = function (nm, pool) { nm = String(nm || '').replace(/^[@＠]/, '').trim(); if (!nm) return null; return pool.filter(function (p) { return wxDisp(p) === nm || p.name === nm || p.nick === nm || p.remark === nm; })[0] || null; };
    var mem = grpMembers(g);
    if (a.act === '退群') {
      g.members = g.members.filter(function (x) { return x !== a.who; }); g.admins = g.admins.filter(function (x) { return x !== a.who; }); g.muted = g.muted.filter(function (x) { return x !== a.who; });
      sysMsg(g.id, an + '退出了群聊'); return;
    }
    if (a.act === '拉人') {
      var d = wxData(), pool = d.contacts.concat(wxPeople()).filter(function (p) { return g.members.indexOf(p.id) < 0; });
      var tgt = findIn(a.arg, pool); if (!tgt) return;
      g.members.push(tgt.id); sysMsg(g.id, an + '邀请了' + wxDisp(tgt) + '加入群聊'); return;
    }
    if (!isAdmin) return;   // 下面这些只有管理员能做
    if (a.act === '公告') { var t = a.arg.slice(0, 300); if (!t) return; g.notice = t; sysMsg(g.id, an + '更新了群公告：' + t.slice(0, 40) + (t.length > 40 ? '…' : '')); return; }
    var target = findIn(a.arg, mem);
    if (!target || target.id === a.who || g.admins.indexOf(target.id) >= 0) return;   // 不能动群主（你不在成员表里）、管理员和自己
    var tn = wxDisp(target);
    if (a.act === '禁言') { if (g.muted.indexOf(target.id) < 0) { g.muted.push(target.id); sysMsg(g.id, an + '把' + tn + '禁言了'); } }
    else if (a.act === '解除禁言') { if (g.muted.indexOf(target.id) >= 0) { g.muted = g.muted.filter(function (x) { return x !== target.id; }); sysMsg(g.id, an + '解除了' + tn + '的禁言'); } }
    else if (a.act === '踢出') { g.members = g.members.filter(function (x) { return x !== target.id; }); g.muted = g.muted.filter(function (x) { return x !== target.id; }); sysMsg(g.id, tn + '被' + an + '移出了群聊'); }
  }

  // ---------------------------------------------------------------- AI 建群：按你的描述，从正文、世界书、柏宝书里把人找齐
  var grpAIBusy = false;
  async function grpAICreate(text) {
    if (grpAIBusy) return null;
    if (!apiReady()) { toast('先去「' + appName(appById('settings')) + ' → 副 API」填好接口', true); return null; }
    grpAIBusy = true; render(true);
    try {
      var me = wxMeReal(), d = wxData(), ctx = await buildContext();
      var friends = d.contacts.map(function (c) { return c.name + (c.nick ? '（' + c.nick + '）' : ''); }).join('、');
      var npcs = []; try { var b = bbsApi(); if (b) npcs = ((b.getSnapshot() || {}).npcs || []).map(function (x) { return x && x.name ? x.name + (x.title ? '（' + x.title + '）' : '') : ''; }).filter(Boolean); } catch (e) {}
      var out = await callJSON([{ role: 'system', content: '你是群聊创建助手，根据剧情资料帮' + me + '建一个' + WXW().msgWord + '群。只输出JSON。' },
        { role: 'user', content: ctx + '\n\n【已经是好友的人】' + (friends || '（还没有）') + (npcs.length ? '\n【柏宝书里的人物】' + npcs.join('、') : '') +
          '\n\n【' + me + '想建的群】' + text +
          '\n\n【任务】根据正文、世界书、柏宝书，找出这个群里该有的人（' + me + '自己是群主，不要列进去），只放剧情里真实存在、或者' + me + '明确要求加的人。已经是好友的人照抄名字，persona 可以留空；其他人写一份在群里用的资料。' +
          '\n输出JSON：{"name":"群名","notice":"群公告（可以空）","members":[{"name":"名字","nick":"群里用的昵称/ID（可空）","persona":"80到150字：身份、性格、说话方式、和' + me + '的关系","relation":"一句话关系"}]}' }]);
      var L = Array.isArray(out && out.members) ? out.members : [];
      var mids = [];
      L.slice(0, 30).forEach(function (x) {
        if (!x || !x.name) return;
        var nm = String(x.name).trim().slice(0, 20); if (!nm || nm === me) return;
        var c = d.contacts.filter(function (y) { return y.name === nm || y.nick === nm || y.remark === nm; })[0];
        var pp = c || wxPeople().filter(function (y) { return y.name === nm; })[0];
        if (!pp) {
          pp = { id: 'pp' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: nm, nick: String(x.nick || '').trim().slice(0, 20), remark: '', sign: '', avatar: '',
            persona: String(x.persona || '').trim().slice(0, 600), relation: String(x.relation || '').trim().slice(0, 40), source: 'group' };
          wxPeople().push(pp);
        }
        if (mids.indexOf(pp.id) < 0) mids.push(pp.id);
      });
      if (!mids.length) { toast('没找到能拉进群的人，描述写具体一点试试', true); return null; }
      return grpNew(out.name || text.slice(0, 12), mids, out.notice);
    } catch (e) { toast('建群失败：' + e.message, true); return null; }
    finally { grpAIBusy = false; render(true); }
  }

  // ---------------------------------------------------------------- 界面
  function wxGroupsView() {
    var W = WXW(), L = wxGroups();
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('群聊'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'group wxgroup' },
          h('div', { class: 'row', onclick: function () { ui.grpPick = { sel: [], name: '' }; push({ v: 'wxGroupNew' }); } }, h('div', { class: 'ic wxsimp' }, icon('people3')), '从' + W.contacts + '里选人建群', h('div', { class: 'rt' }, icon('chev'))),
          h('div', { class: 'row', onclick: function () { push({ v: 'wxGroupAI' }); } }, h('div', { class: 'ic wxsimp ai' }, icon('spark')), 'AI 建群', h('div', { class: 'rt' }, h('span', { class: 'n', text: '说一句，人自己找齐' }), icon('chev')))),
        L.length ? h('div', { class: 'grp-t', text: '我的群聊 · ' + L.length }) : null,
        L.length ? h('div', { class: 'wxlist' }, L.map(function (g) {
          return h('div', { class: 'wxrow sm', onclick: function () { push({ v: 'wxChat', id: g.id }); } }, grpAvatar(g, 40), h('div', { class: 'wxmid' }, h('div', { class: 'wxn', text: grpTitle(g) }), g.notice ? h('div', { class: 'wxp', text: g.notice }) : null));
        })) : h('div', { class: 'empty', text: '还没有群聊～\n可以从好友里挑人建，也可以跟 AI 说想建个什么群' })));
  }
  function wxGroupNewView() {
    var W = WXW(), d = wxData(), st = ui.grpPick || (ui.grpPick = { sel: [], name: '' }), addTo = st.addTo ? wxGroup(st.addTo) : null;
    var list = d.contacts.slice().sort(function (a, b) { return wxDisp(a).localeCompare(wxDisp(b), 'zh'); });
    if (addTo) list = list.filter(function (c) { return addTo.members.indexOf(c.id) < 0; });
    var nm = h('input', { type: 'text', maxlength: '30', placeholder: grpDefaultName(st.sel.map(wxMember).filter(Boolean)), value: st.name });
    nm.addEventListener('input', function () { st.name = nm.value; });
    var go = h('button', { class: 'pub', onclick: function () {
      if (!st.sel.length) { toast('先选人', true); return; }
      if (addTo) {
        st.sel.forEach(function (x) { if (addTo.members.indexOf(x) < 0) addTo.members.push(x); });
        grpSys(addTo, '你邀请了' + st.sel.map(function (x) { return wxDisp(wxMember(x)); }).join('、') + '加入群聊');
        ui.grpPick = null; pop(); toast('拉进群了'); return;
      }
      if (st.sel.length < 2) { toast('至少选两个人', true); return; }
      var g = grpNew(st.name || grpDefaultName(st.sel.map(wxMember).filter(Boolean)), st.sel, '');
      ui.grpPick = null; ui.stack = ui.stack.filter(function (x) { return x.v !== 'wxGroupNew' && x.v !== 'wxGroups'; }); push({ v: 'wxChat', id: g.id });
    } }, addTo ? '拉进群' : '建群' + (st.sel.length ? '（' + st.sel.length + '）' : ''));
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, h('button', { class: 'cancel', onclick: function () { ui.grpPick = null; pop(); } }, '取消'), wxTitle(addTo ? '拉人进群' : '选人建群'), go, xBtn()),
      h('div', { class: 'scroll' },
        addTo ? null : h('div', { class: 'form wxform' }, h('div', { class: 'fi' }, h('label', { text: '群名（不填就用成员名字）' }), nm)),
        list.length ? h('div', { class: 'wxlist' }, list.map(function (c) {
          var on = st.sel.indexOf(c.id) >= 0;
          return h('div', { class: 'wxrow sm pickrow' + (on ? ' on' : ''), onclick: function () { if (on) st.sel = st.sel.filter(function (x) { return x !== c.id; }); else st.sel.push(c.id); render(true); } },
            h('i', { class: 'pk' }), wxAvatar(wxDisp(c), c.avatar, 38), h('div', { class: 'wxmid' }, h('div', { class: 'wxn', text: wxDisp(c) })));
        })) : h('div', { class: 'empty', text: addTo ? W.contacts + '里的人都在群里了' : '还没有好友，先去加几个' })));
  }
  function wxGroupAIView() {
    var ta = h('textarea', { rows: '5', placeholder: '比如：碎影江湖开黑群，有苏宸、夜雨迟、GM·小雾，再加两个常一起下副本的玩家' }); ta.value = ui.grpAIText || '';
    ta.addEventListener('input', function () { ui.grpAIText = ta.value; });
    var go = h('button', { class: 'btn solid big', disabled: grpAIBusy ? 'disabled' : null, onclick: function () {
      var t = String(ta.value || '').trim(); if (!t) { toast('先说说想建个什么群', true); return; }
      grpAICreate(t).then(function (g) { if (!g) return; ui.grpAIText = ''; ui.stack = ui.stack.filter(function (x) { return x.v !== 'wxGroupAI' && x.v !== 'wxGroups'; }); push({ v: 'wxChat', id: g.id }); toast('群建好了：' + g.name); });
    } }, grpAIBusy ? '正在找人…' : '建群');
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('AI 建群'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'form wxform' }, h('div', { class: 'fi' }, h('label', { text: '想建个什么群？里面有谁？' }), ta,
          h('div', { class: 'hint', text: 'AI 会去正文、世界书、柏宝书里找这些人，整理好每个人在群里的资料。已经是好友的直接拉进来；还不是好友的也能进群，在群里点头像就能加好友。' }))),
        h('div', { class: 'btncol' }, go)));
  }
  function wxGroupInfoView(gid) {
    var g = wxGroup(gid); if (!g) return simpleView('群聊信息', h('div', { class: 'empty', text: '这个群不见了' }), false);
    grpFix(g);
    var mem = grpMembers(g), me = wxMeName();
    var grid = h('div', { class: 'wxggrid' },
      h('div', { class: 'gm' }, wxAvatar(me, wxMeAvatar(), 46, 'me'), h('span', { text: me }), h('em', { text: '群主' })),
      mem.map(function (p) {
        return h('div', { class: 'gm', onclick: function () { push({ v: 'wxMember', gid: gid, mid: p.id }); } }, wxAvatar(wxDisp(p), p.avatar, 46), h('span', { text: wxDisp(p) }),
          grpRole(g, p.id) ? h('em', { text: '管理员' }) : g.muted.indexOf(p.id) >= 0 ? h('em', { class: 'mute', text: '禁言' }) : null);
      }),
      h('div', { class: 'gm add', onclick: function () { ui.grpPick = { sel: [], name: '', addTo: gid }; push({ v: 'wxGroupNew' }); } }, h('div', { class: 'gplus' }, icon('plus')), h('span', { text: '拉人' })),
      mem.length ? h('div', { class: 'gm add', onclick: function () {
        actionSheet('把谁移出群聊？', mem.map(function (p) { return { text: wxDisp(p), red: true, fn: function () { grpKick(g, p.id); render(true); } }; }));
      } }, h('div', { class: 'gplus' }, icon('minus')), h('span', { text: '踢人' })) : null);
    function editRow(label, val, k, ph) {
      return h('div', { class: 'row', onclick: function () {
        ui.memEditText = { label: label, text: val || '', save: function (v) { var old = g[k]; g[k] = k === 'name' ? (v.slice(0, 30) || old) : v.slice(0, 300); if (g[k] !== old) grpSys(g, k === 'name' ? '你把群名改成了「' + g.name + '」' : '你更新了群公告'); } };
        push({ v: 'memText', id: gid });
      } }, h('span', { style: 'flex:none', text: label }), h('span', { class: 'rv grow', text: val || ph }), icon('chev'));
    }
    var allT = h('button', { class: 'tog' + (g.allMuted ? ' on' : ''), onclick: function () { g.allMuted = !g.allMuted; allT.classList.toggle('on', g.allMuted); grpSys(g, g.allMuted ? '你开启了全员禁言' : '你关闭了全员禁言'); } });
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('群聊信息（' + (mem.length + 1) + '）'), xBtn()),
      h('div', { class: 'scroll' },
        grid,
        h('div', { class: 'group wxgroup' }, editRow('群聊名称', g.name, 'name', ''), editRow('群公告', g.notice, 'notice', '未设置')),
        h('div', { class: 'grp-t', text: '群管理（你是群主）' }),
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('div', { class: 'sw' }, '全员禁言', allT), h('div', { class: 'hint', text: '开着的时候只有你和管理员能说话。单独禁言某人：点 TA 的头像。' })),
          h('div', { class: 'fi' }, h('div', { class: 'lab', text: '管理员' }), h('div', { class: 'moodchips' }, mem.map(function (p) {
            var on = g.admins.indexOf(p.id) >= 0;
            return h('button', { class: 'chip' + (on ? ' on' : ''), onclick: function () { grpAdmin(g, p.id, !on); render(true); } }, wxDisp(p));
          })), h('div', { class: 'hint', text: '点名字设为管理员 / 取消。' }))),
        h('div', { class: 'btncol' }, h('button', { class: 'btn red big', onclick: function (e) {
          var b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = '再点一次：解散群聊，聊天记录一起删掉'; return; }
          var d = wxData(); d.groups = wxGroups().filter(function (x) { return x.id !== gid; }); delete d.threads[gid];
          saveData(); wxInject(); ui.stack = ui.stack.filter(function (x) { return x.id !== gid && x.gid !== gid; }); render(true); toast('群解散了');
        } }, '解散群聊'))));
  }
  function grpKick(g, mid) {
    var p = wxMember(mid); g.members = g.members.filter(function (x) { return x !== mid; });
    g.admins = g.admins.filter(function (x) { return x !== mid; }); g.muted = g.muted.filter(function (x) { return x !== mid; });
    grpSys(g, '你把' + (p ? wxDisp(p) : '某人') + '移出了群聊');
  }
  function grpAdmin(g, mid, on) {
    var p = wxMember(mid); if (!p) return;
    if (on && g.admins.indexOf(mid) < 0) g.admins.push(mid); if (!on) g.admins = g.admins.filter(function (x) { return x !== mid; });
    grpSys(g, on ? '你把' + wxDisp(p) + '设为了管理员' : '你取消了' + wxDisp(p) + '的管理员');
  }
  function grpMute(g, mid, on) {
    var p = wxMember(mid); if (!p) return;
    if (on && g.muted.indexOf(mid) < 0) g.muted.push(mid); if (!on) g.muted = g.muted.filter(function (x) { return x !== mid; });
    grpSys(g, on ? wxDisp(p) + '被你禁言了' : '你解除了' + wxDisp(p) + '的禁言');
  }
  // 群成员资料：好友就跳到好友资料；还不是好友的可以在这里加
  function wxMemberView(gid, mid) {
    var g = wxGroup(gid), p = wxMember(mid), W = WXW();
    if (!p) return simpleView('资料', h('div', { class: 'empty', text: '这个人不见了' }), false);
    var friend = !!wxContact(mid), inG = g && grpFix(g).members.indexOf(mid) >= 0;
    var acts = [];
    if (friend) {
      acts.push(h('button', { class: 'btn solid big wxprimary', onclick: function () { ui.stack = ui.stack.filter(function (x) { return x.v !== 'wxMember'; }); push({ v: 'wxChat', id: mid }); } }, '发' + W.msgWord));
      acts.push(h('button', { class: 'btn big wxsecond', onclick: function () { push({ v: 'wxProfile', id: mid }); } }, '查看好友资料'));
    } else {
      acts.push(h('button', { class: 'btn solid big wxprimary', onclick: function () {
        var d = wxData(); d.people = wxPeople().filter(function (x) { return x.id !== mid; });
        p.source = 'group'; d.contacts.push(p); if (!d.threads[mid]) d.threads[mid] = { msgs: [], unread: 0, draft: '' };
        saveData(); toast('加到' + W.contacts + '了'); render(true);
      } }, '添加到' + W.contacts));
    }
    if (g && inG) {
      var on = g.admins.indexOf(mid) >= 0, mu = g.muted.indexOf(mid) >= 0;
      acts.push(h('button', { class: 'btn big wxsecond', onclick: function () { grpAdmin(g, mid, !on); render(true); } }, on ? '取消管理员' : '设为管理员'));
      acts.push(h('button', { class: 'btn big wxsecond', onclick: function () { grpMute(g, mid, !mu); render(true); } }, mu ? '解除禁言' : '禁言'));
      acts.push(h('button', { class: 'btn red big wxdanger', onclick: function () { grpKick(g, mid); pop(); } }, '移出群聊'));
    }
    return h('div', wxViewAttrs(),
      h('div', { class: 'topbar' }, backBtn(), wxTitle('资料'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'wxprofcard' },
          h('div', { class: 'wxprof' }, wxAvatar(wxDisp(p), p.avatar, 64), h('div', { class: 'pinfo' }, h('div', { class: 'pn', text: wxDisp(p) }),
            wxDisp(p) !== p.name ? h('div', { class: 'ps', text: '名字：' + p.name }) : null,
            g ? h('div', { class: 'ps', text: '在「' + g.name + '」里' + (grpRole(g, mid) ? ' · 管理员' : '') + (g.muted.indexOf(mid) >= 0 ? ' · 禁言中' : '') }) : null)),
          h('div', { class: 'psrc', text: (friend ? '已经是好友' : '还不是好友（群里认识的）') + (p.relation ? ' · ' + p.relation : '') }),
          h('div', { class: 'pdiv' }),
          h('div', { class: 'phd' }, h('b', { text: '人设' }), h('span', { text: '（群里扮演 TA 时用）' })),
          h('div', { class: 'wxpersona', text: p.persona || '还没有人设。' })),
        h('div', { class: 'btncol' }, acts)));
  }
  // 输入框里插「@某人」
  function grpAtSheet(gid, ta, after) {
    var g = wxGroup(gid); if (!g) return;
    actionSheet('@ 谁？', [{ text: '@所有人', fn: function () { insertAt(ta, '@所有人 '); after(); } }].concat(grpMembers(g).map(function (p) {
      return { text: '@' + wxDisp(p), fn: function () { insertAt(ta, '@' + wxDisp(p) + ' '); after(); } };
    })));
  }

    // ================================================================ 人物外貌 tag：AI 整理、批量整理、从柏宝书同步角色
  // 外貌存在哪：我 → wxData().me.look；好友 / 群友 → 各自的 .look；其他人（柏宝书同步来的）→ 这张卡的 cardCfg().looks[名字]
  function lookStore() { var c = cardCfg(); if (!c.looks || typeof c.looks !== 'object' || Array.isArray(c.looks)) c.looks = {}; return c.looks; }
  function lookTagOf(n) { var x = lookStore()[String(n || '').trim()]; return x ? String(x.tag || '').trim() : ''; }
  // 外貌名单里的人成了好友/群友：整理好的 tag 跟过去，名单里那条就功成身退
  function lookAdopt() {
    var st = lookStore(), ks = Object.keys(st); if (!ks.length) return;
    var d = wxData(), ch = 0;
    d.contacts.concat(wxPeople()).forEach(function (c) {
      var n = String(c.name || '').trim(); if (!n || !st[n]) return;
      var t = String(st[n].tag || '').trim();
      if (t && !String(c.look || '').trim()) c.look = t;
      delete st[n]; ch++;
    });
    if (ch) saveSettings();
  }
  function bbsSnap() { try { var b = bbsApi(); return b ? b.getSnapshot() : null; } catch (e) { return null; } }
  function bbsInfoText(x) {
    if (!x) return '';
    return [x.gender ? '性别：' + x.gender : '', x.age ? '年龄：' + x.age : '', x.title ? '身份：' + x.title : '', x.identity ? '身份：' + x.identity : '',
      x.appearance ? '外貌：' + x.appearance : '', x.desc ? '描述：' + x.desc : '', x.outfit ? '衣着：' + x.outfit : '', x.personality ? '性格：' + x.personality : ''].filter(Boolean).join('；');
  }
  // 所有能整理外貌的人（去重）
  function lookPeople() {
    var d = wxData(), me = wxMeReal(), out = [], seen = {};
    function add(o) { if (!o.name || seen[o.name]) return; seen[o.name] = 1; out.push(o); }
    var sn = bbsSnap();
    add({ key: 'me', name: me, kind: '我', tag: String(d.me.look || '').trim(), info: [userPersona().slice(0, 500), sn && sn.protagonist ? bbsInfoText(sn.protagonist) : ''].filter(Boolean).join('\n') });
    d.contacts.forEach(function (c) { add({ key: 'c:' + c.id, name: c.name, kind: '好友', tag: String(c.look || '').trim(), info: [String(c.persona || '').slice(0, 500), c.relation ? '关系：' + c.relation : '', bbsInfoText(bbsNpc(c.name))].filter(Boolean).join('\n') }); });
    wxPeople().forEach(function (c) { add({ key: 'c:' + c.id, name: c.name, kind: '群友', tag: String(c.look || '').trim(), info: [String(c.persona || '').slice(0, 500), bbsInfoText(bbsNpc(c.name))].filter(Boolean).join('\n') }); });
    var st = lookStore();
    Object.keys(st).forEach(function (n) { add({ key: 's:' + n, name: n, kind: '柏宝书', tag: String(st[n].tag || '').trim(), info: st[n].info || bbsInfoText(bbsNpc(n)) }); });
    return out;
  }
  function lookSet(key, tag) {
    var d = wxData(); tag = String(tag || '').trim();
    if (key === 'me') { d.me.look = tag; saveData(); return; }
    if (key.indexOf('c:') === 0) { var p = wxMember(key.slice(2)); if (p) { p.look = tag; saveData(); } return; }
    if (key.indexOf('s:') === 0) { var st = lookStore(), n = key.slice(2); if (!st[n]) st[n] = {}; st[n].tag = tag; st[n].t = Date.now(); saveSettings(); }
  }
  // 从柏宝书同步角色：把柏宝书里的人物（和他们的外貌描述）收进这张卡的外貌表
  function lookSyncBbs() {
    var sn = bbsSnap();
    if (!sn) { toast('没连上柏宝书', true); return 0; }
    var st = lookStore(), d = wxData(), added = 0, upd = 0;
    (sn.npcs || []).forEach(function (x) {
      if (!x || !x.name) return;
      var nm = String(x.name).trim();
      if (d.contacts.some(function (c) { return c.name === nm; }) || wxPeople().some(function (c) { return c.name === nm; })) return;   // 好友和群友各管各的
      var info = bbsInfoText(x);
      if (!st[nm]) { st[nm] = { tag: '', info: info, from: 'bbs', t: Date.now() }; added++; }
      else if (info && st[nm].info !== info) { st[nm].info = info; upd++; }
    });
    saveSettings();
    toast(added || upd ? '从柏宝书同步了：新加 ' + added + ' 个' + (upd ? '，更新 ' + upd + ' 个的资料' : '') : '柏宝书里的人都同步过了');
    return added;
  }
  // 让 AI 按资料写外貌 tag（走生图的「提示词 API」）；一次最多 5 个人
  async function lookGen(list) {
    var preset = cardCfg().preset;
    var style = { modern: '现代', xianxia: '古风仙侠', ancient: '古代古风（没有仙侠法术）', game: '网游武侠' }[preset] || '现代';
    var wb = ''; try { wb = await worldInfoText(list.map(function (x) { return x.name; }).join(' ')); } catch (e) {}
    var out = await callJSON([{ role: 'system', content: '你是 NovelAI 角色外貌 tag 助手：根据人物资料写英文 danbooru 风格的外貌 tag。只输出JSON。' },
      { role: 'user', content: '【世界观】' + style + '\n' + (wb ? '【世界书（节选）】\n' + wb.slice(0, 6000) + '\n' : '') +
        '\n【要整理的人】\n' + list.map(function (x) { return '■ ' + x.name + (x.kind === '我' ? '（主角本人）' : '') + '\n' + (x.info || '（没有资料，只能按名字和世界观推测，写保守一点）'); }).join('\n\n') +
        '\n\n【要求】每人一串英文 tag，只写外貌和平时的穿着：性别（male / female）、年龄感、发型发色、瞳色、身形、脸上的特征、常穿的衣服和配饰；不要写动作、表情、场景、画风，也不要写 1boy / 1girl 这种人数 tag。资料里没提到的就按身份和世界观合理补全，别乱加夸张特征。' +
        '\n输出JSON：{"looks":[{"name":"照抄名字","tag":"english, tags"}]}' }], imgApi());
    var L = Array.isArray(out && out.looks) ? out.looks : [];
    var got = 0;
    list.forEach(function (x) {
      var hit = L.filter(function (y) { return y && String(y.name || '').trim() === x.name; })[0] || null;
      var tag = hit && String(hit.tag || '').replace(/\s+/g, ' ').trim();
      if (tag) { x.newTag = tag.slice(0, 400); got++; }
    });
    return got;
  }
  // 单个人：编辑资料里的「AI 整理」
  async function lookOne(person, onDone) {
    if (!imgApiReady()) { toast('先去「副 API → 生图」设好提示词 API（或者文字 API）', true); return; }
    toast('整理中…');
    try {
      var n = await lookGen([person]);
      if (!n) { toast('没整理出来，再按一次试试', true); return; }
      onDone(person.newTag);
      toast('整理好了，看看合不合适再保存');
    } catch (e) { toast('整理失败：' + e.message, true); }
  }

  // ---------------------------------------------------------------- 批量整理外貌 tag
  var lookRun = null;
  function lookBatchView() {
    var all = lookPeople(), st = ui.lookSel || (ui.lookSel = { sel: null, q: '' });
    if (!st.sel) st.sel = all.filter(function (x) { return !x.tag; }).map(function (x) { return x.key; });
    var q = String(st.q || '').trim();
    var L = q ? all.filter(function (x) { return (x.name + x.kind + x.tag).indexOf(q) >= 0; }) : all;
    var noTag = all.filter(function (x) { return !x.tag; }).length;
    var box = h('div', { class: 'wblist lookbox' }, L.map(function (x) {
      var on = st.sel.indexOf(x.key) >= 0;
      return h('div', { class: 'lkrow' + (on ? ' on' : '') },
        h('button', { class: 'lkck', onclick: function () { if (on) st.sel = st.sel.filter(function (k) { return k !== x.key; }); else st.sel.push(x.key); render(true); } }, h('i')),
        h('div', { class: 'lkm', onclick: function () { ui.memEditText = { label: x.name + ' 的外貌 tag', text: x.tag, save: function (v) { lookSet(x.key, v); } }; push({ v: 'memText', id: '' }); } },
          h('div', { class: 'lkn' }, h('b', { text: x.name }), h('span', { class: 'lkk', text: x.kind })),
          h('div', { class: 'lkt' + (x.tag ? '' : ' none'), text: x.tag || '还没有外貌' })));
    }));
    var qi = h('input', { type: 'text', class: 'lkq', placeholder: '搜名字…', value: st.q || '' });
    qi.addEventListener('input', function () { st.q = qi.value; var pos = qi.selectionStart; render(true); var q2 = panel.querySelector('.lkq'); if (q2) { q2.focus(); try { q2.setSelectionRange(pos, pos); } catch (e) {} } });
    var running = !!lookRun;
    var go = h('button', { class: 'btn solid big', disabled: running || !st.sel.length ? 'disabled' : null, onclick: async function () {
      if (!imgApiReady()) { toast('先设好提示词 API', true); return; }
      var todo = all.filter(function (x) { return st.sel.indexOf(x.key) >= 0; });
      lookRun = { done: 0, total: todo.length, ok: 0 }; render(true);
      try {
        for (var i = 0; i < todo.length; i += 5) {
          var part = todo.slice(i, i + 5);
          try { await lookGen(part); } catch (e) { toast('有一批失败了：' + e.message, true); }
          part.forEach(function (x) { if (x.newTag) { lookSet(x.key, x.newTag); lookRun.ok++; } });
          lookRun.done = Math.min(todo.length, i + 5); render(true);
        }
        toast('整理好了 ' + lookRun.ok + ' 个人；点名字可以改');
        st.sel = [];
      } finally { lookRun = null; render(true); }
    } }, running ? '整理中… ' + lookRun.done + ' / ' + lookRun.total : '整理选中的 ' + st.sel.length + ' 个人');
    return h('div', { class: 'view' },
      h('div', { class: 'topbar' }, backBtn(), h('div', { class: 'c', text: '批量整理外貌tag' }), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'form' },
          h('div', { class: 'fi' }, h('div', { class: 'lkhead' }, h('span', { text: '共 ' + all.length + ' 人 · ' + noTag + ' 人还没有外貌' }),
            h('button', { class: 'mini', onclick: function () { lookSyncBbs(); render(true); } }, '从柏宝书同步角色')),
            all.length > 6 ? qi : null,
            h('div', { class: 'wbentbtn' },
              h('button', { class: 'btn', onclick: function () { st.sel = all.filter(function (x) { return !x.tag; }).map(function (x) { return x.key; }); render(true); } }, '只选没外貌的'),
              h('button', { class: 'btn', onclick: function () { st.sel = all.map(function (x) { return x.key; }); render(true); } }, '全选'),
              h('button', { class: 'btn', onclick: function () { st.sel = []; render(true); } }, '全不选')),
            box,
            h('div', { class: 'hint', text: '整理会读每个人的人设、柏宝书里的外貌和衣着、世界书，写成 NAI 的外貌 tag；已经有的会被覆盖，所以默认只勾没外貌的。点名字可以自己改。' })),
          h('div', { class: 'btncol' }, go))));
  }

    // ---------------------------------------------------------------- 日历 / 黄历
  // 一切日子都落在真实的公历日期上（YYYY-MM-DD）：现代版按公历排，古代版按农历排，
  // 剧情里的架空年号（玄昭十五年）锚到一个真实的农历年上，这样月大月小、闰月、节气都有了着落。
  var CAL_MN = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '腊月'];
  var CAL_GMN = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  var CAL_K = {
    yue: { m: '约定', a: '有约', c: 'k-yue' },
    ji: { m: '纪念日', a: '纪念', c: 'k-ji' },
    sr: { m: '生日', a: '生辰', c: 'k-sr' },
    note: { m: '备注', a: '记事', c: 'k-note' }
  };
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function calIso(dt) { return dt.getFullYear() + '-' + p2(dt.getMonth() + 1) + '-' + p2(dt.getDate()); }
  function calDt(iso) { var p = String(iso).split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function calAdd(iso, n) { var d = calDt(iso); d.setDate(d.getDate() + n); return calIso(d); }
  function calDiff(a, b) { return Math.round((calDt(b) - calDt(a)) / 864e5); }
  function calDayName(d) { var t = '一二三四五六七八九十'; return d <= 10 ? '初' + t.charAt(d - 1) : d < 20 ? '十' + t.charAt(d - 11) : d === 20 ? '二十' : d < 30 ? '廿' + t.charAt(d - 21) : '三十'; }
  function calMonName(m, leap) { return (leap ? '闰' : '') + CAL_MN[m - 1]; }
  function cnStr(n) { var t = '〇一二三四五六七八九'; if (n < 10) return t.charAt(n); if (n < 20) return '十' + (n % 10 ? t.charAt(n % 10) : ''); if (n < 100) return t.charAt(Math.floor(n / 10)) + '十' + (n % 10 ? t.charAt(n % 10) : ''); return String(n); }
  var CAL_CN = { '〇': 0, '零': 0, '一': 1, '二': 2, '两': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
  function cnInt(s) {
    s = String(s || '').replace(/^初/, ''); if (/^\d+$/.test(s)) return +s; if (s === '元' || s === '正') return 1;
    if (s.length > 1 && !/[十百廿卅]/.test(s)) { var q = ''; for (var j = 0; j < s.length; j++) { if (!(s.charAt(j) in CAL_CN)) return 0; q += CAL_CN[s.charAt(j)]; } return +q; }
    var n = 0, cur = 0, ok = false;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch in CAL_CN) { cur = CAL_CN[ch]; ok = true; }
      else if (ch === '十') { n += (cur || 1) * 10; cur = 0; ok = true; }
      else if (ch === '百') { n += (cur || 1) * 100; cur = 0; ok = true; }
      else if (ch === '廿') { n += 20; cur = 0; ok = true; }
      else if (ch === '卅') { n += 30; cur = 0; ok = true; }
      else return 0;
    }
    return ok ? n + cur : 0;
  }

  // 农历：交给浏览器自带的 chinese 历法
  var calLF = null, calLC = {};
  function calLunar(iso) {
    if (calLC[iso] !== undefined) return calLC[iso];
    var r = null;
    try {
      if (!calLF) calLF = new Intl.DateTimeFormat('en-u-ca-chinese', { year: 'numeric', month: 'numeric', day: 'numeric' });
      var o = {}; calLF.formatToParts(calDt(iso)).forEach(function (x) { o[x.type] = x.value; });
      var m = parseInt(o.month, 10), d = parseInt(o.day, 10), y = parseInt(o.relatedYear || o.year, 10);
      if (!(y > 1000)) { var g = calDt(iso); y = g.getFullYear() - (m >= 10 && g.getMonth() < 3 ? 1 : 0); }
      if (m >= 1 && m <= 12 && d >= 1 && d <= 30) r = { y: y, m: m, d: d, leap: /bis|闰|leap|L$/i.test(String(o.month)) };
    } catch (e) { r = null; }
    calLC[iso] = r; return r;
  }
  var calLY = {};
  function calLYear(ry) {
    if (calLY[ry]) return calLY[ry];
    var months = [], cur = null, iso = ry + '-01-10', end = (ry + 1) + '-03-05';
    for (; iso <= end; iso = calAdd(iso, 1)) {
      var L = calLunar(iso); if (!L) return null;
      if (L.y !== ry) { cur = null; continue; }
      if (!cur || cur.m !== L.m || cur.leap !== L.leap) { cur = { m: L.m, leap: L.leap, start: calAdd(iso, 1 - L.d), len: 0 }; months.push(cur); }
      cur.len = Math.max(cur.len, L.d);
    }
    return months.length ? (calLY[ry] = months) : null;
  }
  function calLFind(ry, m, leap) { var Y = calLYear(ry); if (!Y) return null; return Y.filter(function (x) { return x.m === m && !!x.leap === !!leap; })[0] || null; }
  function calL2Iso(ry, m, d, leap) { var M = calLFind(ry, m, leap) || calLFind(ry, m, false); if (!M) return null; return calAdd(M.start, Math.min(Math.max(1, d), M.len) - 1); }

  // 二十四节气（寿星公式，21 世纪够用）
  var CAL_TN = ['小寒', '大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种', '夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪', '冬至'];
  var CAL_TC = [5.4055, 20.12, 3.87, 18.73, 5.63, 20.646, 4.81, 20.1, 5.52, 21.04, 5.678, 21.37, 7.108, 22.83, 7.5, 23.13, 7.646, 23.042, 8.318, 23.438, 7.438, 22.36, 7.18, 21.94];
  var calTS = {};
  function calTerms(gy) {
    if (calTS[gy]) return calTS[gy];
    var Y = gy % 100, o = {};
    CAL_TC.forEach(function (c, i) {
      var d = Math.floor(Y * 0.2422 + c) - (i < 4 ? Math.floor((Y - 1) / 4) : Math.floor(Y / 4));
      o[gy + '-' + p2(Math.floor(i / 2) + 1) + '-' + p2(d)] = CAL_TN[i];
    });
    return (calTS[gy] = o);
  }
  function calTerm(iso) { return calTerms(+iso.slice(0, 4))[iso] || ''; }

  // ---------- 节日表
  var FEST_M = [
    { id: 'm_yd', n: '元旦', g: [1, 1], t: '新年第一天，适合许个小愿望，也适合赖床。' },
    { id: 'm_qr', n: '情人节', g: [2, 14], t: '玫瑰和巧克力的日子，给重要的人留一点时间。', ask: 'date' },
    { id: 'm_fn', n: '妇女节', g: [3, 8], t: '国际劳动妇女节，女生们放半天假的那天。' },
    { id: 'm_yr', n: '愚人节', g: [4, 1], t: '今天听到的话都要打个问号，小心被整蛊。' },
    { id: 'm_ld', n: '劳动节', g: [5, 1], t: '五一小长假，出门看人山人海，还是在家躺平？' },
    { id: 'm_520', n: '520', g: [5, 20], t: '「我爱你」的谐音，网络情人节，表白正当时。', ask: 'date' },
    { id: 'm_mq', n: '母亲节', nth: [5, 2, 0], t: '五月的第二个星期天，记得给妈妈打个电话。' },
    { id: 'm_et', n: '儿童节', g: [6, 1], t: '大朋友也能过的节，今天允许幼稚。' },
    { id: 'm_fq', n: '父亲节', nth: [6, 3, 0], t: '六月的第三个星期天，老爸嘴上不说，心里会记着。' },
    { id: 'm_js', n: '教师节', g: [9, 10], t: '给老师道一声辛苦，或者想起某个印象很深的老师。' },
    { id: 'm_gq', n: '国庆', g: [10, 1], t: '十一黄金周的第一天，景点和高速都会很热闹。' },
    { id: 'm_ws', n: '万圣夜', g: [10, 31], t: '不给糖就捣蛋，扮成什么都不奇怪的一晚。', ask: 'together' },
    { id: 'm_s11', n: '双十一', g: [11, 11], t: '购物车清空日，也被叫作光棍节。' },
    { id: 'm_pa', n: '平安夜', g: [12, 24], t: '送个苹果，挂好袜子，等圣诞老人来。', ask: 'date' },
    { id: 'm_sd', n: '圣诞', g: [12, 25], t: '彩灯、圣诞树和礼物，街上到处是叮叮当。', ask: 'date' },
    { id: 'm_kn', n: '跨年', g: [12, 31], t: '一年的最后一天，一起倒数等零点吧。', ask: 'together' },
    { id: 'm_xn', n: '小年', l: [12, 23], t: '腊月廿三，祭灶扫尘，年味一下子浓起来。' },
    { id: 'm_cx', n: '除夕', eve: 1, t: '年三十，吃年夜饭、守岁、等零点的烟花。', ask: 'together' },
    { id: 'm_cj', n: '春节', l: [1, 1], t: '农历新年，拜年、收红包，见谁都说「过年好」。', ask: 'together' },
    { id: 'm_yx', n: '元宵', l: [1, 15], t: '正月十五，吃汤圆、看花灯、猜灯谜。', ask: 'together' },
    { id: 'm_qm', n: '清明', term: '清明', t: '踏青扫墓的日子，常常会下点小雨。' },
    { id: 'm_dw', n: '端午', l: [5, 5], t: '吃粽子、看龙舟，甜粽咸粽之争又开始了。' },
    { id: 'm_qx', n: '七夕', l: [7, 7], t: '牛郎织女鹊桥相会，中国的情人节。', ask: 'date' },
    { id: 'm_zy', n: '中元', l: [7, 15], t: '七月半，祭祖的日子，老人家说晚上早点回家。' },
    { id: 'm_zq', n: '中秋', l: [8, 15], t: '吃月饼、赏月亮，团团圆圆。', ask: 'together' },
    { id: 'm_cy', n: '重阳', l: [9, 9], t: '登高、赏菊、敬老的日子。' },
    { id: 'm_dz', n: '冬至', term: '冬至', t: '白天最短的一天，北方吃饺子，南方吃汤圆。' },
    { id: 'm_lb', n: '腊八', l: [12, 8], t: '喝一碗腊八粥，过年就算开了头。' }
  ];
  var FEST_A = [
    { id: 'a_yr', n: '元日', l: [1, 1], p: '爆竹声中一岁除，春风送暖入屠苏。', by: '王安石《元日》', ask: 'together' },
    { id: 'a_rr', n: '人日', l: [1, 7], p: '入春才七日，离家已二年。', by: '薛道衡《人日思归》' },
    { id: 'a_sy', n: '上元', l: [1, 15], p: '月上柳梢头，人约黄昏后。', by: '欧阳修《生查子·元夕》', ask: 'date' },
    { id: 'a_hz', n: '花朝', l: [2, 12], t: '百花的生日。剪彩绸系在花枝上，扑蝶踏青正当时。', ask: 'together' },
    { id: 'a_ss', n: '上巳', l: [3, 3], p: '三月三日天气新，长安水边多丽人。', by: '杜甫《丽人行》', ask: 'together' },
    { id: 'a_hs', n: '寒食', term: '清明', off: -1, p: '春城无处不飞花，寒食东风御柳斜。', by: '韩翃《寒食》' },
    { id: 'a_qm', n: '清明', term: '清明', p: '清明时节雨纷纷，路上行人欲断魂。', by: '杜牧《清明》' },
    { id: 'a_dw', n: '端午', l: [5, 5], p: '节分端午自谁言，万古传闻为屈原。', by: '文秀《端午》' },
    { id: 'a_qx', n: '七夕', l: [7, 7], p: '金风玉露一相逢，便胜却人间无数。', by: '秦观《鹊桥仙》', ask: 'date' },
    { id: 'a_zy', n: '中元', l: [7, 15], p: '绛节飘飖宫国来，中元朝拜上清回。', by: '李商隐《中元作》' },
    { id: 'a_zq', n: '中秋', l: [8, 15], p: '但愿人长久，千里共婵娟。', by: '苏轼《水调歌头》', ask: 'together' },
    { id: 'a_cy', n: '重阳', l: [9, 9], p: '独在异乡为异客，每逢佳节倍思亲。', by: '王维《九月九日忆山东兄弟》', ask: 'together' },
    { id: 'a_dz', n: '冬至', term: '冬至', p: '天时人事日相催，冬至阳生春又来。', by: '杜甫《小至》' },
    { id: 'a_lb', n: '腊八', l: [12, 8], p: '今朝佛粥更相馈，反觉江村节物新。', by: '陆游《十二月八日步至西村》' },
    { id: 'a_jz', n: '祭灶', l: [12, 24], p: '古传腊月二十四，灶君朝天欲言事。', by: '范成大《祭灶词》' },
    { id: 'a_cx', n: '除夕', eve: 1, p: '儿童强不睡，相守夜欢哗。', by: '苏轼《守岁》', ask: 'together' }
  ];
  function festWhen(f, anc) {
    if (f.g) return f.g[0] + '月' + f.g[1] + '日';
    if (f.l) return (anc ? '' : '农历') + calMonName(f.l[0]) + calDayName(f.l[1]);
    if (f.nth) return f.nth[0] + '月第' + f.nth[1] + '个周日';
    if (f.term) return f.off ? f.term + '前一天' : '节气';
    if (f.eve) return '腊月最后一天';
    if (f.cal) return (f.cal === 'l' ? (anc ? '' : '农历') + calMonName(f.m) + calDayName(f.d) : f.m + '月' + f.d + '日');
    return '';
  }

  // ---------- 数据：节日开关、自加节日跟着卡走；日程跟着聊天走
  function calCfg() { var c = cardCfg(); if (!c.cal || typeof c.cal !== 'object') c.cal = {}; var x = c.cal; if (!x.off || typeof x.off !== 'object') x.off = {}; if (!Array.isArray(x.fests)) x.fests = []; return x; }
  function calData() { var d = wxData(); if (!d.cal || typeof d.cal !== 'object') d.cal = {}; var c = d.cal; if (!Array.isArray(c.ev)) c.ev = []; if (!c.yl || typeof c.yl !== 'object') c.yl = {}; return c; }

  function calFestOn(iso, mode) {
    var cfg = calCfg(), dt = calDt(iso), gm = dt.getMonth() + 1, gd = dt.getDate(), L = calLunar(iso), out = [];
    (mode === 'ancient' ? FEST_A : FEST_M).forEach(function (f) {
      if (cfg.off[f.id]) return;
      var hit = false;
      if (f.g) hit = f.g[0] === gm && f.g[1] === gd;
      else if (f.l) hit = !!L && !L.leap && L.m === f.l[0] && L.d === f.l[1];
      else if (f.nth) hit = f.nth[0] === gm && dt.getDay() === f.nth[2] && Math.ceil(gd / 7) === f.nth[1];
      else if (f.term) hit = calTerm(calAdd(iso, -(f.off || 0))) === f.term;
      else if (f.eve) { var N = calLunar(calAdd(iso, 1)); hit = !!N && N.m === 1 && N.d === 1 && !N.leap; }
      if (hit) out.push({ id: f.id, name: f.n, text: f.t || '', poem: f.p || '', by: f.by || '', ask: f.ask || '' });
    });
    cfg.fests.forEach(function (f) {
      if (!f || f.kind === 'sr') return;
      var hit = f.cal === 'l' ? (!!L && !L.leap && L.m === f.m && L.d === f.d) : (gm === f.m && gd === f.d);
      if (hit) out.push({ id: f.id, name: f.name, text: f.note || '', src: f.src || 'manual', custom: f });
    });
    return out;
  }
  // 当天的日程（约定、纪念日、生日、备注）；世界书里找来的角色生日也在这里
  function calEvOn(iso) {
    var L = null, md = iso.slice(5), out = [];
    function lm(e) { L = L || calLunar(iso); return !!L && !L.leap && L.m === e.lm && L.d === e.ld; }
    var chat = (ST().chat || []);
    calData().ev.forEach(function (e) {
      if (!e || !e.date) return;
      if (e.mes != null) { var mm = chat[e.mes]; if (!mm || (mm.swipe_id || 0) !== e.sw) return; }
      var hit = e.rep === 'y' ? (iso >= e.date && e.date.slice(5) === md) : e.rep === 'ly' ? (iso >= e.date && lm(e)) : e.date === iso;
      if (hit) out.push(e);
    });
    calCfg().fests.forEach(function (f) {
      if (!f || f.kind !== 'sr') return;
      var hit = f.cal === 'l' ? lm({ lm: f.m, ld: f.d }) : (+md.slice(0, 2) === f.m && +md.slice(3) === f.d);
      if (hit) out.push({ id: f.id, kind: 'sr', title: (f.who || f.name) + (f.cal === 'l' ? '的生辰' : '的生日'), who: f.who || '', desc: f.note || '', src: 'wb', card: f });
    });
    return out;
  }

  // ---------- 「今天」是哪天：先看柏宝书的剧情时间，认不出来就用现实日期
  var CAL_LRE = /(闰)?(十[一二]|[正一二三四五六七八九十冬腊元])月\s*(初[一二三四五六七八九十]|二十[一二三四五六七八九]?|廿[一二三四五六七八九]?|十[一二三四五六七八九]?|三十|卅)/;
  var CAL_YRE = /[^\s，,。；;:：·|｜\/（(]{0,12}?(?:[元一二三四五六七八九十百零〇两\d]+|[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥])年/g;
  function calParse(raw) {
    raw = String(raw || ''); if (!raw) return null;
    var m = /(\d{4})\s*[年\/.\-]\s*(\d{1,2})\s*[月\/.\-]\s*(\d{1,2})/.exec(raw);
    if (m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31) return { kind: 'g', iso: m[1] + '-' + p2(+m[2]) + '-' + p2(+m[3]) };
    m = /(\d{1,2})\s*月\s*(\d{1,2})\s*[日号]/.exec(raw);
    if (m && +m[1] >= 1 && +m[1] <= 12 && +m[2] >= 1 && +m[2] <= 31) return { kind: 'g', md: [+m[1], +m[2]] };
    m = CAL_LRE.exec(raw);
    if (m) {
      var ys = raw.slice(0, m.index).match(CAL_YRE), mm = { '正': 1, '元': 1, '冬': 11, '腊': 12 }[m[2]] || cnInt(m[2]), dd = cnInt(m[3]);
      if (mm >= 1 && mm <= 12 && dd >= 1 && dd <= 30) return { kind: 'l', label: ys ? ys[ys.length - 1] : '', m: mm, d: dd, leap: !!m[1] };
    }
    return null;
  }
  function calYearNo(label) { var m = /^(.*?)([元一二三四五六七八九十百零〇两\d]+)年$/.exec(String(label || '')); if (!m) return null; var n = cnInt(m[2]); return n ? { pre: m[1], n: n } : null; }
  function calGz(ry) { var i = ((ry - 4) % 60 + 60) % 60; return '甲乙丙丁戊己庚辛壬癸'.charAt(i % 10) + '子丑寅卯辰巳午未申酉戌亥'.charAt(i % 12); }
  function calRealRy() { var L = calLunar(calIso(new Date())); return L ? L.y : new Date().getFullYear(); }
  // 架空年号 → 真实农历年：第一次见到的年号锚在今年，后面同一年号按数字推，换了年号就当是下一年
  function calRy(label) {
    var c = calData(), base = calRealRy(), ry;
    if (!label) return c.cur != null ? c.cur : base;
    if (c.yl[label] != null) { if (c.cur !== c.yl[label]) { c.cur = c.yl[label]; saveData(); } return c.yl[label]; }
    var gz = /^([甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥])年$/.exec(label);
    if (gz) { var ref = c.cur != null ? c.cur : base; for (var k = 0; k <= 30 && ry == null; k++) { if (calGz(ref + k) === gz[1]) ry = ref + k; else if (calGz(ref - k) === gz[1]) ry = ref - k; } }
    else {
      var n1 = calYearNo(label);
      Object.keys(c.yl).forEach(function (l0) { var n0 = calYearNo(l0); if (n0 && n1 && n0.pre === n1.pre) ry = c.yl[l0] + (n1.n - n0.n); });
      if (ry == null) ry = c.cur != null ? c.cur + 1 : base;
    }
    c.yl[label] = ry; c.cur = ry; saveData();
    return ry;
  }
  function calYearLabel(ry) {
    var c = calData(), l, best = null, gap = 1e9;
    for (l in c.yl) if (c.yl[l] === ry) return l;
    for (l in c.yl) {
      var n = calYearNo(l), k = ry - c.yl[l];
      if (n && n.pre && n.n + k > 0 && Math.abs(k) < gap) { gap = Math.abs(k); best = n.pre + (n.n + k === 1 ? '元' : cnStr(n.n + k)) + '年'; }
    }
    return best || calGz(ry) + '年';
  }
  function calToday() {
    var c = calData(), sp = calParse(storyTime()), iso = null, kind = '';
    if (sp && sp.kind === 'g') { iso = sp.iso || ((c.last && c.last.kind === 'g' ? c.last.iso.slice(0, 4) : String(new Date().getFullYear())) + '-' + p2(sp.md[0]) + '-' + p2(sp.md[1])); kind = 'g'; }
    else if (sp && sp.kind === 'l') { iso = calL2Iso(calRy(sp.label), sp.m, sp.d, sp.leap); kind = 'l'; }
    if (iso) {
      if (!c.last || c.last.iso !== iso || c.last.kind !== kind) { c.last = { iso: iso, kind: kind }; saveData(); }
      return { iso: iso, kind: kind, story: true };
    }
    if (c.last && c.last.iso) return { iso: c.last.iso, kind: c.last.kind, story: true, stale: true };
    return { iso: calIso(new Date()), kind: '', story: false };
  }
  function calMode() {
    var x = calCfg().mode;
    if (x !== 'modern' && x !== 'ancient') {
      var t = calToday();
      x = t.kind === 'l' ? 'ancient' : t.kind === 'g' ? 'modern' : (['modern', 'game'].indexOf(cardCfg().preset) >= 0 ? 'modern' : 'ancient');
    }
    if (x === 'ancient' && !calLunar(calIso(new Date()))) x = 'modern';   // 这台设备算不了农历
    return x;
  }
  function calLabel(iso, mode) {
    var L = calLunar(iso);
    if (mode === 'ancient' && L) return calMonName(L.m, L.leap) + calDayName(L.d);
    return (+iso.slice(5, 7)) + '月' + (+iso.slice(8)) + '日';
  }
  function calRel(n, anc) { return n === 0 ? (anc ? '今日' : '今天') : n === 1 ? (anc ? '明日' : '明天') : n === 2 ? (anc ? '后日' : '后天') : n === -1 ? (anc ? '昨日' : '昨天') : n > 0 ? n + ' 天后' : (-n) + ' 天前'; }

  // ---------- 黄历宜忌（小彩蛋，按日子算，不花 API）
  var CAL_YI = ['会友', '出行', '赏花', '煮茶', '听曲', '对弈', '写信', '沐浴', '裁衣', '祈福', '读书', '踏青', '纳财', '访友', '抚琴', '小酌', '作画', '求签', '晒书', '酿酒', '放纸鸢', '逛市集', '登高', '赴约'];
  var CAL_JI = ['远行', '争执', '动土', '熬夜', '借钱', '博戏', '搬家', '嫁娶', '开市', '置产', '贪杯', '翻旧账', '说重话', '涉水', '晚归'];
  var CAL_YI_X = ['闭关', '炼丹', '论道', '御剑', '采药', '画符'], CAL_JI_X = ['渡劫', '斗法', '强行破境', '夺宝'];
  function calYiJi(iso) {
    var x = cardCfg().preset === 'xianxia', Y = CAL_YI.concat(x ? CAL_YI_X : []), J = CAL_JI.concat(x ? CAL_JI_X : []), s = hashN('yj' + iso) || 7;
    function rnd() { s = (s * 1103515245 + 12345) & 0x7fffffff; return s; }
    function pick(L, n) { var a = L.slice(), o = []; while (o.length < n && a.length) o.push(a.splice(rnd() % a.length, 1)[0]); return o; }
    return { yi: pick(Y, 3), ji: pick(J, 2) };
  }

  // ---------- 主页那一行小提醒 & 给 AI 的日历摘要
  function calHomeLine() {
    try {
      if (!chatId() || cardCfg().apps.indexOf('calendar') < 0) return null;
      var t = calToday(), mode = calMode(), anc = mode === 'ancient';
      var E = calEvOn(t.iso), F = calFestOn(t.iso, mode);
      function evTxt(e, pre) {
        if (e.kind === 'yue') return pre + (e.who ? (anc ? '与' : '和') + e.who : '') + (anc ? '有约：' : '约好了：') + (e.title || '');
        if (e.kind === 'sr') return pre + (anc ? '是' : '是') + (e.who ? e.who + (anc ? '的生辰' : '的生日') : e.title);
        return pre + '：' + (e.title || CAL_K[e.kind].m);
      }
      if (E.length) return evTxt(E[0], anc ? '今日' : '今天');
      if (F.length) {
        var f = F[0], q = f.ask === 'date' ? (anc ? ' · 可要约 TA？' : ' · 要不要约 TA？') : f.ask === 'together' ? (anc ? ' · 可要寻人同过？' : ' · 要不要找人一起过？') : '';
        return (anc ? '今日' : '今天是') + f.name + q;
      }
      var E2 = calEvOn(calAdd(t.iso, 1)).filter(function (e) { return e.kind === 'yue' || e.kind === 'sr'; });
      if (E2.length) return evTxt(E2[0], anc ? '明日' : '明天');
    } catch (e) { console.warn('[小手机] 日历', e); }
    return null;
  }
  function calBlock() {
    try {
      if (!chatId()) return '';
      var t = calToday(), mode = calMode(), anc = mode === 'ancient', lines = [];
      var F0 = calFestOn(t.iso, mode).map(function (f) { return f.name; }), T0 = calTerm(t.iso);
      var head = '今天：' + calLabel(t.iso, mode) + (anc ? '' : '（周' + '日一二三四五六'.charAt(calDt(t.iso).getDay()) + '）') + (F0.length ? '，' + F0.join('、') : '') + (T0 && F0.indexOf(T0) < 0 ? '，' + T0 : '');
      for (var i = 0; i <= 14; i++) {
        var iso = calAdd(t.iso, i), rel = calRel(i, anc);
        calEvOn(iso).forEach(function (e) {
          var K = CAL_K[e.kind] || CAL_K.note;
          lines.push('- ' + calLabel(iso, mode) + '（' + rel + '）〔' + K.m + '〕' + (e.who ? '和' + e.who + '：' : '') + (e.title || '') + (e.desc ? '——' + String(e.desc).slice(0, 80) : ''));
        });
        if (i > 0) calFestOn(iso, mode).forEach(function (f) { if (lines.length < 12) lines.push('- ' + calLabel(iso, mode) + '（' + rel + '）' + f.name); });
      }
      return '【日历】\n' + head + (lines.length ? '\n近期：\n' + lines.slice(0, 12).join('\n') : '') + '\n（这些日子可以自然地提起或记挂着，不必每次都说。）';
    } catch (e) { return ''; }
  }

  // ---------- 日历本体
  function calView() {
    var mode = calMode(), anc = mode === 'ancient', T0 = calToday(), today = T0.iso;
    var sel = ui.calSel || today, at = ui.calAt || sel, cells = [], title, sub, startIso, len;
    if (anc) {
      var L = calLunar(at), M = calLFind(L.y, L.m, L.leap) || { start: calAdd(at, 1 - L.d), len: 30, m: L.m, leap: L.leap };
      startIso = M.start; len = M.len; title = calMonName(M.m, M.leap); sub = calYearLabel(L.y);
      for (var i = 0; i < 30; i++) cells.push(i < len ? calAdd(startIso, i) : null);
    } else {
      var dt = calDt(at), y = dt.getFullYear(), mo = dt.getMonth() + 1;
      startIso = y + '-' + p2(mo) + '-01'; len = new Date(y, mo, 0).getDate(); title = CAL_GMN[mo - 1]; sub = y + '年';
      for (var j = calDt(startIso).getDay(); j > 0; j--) cells.push(null);
      for (var k = 0; k < len; k++) cells.push(calAdd(startIso, k));
      while (cells.length % 7) cells.push(null);
    }
    function go(n) {
      if (anc) ui.calAt = n < 0 ? calAdd(startIso, -1) : calAdd(startIso, len);
      else { var d0 = calDt(startIso); d0.setMonth(d0.getMonth() + n); ui.calAt = calIso(d0); }
      render(true);
    }
    function cell(iso) {
      if (!iso) return h('div', { class: 'calc nil' });
      var F = calFestOn(iso, mode), E = calEvOn(iso), T = calTerm(iso), L2 = calLunar(iso), wd = calDt(iso).getDay();
      var chips = F.map(function (f) { return { t: f.name, c: 'k-fest' }; }).concat(E.map(function (e) { var K = CAL_K[e.kind] || CAL_K.note; return { t: K[anc ? 'a' : 'm'], c: K.c }; }));
      var num = anc ? (L2 ? calDayName(L2.d) : '') : String(+iso.slice(8));
      var s2 = anc ? T : (T || (L2 ? (L2.d === 1 ? calMonName(L2.m, L2.leap) : calDayName(L2.d)) : ''));
      return h('button', { class: 'calc' + (iso === today ? ' today' : '') + (iso === sel ? ' sel' : '') + (!anc && (wd === 0 || wd === 6) ? ' wk' : '') + (T ? ' term' : ''), onclick: function () { ui.calSel = iso; ui.calAt = iso; render(true); } },
        h('span', { class: 'cn', text: num }), s2 ? h('span', { class: 'cs', text: s2 }) : null,
        chips.length ? h('span', { class: 'cc ' + chips[0].c, text: String(chips[0].t).slice(0, anc ? 2 : 4) }) : null,
        chips.length > 1 ? h('i', { class: 'cmore' }) : null);
    }
    var grid;
    if (anc) grid = h('div', { class: 'calgrid anc' }, [].concat.apply([], [0, 1, 2].map(function (r) { return [h('span', { class: 'calxun', text: '上中下'.charAt(r) + '旬' })].concat(cells.slice(r * 10, r * 10 + 10).map(cell)); })));
    else grid = h('div', { class: 'calgrid' }, cells.map(cell));
    var tx = null;
    grid.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    grid.addEventListener('touchend', function (e) { if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 60) go(dx > 0 ? -1 : 1); }, { passive: true });
    var inMonth = today >= startIso && today < calAdd(startIso, len);
    var head = h('div', { class: 'calhd' },
      h('div', { class: 'calt' }, h('b', { text: title }), h('span', { text: sub })),
      !inMonth || sel !== today ? h('button', { class: 'caltoday', onclick: function () { ui.calSel = null; ui.calAt = null; render(true); } }, anc ? '今日' : '今天') : null,
      h('button', { class: 'ib calnav', title: '上个月', onclick: function () { go(-1); } }, icon('back')),
      h('button', { class: 'ib calnav nx', title: '下个月', onclick: function () { go(1); } }, icon('back')));
    var wkRow = anc ? null : h('div', { class: 'calwk' }, '日一二三四五六'.split('').map(function (x, i) { return h('span', { class: i === 0 || i === 6 ? 'wk' : '', text: x }); }));

    // 下半截：选中那天的事
    var F = calFestOn(sel, mode), E = calEvOn(sel), T = calTerm(sel), L3 = calLunar(sel), dd = calDiff(today, sel);
    var dh = h('div', { class: 'caldh' },
      h('b', { text: anc ? (L3 ? calMonName(L3.m, L3.leap) + calDayName(L3.d) : sel) : (+sel.slice(5, 7)) + '月' + (+sel.slice(8)) + '日 周' + '日一二三四五六'.charAt(calDt(sel).getDay()) }),
      h('span', { text: [anc ? (L3 ? calYearLabel(L3.y) : '') : (L3 ? '农历' + calMonName(L3.m, L3.leap) + calDayName(L3.d) : ''), T, calRel(dd, anc)].filter(Boolean).join(' · ') }));
    var yj = null;
    if (anc) { var Q = calYiJi(sel); yj = h('div', { class: 'calyj' }, h('span', { class: 'yi', text: '宜' }), h('span', { class: 'yt', text: Q.yi.join(' ') }), h('span', { class: 'ji', text: '忌' }), h('span', { class: 'yt', text: Q.ji.join(' ') })); }
    function festCard(f) {
      return h('div', { class: 'calit fest' },
        h('div', { class: 'cih' }, h('span', { class: 'cc k-fest', text: anc ? '节令' : '节日' }), h('b', { text: f.name }), f.src === 'wb' ? h('span', { class: 'ciai', text: '世界书' }) : null),
        anc && f.poem ? h('div', { class: 'cipoem' }, h('div', { text: f.poem }), f.by ? h('div', { class: 'ciby', text: '—— ' + f.by }) : null)
          : (f.text || f.poem) ? h('div', { class: 'cid', text: f.text || f.poem }) : null);
    }
    function evCard(e) {
      var K = CAL_K[e.kind] || CAL_K.note, yrs = '';
      if (e.rep && e.kind === 'ji') { var n = e.rep === 'ly' ? (L3 && calLunar(e.date) ? L3.y - calLunar(e.date).y : 0) : (+sel.slice(0, 4) - +e.date.slice(0, 4)); if (n > 0) yrs = n + ' 周年'; }
      return h('div', { class: 'calit', onclick: function () {
        if (e.card) { actionSheet(e.title + '（从世界书找来的）', [{ text: '不要这条', red: true, fn: function () { var c = calCfg(); c.fests = c.fests.filter(function (x) { return x !== e.card; }); saveSettings(); render(true); } }]); return; }
        actionSheet(e.title || K.m, [{ text: '编辑', fn: function () { calEditOpen(e); } }, { text: '删除', red: true, fn: function () { var c = calData(); c.ev = c.ev.filter(function (x) { return x !== e; }); saveData(); render(true); toast('删掉了'); } }]);
      } },
        h('div', { class: 'cih' }, h('span', { class: 'cc ' + K.c, text: K[anc ? 'a' : 'm'] }), h('b', { text: e.title || K.m }), yrs ? h('span', { class: 'ciy', text: yrs }) : null,
          e.src === 'ai' ? h('span', { class: 'ciai', text: 'AI 记的' }) : e.src === 'wb' ? h('span', { class: 'ciai', text: '世界书' }) : null),
        e.who && e.kind !== 'sr' ? h('div', { class: 'ciw', text: (anc ? '与 ' : '和 ') + e.who }) : null,
        e.desc ? h('div', { class: 'cid', text: e.desc }) : null);
    }
    var items = F.map(festCard).concat(E.map(evCard));
    var up = [];
    for (var u = 1; u <= 60 && up.length < 4; u++) {
      var iso = calAdd(today, u);
      if (iso === sel) continue;
      calEvOn(iso).forEach(function (e) { up.push({ iso: iso, u: u, c: (CAL_K[e.kind] || CAL_K.note).c, k: (CAL_K[e.kind] || CAL_K.note)[anc ? 'a' : 'm'], t: (e.who && e.kind !== 'sr' ? e.who + ' · ' : '') + (e.title || '') }); });
      calFestOn(iso, mode).forEach(function (f) { up.push({ iso: iso, u: u, c: 'k-fest', k: anc ? '节令' : '节日', t: f.name }); });
    }
    var upBox = up.length ? h('div', { class: 'calup' }, h('div', { class: 'calsec', text: anc ? '往后' : '接下来' }), up.slice(0, 4).map(function (x) {
      return h('div', { class: 'calupr', onclick: function () { ui.calSel = x.iso; ui.calAt = x.iso; render(true); } },
        h('span', { class: 'cc ' + x.c, text: x.k }), h('span', { class: 'cut', text: x.t }), h('span', { class: 'cur', text: calLabel(x.iso, mode) + ' · ' + calRel(x.u, anc) }));
    })) : null;
    return h('div', { class: 'view cal' + (anc ? ' anc' : '') },
      h('div', { class: 'topbar' }, homeBtn(),
        h('div', { class: 'calmode' }, [['modern', '现代'], ['ancient', '古代']].map(function (x) {
          return h('button', { class: mode === x[0] ? 'on' : '', onclick: function () { calCfg().mode = x[0]; saveSettings(); render(true); } }, x[1]);
        })),
        h('div', { class: 'c', text: appName(appById('calendar')) }),
        h('button', { class: 'ib calgear', title: '日历设置', onclick: function () { push({ v: 'calSet' }); } }, icon('gear')),
        h('button', { class: 'ib', title: '记一件事', onclick: function () { calEditOpen(null, sel); } }, icon('plus')), xBtn()),
      h('div', { class: 'calbox' }, head, wkRow, grid),
      h('div', { class: 'scroll calbody' }, dh, yj,
        items.length ? h('div', { class: 'calits' }, items) : h('div', { class: 'calnone', text: anc ? '这日无事，宜发呆。' : '这天还没有安排～' }),
        h('button', { class: 'caladd', onclick: function () { calEditOpen(null, sel); } }, '＋ ' + (anc ? '记上一笔' : '记一件事')),
        upBox));
  }

  // ---------- 记一件事
  function calEditOpen(e, iso) {
    ui.calDraft = e ? { id: e.id, kind: e.kind, title: e.title || '', who: e.who || '', desc: e.desc || '', date: e.date, rep: !!e.rep, touched: true }
      : { kind: 'yue', title: '', who: '', desc: '', date: iso || calToday().iso, rep: false };
    push({ v: 'calEdit' });
  }
  function calDatePick(f, key, anc) {
    if (!anc) {
      var di = h('input', { type: 'date', value: f[key] });
      di.addEventListener('change', function () { if (/^\d{4}-\d{2}-\d{2}$/.test(di.value)) { f[key] = di.value; render(true); } });
      return h('div', { class: 'caldp' }, di);
    }
    var L = calLunar(f[key]) || { y: calRealRy(), m: 1, d: 1, leap: false }, Y = calLYear(L.y) || [];
    var ys = h('select', null, [-2, -1, 0, 1, 2, 3].map(function (k) { var o = h('option', { value: String(L.y + k), text: calYearLabel(L.y + k) }); if (!k) o.selected = true; return o; }));
    var ms = h('select', null, Y.map(function (x, i) { var o = h('option', { value: String(i), text: calMonName(x.m, x.leap) }); if (x.m === L.m && !!x.leap === !!L.leap) o.selected = true; return o; }));
    var cur = Y.filter(function (x) { return x.m === L.m && !!x.leap === !!L.leap; })[0], dn = cur ? cur.len : 30;
    var ds = h('select', null, Array.apply(null, Array(dn)).map(function (_, i) { var o = h('option', { value: String(i + 1), text: calDayName(i + 1) }); if (i + 1 === L.d) o.selected = true; return o; }));
    ys.addEventListener('change', function () { var v = calL2Iso(+ys.value, L.m, L.d, L.leap); if (v) { f[key] = v; render(true); } });
    ms.addEventListener('change', function () { var x = Y[+ms.value]; if (x) { f[key] = calAdd(x.start, Math.min(L.d, x.len) - 1); render(true); } });
    ds.addEventListener('change', function () { if (cur) { f[key] = calAdd(cur.start, +ds.value - 1); render(true); } });
    return h('div', { class: 'caldp anc' }, ys, ms, ds);
  }
  function calEditView() {
    var f = ui.calDraft || (ui.calDraft = { kind: 'yue', title: '', who: '', desc: '', date: calToday().iso, rep: false }), anc = calMode() === 'ancient';
    var PH = { yue: anc ? '比如：醉仙居听曲' : '比如：周末去看电影', ji: anc ? '比如：初遇之日' : '比如：在一起的日子', sr: anc ? '比如：苏宸的生辰' : '比如：苏宸的生日', note: '随手记点什么' };
    var ti = h('input', { type: 'text', maxlength: '24', placeholder: PH[f.kind], value: f.title }); ti.addEventListener('input', function () { f.title = ti.value; });
    var wi = h('input', { type: 'text', maxlength: '20', placeholder: anc ? '和谁（可不填）' : '和谁（可不填）', value: f.who }); wi.addEventListener('input', function () { f.who = wi.value; });
    var de = h('textarea', { rows: '3', maxlength: '160', placeholder: '一两句话：在哪、做什么、为什么记着。char 也会看到。' }); de.value = f.desc; de.addEventListener('input', function () { f.desc = de.value; });
    var names = []; try { wxData().contacts.forEach(function (c) { if (c.name && names.indexOf(c.name) < 0) names.push(c.name); }); } catch (e) {}
    var save = function () {
      var t = String(f.title || '').trim(); if (!t) { toast('先写个标题', true); return; }
      var c = calData(), L = calLunar(f.date), o = f.id ? c.ev.filter(function (x) { return x.id === f.id; })[0] : null;
      if (!o) { o = { id: 'ce' + Date.now().toString(36), src: 'manual', t: Date.now() }; c.ev.push(o); }
      o.kind = f.kind; o.title = t; o.who = String(f.who || '').trim(); o.desc = String(f.desc || '').trim(); o.date = f.date;
      o.rep = f.rep ? (anc && L ? 'ly' : 'y') : ''; if (o.rep === 'ly') { o.lm = L.m; o.ld = L.d; } else { delete o.lm; delete o.ld; }
      saveData(); ui.calSel = f.date; ui.calAt = f.date; ui.calDraft = null; pop(); toast('记上了');
    };
    return h('div', { class: 'view cal' + (anc ? ' anc' : '') },
      h('div', { class: 'topbar' }, h('button', { class: 'cancel', onclick: function () { ui.calDraft = null; pop(); } }, '取消'), h('div', { class: 'c', text: f.id ? '改一改' : (anc ? '记上一笔' : '记一件事') }), h('button', { class: 'pub', onclick: save }, '保存'), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'form wxform' },
          h('div', { class: 'fi' }, h('label', { text: '是什么' }), h('div', { class: 'moodchips' }, ['yue', 'ji', 'sr', 'note'].map(function (k) {
            return h('button', { class: 'chip' + (f.kind === k ? ' on' : ''), onclick: function () { f.kind = k; if (!f.touched) f.rep = k === 'ji' || k === 'sr'; render(true); } }, CAL_K[k][anc ? 'a' : 'm']);
          }))),
          h('div', { class: 'fi' }, h('label', { text: '标题' }), ti),
          h('div', { class: 'fi' }, h('label', { text: anc ? '与谁' : '和谁' }), wi,
            names.length ? h('div', { class: 'moodchips calwho' }, names.slice(0, 12).map(function (n) { return h('button', { class: 'chip' + (f.who === n ? ' on' : ''), onclick: function () { f.who = f.who === n ? '' : n; render(true); } }, n); })) : null),
          h('div', { class: 'fi' }, h('label', { text: '日子' }), calDatePick(f, 'date', anc),
            h('button', { class: 'wbtn wfollow calrep' + (f.rep ? ' on' : ''), onclick: function () { f.rep = !f.rep; f.touched = true; render(true); } }, h('i', { class: 'wck' }), anc ? '年年此日都记着' : '每年这天都提醒')),
          h('div', { class: 'fi' }, h('label', { text: '说明' }), de))));
  }

  // ---------- 节日与生日：开关、自己加、从世界书找
  function calSetView() {
    var mode = calMode(), anc = mode === 'ancient', cfg = calCfg(), list = anc ? FEST_A : FEST_M;
    var box = h('div', { class: 'lookbox calfl' }, list.map(function (f) {
      var on = !cfg.off[f.id];
      return h('div', { class: 'lkrow' + (on ? ' on' : ''), onclick: function () { if (on) cfg.off[f.id] = 1; else delete cfg.off[f.id]; saveSettings(); render(true); } },
        h('button', { class: 'lkck' }, h('i')), h('div', { class: 'lkm' }, h('div', { class: 'lkn' }, h('b', { text: f.n }), h('span', { class: 'lkk', text: festWhen(f, anc) }))));
    }));
    var mine = cfg.fests.filter(Boolean);
    var mineBox = mine.length ? h('div', { class: 'lookbox calfl' }, mine.map(function (f) {
      return h('div', { class: 'lkrow on', onclick: function () {
        actionSheet((f.kind === 'sr' ? (f.who || f.name) + ' 的生日' : f.name) + ' · ' + festWhen(f, anc), [{ text: '删掉', red: true, fn: function () { cfg.fests = cfg.fests.filter(function (x) { return x !== f; }); saveSettings(); render(true); } }]);
      } }, h('div', { class: 'lkm' }, h('div', { class: 'lkn' }, h('b', { text: f.kind === 'sr' ? (f.who || f.name) : f.name }), h('span', { class: 'lkk', text: (f.kind === 'sr' ? (anc ? '生辰 · ' : '生日 · ') : '') + festWhen(f, anc) + (f.src === 'wb' ? ' · 世界书' : '') })),
        f.note ? h('div', { class: 'lkt', text: f.note }) : null));
    })) : h('div', { class: 'hint calhint', text: '还没有。可以在下面自己加，也可以点上面的「从世界书找」。' });
    // 自己加一个节日 / 角色生日
    var nf = ui.calNewFest || (ui.calNewFest = { kind: 'fest', name: '', cal: anc ? 'l' : 'g', m: 1, d: 1, note: '' });
    var nn = h('input', { type: 'text', maxlength: '12', placeholder: nf.kind === 'sr' ? '谁的生日，比如：苏宸' : '节日名，比如：灯会', value: nf.name }); nn.addEventListener('input', function () { nf.name = nn.value; });
    var cs = h('select', null, [['g', '公历'], ['l', '农历']].map(function (x) { var o = h('option', { value: x[0], text: x[1] }); if (nf.cal === x[0]) o.selected = true; return o; }));
    cs.addEventListener('change', function () { nf.cal = cs.value; render(true); });
    var msel = h('select', null, Array.apply(null, Array(12)).map(function (_, i) { var o = h('option', { value: String(i + 1), text: nf.cal === 'l' ? CAL_MN[i] : (i + 1) + '月' }); if (nf.m === i + 1) o.selected = true; return o; }));
    msel.addEventListener('change', function () { nf.m = +msel.value; });
    var dsel = h('select', null, Array.apply(null, Array(nf.cal === 'l' ? 30 : 31)).map(function (_, i) { var o = h('option', { value: String(i + 1), text: nf.cal === 'l' ? calDayName(i + 1) : (i + 1) + '日' }); if (nf.d === i + 1) o.selected = true; return o; }));
    dsel.addEventListener('change', function () { nf.d = +dsel.value; });
    var no = h('input', { type: 'text', maxlength: '60', placeholder: '一句介绍（可不填）', value: nf.note }); no.addEventListener('input', function () { nf.note = no.value; });
    var add = h('div', { class: 'form wxform' },
      h('div', { class: 'fi' }, h('div', { class: 'moodchips' }, [['fest', anc ? '节令' : '节日'], ['sr', anc ? '生辰' : '生日']].map(function (x) { return h('button', { class: 'chip' + (nf.kind === x[0] ? ' on' : ''), onclick: function () { nf.kind = x[0]; render(true); } }, x[1]); })), h('div', { style: 'height:8px' }), nn),
      h('div', { class: 'fi' }, h('div', { class: 'caldp' }, cs, msel, dsel)),
      h('div', { class: 'fi' }, no, h('div', { class: 'btnrow' }, h('button', { class: 'btn solid', onclick: function () {
        var n = String(nf.name || '').trim(); if (!n) { toast(nf.kind === 'sr' ? '先写是谁的生日' : '先写节日名', true); return; }
        cfg.fests.push({ id: 'cf' + Date.now().toString(36), kind: nf.kind, name: n, who: nf.kind === 'sr' ? n : '', cal: nf.cal, m: nf.m, d: nf.d, note: String(nf.note || '').trim(), src: 'manual' });
        ui.calNewFest = null; saveSettings(); render(true); toast('加上了');
      } }, '加上'))));
    return h('div', { class: 'view cal' + (anc ? ' anc' : '') },
      h('div', { class: 'topbar' }, backBtn(), h('div', { class: 'c', text: appName(appById('calendar')) + '设置' }), xBtn()),
      h('div', { class: 'scroll' },
        h('div', { class: 'grp-t', text: '自动' }),
        h('div', { class: 'calpad caltg' },
          h('button', { class: 'wbtn wfollow calrep' + (cfg.track !== false ? ' on' : ''), onclick: function () { cfg.track = cfg.track === false; saveSettings(); render(true); } }, h('i', { class: 'wck' }), '自动记约定'),
          h('div', { class: 'hint calhint', text: '正文每回一轮、微信里聊天时，顺便看看有没有新约好的事，有就直接记上（标着「AI 记的」，点开能删）。正文 swipe 换了，那一轮记的也跟着换。' }),
          h('button', { class: 'wbtn wfollow calrep' + (cfg.pro !== false ? ' on' : ''), onclick: function () { cfg.pro = cfg.pro === false; saveSettings(); render(true); } }, h('i', { class: 'wck' }), anc ? '到了日子，TA 会来寻你' : '特别的日子，TA 会主动找你'),
          h('div', { class: 'hint calhint', text: '剧情走到约好的那天、生日、七夕这类节日时，相关的人会主动发' + WXW().msgWord + '。要先在' + appName(appById('wechat')) + '设置里打开「主动消息」。' })),
        h('div', { class: 'grp-t', text: (anc ? '自带的节令' : '自带的节日') + '（点一下开关）' }), h('div', { class: 'calpad' }, box),
        h('div', { class: 'grp-t calwbt' }, h('span', { text: '这张卡自己的' }), h('button', { class: 'mini', disabled: calWbBusy ? 'disabled' : null, onclick: function () { calWbFind(); } }, calWbBusy ? '找着呢…' : '从世界书找')),
        h('div', { class: 'hint calhint', text: '「从世界书找」会让 AI 翻这张卡的世界书，把写明了日子的节日和角色生日收进来。' }),
        h('div', { class: 'calpad' }, mineBox),
        h('div', { class: 'grp-t', text: anc ? '自己加一个' : '自己加一个' }), add,
        h('div', { class: 'hint calhint', text: '自带的' + (anc ? '节令' : '节日') + '跟着上面的现代 / 古代切换；这张卡自己的两边都显示。生日每年都会标出来。' })));
  }
  var calWbBusy = false;
  // 从世界书找：节日、角色生日都要，只收设定里写明了日子的
  async function calWbText() {
    var names = await cardBookNames(), out = [], used = 0, LIM = 24000;
    var KEY = /节|祭|庆典|大典|诞|生日|生辰|寿辰|寿诞|[正一二三四五六七八九十冬腊\d]{1,2}\s*月\s*[初十廿卅二三\d]/;
    for (var i = 0; i < names.length; i++) {
      var book = await loadBook(names[i]), bn = names[i]; if (!book) continue;
      Object.keys(book.entries).forEach(function (k) {
        var e = book.entries[k]; if (!e || !entOn(bn, e, k)) return;
        var t = stParams(e.content || '').trim(), ti = String(e.comment || '').trim();
        if (!t || !(KEY.test(t) || KEY.test(ti))) return;
        t = (ti ? '〔' + ti + '〕' : '') + t;
        if (used + t.length > LIM) t = t.slice(0, Math.max(0, LIM - used));
        if (t) { out.push(t); used += t.length; }
      });
    }
    try { wxData().contacts.forEach(function (c) { var p = String(c.persona || ''); if (KEY.test(p)) out.push('〔' + c.name + ' 的人设〕' + p.slice(0, 400)); }); } catch (e) {}
    return out.join('\n\n');
  }
  async function calWbFind() {
    if (calWbBusy) return;
    if (!memApiReady()) { toast('先在「副 API」里配好文字或记忆 API', true); return; }
    calWbBusy = true; render(true);
    try {
      var txt = await calWbText();
      if (!txt) { toast('世界书里没看到写了日子的节日或生日'); return; }
      var anc = calMode() === 'ancient';
      var out = await callJSON([{ role: 'system', content: '你是日历整理助手，只输出JSON。' },
        { role: 'user', content: '【设定】\n' + txt + '\n\n【任务】从设定里找出：\n1. 节日、节令、祭典、庆典（世界观特有的，或设定里专门写到的节日）；\n2. 角色的生日 / 生辰。\n只收设定里明确写了是哪月哪日的；没写日子、只能靠猜的一律不要。月份和日子都写成数字；cal 写 "l"（农历）或 "g"（公历），' + (anc ? '古代、修仙背景没特别说明就当农历' : '现代背景没特别说明就当公历') + '。note 是一句话介绍（节日怎么过 / 这是谁），30 字以内。\n输出JSON：{"fests":[{"name":"","cal":"l","m":1,"d":15,"note":""}],"birthdays":[{"who":"","cal":"l","m":4,"d":28,"note":""}]}' }], memApi());
      var cfg = calCfg(), nf = 0, nb = 0;
      function ok(x) { return x && +x.m >= 1 && +x.m <= 12 && +x.d >= 1 && +x.d <= 31; }
      function dup(kind, name, cal, m, d) {
        return cfg.fests.some(function (f) { return f && f.kind === kind && (f.kind === 'sr' ? f.who : f.name) === name; }) ||
          (kind === 'fest' && FEST_M.concat(FEST_A).some(function (f) { return f.n === name || (f.l && cal === 'l' && f.l[0] === m && f.l[1] === d && name.indexOf(f.n) >= 0); }));
      }
      (Array.isArray(out && out.fests) ? out.fests : []).forEach(function (x) {
        var n = String(x && x.name || '').trim().slice(0, 12), cal = x && x.cal === 'g' ? 'g' : 'l';
        if (!n || !ok(x) || dup('fest', n, cal, +x.m, +x.d)) return;
        cfg.fests.push({ id: 'cf' + Date.now().toString(36) + nf, kind: 'fest', name: n, cal: cal, m: +x.m, d: Math.min(+x.d, cal === 'l' ? 30 : 31), note: String(x.note || '').trim().slice(0, 60), src: 'wb' }); nf++;
      });
      (Array.isArray(out && out.birthdays) ? out.birthdays : []).forEach(function (x) {
        var w = String(x && x.who || '').trim().slice(0, 12), cal = x && x.cal === 'g' ? 'g' : 'l';
        if (!w || !ok(x) || dup('sr', w)) return;
        cfg.fests.push({ id: 'cb' + Date.now().toString(36) + nb, kind: 'sr', name: w, who: w, cal: cal, m: +x.m, d: Math.min(+x.d, cal === 'l' ? 30 : 31), note: String(x.note || '').trim().slice(0, 60), src: 'wb' }); nb++;
      });
      saveSettings();
      toast(nf || nb ? '找到了：' + nf + ' 个' + (anc ? '节令' : '节日') + '，' + nb + ' 个' + (anc ? '生辰' : '生日') : '没找到新的（只收写明了日子的）');
    } catch (e) { toast('没找成：' + (e && e.message || e), true); }
    finally { calWbBusy = false; render(true); }
  }

  // ---------- 自动记约定：搭正文那一轮、微信回复的便车，不另外花调用
  function calTrackOn() { try { return !!chatId() && calCfg().track !== false && cardCfg().apps.indexOf('calendar') >= 0; } catch (e) { return false; } }
  function calPlanRule() {
    var t = calToday(), mode = calMode(), me = wxMeReal(), have = [];
    for (var i = 0; i <= 45 && have.length < 8; i++) { var iso = calAdd(t.iso, i); calEvOn(iso).forEach(function (e) { have.push(calLabel(iso, mode) + ' ' + (e.who && e.kind !== 'sr' ? e.who + '·' : '') + e.title); }); }
    return '今天是' + calLabel(t.iso, mode) + (mode === 'modern' ? '（周' + '日一二三四五六'.charAt(calDt(t.iso).getDay()) + '）' : '') + '。' +
      (have.length ? '日历里已经有：' + have.join('；') + '——这些不要重复记。' : '') +
      'plans 每一项：{"title":"做什么，十个字以内","who":"和谁（只是' + me + '自己的事就留空）","days":从今天算第几天（今天=0，明天=1，下周三就自己算出来；说不清哪天的就别记）,"kind":"约定 / 纪念日 / 生日","desc":"一句话：在哪、做什么、怎么约的"}';
  }
  function calHint(mesid) {
    if (!calTrackOn()) return '';
    return '\n\n【另外：日历】看最新一楼正文' + (mesid != null ? '（第' + mesid + '楼）' : '') + '里，' + wxMeReal() + '有没有和别人约好以后某天要做的事（赴约、见面、比武、出游、还钱……），或者说起了谁的生日、值得纪念的日子。只记这一楼里新出现的、推得出是哪天的。' +
      calPlanRule() + '。在同一个JSON里加上 "plans":[...]，没有就写 []。';
  }
  function calWxRule() {
    if (!calTrackOn()) return '';
    return '\n另外：如果这几条聊天里你们刚约好了以后某天要做的事（或者说起了谁的生日、纪念日），在同一个JSON里加上 "plans":[...] 记下来，没有就不用写。' + calPlanRule() + '。';
  }
  function calKindOf(s) { s = String(s || ''); return /生日|生辰|寿/.test(s) ? 'sr' : /纪念/.test(s) ? 'ji' : /备注|记事/.test(s) ? 'note' : 'yue'; }
  function calDone(mesid, sw) { var j = calData().judged; return !!(j && j[mesid + ':' + sw]); }
  // from：{ mes, sw }（正文第几楼、第几个 swipe）或 { wx: 聊天 id, wxm: 那轮回复第一条消息的 id }
  function calApply(out, from) {
    if (!calTrackOn()) return 0;
    var c = calData(), L = out && (Array.isArray(out.plans) ? out.plans : Array.isArray(out['日程']) ? out['日程'] : null);
    if (from.mes != null) { if (!c.judged || typeof c.judged !== 'object') c.judged = {}; c.judged[from.mes + ':' + from.sw] = 1; }
    if (!L || !L.length) { saveData(); return 0; }
    var t = calToday(), mode = calMode(), anc = mode === 'ancient', me = wxMeReal(), added = [];
    L.slice(0, 4).forEach(function (x) {
      if (!x || typeof x !== 'object') return;
      var title = String(x.title || x['事情'] || '').trim().slice(0, 24), days = parseInt(x.days != null ? x.days : x['天数'], 10);
      if (!title || !(days >= 0 && days <= 400)) return;
      var date = calAdd(t.iso, days), kind = calKindOf(x.kind), who = String(x.who || '').trim().slice(0, 20);
      if (who === '我') who = me;
      if (who === me && kind !== 'sr') who = '';
      var same = calEvOn(date).concat(c.ev.filter(function (e) { return e.date === date; }));
      if (same.some(function (e) { return e.title === title || (who && e.who === who && e.kind === kind); })) return;
      var L2 = calLunar(date), rep = kind === 'ji' || kind === 'sr' ? (anc && L2 ? 'ly' : 'y') : '';
      var o = { id: 'ca' + Date.now().toString(36) + added.length, kind: kind, title: title, who: who, desc: String(x.desc || '').trim().slice(0, 160), date: date, rep: rep, src: 'ai', t: Date.now() };
      if (rep === 'ly') { o.lm = L2.m; o.ld = L2.d; }
      if (from.mes != null) { o.mes = from.mes; o.sw = from.sw; }
      if (from.wxm) { o.wx = from.wx; o.wxm = from.wxm; }
      c.ev.push(o); added.push(o);
    });
    saveData();
    if (added.length) { toast(appName(appById('calendar')) + '记下了：' + added.map(function (e) { return calLabel(e.date, mode) + ' ' + e.title; }).join('，')); refresh(); }
    return added.length;
  }
  // 正文删楼：那几楼记下的约定一起走
  function calPrune() {
    try {
      var n = (ST().chat || []).length, c = calData(), n0 = c.ev.length;
      c.ev = c.ev.filter(function (e) { return e.mes == null || e.mes < n; });
      if (c.judged) Object.keys(c.judged).forEach(function (k) { if (+k.split(':')[0] >= n) delete c.judged[k]; });
      if (c.ev.length !== n0) saveData();
    } catch (e) {}
  }
  // 微信里重 roll、删消息：那轮回复记下的约定一起撤掉
  function calDropMsgs(list) {
    try {
      var ids = (list || []).map(function (m) { return m && m.id; }).filter(Boolean); if (!ids.length) return;
      var c = calData(), n0 = c.ev.length;
      c.ev = c.ev.filter(function (e) { return !e.wxm || ids.indexOf(e.wxm) < 0; });
      if (c.ev.length !== n0) saveData();
    } catch (e) {}
  }

  // ---------- 特别的日子：剧情走到这一天，让相关的人主动来找你
  var wxProHint = {};
  function calDayCheck(mesid) {
    try {
      if (!chatId() || calCfg().pro === false || cardCfg().apps.indexOf('calendar') < 0) return false;
      if (!wxS().pro || !apiReady()) return false;
      var t = calToday(), c = calData();
      if (c.dayFired === t.iso) return false;
      c.dayFired = t.iso; saveData();
      var d = wxData(), me = wxMeReal(), mode = calMode(), picks = [];
      function lastT(ct) { var th = d.threads[ct.id], m = th && th.msgs[th.msgs.length - 1]; return (m && m.t) || 0; }
      function free(ct) { return ct && !wxBusy[ct.id] && curWxChat() !== ct.id; }
      function ctBy(name) { return d.contacts.filter(function (ct) { return ct.name === name || ct.remark === name || ct.nick === name; })[0]; }
      function close() { return d.contacts.filter(function (ct) { return actOf(ct) !== 'low' && free(ct); }).sort(function (a, b) { return lastT(b) - lastT(a); }); }
      function add(ct, hint) { if (!free(ct) || picks.length >= 2 || picks.some(function (p) { return p.ct === ct; })) return; picks.push({ ct: ct, hint: hint }); }
      calEvOn(t.iso).forEach(function (e) {
        var tail = e.desc ? '（' + e.desc + '）' : '';
        if (e.kind === 'sr' && (!e.who || e.who === me)) close().slice(0, 2).forEach(function (ct) { add(ct, '今天是' + me + '的生日'); });
        else if (e.kind === 'sr') add(ctBy(e.who), '今天是你自己的生日');
        else if (e.who) add(ctBy(e.who), e.kind === 'yue' ? '你和' + me + '约好了今天' + e.title + tail : '今天是你和' + me + '的「' + e.title + '」' + tail);
      });
      if (!picks.length) {
        var F = calFestOn(t.iso, mode).filter(function (f) { return f.ask; });
        if (F.length) add(close()[0], '今天是' + F[0].name);
      }
      if (!picks.length) return false;
      picks.forEach(function (p, i) { p.ct.proAt = mesid; wxProHint[p.ct.id] = p.hint; setTimeout(function () { wxReply(p.ct.id, 'pro'); }, i * 4000); });
      d.proLast = mesid; saveData();
      return true;
    } catch (e) { console.warn('[小手机] 日历提醒', e); return false; }
  }

  // ---------- 搜索
  function hitIn(text, q) { return String(text || '').toLowerCase().indexOf(q); }
  function snippet(text, q) {
    text = String(text || '').replace(/\s+/g, ' ');
    var i = text.toLowerCase().indexOf(q); if (i < 0) return h('span', { text: text.slice(0, 40) });
    var a = Math.max(0, i - 16), b = Math.min(text.length, i + q.length + 24);
    return h('span', null, (a > 0 ? '…' : '') + text.slice(a, i), h('mark', { text: text.slice(i, i + q.length) }), text.slice(i + q.length, b) + (b < text.length ? '…' : ''));
  }
  function searchPosts(q) {
    q = String(q || '').trim().toLowerCase(); if (!q) return [];
    var out = [];
    allPosts().forEach(function (p) {
      var hit = null, score = 0;
      if (hitIn(p.title, q) >= 0) { score = 4; }
      else if (hitIn(p.author, q) >= 0) { score = 3; hit = { where: '楼主', text: p.author }; }
      else if (hitIn(p.body, q) >= 0) { score = 2; hit = { where: '主楼', text: p.body }; }
      else {
        p.floors.some(function (f) {
          if (f.deleted) return false;
          if (hitIn(f.text, q) >= 0 || hitIn(f.author, q) >= 0) { hit = { where: '评论', who: f.author, text: hitIn(f.text, q) >= 0 ? f.text : f.text }; return true; }
          return (f.replies || []).some(function (r) { if (hitIn(r.text, q) >= 0 || hitIn(r.author, q) >= 0) { hit = { where: '楼中楼', who: r.author, text: r.text }; return true; } return false; });
        });
        if (hit) score = 1;
      }
      if (score) out.push({ p: p, hit: hit, score: score });
    });
    return out.sort(function (a, b) { return (b.score - a.score) || sortDesc(a.p, b.p); }).slice(0, 100);
  }
  function searchView() {
    var box = h('div'), tagBox = h('div', { class: 'stags' });
    function drawTags() {
      tagBox.innerHTML = '';
      var counts = {}; allPosts().forEach(function (p) { counts[p.tag] = (counts[p.tag] || 0) + 1; });
      if (ui.sTag && !counts[ui.sTag]) ui.sTag = '';
      var have = TAG_LIST.filter(function (t) { return counts[t]; });
      if (!have.length) return;
      tagBox.appendChild(h('div', { class: 'stl', text: '按标签筛选' }));
      tagBox.appendChild(h('div', { class: 'stw' }, have.map(function (t) {
        return h('button', { class: ui.sTag === t ? 'on' : '', onclick: function () { ui.sTag = ui.sTag === t ? '' : t; drawTags(); draw(); } }, t, h('span', { class: 'n', text: String(counts[t]) }));
      })));
    }
    var inp = h('input', { type: 'search', class: 'sin', placeholder: '搜标题、内容、评论、ID', enterkeyhint: 'search' });
    inp.value = ui.sq || '';
    function draw() {
      var q = (ui.sq || '').trim(), tg = ui.sTag || ''; box.innerHTML = '';
      if (!q && !tg) { box.appendChild(h('div', { class: 'empty', text: '输入关键词，标题、主楼、评论、楼中楼、ID 都能搜到\n也可以点上面的标签，只看某一类帖子' })); return; }
      var ql = q.toLowerCase();
      var res = q ? searchPosts(q) : allPosts().sort(sortDesc).map(function (p) { return { p: p, hit: null, score: 0 }; });
      if (tg) res = res.filter(function (r) { return r.p.tag === tg; });
      box.appendChild(h('div', { class: 'sect' }, h('b', { text: q ? '搜索结果' : '「' + tg + '」帖子' }), h('span', { text: res.length ? res.length + ' 帖' : '' })));
      if (!res.length) { box.appendChild(h('div', { class: 'empty', text: q ? '没搜到「' + q + '」' + (tg ? '（在「' + tg + '」里）' : '') + '，换个词试试' : '这个标签下还没有帖子' })); return; }
      res.forEach(function (r) {
        var card = postCard(r.p);
        var ct = card.querySelector('.ct');
        if (r.score === 4 && ct) { var last = ct.lastChild; if (last && last.nodeType === 3) { ct.removeChild(last); ct.appendChild(snippet(r.p.title, ql)); } }
        if (r.hit) card.appendChild(h('div', { class: 'hit' }, h('span', { class: 'hw', text: r.hit.where + (r.hit.who ? ' · ' + r.hit.who : '') }), r.hit.where === '楼主' ? h('span', null, h('mark', { text: r.hit.text })) : snippet(r.hit.text, ql)));
        box.appendChild(card);
      });
    }
    var timer = null;
    inp.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { ui.sq = inp.value; draw(); }, 180); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { clearTimeout(timer); ui.sq = inp.value; draw(); inp.blur(); } });
    drawTags(); draw();
    if (ui.searchFocus) { ui.searchFocus = false; setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60); }
    return h('div', { class: 'view' },
      h('div', { class: 'topbar' }, backBtn(), h('div', { class: 'sbox' }, icon('search'), inp,
        h('button', { class: 'sclr', title: '清空', onclick: function () { ui.sq = ''; inp.value = ''; draw(); inp.focus(); } }, icon('close'))), xBtn()),
      h('div', { class: 'scroll' }, tagBox, box));
  }

  // ---------- 帖子页
  function composeIdentity(d, p) {
    if (ui.composeKey) return idByKey(d, ui.composeKey) || d.ids.main;
    if (p) {
      // 同一个帖子里默认沿用你上次用的身份，免得一不小心掉马
      var used = null;
      if (isMe(p.author, d)) used = myIdOf(p.author, d);
      p.floors.forEach(function (f) { if (f.mine || isMe(f.author, d)) used = myIdOf(f.author, d) || used; (f.replies || []).forEach(function (r) { if (r.mine || isMe(r.author, d)) used = myIdOf(r.author, d) || used; }); });
      if (used) return used;
    }
    return idByKey(d, d.ids.active || 'main') || d.ids.main;
  }
  function postView(id) {
    var d = data(), p = findPost(id);
    if (!p) return simpleView('帖子', h('div', { class: 'empty', text: '这个帖子不见了（可能那一楼被删除或者重 roll 了）' }), false);
    if (!p.opened && d.posts.indexOf(p) >= 0) { p.opened = true; saveData(); }
    var unreadHere = d.notifs.filter(function (n) { return !n.read && (n.postId === p.id || (p.zwKey && n.postId === p.zwKey)); });
    if (unreadHere.length) { unreadHere.forEach(function (n) { n.read = true; }); saveData(); setTimeout(updateBadge, 0); }
    var starBtn = h('button', { class: 'ib' + (p.star ? ' on' : ''), title: '收藏', onclick: function () { p = materialize(p); p.star = !p.star; saveData(); toast(p.star ? '已收藏' : '已取消收藏'); render(true); } }, icon('star'));
    var moreBtn = h('button', { class: 'ib', onclick: function () { postMenu(p); } }, icon('more'));
    var items = [];
    items.push(h('div', { class: 'ph' }, h('h1', { text: p.title }),
      h('div', { class: 'm' }, tagChip(p.tag), p.src === 'zw' ? h('span', { class: 'chip src', text: '正文 ' + p.mesid + '楼' }) : null,
        h('span', { text: '浏览 ' + fmtN(p.heat) + ' · 回复 ' + (p.origCount || replyCount(p)) + (p.compressed ? '（已精简，只留高赞）' : '') }))));
    items.push(h('div', { class: 'tool' },
      h('button', { class: 'pill' + (ui.onlyLz ? ' on' : ''), onclick: function () { ui.onlyLz = !ui.onlyLz; render(); } }, '只看楼主'),
      h('button', { class: 'pill' + (ui.rev ? ' on' : ''), onclick: function () { ui.rev = !ui.rev; render(); } }, '倒序看帖')));
    var floors = [{ f: { author: p.author, lv: p.alv, text: p.body, likes: 0, replies: [], mine: p.mine, img: p.img }, no: 1 }];
    p.floors.forEach(function (f, i) { if (!f.deleted) floors.push({ f: f, no: i + 2 }); });
    if (ui.onlyLz) floors = floors.filter(function (x) { return x.f.author === p.author || (x.f.replies || []).some(function (r) { return r.author === p.author; }); });
    if (ui.rev) floors = [floors[0]].concat(floors.slice(1).reverse());
    floors.forEach(function (x) { items.push(floorNode(p, x.f, x.no, d)); });
    if (busyPosts[p.id]) items.push(h('div', { class: 'loading' }, h('span', { class: 'spin' }), V().crowd + '正在赶来……'));
    else items.push(h('button', { class: 'morebtn', onclick: function () { var q = materialize(p); genComments(q, 'more'); } }, '刷新看看，再来几条回复'));
    var sc = h('div', { class: 'scroll' }, items);
    var upB = h('button', { class: 'jb hide', title: '回到顶部', onclick: function () { try { sc.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { sc.scrollTop = 0; } } }, icon('chup'));
    var dnB = h('button', { class: 'jb hide', title: '跳到底部', onclick: function () { try { sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' }); } catch (e) { sc.scrollTop = sc.scrollHeight; } } }, icon('chdn'));
    var jump = h('div', { class: 'jump' }, upB, dnB);
    function syncJump() {
      var long = sc.scrollHeight > sc.clientHeight * 1.6;
      upB.classList.toggle('hide', !long || sc.scrollTop < 240);
      dnB.classList.toggle('hide', !long || sc.scrollTop + sc.clientHeight > sc.scrollHeight - 240);
    }
    sc.addEventListener('scroll', syncJump, { passive: true });
    setTimeout(syncJump, 30);
    return h('div', { class: 'view' },
      h('div', { class: 'topbar' }, h('button', { class: 'ib', onclick: pop }, icon('back')), h('div', { class: 'c', text: '帖子' }), h('div', { class: 'r', style: 'margin-left:0' }, starBtn, moreBtn, xBtn())),
      h('div', { class: 'pwrap' }, sc, jump),
      composer(p, d));
  }
  function floorNode(p, f, no, d) {
    var sel = ui.target && ui.target.floor === no;
    var exp = ui.expanded[p.id + ':' + no];
    var reps = f.replies || [];
    var lzl = null;
    if (reps.length) {
      var showN = exp ? reps.length : 3;
      lzl = h('div', { class: 'lzl' }, reps.slice(0, showN).map(function (r) {
        var mineR = r.mine || isMe(r.author, d);
        return h('div', { class: 'li', onclick: function (e) { e.stopPropagation(); setTarget(no, r.author); } },
          h('b', { text: r.author }), mineR ? [' ', h('span', { class: 'chip me', text: '我' })] : null,
          r.author === p.author ? [' ', h('span', { class: 'chip lz', text: '楼主' })] : null,
          r.to && r.to !== f.author ? [' 回复 ', h('b', { text: r.to })] : null, '：' + r.text,
          mineR ? h('span', { class: 'del', text: '删除', onclick: function (e) { e.stopPropagation(); askDelete(p, no, r); } }) : null);
      }), reps.length > 3 ? h('div', { class: 'more', onclick: function (e) { e.stopPropagation(); ui.expanded[p.id + ':' + no] = !exp; render(true); }, text: exp ? '收起回复' : '查看全部 ' + reps.length + ' 条回复 ›' }) : null);
    }
    var likeBtn = no > 1 ? h('button', { class: f.liked ? 'on' : '', onclick: function (e) { e.stopPropagation(); var q = materialize(p); var ff = q.floors[no - 2]; ff.liked = !ff.liked; ff.likes = (ff.likes || 0) + (ff.liked ? 1 : -1); saveData(); render(true); } }, icon('up'), f.likes ? String(f.likes) : '赞') : null;
    return h('div', { class: 'floor' + (sel ? ' sel' : ''), 'data-no': String(no) },
      h('div', { class: 'uh' }, h('div', { onclick: function () { openUser(f.author); }, style: 'cursor:pointer' }, avatar(f.author)),
        h('div', { style: 'min-width:0' }, h('div', { class: 'un' }, h('span', { class: 'nm', text: f.author, onclick: function () { openUser(f.author); } }),
          isOfficial(f.author) ? h('span', { class: 'chip gf', text: '官方' }) : lvChip(f.lv || lvOf(f.author, d)),
          f.author === p.author ? h('span', { class: 'chip lz', text: '楼主' }) : null,
          isMe(f.author, d) ? h('span', { class: 'chip me', text: '我' }) : null),
          h('div', { class: 'um', text: no + '楼' + (p.time ? ' · ' + p.time : '') }))),
      h('div', { class: 'fb' }, h('div', { class: 'fc', text: f.text || '' }), f.img ? fImgBox(f.img, no === 1 ? 'big' : 'mid') : null, lzl,
        h('div', { class: 'fa' }, (no > 1 && (f.mine || isMe(f.author, d))) ? h('button', { class: 'delbtn', onclick: function (e) { e.stopPropagation(); askDelete(p, no, null); } }, '删除') : null,
          h('button', { onclick: function () { setTarget(no, f.author); } }, icon('msg'), '回复'), likeBtn)));
  }
  function sheet(title, okText, onOk) {
    var view = panel.querySelector('.view'); if (!view) return;
    var mask = h('div', { class: 'sheet-mask', onclick: function (e) { if (e.target === mask) mask.remove(); } });
    mask.appendChild(h('div', { class: 'sheet' }, h('div', { class: 'st', text: title }),
      h('button', { class: 'red', onclick: function () { mask.remove(); onOk(); } }, okText),
      h('button', { onclick: function () { mask.remove(); } }, '取消')));
    view.appendChild(mask);
  }
  // reply 为空表示删整层楼；否则删楼中楼里的那一条
  function askDelete(p0, no, reply) {
    var q = materialize(p0), f = q.floors[no - 2];
    if (!f) return;
    var others = (f.replies || []).filter(function (r) { return !(r.mine || isMe(r.author)); }).length;
    var title = reply ? '删除这条回复？' : (others ? '删除这层楼？楼里另外 ' + others + ' 条回复也会一起消失' : '删除这条评论？');
    sheet(title, '删除', function () {
      if (reply) { var i = f.replies.indexOf(reply); if (i < 0) i = f.replies.map(function (r) { return r.text + r.author; }).indexOf(reply.text + reply.author); if (i >= 0) f.replies.splice(i, 1); }
      else { f.deleted = true; if (ui.target && ui.target.floor === no) ui.target = null; }
      var d = data();
      q.joined = q.floors.some(function (x) { return !x.deleted && ((x.mine || isMe(x.author, d)) || (x.replies || []).some(function (r) { return r.mine || isMe(r.author, d); })); }) && !isMe(q.author, d);
      saveData(); toast('已删除'); render(true);
    });
  }
  function setTarget(no, to) {
    ui.target = (ui.target && ui.target.floor === no && ui.target.to === to) ? null : { floor: no, to: to };
    render(true);
    var ta = panel.querySelector('.inrow textarea'); if (ta) ta.focus();
  }
  function autoGrow(ta) { ta.style.height = 'auto'; ta.style.height = Math.min(110, ta.scrollHeight) + 'px'; }
  function syncSend() {
    var ta = panel.querySelector('.inrow textarea'), b = panel.querySelector('.inrow .send');
    if (ta && b) b.disabled = !ta.value.trim() || !!b.dataset.busy;
  }
  function composer(p, d) {
    var cur = composeIdentity(d, p);
    var ids = allIds(d).map(function (i) {
      return h('button', { class: 'idbtn' + (i === cur ? ' on' : ''), onclick: function () { ui.composeKey = i.key; render(true); } }, avatar(i.name, 18, i), (i.key === 'main' ? '大号 · ' : '马甲 · ') + i.name);
    });
    var target = ui.target ? h('div', { class: 'target' }, (ui.target.floor === 1 ? '回复楼主 @' : '回复 @') + ui.target.to + (ui.target.floor > 1 ? '（' + ui.target.floor + '楼）' : ''),
      h('button', { class: 'x', onclick: function () { ui.target = null; render(true); } }, '✕')) : null;
    var ta = h('textarea', { rows: '1', placeholder: ui.target ? '回复 ' + ui.target.to + '…' : '说点什么……（发出去就是回复楼主）', oninput: function () { autoGrow(ta); syncSend(); } });
    var sendBtn = h('button', { class: 'send', onclick: function () { sendReply(p, ta.value); } }, '发送');
    if (busyPosts[p.id]) sendBtn.dataset.busy = '1';
    sendBtn.disabled = true;
    return h('div', { class: 'composer' }, h('div', { class: 'idrow' }, h('span', { text: '身份' }), ids,
      h('button', { class: 'idbtn', onclick: function () { push({ v: 'idEdit', key: 'new' }); } }, '＋ 马甲')), target, h('div', { class: 'inrow' }, ta, sendBtn));
  }
  function sendReply(p0, text) {
    text = String(text || '').trim(); if (!text) return;
    var d = data(), p = materialize(p0), idt = composeIdentity(d, p), t = ui.target, where;
    var mine = { author: idt.name, lv: idt.lv || 1, text: text, likes: 0, replies: [], mine: true };
    if (t && t.floor >= 2 && p.floors[t.floor - 2] && !p.floors[t.floor - 2].deleted) {
      var f = p.floors[t.floor - 2];
      f.replies.push({ author: idt.name, lv: idt.lv || 1, to: t.to, text: text, mine: true });
      where = '在' + t.floor + '楼（' + f.author + '的楼）下面回复' + (t.to !== f.author ? t.to : '') + ' ';
    } else {
      p.floors.push(mine);
      where = '在' + (p.floors.length + 1) + '楼' + (t && t.floor === 1 ? '回复楼主' : '') + ' ';
    }
    if (p.author !== idt.name) p.joined = true;
    p.heat = (p.heat || 0) + 40 + (+idt.fame || 0) * 200;
    ui.target = null; ui.draft = '';
    var oldTa = panel.querySelector('.inrow textarea'); if (oldTa) { oldTa.value = ''; oldTa.blur(); }
    saveData(); render();
    var sc = panel.querySelector('.scroll'); if (sc) sc.scrollTop = sc.scrollHeight;
    genComments(p, 'reply', { who: identityDesc(idt), where: where, text: text });
  }
  function postMenu(p) {
    var view = panel.querySelector('.view');
    var mask = h('div', { class: 'sheet-mask', onclick: function (e) { if (e.target === mask) mask.remove(); } });
    var btns = [h('div', { class: 'st', text: p.title })];
    btns.push(h('button', { onclick: function () { mask.remove(); genComments(materialize(p), 'more'); } }, '再刷几条回复'));
    if (p.src !== 'zw') btns.push(h('button', { class: 'red', onclick: function () {
      mask.remove(); var d = data(); d.posts = d.posts.filter(function (x) { return x !== p; }); saveData(); toast('已删除'); pop();
    } }, '删除这个帖子'));
    else btns.push(h('div', { class: 'st', text: '这是正文里的帖子，删正文那一楼它才会消失' }));
    btns.push(h('button', { onclick: function () { mask.remove(); } }, '取消'));
    mask.appendChild(h('div', { class: 'sheet' }, btns));
    view.appendChild(mask);
  }
  function openUser(name) { var d = data(); if (isMe(name, d)) { ui.stack = []; ui.tab = 'me'; render(); return; } push({ v: 'user', name: name }); }

  // ---------- 用户主页
  function userView(name) {
    var d = data(), list = allPosts();
    var posts = list.filter(function (p) { return p.author === name; }).sort(sortDesc);
    var joined = list.filter(function (p) { return p.author !== name && p.floors.some(function (f) { return f.author === name || (f.replies || []).some(function (r) { return r.author === name; }); }); }).sort(sortDesc);
    var fol = d.follows.indexOf(name) >= 0, bl = d.blacklist.indexOf(name) >= 0;
    var lv = lvOf(name, d);
    var prof = h('div', { class: 'prof' }, h('div', { class: 'prow' }, avatar(name, 64),
      h('div', { style: 'min-width:0' }, h('div', { class: 'pn' }, name, isOfficial(name) ? h('span', { class: 'chip gf', text: '官方' }) : lvChip(lv)),
        h('div', { class: 'ps', text: '发帖 ' + posts.length + ' · 参与 ' + joined.length }))),
      h('div', { class: 'ubtns' },
        h('button', { class: fol ? 'ghost' : '', onclick: function () { toggleIn(d.follows, name); saveData(); toast(fol ? '已取消关注' : '已关注，TA 以后出镜会多一点'); render(true); } }, fol ? '已关注' : '＋ 关注'),
        h('button', { class: 'ghost', onclick: function () { toggleIn(d.blacklist, name); if (!bl) { var i = d.follows.indexOf(name); if (i >= 0) d.follows.splice(i, 1); } saveData(); toast(bl ? '已移出黑名单' : '已拉黑，TA 的帖子会被隐藏'); render(true); } }, bl ? '取消拉黑' : '拉黑')));
    var body = [prof, h('div', { class: 'grp-t', text: 'TA 的帖子' })];
    if (!posts.length) body.push(h('div', { class: 'empty', style: 'padding:20px', text: '还没发过帖' }));
    posts.forEach(function (p) { body.push(postCard(p)); });
    if (joined.length) { body.push(h('div', { class: 'grp-t', text: 'TA 回复过的帖子' })); joined.slice(0, 30).forEach(function (p) { body.push(postCard(p)); }); }
    return h('div', { class: 'view' }, h('div', { class: 'topbar' }, backBtn(), h('div', { class: 'c', text: name }), xBtn()), h('div', { class: 'scroll' }, body));
  }
  function toggleIn(arr, v) { var i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); }

  // ---------- 我的
  function statsOf(idt) {
    var list = allPosts(), name = idt.name, posts = 0, reps = 0;
    list.forEach(function (p) {
      if (p.author === name) posts++;
      p.floors.forEach(function (f) { if (f.author === name) reps++; (f.replies || []).forEach(function (r) { if (r.author === name) reps++; }); });
    });
    var fans = Math.round(FANS[Math.max(0, Math.min(4, +idt.fame || 0))] * (0.8 + (hashN(name) % 40) / 100));
    return { posts: posts, reps: reps, fans: fans };
  }
  function meView() {
    var d = data(), idt = idByKey(d, d.ids.active) || d.ids.main, st = statsOf(idt);
    var isMain = idt === d.ids.main;
    var unread = d.notifs.filter(function (x) { return !x.read; }).length;
    var list = allPosts();
    var myPosts = list.filter(function (p) { return isMe(p.author, d); }).length;
    var joined = list.filter(function (p) { return p.joined && !isMe(p.author, d); }).length;
    var stars = list.filter(function (p) { return p.star; }).length;
    function row(ic, color, label, right, fn) {
      return h('div', { class: 'row', onclick: fn }, h('div', { class: 'ic', style: 'background:' + color }, icon(ic)), label, h('div', { class: 'rt' }, right || null, icon('chev')));
    }
    function n(x) { return h('span', { class: 'n', text: String(x) }); }
    var prof = h('div', { class: 'prof' },
      h('div', { class: 'prow' }, h('div', { style: 'cursor:pointer;flex:none', title: '换头像', onclick: function () { push({ v: 'avatar', key: idt.key, draft: false }); } }, avatar(idt.name, 64, idt)),
        h('div', { style: 'min-width:0' }, h('div', { class: 'pn' }, idt.name, lvChip(idt.lv || 1), h('span', { class: 'chip ' + (isMain ? 'lz' : 'src'), text: isMain ? '大号' : '马甲' })),
          h('div', { class: 'ps', text: idt.sign || '这个人很懒，什么都没写' })),
        h('button', { class: 'swap', onclick: function () {
          var ids = allIds(d); var i = ids.indexOf(idt); var nx = ids[(i + 1) % ids.length];
          d.ids.active = nx.key; ui.composeKey = null; saveData(); if (ids.length === 1) toast('还没有马甲，去「身份管理」加一个'); render();
        } }, icon('swap'), '切换')),
      h('div', { class: 'repu' }, h('span', { class: 'chip', style: 'background:#fff3e0;color:#d9730d', text: '知名度 · ' + fameName(idt.fame) }),
        idt.rep ? h('span', { class: 'chip', style: 'background:#f3ecfb;color:#7c50a3', text: '风评 · ' + idt.rep }) : null),
      h('div', { class: 'stats' }, h('div', null, h('b', { text: String(st.posts) }), h('span', { text: '发帖' })), h('div', null, h('b', { text: String(st.reps) }), h('span', { text: '回复' })),
        h('div', null, h('b', { text: String(d.follows.length) }), h('span', { text: '关注' })), h('div', null, h('b', { text: fmtN(st.fans) }), h('span', { text: '粉丝' }))));
    var body = [prof,
      h('div', { class: 'group' }, row('bell', '#f04a3e', '消息通知', unread ? h('span', { class: 'badge', text: String(unread) }) : null, function () { push({ v: 'list', kind: 'notifs' }); })),
      h('div', { class: 'group' },
        row('doc', '#2f7cf6', '我的帖子', n(myPosts), function () { push({ v: 'list', kind: 'mine' }); }),
        row('join', '#45a882', '我参与的', n(joined), function () { push({ v: 'list', kind: 'joined' }); }),
        row('star', '#f0a020', '我收藏的', n(stars), function () { push({ v: 'list', kind: 'star' }); }),
        row('heart', '#e0607e', '我关注的', n(d.follows.length), function () { push({ v: 'list', kind: 'follows' }); })),
      h('div', { class: 'group' },
        row('mask', '#6f7bd6', '身份管理', n('大号' + (d.ids.alts.length ? ' + ' + d.ids.alts.length + ' 马甲' : '')), function () { push({ v: 'ids' }); }),
        row('ban', '#8a9099', '黑名单', d.blacklist.length ? n(d.blacklist.length) : null, function () { push({ v: 'list', kind: 'black' }); }),
        row('gear', '#4a4f57', '设置', apiReady() ? null : h('span', { class: 'badge', text: '!' }), function () { push({ v: 'settings', scope: 'forum' }); }))];
    return h('div', { class: 'view' }, h('div', { class: 'topbar' }, homeBtn(), h('div', { class: 't', text: '我的' }), h('div', { class: 'r' }, xBtn())), h('div', { class: 'scroll' }, body), tabbar());
  }
  function listView(kind) {
    var d = data(), list = allPosts().sort(sortDesc), body = [], title = '';
    if (kind === 'notifs') {
      title = '消息通知';
      if (!d.notifs.length) body.push(h('div', { class: 'empty', text: '还没有人回复你' }));
      d.notifs.forEach(function (n) {
        var p = findPost(n.postId);
        body.push(h('div', { class: 'nrow' + (n.read ? '' : ' unread'), onclick: function () { n.read = true; saveData(); updateBadge(); if (p) { push({ v: 'post', id: p.id }); flashFloor(n.floor); } else toast('帖子已经不在了'); } },
          avatar(n.from), h('div', { style: 'min-width:0;flex:1' }, h('div', { class: 'nt' }, h('b', { text: n.from }), ' 回复了 ' + (n.to || '你') + '：' + n.text), h('div', { class: 'ns', text: p ? '《' + p.title + '》 ' + n.floor + '楼' : '帖子已不在' }))));
      });
      if (d.notifs.some(function (x) { return !x.read; })) body.unshift(h('button', { class: 'morebtn', onclick: function () { d.notifs.forEach(function (x) { x.read = true; }); saveData(); updateBadge(); render(); } }, '全部标为已读'));
    } else if (kind === 'follows' || kind === 'black') {
      var arr = kind === 'follows' ? d.follows : d.blacklist; title = kind === 'follows' ? '我关注的' : '黑名单';
      if (!arr.length) body.push(h('div', { class: 'empty', text: kind === 'follows' ? '点帖子里任何人的头像，就能进 TA 的主页关注 TA' : '黑名单是空的' }));
      arr.forEach(function (name) {
        body.push(h('div', { class: 'urow', onclick: function () { push({ v: 'user', name: name }); } }, avatar(name), h('div', null, h('div', { class: 'un', text: name }), h('div', { class: 'um', text: '发帖 ' + list.filter(function (p) { return p.author === name; }).length })),
          h('button', { class: 'mini', onclick: function (e) { e.stopPropagation(); toggleIn(arr, name); saveData(); render(true); } }, kind === 'follows' ? '取消关注' : '移出')));
      });
    } else {
      var f = { mine: function (p) { return isMe(p.author, d); }, joined: function (p) { return p.joined && !isMe(p.author, d); }, star: function (p) { return p.star; } }[kind];
      title = { mine: '我的帖子', joined: '我参与的', star: '我收藏的' }[kind];
      var arr2 = list.filter(f);
      if (!arr2.length) body.push(h('div', { class: 'empty', text: '这里还没有帖子' }));
      arr2.forEach(function (p) { body.push(postCard(p)); });
    }
    return h('div', { class: 'view' }, h('div', { class: 'topbar' }, backBtn(), h('div', { class: 'c', text: title }), xBtn()), h('div', { class: 'scroll' }, body));
  }
  function flashFloor(no) {
    setTimeout(function () {
      var el = panel && panel.querySelector('.floor[data-no="' + no + '"]');
      if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); }
    }, 60);
  }

  // ---------- 身份管理
  function idsView() {
    var d = data();
    var rows = allIds(d).map(function (i) {
      return h('div', { class: 'urow', onclick: function () { push({ v: 'idEdit', key: i.key }); } }, avatar(i.name, 40, i),
        h('div', { style: 'min-width:0' }, h('div', { class: 'un' }, h('span', { class: 'nm', text: i.name }), h('span', { class: 'chip ' + (i.key === 'main' ? 'lz' : 'src'), text: i.key === 'main' ? '大号' : '马甲' }), d.ids.active === i.key ? h('span', { class: 'chip me', text: '使用中' }) : null),
          h('div', { class: 'um', text: 'Lv.' + (i.lv || 1) + ' · ' + fameName(i.fame) + (i.rep ? ' · ' + i.rep : '') })), h('span', { class: 'mini', text: '编辑' }));
    });
    return h('div', { class: 'view' }, h('div', { class: 'topbar' }, backBtn(), h('div', { class: 'c', text: '身份管理' }), xBtn()),
      h('div', { class: 'scroll' }, h('div', { class: 'grp-t', text: V().idHint }), rows,
        h('button', { class: 'morebtn', onclick: function () { push({ v: 'idEdit', key: 'new' }); } }, '＋ 新建马甲')));
  }
  function readIcon(file, cb) {
    var fl = file.files && file.files[0]; if (!fl) return;
    var rd = new FileReader();
    rd.onload = function () {
      var img = new Image();
      img.onload = function () {
        var S = 144, cv = PD.createElement('canvas'); cv.width = S; cv.height = S;
        var k = Math.min(S / img.width, S / img.height), w = img.width * k, hh = img.height * k;
        cv.getContext('2d').drawImage(img, (S - w) / 2, (S - hh) / 2, w, hh);
        var url = cv.toDataURL('image/webp', 0.85);
        if (url.indexOf('image/webp') < 0) url = cv.toDataURL('image/png');
        cb(url);
      };
      img.onerror = function () { toast('这张图读不了，换一张试试', true); };
      img.src = rd.result;
    };
    rd.readAsDataURL(fl);
  }
  function importTheme(text) {
    var pkg;
    try { pkg = JSON.parse(text); } catch (e) { toast('这个文件读不了，不是主题 json', true); return; }
    if (!pkg || typeof pkg !== 'object' || (!pkg.icons && !pkg.wall)) { toast('这个文件里没有图标也没有壁纸，不像主题文件', true); return; }
    var id = String(pkg.id || pkg.name || ('t' + Date.now().toString(36))).replace(/[^\w\u4e00-\u9fa5-]/g, '').slice(0, 30) || ('t' + Date.now().toString(36));
    if (BUILTIN_THEMES[id]) id += '_2';
    var T = { id: id, name: String(pkg.name || id).slice(0, 20), builtin: false };
    ['icons', 'names', 'vars', 'wx'].forEach(function (k) { if (pkg[k] && typeof pkg[k] === 'object' && !Array.isArray(pkg[k])) T[k] = pkg[k]; });
    ['wall', 'fab', 'weather', 'spare', 'wallBottom', 'wallTop'].forEach(function (k) { if (typeof pkg[k] === 'string') T[k] = pkg[k]; });
    if (Array.isArray(pkg.stickers)) T.stickers = pkg.stickers.filter(function (x) { return typeof x === 'string'; });
    var st = themeStore(), had = !!st.list[id];
    st.list[id] = T;
    var s = settings(), bound = [];
    (Array.isArray(pkg.bind) ? pkg.bind : (pkg.bind ? [pkg.bind] : [])).forEach(function (w) { if (PRESET[w]) { s.worldTheme[w] = id; bound.push(PRESET[w].label); } });
    saveSettings(); styleFab();
    toast((had ? '已更新' : '已导入') + '「' + T.name + '」' + (bound.length ? '，绑定到' + bound.join('、') + '世界观' : '') + '（' + Math.round(text.length / 1024) + 'KB）');
  }
  function exportTheme(id) {
    var T = TH()[id]; if (!T) return;
    var cus = settings().customIcons[id] || {}, icons = {};
    Object.keys(T.icons || {}).forEach(function (k) { icons[k] = T.icons[k]; });
    Object.keys(cus).forEach(function (k) { icons[k] = cus[k]; });
    var s = settings(), bind = Object.keys(PRESET).filter(function (w) { return s.worldTheme[w] === id; });
    var pkg = { type: '小手机主题', format: 1, id: id, name: T.name, bind: bind };
    if (Object.keys(icons).length) pkg.icons = icons;
    ['names', 'vars', 'wall', 'fab', 'weather', 'spare', 'wallBottom', 'wallTop', 'stickers', 'wx'].forEach(function (k) { if (T[k]) pkg[k] = T[k]; });
    try {
      var blob = new P.Blob([JSON.stringify(pkg)], { type: 'application/json' });
      var a = PD.createElement('a'); a.href = P.URL.createObjectURL(blob); a.download = T.name + ' 主题.json';
      PD.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); P.URL.revokeObjectURL(a.href); }, 1500);
      toast('导出了「' + T.name + '」，你换过的图标也一起带上了');
    } catch (e) { toast('导出失败：' + e.message, true); }
  }
  function deleteTheme(id) {
    var st = themeStore(); if (!st.list[id]) return;
    delete st.list[id];
    var s = settings();
    Object.keys(s.worldTheme).forEach(function (w) { if (s.worldTheme[w] === id) s.worldTheme[w] = DEFAULTS.worldTheme[w] || 'flat'; });
    Object.keys(s.cards).forEach(function (k) { if (s.cards[k] && s.cards[k].theme === id) s.cards[k].theme = ''; });
    delete s.customIcons[id];
    saveSettings(); styleFab(); toast('主题删掉了');
  }
  function readWall(file, cb) {
    var fl = file.files && file.files[0]; if (!fl) return;
    var rd = new FileReader();
    rd.onload = function () {
      var img = new Image();
      img.onload = function () {
        var k = Math.min(1, 720 / Math.max(img.width, img.height)), cv = PD.createElement('canvas');
        cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        cb(cv.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = function () { toast('这张图读不了，换一张试试', true); };
      img.src = rd.result;
    };
    rd.readAsDataURL(fl);
  }
  function readImage(file, cb) {
    var fl = file.files && file.files[0]; if (!fl) return;
    var rd = new FileReader();
    rd.onload = function () {
      var img = new Image();
      img.onload = function () {
        var cv = PD.createElement('canvas'), S = 160; cv.width = S; cv.height = S;
        var cx = cv.getContext('2d'), m = Math.min(img.width, img.height);
        cx.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, S, S);
        cb(cv.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = function () { toast('这张图读不了，换一张试试', true); };
      img.src = rd.result;
    };
    rd.readAsDataURL(fl);
  }
  function idEditView(key) {
    var d = data();
    var isNew = key === 'new';
    if (!ui.idDraft || ui.idDraft._key !== key) {
      var base = isNew ? { key: 'alt' + Date.now().toString(36), name: '', avatar: '', avk: null, sign: '', lv: 1, fame: 0, rep: '' } : idByKey(d, key);
      ui.idDraft = JSON.parse(JSON.stringify(base)); ui.idDraft._key = key;
    }
    var idt = isNew ? null : idByKey(d, key);
    var f = ui.idDraft;
    var avBox = h('div', { style: 'cursor:pointer', onclick: function () { push({ v: 'avatar', key: key, draft: true }); } }, avatar(f.name || '?', 56, f));
    function redrawAv() { avBox.innerHTML = ''; avBox.appendChild(avatar(f.name || '?', 56, f)); }
    function inp(label, k, type, hint) {
      var el = h('input', { type: type || 'text', value: f[k] != null ? String(f[k]) : '', oninput: function () { f[k] = type === 'number' ? parseInt(el.value, 10) || 1 : el.value; if (k === 'name') redrawAv(); } });
      return h('div', { class: 'fi' }, h('label', { text: label }), el, hint ? h('div', { class: 'hint', text: hint }) : null);
    }
    var fameSel = h('div', { class: 'chips' }, FAME_ALL.map(function (t0, i) { var t = fameName(i);
      return h('button', { class: (+f.fame || 0) === i ? 'on' : '', onclick: function () { f.fame = i; Array.prototype.forEach.call(fameSel.children, function (b, j) { b.className = j === i ? 'on' : ''; }); } }, t);
    }));
    var form = h('div', { class: 'form' },
      h('div', { class: 'fi' }, h('div', { class: 'lab', text: '头像' }), h('div', { class: 'avedit' }, avBox, h('button', { class: 'btn', onclick: function () { push({ v: 'avatar', key: key, draft: true }); } }, '换头像')),
        h('div', { class: 'hint', text: key === 'main' ? '大号默认用蝴蝶头像，别人不会撞头像' : '马甲默认用随机头像，跟路人一样，不容易掉马' })),
      inp(isNew || key !== 'main' ? '马甲 ID' : '大号 ID' + (/碎影/.test(cardName()) ? '（你的游戏 ID）' : cardCfg().preset === 'xianxia' ? '（你的道号）' : cardCfg().preset === 'ancient' ? '（你的名号）' : ''), 'name'),
      inp('签名', 'sign'),
      inp('等级 Lv（1-20）', 'lv', 'number'),
      h('div', { class: 'fi' }, h('div', { class: 'lab', text: '知名度' }), fameSel, h('div', { class: 'hint', text: '决定别人认不认得你、粉丝和黑子有多少' })),
      inp('风评', 'rep', 'text', '比如：' + ({ ancient: '才子、好事之徒、消息灵通、毁誉参半', xianxia: '剑痴、乐子人、消息灵通、毁誉参半' }[cardCfg().preset] || '大佬、乐子人、爆料达人、争议人物')));
    var save = h('button', { class: 'pub', onclick: function () {
      f.name = String(f.name || '').trim(); if (!f.name) { toast('ID 不能为空', true); return; }
      f.lv = Math.max(1, Math.min(20, parseInt(f.lv, 10) || 1));
      var dup = allIds(d).filter(function (i) { return i.name === f.name && i.key !== f.key; })[0];
      if (dup) { toast('这个 ID 已经在用了', true); return; }
      var clean = JSON.parse(JSON.stringify(f)); delete clean._key;
      if (isNew) d.ids.alts.push(clean); else Object.assign(idt, clean);
      ui.idDraft = null; saveData(); toast('已保存'); pop();
    } }, '保存');
    var extra = (!isNew && key !== 'main') ? h('button', { class: 'morebtn', style: 'color:#f04a3e', onclick: function () {
      d.ids.alts = d.ids.alts.filter(function (a) { return a.key !== key; }); if (d.ids.active === key) d.ids.active = 'main'; if (ui.composeKey === key) ui.composeKey = null; ui.idDraft = null; saveData(); toast('马甲已删除'); pop();
    } }, '删除这个马甲') : null;
    return h('div', { class: 'view' }, h('div', { class: 'topbar' }, h('button', { class: 'cancel', onclick: function () { ui.idDraft = null; pop(); } }, '取消'), h('div', { class: 'c', text: isNew ? '新建马甲' : '编辑身份' }), save, xBtn()),
      h('div', { class: 'scroll' }, form, extra));
  }

  // ---------- 换头像
  function avatarView(key, draft) {
    var d = data();
    var t = draft ? ui.idDraft : idByKey(d, key);
    if (!t) return simpleView('换头像', h('div', { class: 'empty', text: '找不到这个身份' }), false);
    var isMain = (t.key || key) === 'main';
    var bg = ui.avBg || PASTEL[0];
    function done(msg) { if (!draft) saveData(); toast(msg || '头像已更换'); pop(); }
    var file = h('input', { type: 'file', accept: 'image/*', style: 'display:none', onchange: function () {
      readImage(file, function (url) { t.avatar = url; t.avk = null; done(); });
    } });
    var body = [];
    body.push(h('div', { class: 'avprev' }, avatar(t.name || '?', 84, t), h('div', { class: 'ps', text: (isMain ? '大号 · ' : '马甲 · ') + (t.name || '未命名') })));
    body.push(h('div', { class: 'grp-t', text: '上传图片' }));
    body.push(h('div', { class: 'form' }, h('div', { class: 'fi' },
      h('div', { class: 'btnrow', style: 'margin:0' }, h('button', { class: 'btn solid', onclick: function () { file.click(); } }, '从相册选一张'),
        h('button', { class: 'btn red', onclick: function () { t.avatar = ''; t.avk = null; done('已恢复默认头像'); } }, '恢复默认')), file,
      h('div', { class: 'hint', text: '会自动裁成正方形。' + (isMain ? '' : '马甲别用你大号的同款图，小心被认出来') }))));
    body.push(h('div', { class: 'grp-t', text: '头像库' }));
    var lib = h('div', { class: 'form' });
    if (isMain) {
      lib.appendChild(h('div', { class: 'fi' }, h('div', { class: 'lab', text: '默认' }), h('div', { class: 'avgrid bfg' }, Object.keys(BFL).map(function (k) {
        return h('button', { class: 'avcell big', title: BFL[k].name, style: 'background:url("' + BFG[k].big + '") center/cover no-repeat,' + BFL[k].bg,
          onclick: function () { t.avatar = ''; t.avk = { t: 'bf', k: k }; t.bf = k; done(); } });
      }))));
    } else {
      lib.appendChild(h('div', { class: 'fi' }, h('div', { class: 'hint', style: 'margin:0', text: '蝴蝶是大号专属，马甲用了会掉马，所以这里没有' })));
    }
    var sw = h('div', { class: 'swatches' }, PASTEL.map(function (c) {
      return h('button', { class: 'sw' + (c === bg ? ' on' : ''), style: 'background:' + c, onclick: function () { ui.avBg = c; render(true); } });
    }));
    lib.appendChild(h('div', { class: 'fi' }, h('div', { class: 'lab', text: '底色' }), sw));
    lib.appendChild(h('div', { class: 'fi' }, h('div', { class: 'lab', text: '动物' }), h('div', { class: 'avgrid' }, ANI.map(function (e) {
      return h('button', { class: 'avcell', style: 'background:' + bg, onclick: function () { t.avatar = ''; t.avk = { t: 'emoji', e: e, bg: bg }; done(); } }, e);
    }))));
    body.push(lib, h('div', { style: 'height:24px' }));
    return h('div', { class: 'view' }, h('div', { class: 'topbar' }, backBtn(), h('div', { class: 'c', text: '换头像' }), xBtn()),
      h('div', { class: 'scroll' }, body));
  }

  // ---------- 发新帖
  function newView() {
    var d = data(), np = ui.np || (ui.np = { key: ui.composeKey || d.ids.active || 'main', tag: '讨论', title: '', body: '' }), st = np;
    function leave() { ui.np = null; ui.newImg = null; pop(); }
    var ids = h('div', { class: 'idrow' });
    function drawIds() {
      ids.innerHTML = '';
      allIds(d).forEach(function (i) { ids.appendChild(h('button', { class: 'idbtn' + (i.key === st.key ? ' on' : ''), onclick: function () { st.key = i.key; drawIds(); } }, avatar(i.name, 18, i), (i.key === 'main' ? '大号 · ' : '马甲 · ') + i.name)); });
    }
    drawIds();
    var tags = h('div', { class: 'chips' }, POST_TAGS.map(function (t) {
      return h('button', { class: t === st.tag ? 'on' : '', onclick: function () { st.tag = t; Array.prototype.forEach.call(tags.children, function (b) { b.className = b.textContent === t ? 'on' : ''; }); } }, t);
    }));
    var cnt = h('div', { class: 'cnt', text: (np.title || '').length + '/40' });
    var pub = h('button', { class: 'pub', disabled: !String(np.title || '').trim() ? true : null }, '发布');
    var title = h('textarea', { class: 'title-in', rows: '2', maxlength: '40', placeholder: '标题（必填）', oninput: function () { np.title = title.value; cnt.textContent = title.value.length + '/40'; pub.disabled = !title.value.trim(); } });
    title.value = np.title || '';
    var body = h('textarea', { class: 'body-in', placeholder: V().compose, oninput: function () { np.body = body.value; } });
    body.value = np.body || '';
    var im = ui.newImg;
    var picRow = h('div', { class: 'blk picrow' }, im
      ? h('div', { class: 'picsel' }, h('img', { src: im.path, alt: '', style: 'cursor:zoom-in', onclick: function () { openPic({ src: im.path, cap: im.desc || '', prompt: im.prompt || '' }); } }), h('span', { text: im.desc || '配图' }), h('button', { class: 'ib', title: '去掉配图', onclick: function () { ui.newImg = null; render(true); } }, icon('close')))
      : h('button', { class: 'btn', onclick: function () { push({ v: 'album', pick: '@forum' }); } }, icon('img'), ' 配图（从' + appName(appById('album')) + '选，或者现拍一张）'));
    pub.addEventListener('click', function () {
      var tt = title.value.trim(); if (!tt) return;
      var idt = idByKey(d, st.key), last = lastMesid();
      var p = { id: uid(), src: 'user', mesid: last, swipe: curSwipe(last), tag: st.tag, title: tt, author: idt.name, alv: idt.lv || 1,
        heat: 50 + (+idt.fame || 0) * 1500 + hashN(tt) % 200, body: body.value.trim(), img: ui.newImg ? { desc: ui.newImg.desc || '', path: ui.newImg.path, st: 'done', mine: true, prompt: ui.newImg.prompt || '' } : null, time: storyTime(), ts: Date.now(), floors: [], star: false, joined: false, mine: true };
      d.posts.push(p); saveData();
      ui.np = null; ui.newImg = null;
      ui.stack.pop(); push({ v: 'post', id: p.id });
      genComments(p, 'new', { who: '楼主' + identityDesc(idt) });
    });
    return h('div', { class: 'view' }, h('div', { class: 'topbar' }, h('button', { class: 'cancel', onclick: leave }, '取消'), h('div', { class: 'c', text: '发新帖' }), pub, xBtn()),
      h('div', { class: 'ed' },
        h('div', { class: 'blk' }, h('div', { class: 'lab', text: '发帖身份' }), ids),
        h('div', { class: 'blk' }, h('div', { class: 'lab', text: '标签' }), tags),
        h('div', { class: 'blk' }, title, cnt), body, picRow,
        h('div', { class: 'hint2' }, icon('msg'), '发布后，' + V().crowd + '会陆续前来回复')));
  }

  // ---------- 设置（先分类，再进各自的页面）
  // ---------- 检查更新（扩展版：走酒馆自己的 /api/extensions/version 和 /update）
  var upd = { checked: false, busy: false, behind: false, ext: '', hash: '', err: '', updating: false, done: false };
  function extFolder() {
    try { if (P.__jhltExtName) return P.__jhltExtName; } catch (e) {}
    var sm = SELF_STACK.match(/\/scripts\/extensions\/third-party\/([^\/?#]+)\//); if (sm) return decodeURIComponent(sm[1]);
    try {
      var ss = PD.querySelectorAll('script[src*="third-party/"]');
      for (var i = 0; i < ss.length; i++) {
        var m = (ss[i].getAttribute('src') || '').match(/third-party\/([^/?#]+)\/index\.js/);
        if (m) { var n = decodeURIComponent(m[1]); if (/xiaoshouji|小手机/i.test(n)) return n; }
      }
    } catch (e) {}
    return '';
  }
  // 扩展装在「仅自己」还是「所有用户」：先问清楚再请求，猜错的那一次请求在 TT酒馆里会弹「后端错误」
  async function extIsGlobal(name) {
    if (typeof upd.global === 'boolean' && upd.globalFor === name) return upd.global;
    var id = 'third-party/' + name, t = '';
    try { var m = await import('/scripts/extensions.js'); t = (m.extensionTypes && m.extensionTypes[id]) || ''; } catch (e) {}
    if (!t) {
      try {
        var r = await P.fetch(P.location.origin + '/api/extensions/discover', { method: 'GET', headers: ST().getRequestHeaders() });
        if (r.ok) { var L = await r.json(); var hit = (Array.isArray(L) ? L : []).filter(function (x) { return x && x.name === id; })[0]; t = (hit && hit.type) || ''; }
      } catch (e) {}
    }
    if (!t) { var sv = (settings().extGlobal || {})[name]; if (typeof sv === 'boolean') return sv; return false; }
    return t === 'global';
  }
  async function extApi(path, name) {
    var first = await extIsGlobal(name), last = null, order = [first, !first];
    for (var g = 0; g < 2; g++) {
      var r = await apiFetch(path, { extensionName: name, global: order[g] });
      if (r.ok) {
        upd.global = order[g]; upd.globalFor = name;
        var s2 = settings(); if (!s2.extGlobal || typeof s2.extGlobal !== 'object') s2.extGlobal = {};
        if (s2.extGlobal[name] !== order[g]) { s2.extGlobal[name] = order[g]; saveSettings(); }
        var t = await r.text(); try { return JSON.parse(t); } catch (e) { return {}; }
      }
      last = r.status;
    }
    throw new Error('酒馆返回 ' + last);
  }
  async function checkUpdate(quiet) {
    upd.ext = extFolder();
    if (!upd.ext) { upd.checked = true; if (!quiet) render(true); return; }
    upd.busy = true; upd.err = ''; if (!quiet) render(true);
    try {
      var j = await extApi('/api/extensions/version', upd.ext);
      upd.hash = j.currentCommitHash || ''; upd.behind = j.isUpToDate === false; upd.checked = true;
    } catch (e) { upd.err = e.message; upd.checked = !quiet; }
    upd.busy = false;
    if (ui.open && ui.app === 'settings') render(true);
  }
  // 酒馆扩展要刷新页面才生效：先把还没存的东西存掉，倒数几秒自动刷新（可以取消）
  function hardReload() {
    if (P.__noReload) { P.__reloaded = (P.__reloaded || 0) + 1; return; }
    try { P.location.reload(); } catch (e) { location.reload(); }
  }
  function flushSaves() {
    var c = ST();
    if (setTimer) { clearTimeout(setTimer); setTimer = null; try { (c.saveSettingsDebounced || function () {})(); } catch (e) {} }
    if (dataTimer) { clearTimeout(dataTimer); dataTimer = null; try { var fn = c.saveMetadataDebounced || c.saveMetadata || c.saveChat; if (fn) fn.call(c); } catch (e) {} }
  }
  function reloadSoon(sec) {
    var view = panel.querySelector('.view'); if (!view) { flushSaves(); setTimeout(hardReload, 1500); return; }
    flushSaves();
    var n = sec, tm = null, st = h('div', { class: 'st' });
    function say() { st.textContent = '更新好了！' + n + ' 秒后自动刷新，刷新完就是新版本 ' + (upd.hash ? '(' + upd.hash + ')' : ''); }
    var mask = h('div', { class: 'sheet-mask upd-mask' }, h('div', { class: 'sheet' }, st,
      h('button', { onclick: function () { clearInterval(tm); mask.remove(); hardReload(); } }, '现在刷新'),
      h('button', { onclick: function () { clearInterval(tm); mask.remove(); toast('好，等你想刷新的时候再点「检查更新」那一行'); } }, '先不刷新')));
    say(); view.appendChild(mask);
    tm = setInterval(function () { n--; if (n <= 0) { clearInterval(tm); st.textContent = '正在刷新…'; hardReload(); if (P.__noReload) mask.remove(); } else say(); }, 1000);
  }
  async function doUpdate() {
    if (upd.updating || !upd.ext) return;
    upd.updating = true; render(true);
    try {
      var j = await extApi('/api/extensions/update', upd.ext);
      upd.behind = false; upd.done = true; upd.hash = j.shortCommitHash || upd.hash;
      upd.updating = false; render(true);
      reloadSoon(3);
      return;
    } catch (e) { toast('更新失败：' + e.message + '（也可以去「扩展 → 管理扩展」里点更新）', true); }
    upd.updating = false; render(true);
  }
  var PHONE_SECS = [
    { k: 'apis', icon: 'gear', color: '#4a4f57', name: '副 API', desc: '文字（论坛、微信）和生图（相机）分开设' },
    { k: 'read', icon: 'doc', color: '#6f7bd6', name: '读取内容', desc: '正文楼数、世界书、柏宝书' },
    { k: 'world', icon: 'globe', color: '#14a8a0', name: '世界观', desc: '现代 / 修仙，跟着这张卡' },
    { k: 'desk', icon: 'home', color: '#2f7cf6', name: '桌面', desc: '壁纸、这张卡显示哪些 app' },
    { k: 'theme', icon: 'img', color: '#e0609a', name: '主题', desc: '导入 / 导出主题，换装不用重装脚本' },
    { k: 'icons', icon: 'brush', color: '#ff7a1a', name: '图标与名字', desc: '单独换某个图标、给 app 改名' },
    { k: 'fab', icon: 'phone', color: '#9a6fd8', name: '悬浮球', desc: '大小、透明度、位置' },
    { k: 'about', icon: 'refresh', color: '#34c759', name: '检查更新', desc: '版本号、一键更新扩展' }
  ];
  var FORUM_SECS = [
    { k: 'card', icon: 'mask', color: '#b5507e', name: '论坛设定', desc: '论坛类型、名字、定位（跟着这张卡）' },
    { k: 'gen', icon: 'msg', color: '#2f7cf6', name: '生成', desc: '自动出帖、评论条数、字数上限、额外提示词' },
    { k: 'topics', icon: 'fire', color: '#ff7a1a', name: '话题池', desc: '分组管理，手动刷新时从开着的分组里抽' },
    { k: 'list', icon: 'clock', color: '#45a882', name: '分区与存储', desc: '当前保留几楼、爆帖、历史上限' },
    { k: 'data', icon: 'ban', color: '#8a9099', name: '论坛数据', desc: '清空本聊天的论坛数据' }
  ];
  function topicsOnCount() {
    var cfg = cardCfg(), n = 0;
    settings().topicGroups.forEach(function (g) { if (cfg.groups.indexOf(g.id) >= 0) n += g.list.filter(function (x) { return x.on; }).length; });
    return n;
  }
  function settingsView(sec, scope, isRoot, gid) {
    var s = settings(), cfg = cardCfg();
    scope = scope === 'forum' ? 'forum' : 'phone';
    var SECS = scope === 'forum' ? FORUM_SECS : PHONE_SECS;
    var meta = SECS.filter(function (x) { return x.k === sec; })[0] || ({ api: { k: 'api', name: '文字 API' }, img: { k: 'img', name: '生图' }, mem: { k: 'mem', name: '记忆' } })[sec];
    function page(title, body) {
      return h('div', { class: 'view' }, h('div', { class: 'topbar' }, isRoot ? homeBtn() : backBtn(), h('div', { class: 'c', text: title }), xBtn()),
        h('div', { class: 'scroll' }, body, h('div', { style: 'height:30px' })));
    }
    if (!meta) {
      var a0 = curApi();
      var right = { apis: (a0.name || '') + (a0.model ? ' · ' + a0.model : ''), read: s.useBbs ? '含柏宝书' : '', desk: cfg.apps.length + ' 个 app', fab: fabSz() + 'px · ' + fabAl() + '%',
        world: V().label, icons: '', theme: TH()[curTheme()].name,
        card: V().label + ' · ' + (cfg.forum.title || '论坛'), gen: s.autoGen ? '自动出帖：开' : '自动出帖：关', topics: '开着 ' + topicsOnCount() + ' 个',
        list: '当前保留 ' + (s.recentFloors || 10) + ' 楼', data: chatId() ? data().posts.length + ' 帖' : '', about: upd.updating ? '更新中…' : upd.done ? '已更新，刷新后生效' : upd.busy ? '检查中…' : upd.behind ? '' : (upd.checked && upd.ext && !upd.err ? '已是最新 · v' + PHONE_VER : 'v' + PHONE_VER) };
      if (scope !== 'forum' && !upd.checked && !upd.busy) setTimeout(function () { checkUpdate(true); }, 50);
      var rows = SECS.map(function (x) {
        return h('div', { class: 'row tall', onclick: function () {
          if (x.k === 'about' && upd.behind && !upd.updating) { doUpdate(); return; }
          if (x.k === 'about' && upd.done) { flushSaves(); hardReload(); return; }
          push({ v: 'settings', sec: x.k, scope: scope });
        } },
          h('div', { class: 'ic', style: 'background:' + x.color }, icon(x.icon)),
          h('div', { style: 'min-width:0;flex:1' }, h('div', { text: x.name }), h('div', { class: 'rdesc', text: x.desc })),
          h('div', { class: 'rt' }, right[x.k] ? h('span', { class: 'n rtxt', text: right[x.k] }) : null, x.k === 'apis' && !apiReady() ? h('span', { class: 'badge', text: '!' }) : null, x.k === 'about' && upd.behind ? h('span', { class: 'chip updchip', text: '可更新' }) : null, icon('chev')));
      });
      var extra = scope === 'forum'
        ? h('div', { class: 'group' }, h('div', { class: 'row tall', onclick: function () { openApp('settings'); } },
            h('div', { class: 'ic', style: 'background:#8e8e93' }, icon('gear')),
            h('div', { style: 'min-width:0;flex:1' }, h('div', { text: '小手机设置' }), h('div', { class: 'rdesc', text: '副 API、读取内容、桌面、悬浮球' })),
            h('div', { class: 'rt' }, !apiReady() ? h('span', { class: 'badge', text: '!' }) : null, icon('chev'))))
        : h('div', { class: 'grp-t', text: '这里是整台小手机共用的设置。论坛自己的设置（类型、话题池、生成……）在论坛的「我的 → 设置」里。' });
      if (scope !== 'forum' && (!upd.t || Date.now() - upd.t > 5 * 60 * 1000 || upd.ext !== extFolder()) && !upd.busy) { upd.t = Date.now(); setTimeout(function () { checkUpdate(true); }, 50); }
      return page(scope === 'forum' ? '论坛设置' : appName(appById('settings')), [h('div', { class: 'group' }, rows), extra]);
    }
    function tog(label, k, hint) {
      var t = h('button', { class: 'tog' + (s[k] ? ' on' : ''), onclick: function () { s[k] = !s[k]; t.classList.toggle('on', s[k]); saveSettings(); } });
      return h('div', { class: 'fi' }, h('div', { class: 'sw' }, label, t), hint ? h('div', { class: 'hint', text: hint }) : null);
    }
    function inp(label, k, type, hint, obj) {
      obj = obj || s;
      var el = h('input', { type: type || 'text', value: obj[k] != null ? String(obj[k]) : '', oninput: function () { obj[k] = type === 'number' ? (parseFloat(el.value) || 0) : el.value; saveSettings(); } });
      return h('div', { class: 'fi' }, h('label', { text: label }), el, hint ? h('div', { class: 'hint', text: hint }) : null);
    }
    function area(label, k, hint) {
      var el = h('textarea', { rows: '2', oninput: function () { s[k] = el.value; saveSettings(); } }); el.value = s[k] || '';
      return h('div', { class: 'fi' }, h('label', { text: label }), el, hint ? h('div', { class: 'hint', text: hint }) : null);
    }
    if (sec === 'about') {
      if ((!upd.checked || upd.ext !== extFolder()) && !upd.busy) setTimeout(function () { checkUpdate(false); }, 50);
      var st = !upd.ext ? (upd.checked ? '现在是酒馆助手脚本版，不能在这里更新；换成扩展版就可以一键更新了。' : '')
        : upd.busy ? '正在检查……' : upd.err ? '检查失败：' + upd.err : upd.behind ? '有新版本可以更新' : upd.checked ? '已经是最新版' : '';
      return page('检查更新', [h('div', { class: 'form' },
        h('div', { class: 'fi' }, h('div', { class: 'updhead' }, h('div', { class: 'ic', style: 'background:#34c759' }, icon('phone')), h('div', null, h('b', { text: '小手机 v' + PHONE_VER }), h('div', { class: 'hint', text: (upd.ext ? '扩展：' + upd.ext : '酒馆助手脚本') + (upd.hash ? ' · ' + String(upd.hash).slice(0, 7) : '') })))),
        h('div', { class: 'fi' }, h('div', { class: 'updst' + (upd.behind ? ' new' : '') }, st || ' '),
          h('div', { class: 'btnrow' },
            upd.behind ? h('button', { class: 'btn solid', disabled: upd.updating ? true : null, onclick: doUpdate }, upd.updating ? '更新中…' : '可更新，点一下更新') : null,
            upd.done ? h('button', { class: 'btn solid', onclick: function () { flushSaves(); hardReload(); } }, '刷新页面，用上新版本') : null,
            h('button', { class: 'btn', disabled: upd.busy ? true : null, onclick: function () { checkUpdate(false); } }, '重新检查'))),
        h('div', { class: 'fi' }, h('div', { class: 'hint', text: '更新会从 GitHub 拉取最新版本，跟在「扩展 → 管理扩展」里点更新是一样的。更新完要刷新一下酒馆页面才会生效。' })))]);
    }
    if (sec === 'apis') {
      var a1 = curApi(), bst = bbiStatus(), ia = imgApi();
      return page('副 API', [h('div', { class: 'group' },
        h('div', { class: 'row tall', onclick: function () { push({ v: 'settings', sec: 'api', scope: scope }); } },
          h('div', { class: 'ic', style: 'background:#4a4f57' }, icon('msg')),
          h('div', { style: 'min-width:0;flex:1' }, h('div', { text: '文字' }), h('div', { class: 'rdesc', text: '论坛出帖、微信回消息、整理人设' })),
          h('div', { class: 'rt' }, h('span', { class: 'n rtxt', text: (a1.name || '') + (a1.model ? ' · ' + a1.model : '') }), !apiReady() ? h('span', { class: 'badge', text: '!' }) : null, icon('chev'))),
        h('div', { class: 'row tall', onclick: function () { push({ v: 'settings', sec: 'img', scope: scope }); } },
          h('div', { class: 'ic', style: 'background:#ff9500' }, icon('cam')),
          h('div', { style: 'min-width:0;flex:1' }, h('div', { text: '生图' }), h('div', { class: 'rdesc', text: '相机拍照，以后发图、朋友圈配图也走这里' })),
          h('div', { class: 'rt' }, h('span', { class: 'n rtxt', text: bst.ok ? '柏宝绘 · ' + (+imgS().api >= 0 ? (ia.name || '') : '提示词同文字') : '柏宝绘没就绪' }), !bst.ok ? h('span', { class: 'badge', text: '!' }) : null, icon('chev'))),
        h('div', { class: 'row tall', onclick: function () { push({ v: 'settings', sec: 'mem', scope: scope }); } },
          h('div', { class: 'ic', style: 'background:#8f84d1' }, icon('layers')),
          h('div', { style: 'min-width:0;flex:1' }, h('div', { text: '记忆' }), h('div', { class: 'rdesc', text: '整理记忆本、验资、跟着正文记账，加上向量记忆' })),
          h('div', { class: 'rt' }, h('span', { class: 'n rtxt', text: (+memS().api >= 0 ? (memApi().name || '单独接口') : '同文字') + (memVecOn() ? ' · 向量开' : '') }), !memApiReady() ? h('span', { class: 'badge', text: '!' }) : null, icon('chev')))),
        h('div', { class: 'grp-t', text: '三个可以用不同的接口，配置列表是共用的：生图的「提示词 API」只负责把便签翻成 NAI 的 tag，记忆只负责整理和记账，都可以挑个便宜快的。' })]);
    }
    if (sec === 'mem') {
      var ms = memS(), mi = +ms.api, mopen = !!ui.memApiOpen, sep = mi >= 0 && s.apis[mi];
      var curTxt = sep ? (sep.name || ('配置' + (mi + 1))) + (sep.model ? ' · ' + sep.model : '') : '跟文字一样（' + (curApi().name || '') + (curApi().model ? ' · ' + curApi().model : '') + '）';
      var pickRow = function (label, sub, i) {
        return h('button', { class: 'foldrow' + (mi === i ? ' on' : ''), onclick: function () { ms.api = i; ui.memApiOpen = false; saveSettings(); render(true); } },
          h('i', { class: 'rd' }), h('span', { class: 'fl', text: label }), sub ? h('span', { class: 'fs', text: sub }) : null);
      };
      var fold = h('div', { class: 'fi' }, h('div', { class: 'lab', text: '用哪个接口' }),
        h('button', { class: 'foldhd' + (mopen ? ' open' : ''), onclick: function () { ui.memApiOpen = !mopen; render(true); } }, h('span', { class: 'fv', text: curTxt }), icon(mopen ? 'chup' : 'chdn')),
        mopen ? h('div', { class: 'foldlist' }, [pickRow('跟文字一样', '现在是 ' + (curApi().name || '') , -1)].concat(s.apis.map(function (x, i) { return pickRow(x.name || ('配置' + (i + 1)), x.model || '还没填模型', i); })).concat([
          h('button', { class: 'foldadd', onclick: function () { s.apis.push({ name: '记忆用', url: '', key: '', model: '' }); ms.api = s.apis.length - 1; ui.memApiOpen = false; saveSettings(); render(true); toast('新建了一个配置，「文字」那边也能看到'); } }, '＋ 新配置')
        ])) : null,
        h('div', { class: 'hint', text: '和「文字」用的是同一个配置列表：在哪边新建、修改，另一边都能看到。整理记忆可以挑个便宜快的。' }));
      var sepForm = [];
      if (sep) {
        var mlist2 = (ui.models || {})[mi] || [], models2 = h('div', { style: 'margin-top:8px' });
        if (mlist2.length) {
          var sel2 = h('select', { onchange: function () { if (sel2.value) { sep.model = sel2.value; saveSettings(); render(true); } } },
            h('option', { value: '', text: '▾ 从列表里选（共 ' + mlist2.length + ' 个）' }), mlist2.map(function (m) { return h('option', { value: m, text: m }); }));
          sel2.value = mlist2.indexOf(sep.model) >= 0 ? sep.model : ''; models2.appendChild(sel2);
        }
        sepForm = [inp('配置名称', 'name', 'text', null, sep), inp('接口地址 URL', 'url', 'text', 'OpenAI 格式都行', sep), inp('密钥 Key', 'key', 'password', null, sep),
          h('div', { class: 'fi' }, h('label', { text: '模型' }), (function () { var el = h('input', { type: 'text', value: sep.model || '', oninput: function () { sep.model = el.value; saveSettings(); } }); return el; })(),
            h('div', { class: 'btnrow' },
              h('button', { class: 'btn', onclick: function () {
                models2.innerHTML = ''; models2.appendChild(h('span', { class: 'hint', text: '获取中…' }));
                listModels(sep).then(function (arr) { if (!arr.length) { models2.innerHTML = ''; models2.appendChild(h('span', { class: 'hint', text: '没拿到模型列表，手动填也可以' })); return; } ui.models = ui.models || {}; ui.models[mi] = arr; render(true); })
                  .catch(function (e) { models2.innerHTML = ''; models2.appendChild(h('span', { class: 'hint', text: '获取失败：' + e.message })); });
              } }, '获取模型列表'),
              h('button', { class: 'btn', onclick: function () {
                var cp = JSON.parse(JSON.stringify(sep)); cp.name = (sep.name || '配置') + ' 副本'; s.apis.push(cp); ms.api = s.apis.length - 1; saveSettings(); render(true); toast('复制好了：地址和密钥都带上了，改个模型就行');
              } }, '复制一份')), models2)];
      }
      return page('记忆', [
        h('div', { class: 'grp-t', text: '记忆用的 API（整理记忆本、验资、跟着正文记账）' }),
        h('div', { class: 'form' }, fold, sepForm,
          h('div', { class: 'fi' }, h('div', { class: 'btnrow' }, h('button', { class: 'btn', onclick: function () {
            toast('测试中…');
            callAPI([{ role: 'user', content: '请只回复这段 JSON：{"ok":true}' }], memApi()).then(function (r) { toast('连接成功：' + String(r).slice(0, 40)); }).catch(function (e) { toast('连接失败：' + e.message, true); });
          } }, '测试记忆 API')))),
      ].concat(memVecForm()));
    }
    if (sec === 'img') {
      var is = imgS(), bs = bbiStatus();
      var apiPick = h('div', { class: 'chips' }, [h('button', { class: +is.api < 0 ? 'on' : '', onclick: function () { is.api = -1; saveSettings(); render(true); } }, '跟文字一样')].concat(s.apis.map(function (x, i) {
        return h('button', { class: +is.api === i ? 'on' : '', onclick: function () { is.api = i; saveSettings(); render(true); } }, x.name || ('配置' + (i + 1)));
      })));
      var ex = h('textarea', { rows: '2', placeholder: '可选。比如想让照片都有手机随手拍的感觉：photo, phone camera, candid' }); ex.value = is.extra || '';
      ex.addEventListener('input', function () { is.extra = ex.value; saveSettings(); });
      var ia2 = imgApi();
      return page('生图', [
        h('div', { class: 'grp-t', text: 'NAI 出图（借用柏宝绘）' }),
        h('div', { class: 'form' },
          h('div', { class: 'fi' }, h('div', { class: 'bbist ' + (bs.ok ? 'ok' : 'no') }, h('b', { text: bs.ok ? '柏宝绘已就绪' : '柏宝绘还没就绪' }), h('span', { text: bs.ok ? [bs.backend === 'nai' ? 'NAI' : bs.backend, bs.model, bs.chars ? '支持多角色' : ''].filter(Boolean).join(' · ') : bs.reason })),
            h('div', { class: 'hint', text: 'NAI 的 key、画师串、负面提示词、尺寸都用你在柏宝绘里配好的，小手机这边不用再填一遍；排队和防限流也交给柏宝绘。人物外貌优先用好友资料里填的，没填就用柏宝绘角色库里的（柏宝书同步过去的也算）。' })),
          h('div', { class: 'fi' }, h('label', { text: '小手机补充 tag' }), ex, h('div', { class: 'hint', text: '会加在每张照片的画面 tag 后面，只影响小手机拍的图。' })),
          h('div', { class: 'fi' }, h('div', { class: 'lab', text: '默认画幅' }), h('div', { class: 'chips' }, [['portrait', '竖'], ['landscape', '横']].map(function (z) { return h('button', { class: is.size === z[0] ? 'on' : '', onclick: function () { is.size = z[0]; saveSettings(); render(true); } }, z[1]); })), h('div', { class: 'hint', text: '提示词 API 也会按内容自己判断横竖，相机里还能临时切换。' }))),
        h('div', { class: 'grp-t', text: '人物外貌（照片里每个人长什么样）' }),
        h('div', { class: 'group' },
          h('div', { class: 'row', onclick: function () { ui.lookSel = null; push({ v: 'lookBatch' }); } },
            h('span', { style: 'flex:1', text: '批量整理外貌tag' }), h('span', { class: 'rv', text: (function () { try { var L = lookPeople(); return L.filter(function (x) { return !x.tag; }).length + ' 人没有外貌'; } catch (e) { return ''; } })() }), icon('chev')),
          h('div', { class: 'row', onclick: function () { lookSyncBbs(); render(true); } },
            h('span', { style: 'flex:1', text: '从柏宝书同步角色' }), h('span', { class: 'rv', text: Object.keys(lookStore()).length ? '已同步 ' + Object.keys(lookStore()).length + ' 人' : '' }), icon('chev'))),
        h('div', { class: 'grp-t', text: '提示词 API（把便签翻成 NAI 的 tag）' }),
        h('div', { class: 'form' },
          h('div', { class: 'fi' }, h('div', { class: 'lab', text: '用哪个接口配置' }), apiPick,
            h('div', { class: 'hint', text: '想单独用一个？先去「副 API → 文字」里点「＋ 新配置」加一个，再回这里选。' })),
          h('div', { class: 'fi' }, h('div', { class: 'btnrow' }, h('button', { class: 'btn', onclick: function () {
            toast('测试中…');
            callAPI([{ role: 'user', content: '请只回复这段 JSON：{"ok":true}' }], ia2).then(function (r) { toast('连接成功：' + String(r).slice(0, 40)); }).catch(function (e) { toast('连接失败：' + e.message, true); });
          } }, '测试提示词 API')), h('div', { class: 'hint', text: '现在用的是：' + (ia2.name || '未命名') + (ia2.model ? ' · ' + ia2.model : '（还没填模型）') })))
      ]);
    }
    if (sec === 'api') {
      var a = curApi();
      var apiChips = h('div', { class: 'chips' }, s.apis.map(function (x, i) {
        return h('button', { class: i === s.apiIdx ? 'on' : '', onclick: function () { s.apiIdx = i; saveSettings(); render(true); } }, x.name || ('配置' + (i + 1)));
      }), h('button', { onclick: function () { s.apis.push({ name: '配置' + (s.apis.length + 1), url: '', key: '', model: '' }); s.apiIdx = s.apis.length - 1; saveSettings(); render(true); } }, '＋ 新配置'));
      var mlist = (ui.models || {})[s.apiIdx] || [];
      var models = h('div', { style: 'margin-top:8px' });
      if (mlist.length) {
        var sel = h('select', { onchange: function () { if (sel.value) { a.model = sel.value; saveSettings(); render(true); } } },
          h('option', { value: '', text: '▾ 从列表里选（共 ' + mlist.length + ' 个）' }), mlist.map(function (m) { return h('option', { value: m, text: m }); }));
        sel.value = mlist.indexOf(a.model) >= 0 ? a.model : '';
        models.appendChild(sel);
      }
      var modeChips = h('div', { class: 'chips' }, [['auto', '自动'], ['direct', '直连'], ['proxy', '经酒馆转发']].map(function (m) {
        return h('button', { class: s.mode === m[0] ? 'on' : '', onclick: function () { s.mode = m[0]; directFailed = false; saveSettings(); render(true); } }, m[1]);
      }));
      return page('文字 API', h('div', { class: 'form' },
        h('div', { class: 'fi' }, h('div', { class: 'lab', text: '接口配置（点一下切换）' }), apiChips),
        inp('配置名称', 'name', 'text', null, a),
        inp('接口地址 URL', 'url', 'text', 'OpenAI 格式都行，比如 https://api.deepseek.com', a),
        inp('密钥 Key', 'key', 'password', null, a),
        h('div', { class: 'fi' }, h('label', { text: '模型' }), (function () { var el = h('input', { type: 'text', value: a.model || '', oninput: function () { a.model = el.value; saveSettings(); } }); return el; })(),
          h('div', { class: 'btnrow' },
            h('button', { class: 'btn', onclick: function () {
              models.innerHTML = ''; models.appendChild(h('span', { class: 'hint', text: '获取中…' }));
              var idx = s.apiIdx;
              listModels(a).then(function (arr) {
                if (!arr.length) { models.innerHTML = ''; models.appendChild(h('span', { class: 'hint', text: '没拿到模型列表，手动填也可以' })); return; }
                ui.models = ui.models || {}; ui.models[idx] = arr; toast('拿到 ' + arr.length + ' 个模型，点下拉框选'); render(true);
              }).catch(function (e) { models.innerHTML = ''; models.appendChild(h('span', { class: 'hint', text: '获取失败：' + e.message })); });
            } }, '获取模型列表'),
            h('button', { class: 'btn', onclick: function () {
              toast('测试中…');
              callAPI([{ role: 'user', content: '请只回复这段 JSON：{"ok":true}' }]).then(function (r) { toast('连接成功：' + String(r).slice(0, 40)); }).catch(function (e) { toast('连接失败：' + e.message, true); });
            } }, '测试连接'),
            h('button', { class: 'btn', onclick: function () {
              var c0 = s.apis[s.apiIdx] || {}, cp = JSON.parse(JSON.stringify(c0)); cp.name = (c0.name || '配置') + ' 副本';
              s.apis.push(cp); s.apiIdx = s.apis.length - 1; saveSettings(); render(true); toast('复制好了：地址和密钥都带上了，改个模型就行');
            } }, '复制一份'),
            s.apis.length > 1 ? h('button', { class: 'btn red', onclick: function () {
              var k = s.apiIdx; s.apis.splice(k, 1); s.apiIdx = 0;
              // 生图、记忆选的是列表里第几个：删掉的那个改回「跟文字一样」，后面的往前挪一位
              [imgS(), memS()].forEach(function (o) { var v = +o.api; if (v === k) o.api = -1; else if (v > k) o.api = v - 1; });
              saveSettings(); render(true);
            } }, '删除这个配置') : null),
          models),
        h('div', { class: 'fi' }, h('div', { class: 'lab', text: '连接方式' }), modeChips, h('div', { class: 'hint', text: '自动：先直连，连不上（跨域）就改走酒馆后端转发' })),
        tog('JSON 模式', 'json', '让模型强制输出 JSON，更稳；接口不支持会自动关掉重试'),
        (function () { visionOn(); return tog('识图（把图片本身也发给 AI）', 'vision', '微信里你发的图、论坛帖子的配图，都会把图片本身一起带给这个接口，模型能识图的话会照着真实画面回应。每次最多带两张，接口不支持会自动退回文字说明。'); })(),
        h('div', { class: 'fi' }, h('div', { class: 'btnrow' }, h('button', { class: 'btn', onclick: function () {
          if (!apiReady()) { toast('先填好接口', true); return; }
          toast('测试中：发一张红底白圆的小图过去…');
          wxVisionTest().then(function (r) {
            var ok = /红/.test(r) || /red/i.test(r);
            if (ok) visionBadKey = '';
            toast(ok ? '能看图！它说：' + r.replace(/\s+/g, ' ').slice(0, 60) : '好像没看到图，它说：' + r.replace(/\s+/g, ' ').slice(0, 60), !ok);
          }).catch(function (e) { markVisionBad(); toast('带图请求失败：' + e.message, true); });
        } }, '测试识图'))),
        inp('温度', 'temp', 'number'),
        inp('最大输出长度 max_tokens', 'maxTokens', 'number')));
    }
    if (sec === 'gen') {
      return page('生成', [
        h('div', { class: 'grp-t', text: '自动出帖' }),
        h('div', { class: 'form' },
          tog('每轮正文后自动出帖', 'autoGen', '正文里自己出了论坛的那一轮，只收录不另外生成'),
          inp('每轮最多几帖', 'maxPosts', 'number'),
          inp('自动帖每帖评论数', 'autoComments', 'text', '写成 4-8 这样的范围')),
        h('div', { class: 'grp-t', text: '配图' }),
        h('div', { class: 'form' },
          tog('帖子和评论配图', 'fImg', '让 AI 自己判断哪些帖子、评论需要配图（偷拍、打卡、穿搭、晒吃的……），出图走「副 API → 生图」，借用柏宝绘。' + (bbiStatus().ok ? '' : '现在柏宝绘还没就绪，开着也不会配图。')),
          inp('每一批最多配几张', 'fImgMax', 'number', '刷新一次、自动出一轮帖、来一批评论，各算一批；填 0 就不配')),
        h('div', { class: 'grp-t', text: '评论' }),
        h('div', { class: 'form' },
          inp('你回复后新增评论数', 'replyCount', 'text', '写一个数字就是固定条数，也可以写成 5-8 这样的范围'),
          inp('新帖首批评论数', 'newPostCount', 'text'),
          inp('每条评论字数上限', 'maxLen', 'number', '只管评论和楼中楼，主楼不受限。超出的会在句末截断')),
        h('div', { class: 'grp-t', text: '手动刷新' }),
        h('div', { class: 'form' }, inp('刷新一次出几帖', 'refreshCount', 'text', '首页右上角的刷新键，写成 3-4 这样的范围；话题在「话题池」里管')),
        h('div', { class: 'grp-t', text: '口味' }),
        h('div', { class: 'form' }, area('额外提示词（可选）', 'extraPrompt', '不填也能正常用。想调口味可以写，比如：评论再毒舌一点 / 多来点考据党 / 少用颜文字'))]);
    }
    if (sec === 'topics') return topicsPage(page, gid);
    if (sec === 'world') {
      var wChips = h('div', { class: 'chips' }, ['modern', 'ancient', 'xianxia'].map(function (p) {
        return h('button', { class: cfg.preset === p ? 'on' : '', onclick: function () { switchPreset(cfg, p); render(true); toast('这张卡换成「' + PRESET[p].label + '」世界观啦'); } }, PRESET[p].label);
      }));
      var tChips = h('div', { class: 'chips' }, Object.keys(TH()).map(function (id) {
        return h('button', { class: s.worldTheme[cfg.preset] === id ? 'on' : '', onclick: function () { s.worldTheme[cfg.preset] = id; saveSettings(); styleFab(); render(true); } }, TH()[id].name);
      }));
      var eg = { modern: '微信、通话、外卖、钱包用「元」', game: '和现代一样的 app 名，论坛里大家是玩家，钱用「两」', xianxia: '玉简、传音、灵膳坊、万宝阁、储物袋，钱用「灵石」', ancient: '鸿雁传书、荷包、市集、食盒、丹青、黄历，钱用「两 / 文」，时间用时辰' };
      return page('世界观', [
        h('div', { class: 'grp-t', text: '跟着这张卡走：' + (cardName() || '当前角色') }),
        h('div', { class: 'form' },
          h('div', { class: 'fi' }, h('div', { class: 'lab', text: '这张卡的世界观' }), wChips,
            h('div', { class: 'hint', text: '会一起换掉：app 的名字、论坛里 AI 的用词、默认话题分组。现在是：' + eg[cfg.preset] })),
          h('div', { class: 'fi' }, h('div', { class: 'lab', text: '「' + V().label + '」世界观用哪套图标' }), tChips,
            h('div', { class: 'hint', text: '这是世界观和图标主题的绑定：所有用「' + V().label + '」的卡都会跟着换。以后修真图标到了，修仙就绑修真那套。' })))]);
    }
    if (sec === 'theme') {
      var all = TH(), WORLDS = ['modern', 'ancient', 'xianxia'];
      var useChips = h('div', { class: 'chips' }, h('button', { class: !cfg.theme ? 'on' : '', onclick: function () { cfg.theme = ''; saveSettings(); styleFab(); render(true); } },
        '跟随世界观（' + (all[s.worldTheme[cfg.preset]] || all.flat).name + '）'),
        Object.keys(all).map(function (id) { return h('button', { class: cfg.theme === id ? 'on' : '', onclick: function () { cfg.theme = id; saveSettings(); styleFab(); render(true); } }, all[id].name); }));
      var tfile = h('input', { type: 'file', accept: '.json,application/json', style: 'display:none', onchange: function () {
        var f = tfile.files && tfile.files[0]; if (!f) return;
        var rd = new FileReader(); rd.onload = function () { importTheme(rd.result); render(true); }; rd.readAsText(f);
      } });
      var rowsT = Object.keys(all).map(function (id) {
        var T = all[id];
        var pv = h('div', { class: 'tpv', style: T.wall ? 'background:#fef6eb url("' + T.wall + '") center bottom/cover' : 'background:' + WALLS.p0 },
          ['forum', 'wechat', 'settings'].map(function (aid) { return T.icons && T.icons[aid] ? h('i', { style: 'background-image:url("' + T.icons[aid] + '")' }) : h('i', { class: 'flat', style: 'background:' + appById(aid).color }); }));
        var binds = h('div', { class: 'chips sm' }, WORLDS.map(function (w) {
          var on = s.worldTheme[w] === id;
          return h('button', { class: on ? 'on' : '', onclick: function () {
            var fb = DEFAULTS.worldTheme[w]; if (fb === id || !all[fb]) fb = id === 'flat' ? 'bunny' : 'flat';
            s.worldTheme[w] = on ? fb : id;
            saveSettings(); styleFab(); render(true);
          } }, PRESET[w].label);
        }));
        var acts = h('div', { class: 'btnrow' },
          h('button', { class: 'btn', onclick: function () { exportTheme(id); } }, '导出'),
          T.builtin ? null : h('button', { class: 'btn red', onclick: function (e) {
            var b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = '再点一次删除'; return; }
            deleteTheme(id); render(true);
          } }, '删除'));
        return h('div', { class: 'trow2' }, pv, h('div', { class: 'tinfo' },
          h('div', { class: 'tname' }, T.name, T.builtin ? h('span', { class: 'chip cmp', text: '内置' }) : h('span', { class: 'chip cmp', text: '导入' })),
          h('div', { class: 'hint', text: '绑定到世界观（点一下绑 / 解绑）：' }), binds, acts));
      });
      return page('主题', [
        h('div', { class: 'grp-t', text: '这张卡用哪套：' + (cardName() || '当前角色') }),
        h('div', { class: 'form' }, h('div', { class: 'fi' }, useChips, h('div', { class: 'hint', text: '一般选「跟随世界观」：切世界观时主题自动跟着换。也可以给这张卡单独指定一套。' }))),
        h('div', { class: 'grp-t', text: '已装的主题' }),
        h('div', { class: 'group' }, rowsT),
        h('div', { class: 'form' }, h('div', { class: 'fi' }, h('div', { class: 'btnrow', style: 'margin:0' }, h('button', { class: 'btn solid', onclick: function () { tfile.value = ''; tfile.click(); } }, '导入主题文件')), tfile,
          h('div', { class: 'hint', text: '主题文件是 .json，里面装着图标、壁纸、贴纸、悬浮球、天气图标和配色。导入后不用重装脚本；同名主题会被新的覆盖。' })))]);
    }
    if (sec === 'icons') {
      var th = curTheme(), cus = s.customIcons[th] || (s.customIcons[th] = {});
      var ifile = h('input', { type: 'file', accept: 'image/*', style: 'display:none', onchange: function () {
        var id = ui.iconFor; if (!id) return;
        readIcon(ifile, function (url) { cus[id] = url; saveSettings(); render(true); toast('图标换好啦'); });
      } });
      var rows2 = APPS.map(function (x) {
        var ic = appIconEl(x, 'mid'); ic.title = '点一下换图标'; ic.onclick = function () { ui.iconFor = x.id; ifile.value = ''; ifile.click(); };
        var nin = h('input', { type: 'text', class: 'nin', placeholder: defaultAppName(x), value: cfg.names[x.id] || '', oninput: function () { cfg.names[x.id] = nin.value; saveSettings(); } });
        var changed = cus[x.id] || cfg.names[x.id];
        return h('div', { class: 'arow' }, ic, nin, changed ? h('button', { class: 'btn', onclick: function () { delete cus[x.id]; delete cfg.names[x.id]; saveSettings(); render(true); } }, '还原') : null);
      });
      return page('图标与名字', [
        h('div', { class: 'grp-t', text: '现在的主题：' + TH()[th].name + '（在「主题」里换、导入、绑定世界观）' }),
        h('div', { class: 'group' }, rows2), ifile,
        h('div', { class: 'grp-t', text: '点图标可以换成自己的图，只换这套主题里的；名字留空就用默认的，名字跟着这张卡。' })]);
    }
    if (sec === 'card') {
      var preChips = h('div', { class: 'chips' }, h('button', { class: 'on', onclick: function () { ui.app = 'settings'; ui.stack = [{ v: 'settings', sec: 'world', scope: 'phone' }]; saveApp(); render(); } }, V().label + ' · 去设置里换'));
      var setEl = h('textarea', { rows: '6', oninput: function () { cfg.setting = setEl.value; saveSettings(); } }); setEl.value = cfg.setting;
      return page('论坛设定', [
        h('div', { class: 'grp-t', text: '这些都跟着这张卡走：' + (cardName() || '当前角色') }),
        h('div', { class: 'form' },
          h('div', { class: 'fi' }, h('div', { class: 'lab', text: '世界观' }), preChips, h('div', { class: 'hint', text: '世界观现在归整台小手机管，在桌面「设置 → 世界观」里切换，论坛的用词和默认话题会跟着变' })),
          inp('顶栏名字', 'title', 'text', '也是桌面上这个 app 的名字', cfg.forum),
          inp('首页大标题', 'name', 'text', null, cfg.forum),
          inp('副标题', 'sub', 'text', '版本号、slogan 之类，可以空着', cfg.forum),
          inp('印章字', 'seal', 'text', '首页左边方块里的字，一两个字最好看；空着就显示气泡图标', cfg.forum)),
        h('div', { class: 'grp-t', text: '论坛定位（告诉 AI 这是个什么论坛、谁在发言）' }),
        h('div', { class: 'form' }, h('div', { class: 'fi' }, h('div', { class: 'lab', text: '套用模板' }),
          h('div', { class: 'chips tplchips' }, FORUM_TPL.map(function (t) {
            var on = String(cfg.setting || '').trim() === t.text().trim();
            return h('button', { class: on ? 'on' : '', onclick: function () {
              var gnames = t.groups.map(function (g) { var d0 = GROUP_DEFS.filter(function (x) { return x.id === g; })[0]; return d0 ? d0.name : g; }).join('、');
              actionSheet('套用「' + t.name + '」模板？现在写的定位会被换掉', [
                { text: '只换论坛定位', fn: function () { cfg.setting = t.text(); saveSettings(); render(true); toast('换成' + t.name + '模板了，可以再改改'); } },
                { text: '论坛定位 + 话题池都换成' + gnames, fn: function () { cfg.setting = t.text(); cfg.groups = t.groups.slice(); saveSettings(); render(true); toast('定位和话题池都换成' + t.name + '的了'); } }
              ]);
            } }, t.name);
          })), h('div', { class: 'hint', text: '话题池管的是手动刷新时抽什么话题，在「话题池」里还能多选。' })),
          h('div', { class: 'fi' }, setEl, h('div', { class: 'hint', text: '{论坛名} 会自动换成上面的首页大标题' }),
          h('div', { class: 'btnrow' }, h('button', { class: 'btn', onclick: function () { cfg.setting = defaultSettingFor(cfg); saveSettings(); render(true); toast('已恢复默认定位'); } }, '恢复默认'))))]);
    }
    if (sec === 'desk') {
      var wfile = h('input', { type: 'file', accept: 'image/*', style: 'display:none', onchange: function () {
        readWall(wfile, function (url) { s.wallImg = url; s.wall = 'img'; saveSettings(); render(true); toast('壁纸换好啦'); });
      } });
      var tw = TH()[curTheme()].wall;
      var walls = h('div', { class: 'walls' }, h('button', { class: 'wsw th' + (s.wall === 'theme' ? ' on' : ''), title: '跟随主题', style: tw ? 'background:#fef6eb url("' + tw + '") center bottom/cover' : 'background:' + WALLS.p0, onclick: function () { s.wall = 'theme'; saveSettings(); render(true); } }, h('span', { text: '主题' })),
        Object.keys(WALLS).map(function (k) {
        return h('button', { class: 'wsw' + (s.wall === k ? ' on' : ''), style: 'background:' + WALLS[k], onclick: function () { s.wall = k; saveSettings(); render(true); } });
      }), h('button', { class: 'wsw up' + (s.wall === 'img' ? ' on' : ''), title: '上传图片', style: s.wallImg ? 'background:url("' + s.wallImg + '") center/cover' : '', onclick: function () { wfile.click(); } }, s.wallImg ? null : icon('plus')));
      var appRows = APPS.filter(function (x) { return x.id !== 'settings'; }).map(function (x) {
        var on = cfg.apps.indexOf(x.id) >= 0;
        var t = h('button', { class: 'tog' + (on ? ' on' : ''), onclick: function () {
          var i = cfg.apps.indexOf(x.id); if (i >= 0) cfg.apps.splice(i, 1); else cfg.apps.push(x.id); saveSettings(); t.classList.toggle('on', i < 0);
        } });
        return h('div', { class: 'arow' }, appIconEl(x, 'sm'), h('span', { class: 'an', text: appName(x) }), x.ready ? null : h('span', { class: 'chip cmp', text: '施工中' }), t);
      });
      return page('桌面', [
        h('div', { class: 'grp-t', text: '壁纸（所有卡共用）' }),
        h('div', { class: 'form' }, h('div', { class: 'fi' }, walls, wfile, s.wallImg ? h('div', { class: 'btnrow' }, h('button', { class: 'btn', onclick: function () { s.wallImg = ''; if (s.wall === 'img') s.wall = 'p0'; saveSettings(); render(true); } }, '删掉上传的壁纸')) : null,
          h('div', { class: 'hint', text: '第一格跟着图标主题走（兔兔主题就是野餐兔兔）；最后一格可以上传自己的图，会压缩后存起来' }))),
        h('div', { class: 'grp-t', text: '这张卡显示哪些 app：' + (cardName() || '当前角色') }),
        h('div', { class: 'group' }, appRows),
        h('div', { class: 'grp-t', text: '「设置」一直都在。比如武侠卡可以只留论坛，现代卡全开。' })]);
    }
    if (sec === 'fab') {
      var slider = function (label, k, min, max, unit, get, hint) {
        var val = h('span', { class: 'rv', text: get() + unit });
        var r = h('input', { type: 'range', min: String(min), max: String(max), step: '1', value: String(get()), oninput: function () {
          s[k] = parseInt(r.value, 10); val.textContent = get() + unit; styleFab(); placeFab(); paintPv(); saveSettings();
        } });
        return h('div', { class: 'fi' }, h('div', { class: 'sw' }, label, val), r, hint ? h('div', { class: 'hint', text: hint }) : null);
      };
      var pvBall = h('div', { class: 'pvball' }, icon('phone'));
      var paintPv = function () { var z = fabSz(); pvBall.style.width = pvBall.style.height = z + 'px'; pvBall.style.opacity = String(fabAl() / 100); var sv = pvBall.querySelector('svg'); if (sv) { sv.style.width = sv.style.height = Math.round(z * 0.48) + 'px'; } };
      paintPv();
      var pv = h('div', { class: 'fabpv' }, h('div', { class: 'pvtxt', text: '楼下说书人的醒木一拍，满堂叫好。你倚着醉仙居二楼的栏杆，看着楼下镖局的人进进出出，忽然有人在背后轻轻喊了你一声。' }), pvBall);
      return page('悬浮球', h('div', { class: 'form' },
        h('div', { class: 'fi' }, h('div', { class: 'lab', text: '预览（压在正文上大概是这样）' }), pv),
        slider('大小', 'fabSize', 28, 64, ' px', fabSz, '默认 42，原来是 50'),
        slider('透明度', 'fabAlpha', 15, 100, '%', fabAl, '数字越小越透明。按住它的时候会恢复成不透明，生成中的蓝色呼吸灯也照常亮'),
        h('div', { class: 'btnrow' },
          h('button', { class: 'btn', onclick: function () { s.fabSize = DEFAULTS.fabSize; s.fabAlpha = DEFAULTS.fabAlpha; saveSettings(); placeFab(); render(true); toast('已恢复默认大小和透明度'); } }, '恢复默认'),
          h('button', { class: 'btn', onclick: function () { try { P.localStorage.removeItem(LS_POS); } catch (e) {} placeFab(); toast('悬浮球回到右边啦'); } }, '位置复位'))));
    }
    if (sec === 'list') {
      return page('分区与存储', h('div', { class: 'form' },
        inp('「当前」保留最近几楼', 'recentFloors', 'number'),
        inp('额外保留几个爆帖', 'hotKeep', 'number'),
        inp('历史帖上限', 'histCap', 'number', '超出后先删最旧的；我的帖子、参与过的、收藏的不会被删'),
        tog('历史帖自动精简', 'compress', '进了历史只留主楼和3条高赞评论')));
    }
    if (sec === 'read') {
      var bcfg = cardBooksCfg(), ck = cardKey();
      if (!ui.wbSrc || ui.wbSrc.k !== ck || ui.wbSrc.stale) {
        if (!ui.wbLoading) { ui.wbLoading = true; wiCache.t = 0; Promise.all([bookSources(), stWorldInfo()]).then(function (r) { ui.wbSrc = { k: ck, list: r[0], names: r[1].names }; }).catch(function () { ui.wbSrc = { k: ck, list: [], names: [] }; }).then(function () { ui.wbLoading = false; render(true); }); }
      }
      var src = ui.wbSrc && ui.wbSrc.k === ck ? ui.wbSrc : null;
      var FROM = { card: '角色卡绑定', cardx: '角色卡附加', chat: '聊天世界书', global: '酒馆全局' };
      var auto = src ? src.list.filter(function (x) { return x.from !== 'pick' && (x.from !== 'global' || bcfg.wbGlobal); }) : [];
      var autoBox = !src ? h('div', { class: 'hint', text: '读取中…' }) : auto.length ? h('div', { class: 'wbauto' }, auto.map(function (x) { return h('span', { class: 'wbchip' }, h('b', { text: x.name }), h('i', { text: FROM[x.from] || '' })); }))
        : h('div', { class: 'hint', text: '这张卡没有绑定世界书' });
      function refreshSrc() { if (ui.wbSrc) ui.wbSrc.stale = true; }
      var allNames = src ? src.names : [];
      var open = ui.dd === 'wbpick', q = ui.wbq || '';
      var picked = bcfg.books;
      var ddBtn = h('button', { class: 'scope-cur' + (open ? ' open' : ''), onclick: function () { ui.dd = open ? null : 'wbpick'; render(true); } },
        h('span', { class: 'v', text: picked.length ? '已选 ' + picked.length + ' 本' : '不加读' }), h('span', { class: 'd', text: picked.join('、') }), icon(open ? 'chup' : 'chdn'));
      var listBox = null;
      if (open) {
        var qi = h('input', { type: 'text', placeholder: '搜世界书名字…', value: q, oninput: function () { ui.wbq = qi.value; drawList(); } });
        var ul = h('div', { class: 'wblist' });
        function drawList() {
          ul.innerHTML = '';
          var kw = String(ui.wbq || '').trim().toLowerCase();
          var names = allNames.slice().sort(function (a, b) { return (picked.indexOf(b) >= 0) - (picked.indexOf(a) >= 0) || a.localeCompare(b, 'zh'); });
          picked.forEach(function (n) { if (names.indexOf(n) < 0) names.unshift(n); });
          names.filter(function (n) { return !kw || n.toLowerCase().indexOf(kw) >= 0; }).forEach(function (n) {
            var on = picked.indexOf(n) >= 0, isAuto = auto.some(function (x) { return x.name === n; });
            ul.appendChild(h('button', { class: 'chk wbrow' + (on ? ' on' : '') + (isAuto ? ' auto' : ''), onclick: function () {
              if (isAuto && !on) { toast('这本已经跟着角色卡自动读了'); return; }
              var i = picked.indexOf(n); if (i >= 0) picked.splice(i, 1); else picked.push(n);
              saveSettings(); refreshSrc(); drawList(); ddBtn.querySelector('.v').textContent = picked.length ? '已选 ' + picked.length + ' 本' : '不加读'; ddBtn.querySelector('.d').textContent = picked.join('、');
            } }, h('i'), h('span', { text: n }), isAuto ? h('small', { text: '已自动读' }) : null));
          });
          if (!ul.children.length) ul.appendChild(h('div', { class: 'hint', text: allNames.length ? '没有匹配的世界书' : '没读到世界书列表' }));
        }
        drawList();
        listBox = h('div', { class: 'wbpick' }, qi, ul, h('div', { class: 'btnrow' }, h('button', { class: 'btn solid', onclick: function () { ui.dd = null; render(true); } }, '好了')));
      }
      var gt = h('button', { class: 'tog' + (bcfg.wbGlobal ? ' on' : ''), onclick: function () { bcfg.wbGlobal = !bcfg.wbGlobal; gt.classList.toggle('on', bcfg.wbGlobal); saveSettings(); refreshSrc(); render(true); } });
      // 每本书读哪些条目
      var readBooks = src ? src.list.filter(function (x) { return x.from !== 'global' || bcfg.wbGlobal; }) : [];
      if (!ui.wbEntC) ui.wbEntC = {};
      readBooks.forEach(function (x) {
        var c0 = ui.wbEntC[x.name];
        if (!c0 || (!c0.loading && Date.now() - c0.t > 60000)) {
          ui.wbEntC[x.name] = { loading: true, t: Date.now(), book: c0 && c0.book };
          loadBook(x.name).then(function (b) { ui.wbEntC[x.name] = { t: Date.now(), book: b }; }).catch(function () { ui.wbEntC[x.name] = { t: Date.now(), book: null }; }).then(function () { if (ui.stack.length && ui.stack[ui.stack.length - 1].sec === 'read') render(true); });
        }
      });
      function bookEntries(name) {
        var c1 = ui.wbEntC[name], b = c1 && c1.book; if (!b || !b.entries) return null;
        return Object.keys(b.entries).map(function (k) { return { e: b.entries[k], k: k }; }).filter(function (x) { return x.e; })
          .sort(function (a, b2) { var da = a.e.displayIndex != null ? a.e.displayIndex : +a.k, db = b2.e.displayIndex != null ? b2.e.displayIndex : +b2.k; return (da || 0) - (db || 0); });
      }
      function entBox(name) {
        var wrap = h('div', { class: 'wbent' });
        function draw() {
          // 勾选后整块重画：记住列表滚到哪了，画完滚回去（不然每勾一下都跳回第一条）
          var oldUl = wrap.querySelector('.wblist'), keep = oldUl ? oldUl.scrollTop : ((ui.wbEntScroll || {})[name] || 0);
          wrap.innerHTML = '';
          var L = bookEntries(name);
          var head = wrap.parentNode && wrap.parentNode.querySelector('.wbbook .cnt');
          if (!L) { wrap.appendChild(h('div', { class: 'hint', text: ui.wbEntC[name] && ui.wbEntC[name].loading ? '读取条目中…' : '读不到这本世界书' })); return; }
          var on = L.filter(function (x) { return entOn(name, x.e, x.k); }).length;
          if (head) head.textContent = '读 ' + on + ' / ' + L.length;
          var kw = String((ui.wbEq || {})[name] || '').trim().toLowerCase();
          if (L.length > 8) {
            var qi = h('input', { type: 'text', placeholder: '搜条目名字或关键词…', value: (ui.wbEq || {})[name] || '' });
            qi.addEventListener('input', function () { (ui.wbEq || (ui.wbEq = {}))[name] = qi.value; var pos = qi.selectionStart; draw(); var q2 = wrap.querySelector('input'); if (q2) { q2.focus(); try { q2.setSelectionRange(pos, pos); } catch (e) {} } });
            wrap.appendChild(qi);
          }
          wrap.appendChild(h('div', { class: 'wbentbtn' },
            h('button', { class: 'btn', onclick: function () { L.forEach(function (x) { if (String(x.e.content || '').trim()) entSet(name, x.e, x.k, true); }); draw(); } }, '全选'),
            h('button', { class: 'btn', onclick: function () { L.forEach(function (x) { entSet(name, x.e, x.k, false); }); draw(); } }, '全不选'),
            h('button', { class: 'btn', onclick: function () { var s2 = settings(); if (s2.wbEnt) delete s2.wbEnt[name]; saveSettings(); draw(); toast('恢复成酒馆里开着的条目'); } }, '恢复默认')));
          var ul = h('div', { class: 'wblist' });
          L.filter(function (x) { if (!kw) return true; var t = (entName(x.e, x.k) + ' ' + (Array.isArray(x.e.key) ? x.e.key.join(' ') : '')).toLowerCase(); return t.indexOf(kw) >= 0; }).forEach(function (x) {
            var e = x.e, isOn = entOn(name, e, x.k), empty = !String(e.content || '').trim();
            var tag = empty ? '空条目' : e.constant ? '常驻' : '关键词';
            ul.appendChild(h('button', { class: 'chk wbrow went' + (isOn ? ' on' : '') + (empty ? ' empty' : ''), onclick: function () {
              if (empty) { toast('这条没有内容，读了也没东西'); return; }
              entSet(name, e, x.k, !isOn); draw();
            } }, h('i'), h('span', { text: entName(e, x.k) }), e.disable ? h('small', { class: 'off', text: '酒馆里关着' }) : null, h('small', { class: e.constant ? 'const' : '', text: tag })));
          });
          if (!ul.children.length) ul.appendChild(h('div', { class: 'hint', text: '没有匹配的条目' }));
          wrap.appendChild(ul);
          ul.addEventListener('scroll', function () { (ui.wbEntScroll || (ui.wbEntScroll = {}))[name] = ul.scrollTop; });
          ul.scrollTop = keep;
          if (keep && ul.scrollTop !== keep) setTimeout(function () { ul.scrollTop = keep; }, 0);
        }
        draw();
        return wrap;
      }
      var entRows = !src ? h('div', { class: 'hint', text: '读取中…' }) : !readBooks.length ? h('div', { class: 'hint', text: '这张卡现在没有要读的世界书' })
        : h('div', { class: 'wbbooks' }, readBooks.map(function (x) {
          var L = bookEntries(x.name), isOpen = ui.wbOpen === x.name;
          var cnt = L ? '读 ' + L.filter(function (y) { return entOn(x.name, y.e, y.k); }).length + ' / ' + L.length : (ui.wbEntC[x.name] && ui.wbEntC[x.name].loading ? '读取中…' : '读不到');
          return h('div', { class: 'wbbk' + (isOpen ? ' open' : '') },
            h('button', { class: 'wbbook', onclick: function () { ui.wbOpen = isOpen ? null : x.name; render(true); } }, h('b', { text: x.name }), h('span', { class: 'cnt', text: cnt }), icon(isOpen ? 'chup' : 'chdn')),
            isOpen ? entBox(x.name) : null);
        }));
      return page('读取内容', [
        h('div', { class: 'grp-t', text: '世界书 · 跟着这张卡：' + (cardName() || '当前角色') }),
        h('div', { class: 'form' },
          h('div', { class: 'fi' }, h('div', { class: 'lab', text: '自动读（角色卡和聊天绑定的）' }), autoBox),
          h('div', { class: 'fi' }, h('div', { class: 'lab', text: '这张卡再加读几本' }), h('div', { class: 'scopep' }, ddBtn, listBox),
            h('div', { class: 'hint', text: '只对这张卡生效，换卡就换成那张卡自己的选择。' })),
          h('div', { class: 'fi' }, h('div', { class: 'sw' }, '也读酒馆里全局开着的世界书', gt), h('div', { class: 'hint', text: '就是酒馆「世界书」面板里对所有聊天都开着的那些。' })),
          h('div', { class: 'fi' }, h('div', { class: 'lab', text: '每本读哪些条目' }), entRows,
            h('div', { class: 'hint', text: '点开一本就能勾。打勾的才读：「常驻」每次都带上，「关键词」要最近正文里提到它的关键词才带上（跟酒馆一样）。默认勾的是酒馆里开着的条目；勾选跟着世界书走，哪张卡读这本都一样。' }))),
        h('div', { class: 'grp-t', text: '所有卡通用' }),
        h('div', { class: 'form' },
          inp('读取最近几楼正文', 'rawFloors', 'number'),
          inp('世界书字数上限', 'wbLimit', 'number')),
        h('div', { class: 'grp-t', text: '柏宝书' }),
        h('div', { class: 'form' },
          tog('读取柏宝书摘要和状态', 'useBbs'),
          tog('带上主要人物名单', 'bbsNpc'),
          tog('带上 NPC 好感', 'bbsAffinity', '默认关：论坛路人不该知道这些'))]);
    }
    return page('论坛数据', h('div', { class: 'form' }, h('div', { class: 'fi' }, h('div', { class: 'lab', text: '本聊天的论坛数据' }),
      h('div', { class: 'hint', text: '共 ' + data().posts.length + ' 个已存帖子（正文里的帖子不占空间）' }),
      h('div', { class: 'btnrow' }, h('button', { class: 'btn red', onclick: function (e) {
        var b = e.currentTarget;
        if (b.dataset.sure) { var c = ST(); c.chatMetadata[META_KEY] = emptyData(); saveData(); toast('已清空'); render(); }
        else { b.dataset.sure = '1'; b.textContent = '再点一次确认清空'; }
      } }, '清空本聊天的论坛数据')))));
  }

  // ---------- 话题池
  function cleanTopic(t) { return String(t || '').trim().replace(/^(\d+\s*[\.、．)）]|[-·•*])\s*/, '').trim(); }
  function importTopics(text, g) {
    var items = [];
    text = String(text || '').trim();
    if (/^\[/.test(text)) {
      try { JSON.parse(text).forEach(function (x) { items.push(typeof x === 'string' ? x : (x && (x.t || x.topic || x.title)) || ''); }); } catch (e) { items = text.split(/\r?\n/); }
    } else items = text.split(/\r?\n/);
    var added = 0, dup = 0;
    items.map(cleanTopic).filter(Boolean).forEach(function (t) {
      if (g.list.some(function (x) { return x.t === t; })) { dup++; return; }
      g.list.push({ t: t, on: true }); added++;
    });
    saveSettings();
    toast('导入了 ' + added + ' 个话题' + (dup ? '，跳过重复 ' + dup + ' 个' : ''));
    return added;
  }
  function copyText(text, ta) {
    var done = function () { toast('已复制，可以存起来或者发给别人'); };
    try { P.navigator.clipboard.writeText(text).then(done, function () { fallback(); }); } catch (e) { fallback(); }
    function fallback() { try { ta.focus(); ta.select(); PD.execCommand('copy'); done(); } catch (e) { toast('自动复制失败，长按文本框手动复制吧', true); } }
  }
  function groupsPage(page) {
    var s = settings(), cfg = cardCfg();
    var rows = s.topicGroups.map(function (g) {
      var use = cfg.groups.indexOf(g.id) >= 0, on = g.list.filter(function (x) { return x.on; }).length;
      var t = h('button', { class: 'tog' + (use ? ' on' : ''), title: '这张卡用不用这个分组', onclick: function (e) {
        e.stopPropagation(); var i = cfg.groups.indexOf(g.id); if (i >= 0) cfg.groups.splice(i, 1); else cfg.groups.push(g.id); saveSettings(); render(true);
      } });
      return h('div', { class: 'row tall', onclick: function () { push({ v: 'settings', sec: 'topics', scope: 'forum', gid: g.id }); } },
        h('div', { class: 'ic', style: 'background:' + ({ game: '#b5507e', modern: '#2f7cf6', xianxia: '#7c5cff' }[g.id] || '#45a882') }, icon('fire')),
        h('div', { style: 'min-width:0;flex:1' }, h('div', { text: g.name }), h('div', { class: 'rdesc', text: g.list.length + ' 个话题 · 开着 ' + on + ' 个' + (g.builtin ? '' : ' · 自建') })),
        h('div', { class: 'rt' }, t, icon('chev')));
    });
    var nameIn = h('input', { type: 'text', placeholder: '新分组的名字，比如：校园 / 修仙 / 末世' });
    function addGroup() {
      var nm = nameIn.value.trim(); if (!nm) return;
      var id = 'g' + Date.now().toString(36);
      s.topicGroups.push({ id: id, name: nm, builtin: false, ver: 0, removed: [], list: [] });
      cfg.groups.push(id); saveSettings(); toast('建好了，点进去加话题吧'); render(true);
    }
    nameIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') addGroup(); });
    return page('话题池', [
      h('div', { class: 'grp-t', text: '右边的开关是「这张卡用不用」：手动刷新时，只从打开的分组里随机抽，可以同时开好几个。点进分组管理里面的话题。' }),
      h('div', { class: 'group' }, rows),
      h('div', { class: 'form' }, h('div', { class: 'fi' }, h('div', { class: 'lab', text: '新建分组' }), h('div', { class: 'addrow' }, nameIn, h('button', { class: 'btn solid', onclick: addGroup }, '新建'))))]);
  }
  function topicsPage(page, gid) {
    if (!gid) return groupsPage(page);
    var s = settings(), cfg = cardCfg(), g = groupById(gid);
    if (!g) return page('话题池', h('div', { class: 'empty', text: '这个分组不见了' }));
    var def = GROUP_DEFS.filter(function (x) { return x.id === g.id; })[0] || null;
    var list = g.list;
    var on = list.filter(function (x) { return x.on; }).length;
    var addIn = h('input', { type: 'text', placeholder: '新话题，比如：门派八卦：哪个门派最近又内讧了' });
    function add() {
      var t = cleanTopic(addIn.value); if (!t) return;
      if (list.some(function (x) { return x.t === t; })) { toast('已经有这个话题了', true); return; }
      list.unshift({ t: t, on: true }); saveSettings(); toast('已添加'); render(true);
    }
    addIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') add(); });
    var file = h('input', { type: 'file', accept: '.txt,.json,text/plain,application/json', style: 'display:none', onchange: function () {
      var f = file.files && file.files[0]; if (!f) return;
      var rd = new FileReader(); rd.onload = function () { importTopics(rd.result, g); render(true); }; rd.readAsText(f);
    } });
    var tools = h('div', { class: 'form' },
      h('div', { class: 'fi' }, h('div', { class: 'lab', text: '添加一个' }), h('div', { class: 'addrow' }, addIn, h('button', { class: 'btn solid', onclick: add }, '添加'))),
      h('div', { class: 'fi' }, h('div', { class: 'btnrow', style: 'margin:0' },
        h('button', { class: 'btn', onclick: function () { ui.topicPanel = ui.topicPanel === 'import' ? null : 'import'; render(true); } }, '批量导入'),
        h('button', { class: 'btn', onclick: function () { file.click(); } }, '从文件导入'),
        h('button', { class: 'btn', onclick: function () { ui.topicPanel = ui.topicPanel === 'export' ? null : 'export'; render(true); } }, '导出'),
        def ? h('button', { class: 'btn', onclick: function () {
          var n = 0; g.removed = [];
          def.topics.forEach(function (t) { var x = list.filter(function (y) { return y.t === t; })[0]; if (x) { if (!x.on) { x.on = true; n++; } } else { list.push({ t: t, on: true }); n++; } });
          saveSettings(); toast(n ? '补回 / 重新打开了 ' + n + ' 个默认话题' : '默认话题都在'); render(true);
        } }, '恢复默认') : null), file));
    var panelBox = null;
    if (ui.topicPanel === 'import') {
      var ta = h('textarea', { rows: '6', placeholder: '一行一个话题，直接粘贴进来\n前面带不带 1. 或 - 都可以' });
      panelBox = h('div', { class: 'form' }, h('div', { class: 'fi' }, h('div', { class: 'lab', text: '批量导入（一行一个）' }), ta,
        h('div', { class: 'btnrow' }, h('button', { class: 'btn solid', onclick: function () { if (importTopics(ta.value, g) >= 0) { ui.topicPanel = null; render(true); } } }, '导入'),
          h('button', { class: 'btn', onclick: function () { ui.topicPanel = null; render(true); } }, '取消'))));
    } else if (ui.topicPanel === 'export') {
      var txt = list.map(function (x) { return x.t; }).join('\n');
      var ta2 = h('textarea', { rows: '6', readonly: true }); ta2.value = txt;
      panelBox = h('div', { class: 'form' }, h('div', { class: 'fi' }, h('div', { class: 'lab', text: '全部 ' + list.length + ' 个话题' }), ta2,
        h('div', { class: 'btnrow' }, h('button', { class: 'btn solid', onclick: function () { copyText(txt, ta2); } }, '复制'),
          h('button', { class: 'btn', onclick: function () { ui.topicPanel = null; render(true); } }, '收起'))));
    }
    var rows = list.map(function (x, i) {
      var t = h('button', { class: 'tog sm' + (x.on ? ' on' : ''), onclick: function (e) { e.stopPropagation(); x.on = !x.on; saveSettings(); render(true); } });
      var body;
      if (ui.topicEdit === i) {
        var ed = h('textarea', { rows: '2', class: 'tedit' }); ed.value = x.t;
        body = h('div', { class: 'tt' }, ed, h('div', { class: 'btnrow' },
          h('button', { class: 'btn solid', onclick: function () { var v = cleanTopic(ed.value); if (v) x.t = v; ui.topicEdit = null; saveSettings(); render(true); } }, '保存'),
          h('button', { class: 'btn', onclick: function () { ui.topicEdit = null; render(true); } }, '取消')));
      } else body = h('div', { class: 'tt', text: x.t, title: '点一下修改', onclick: function () { ui.topicEdit = i; render(true); } });
      var del = h('button', { class: 'tdel', title: '删除', onclick: function () {
        if (def && def.topics.indexOf(x.t) >= 0 && g.removed.indexOf(x.t) < 0) g.removed.push(x.t);
        list.splice(i, 1); if (ui.topicEdit === i) ui.topicEdit = null; saveSettings(); render(true);
      } }, '×');
      return h('div', { class: 'trow' + (x.on ? '' : ' off') }, t, body, del);
    });
    var use = cfg.groups.indexOf(g.id) >= 0;
    var useT = h('button', { class: 'tog' + (use ? ' on' : ''), onclick: function () {
      var i = cfg.groups.indexOf(g.id); if (i >= 0) cfg.groups.splice(i, 1); else cfg.groups.push(g.id); saveSettings(); render(true);
    } });
    var head = h('div', { class: 'form' }, h('div', { class: 'fi' }, h('div', { class: 'sw' }, '这张卡使用这个分组', useT)),
      g.builtin ? null : h('div', { class: 'fi' }, h('label', { text: '分组名字' }), (function () { var el = h('input', { type: 'text', value: g.name, oninput: function () { g.name = el.value.trim() || g.name; saveSettings(); } }); return el; })(),
        h('div', { class: 'btnrow' }, h('button', { class: 'btn red', onclick: function (e) {
          var b = e.currentTarget;
          if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = '再点一次，删掉整个分组'; return; }
          s.topicGroups = s.topicGroups.filter(function (x) { return x !== g; });
          Object.keys(s.cards).forEach(function (k) { var cg = s.cards[k] && s.cards[k].groups; if (Array.isArray(cg)) { var i = cg.indexOf(g.id); if (i >= 0) cg.splice(i, 1); } });
          saveSettings(); toast('分组删掉了'); pop();
        } }, '删除这个分组'))));
    return page(g.name, [
      head,
      h('div', { class: 'grp-t', text: '共 ' + list.length + ' 个话题，开着 ' + on + ' 个。点文字可以改，关掉的暂时不会被抽到。' }),
      tools, panelBox,
      h('div', { class: 'group' }, rows.length ? rows : h('div', { class: 'empty', text: '话题池是空的，点「恢复默认」或者自己添加' }))]);
  }

  // ---------------------------------------------------------------- 事件与生命周期
  var offs = [];
  function on(evt, fn) {
    if (!evt) return;
    if (typeof W.eventOn === 'function') { try { W.eventOn(evt, fn); return; } catch (e) {} }
    var es = ST().eventSource;
    es.on(evt, fn);
    offs.push(function () { try { (es.removeListener || es.off).call(es, evt, fn); } catch (e) {} });
  }
  function destroy() {
    offs.forEach(function (f) { f(); }); offs = [];
    try { var vv = P.visualViewport; if (vv) { vv.removeEventListener('resize', fitPanel); vv.removeEventListener('scroll', fitPanel); } P.removeEventListener('resize', onResize); } catch (e) {}
    if (host) host.remove();
    if (P.__jhltPhone === RUN_TOKEN) P.__jhltPhone = null;
    try { var c = ST(); if (c.setExtensionPrompt) c.setExtensionPrompt(WX_MEM_KEY, '', 1, 4, false, 0); } catch (e) {}
  }
  var RUN_TOKEN = Math.random().toString(36).slice(2);
  function init() {
    // 脚本版和扩展版同时开着时，只让先来的那份跑
    if (P.__jhltPhone && P.__jhltPhone !== RUN_TOKEN) { console.warn('[小手机] 已经有一份小手机在运行（脚本和扩展可能都开着），这份不启动'); return; }
    P.__jhltPhone = RUN_TOKEN;
    var c = ST(), ET = c.event_types || {};
    mount();
    on(ET.MESSAGE_RECEIVED, function (id) {
      var mesid = typeof id === 'number' ? id : parseInt(id, 10);
      if (isNaN(mesid)) mesid = lastMesid();
      setTimeout(function () { autoGen(mesid); if (!settings().autoGen) walletJudge(mesid); }, 1500);
      setTimeout(function () { try { if (!calDayCheck(mesid)) wxProactive(mesid); } catch (e) { console.warn('[小手机] 主动消息', e); } }, 2500);
    });
    on(ET.CHAT_CHANGED, function () { ui.stack = []; ui.target = null; ui.composeKey = null; ui.expanded = {}; ui.wxDraft = null; setTimeout(function () { wxInject(); refresh(); fImgKick(); wxImgKick(); }, 300); });
    if (ET.PERSONA_CHANGED) on(ET.PERSONA_CHANGED, function () { refresh(); });
    on(ET.MESSAGE_DELETED, function () { pruneOrphans(); try { walletPrune(); } catch (e) {} calPrune(); refresh(); });
    on(ET.MESSAGE_SWIPED, function (id) { try { if (typeof id === 'number' && hasWallet()) { walletSync(id); saveData(); wxInject(); } } catch (e) {} refresh(); });
    on(ET.MESSAGE_EDITED, function () { refresh(); });
    on(ET.MESSAGE_UPDATED, function () { refresh(); });
    W.addEventListener('pagehide', destroy);
    W.JHLTForumPhone = { open: function () { togglePanel(true); }, autoGen: autoGen, data: data, settings: settings, parseForum: parseForum, wx: wxData };
    setTimeout(wxInject, 500);
    console.log('[小手机] 已就绪');
  }
  if (PD.readyState === 'loading') PD.addEventListener('DOMContentLoaded', init); else init();
})();
