/* JP Planner — Gantt + CPM PWA. All processing happens locally in the browser. */
'use strict';

/* ============================ i18n ============================ */
const I18N = {
  th: {
    tabGantt: 'แผนงาน Gantt', tabMaster: 'Master Schedule', tabFinance: 'การเงิน / IPC', tabSettings: 'ตั้งค่า',
    mFile: 'ไฟล์ ▾', mExport: 'ส่งออก ▾', mSend: 'ส่งรายงาน ▾',
    aNew: 'โครงการใหม่', aSample: 'ตัวอย่าง: งานติดตั้ง PLC/SCADA', aOpen: 'เปิดไฟล์โครงการ (.json)', aSave: 'บันทึกเป็นไฟล์ (Ctrl+S)',
    aImport: 'นำเข้า MS Project (.xml/.mpp) / BOQ (.xlsx/.csv)',
    aPdf: 'PDF (พิมพ์/บันทึกเป็น PDF)', aXlsx: 'Excel (.xlsx)', aHtml: 'HTML Dashboard', aXml: 'MS Project XML (.xml)',
    aTelegram: 'ส่งเข้า Telegram', aLine: 'ส่งเข้า LINE', aShare: 'แชร์ไฟล์ Dashboard (แอปอื่น ๆ)',
    tAdd: '+ งาน', tMs: '◆ Milestone', tDel: 'ลบ', tBaseline: 'ตั้ง Baseline', tSnapshot: 'บันทึกความก้าวหน้า', tZoom: 'มุมมอง',
    tCritOnly: 'เฉพาะงานวิกฤต', day: 'วัน', week: 'สัปดาห์', month: 'เดือน',
    dropHint: 'วางไฟล์ MS Project (.xml) หรือ BOQ (.xlsx / .csv) ที่นี่',
    cId: 'ID', cWbs: 'WBS', cName: 'ชื่องาน', cDur: 'วัน', cStart: 'เริ่ม', cFinish: 'เสร็จ', cPred: 'งานก่อนหน้า', cPct: '%', cCost: 'มูลค่า (บาท)', cMp: 'คน', cTf: 'Float',
    mPeriod: 'ช่วงเวลา', hSCurve: 'S-Curve + Manpower', hTable: 'ตาราง % Baseline / % Plan / % Actual / Cash Flow',
    kFinish: 'วันแล้วเสร็จ (CPM)', kPlan: '% แผน ณ วันสถานะ', kActual: '% ผลงานจริง', kVar: 'ล่าช้า/เร็วกว่าแผน', kSpi: 'SPI', kCost: 'มูลค่างานรวม', kCrit: 'งานวิกฤต', kMp: 'แรงงานสูงสุด',
    pEnd: 'สิ้นสุดช่วง', pBase: '% Baseline สะสม', pPlan: '% Plan สะสม', pAct: '% Actual สะสม', pPlanP: '% Plan ช่วงนี้', pCash: 'Cash Flow ช่วงนี้', pCashC: 'Cash Flow สะสม', pMp: 'คน (เฉลี่ย/สูงสุด)',
    hContract: 'ข้อมูลสัญญาและเงื่อนไขการเบิก', hVO: 'งานเพิ่ม-ลด (VO)', hIPC: 'ใบเบิกงวดงาน (IPC)', hForecast: 'Financial Forecast Worksheet (ตามแผน)',
    fContract: 'มูลค่าสัญญา (ไม่รวม VAT)', fContractHint: '0 = ใช้ผลรวมมูลค่างานในแผน', fAdv: 'เงินล่วงหน้า (%)', fRet: 'เงินประกันผลงาน Retention (%)', fRetCap: 'เพดาน Retention (% ของสัญญา, 0=ไม่จำกัด)',
    fVat: 'VAT (%)', fWht: 'หัก ณ ที่จ่าย WHT (%)', fVatBase: 'ฐานคำนวณ VAT/WHT', fVatBase0: 'หลังหักเงินล่วงหน้า (ก่อนหัก Retention)', fVatBase1: 'หลังหักเงินล่วงหน้าและ Retention',
    fCostRatio: 'สัดส่วนต้นทุนต่อมูลค่างาน (%)', fClient: 'ผู้ว่าจ้าง', fContractor: 'ผู้รับจ้าง', fContractNo: 'เลขที่สัญญา',
    vNo: 'ลำดับ', vDesc: 'รายการ', vAmt: 'มูลค่า (+/-)', vAppr: 'อนุมัติ', vTot: 'รวม VO ที่อนุมัติ', revised: 'มูลค่าสัญญาปรับปรุง',
    iNo: 'งวดที่', iDate: 'วันที่', iPct: '% ผลงานสะสม', iGrossC: 'มูลค่างานสะสม', iGross: 'มูลค่างวดนี้', iAdv: 'หักเงินล่วงหน้า', iRet: 'หัก Retention', iNet: 'คงเหลือ', iVat: 'VAT', iWht: 'WHT', iPay: 'ยอดรับสุทธิ', iPrint: 'พิมพ์', iPull: 'ใช้ % Actual',
    fcMonth: 'เดือน', fcPlanC: '% แผนสะสม', fcBill: 'เบิกตามแผน', fcRecv: 'รับสุทธิ', fcCost: 'ต้นทุนจ่าย', fcNet: 'กระแสเงินสดสุทธิ', fcCum: 'สะสม',
    total: 'รวม', hProject: 'ข้อมูลโครงการ', hCalendar: 'ปฏิทินการทำงาน', hAbout: 'เกี่ยวกับโปรแกรม',
    sStart: 'วันเริ่มโครงการ', sStatus: 'วันสถานะ (Status date)', sOwner: 'เจ้าของโครงการ', sLoc: 'สถานที่', sPm: 'ผู้จัดการโครงการ',
    sSat: 'ทำงานวันเสาร์', sSun: 'ทำงานวันอาทิตย์', sHol: 'วันหยุด (dd/mm/yyyy คั่นด้วย , หรือขึ้นบรรทัดใหม่)', sThHol: 'เพิ่มวันหยุดราชการไทย',
    tgToken: 'Bot Token', tgChat: 'Chat ID', tgTest: 'ทดสอบส่ง', tgFiles: 'แนบไฟล์', tgHint: 'สร้างบอทผ่าน @BotFather แล้วนำ Token มาใส่ · Chat ID ของกลุ่มหาได้จาก @userinfobot หรือ getUpdates · ข้อมูลจะถูกส่งจากเบราว์เซอร์ของคุณตรงไปยัง Telegram เมื่อกดส่งเท่านั้น',
    saved: 'บันทึกอัตโนมัติแล้ว', engWasm: 'CPM: WebAssembly', engJs: 'CPM: JavaScript', offlineReady: 'พร้อมใช้งานออฟไลน์', online: 'ออนไลน์', offline: 'ออฟไลน์',
    confirmNew: 'สร้างโครงการใหม่? ข้อมูลปัจจุบันจะถูกแทนที่ (บันทึกไฟล์ไว้ก่อนได้)', confirmSample: 'โหลดโครงการตัวอย่างแทนข้อมูลปัจจุบัน?',
    newTask: 'งานใหม่', newMs: 'Milestone', baselineSet: 'ตั้ง Baseline แล้ว', snapSaved: 'บันทึกความก้าวหน้า ณ วันสถานะแล้ว',
    cycle: 'พบความสัมพันธ์วนซ้ำ (Loop) ในงานก่อนหน้า กรุณาตรวจสอบ', badPred: 'รูปแบบงานก่อนหน้าไม่ถูกต้อง เช่น 3, 5FS+2, 7SS-1',
    mppMsg: 'ไฟล์ .mpp เป็นไฟล์ไบนารีเฉพาะของ Microsoft ที่ไม่สามารถอ่านในเบราว์เซอร์ได้โดยตรง\n\nวิธีที่ง่ายที่สุด: เปิดไฟล์ใน MS Project → File → Save As → เลือกชนิด "XML Format (*.xml)" แล้วลากไฟล์ .xml มาวางที่นี่ (ได้ทั้งงาน, ระยะเวลา, ลำดับชั้น, ความสัมพันธ์, % complete และต้นทุน)',
    imported: 'นำเข้าแล้ว', tasks: 'งาน', importFail: 'นำเข้าไม่สำเร็จ', ok: 'ตกลง', cancel: 'ยกเลิก', close: 'ปิด',
    tgNeed: 'กรุณาใส่ Bot Token และ Chat ID ในแท็บตั้งค่า', tgOk: 'ส่งเข้า Telegram สำเร็จ', tgFail: 'ส่ง Telegram ไม่สำเร็จ',
    lineTitle: 'ส่งเข้า LINE', lineBody: 'เลือกวิธีส่ง:\n• ข้อความสรุป → เปิดแอป LINE เพื่อเลือกห้องแชต\n• ไฟล์ HTML Dashboard → ดาวน์โหลดไฟล์แล้วลากไปวางในห้องแชต LINE (PC) หรือแชร์ผ่านเมนูแชร์ (มือถือ)',
    lineText: 'ส่งข้อความสรุป', lineFile: 'ดาวน์โหลด Dashboard', shareNo: 'อุปกรณ์นี้ไม่รองรับการแชร์ไฟล์ — ดาวน์โหลดไฟล์แทน',
    report: 'รายงานความก้าวหน้าโครงการ', ipcTitle: 'ใบเบิกเงินค่างานงวด (Interim Payment Certificate)', sign1: 'ผู้รับจ้าง', sign2: 'ผู้ตรวจสอบ / ผู้ควบคุมงาน', sign3: 'ผู้ว่าจ้าง',
    statusAt: 'ข้อมูล ณ วันที่', gantt: 'แผนงาน Gantt Chart', critical: 'งานวิกฤต', planned: 'แผน', baseline: 'Baseline', actual: 'ผลงานจริง', manpower: 'แรงงาน (คน)',
    days: 'วัน', ahead: 'เร็วกว่าแผน', behind: 'ล่าช้ากว่าแผน', ontrack: 'ตามแผน', people: 'คน', baht: 'บาท', projStart: 'เริ่มโครงการ', projEnd: 'สิ้นสุด',
    summary: 'สรุปโครงการ', aboutText: 'JP Planner ทำงานในเบราว์เซอร์ทั้งหมด: คำนวณ CPM ด้วย WebAssembly, อ่าน/เขียน Excel ด้วย SheetJS, บันทึกอัตโนมัติไว้ในเครื่อง (localStorage) และติดตั้งเป็นแอป (PWA) ใช้งานออฟไลน์ได้ และส่งไฟล์ขึ้นเซิร์ฟเวอร์ (Google Drive ของบริษัท)\n\nคีย์ลัด: Ctrl+S บันทึกไฟล์ · Ctrl+Z/Ctrl+Y ย้อน/ทำซ้ำ · Insert เพิ่มงาน · Ctrl+Delete ลบงาน · Alt+→/← เลื่อนระดับ · Enter/↑/↓ เลื่อนแถว · ลากแท่งเพื่อย้าย ลากขอบขวาเพื่อปรับระยะเวลา',
    installApp: 'ติดตั้งเป็นแอป',
    aGdSave: 'บันทึกขึ้น Google Drive', aGdOpen: 'เปิดจาก Google Drive', aGdReport: 'ส่งรายงาน (Excel + Dashboard) ขึ้น Google Drive',
    gdClient: 'Google OAuth Client ID', gdKey: 'Google API Key (สำหรับเลือกไฟล์)', gdFolder: 'โฟลเดอร์ปลายทาง (ลิงก์หรือ ID)', gdLink: 'ไฟล์โครงการบน Drive', gdNone: '— ยังไม่เคยบันทึก —',
    gdHint: 'ใส่ Client ID และ API Key ที่ได้จาก Google Cloud Console (ผู้ดูแลตั้งครั้งเดียวในโค้ด หรือแต่ละคนใส่เองที่นี่) · ไฟล์จะถูกอัปโหลดตรงจากเบราว์เซอร์ไปยัง Google Drive ของบัญชีที่ล็อกอิน · โปรแกรมเข้าถึงเฉพาะไฟล์ที่สร้างหรือเลือกเปิดผ่านโปรแกรมเท่านั้น',
    gdNeed: 'ยังไม่ได้ตั้งค่า Google Client ID (แท็บตั้งค่า → Google Drive)', gdSaved: 'บันทึกขึ้น Google Drive แล้ว', gdOpened: 'เปิดจาก Google Drive แล้ว', gdFail: 'Google Drive ผิดพลาด', gdOffline: 'ต้องต่ออินเทอร์เน็ตเพื่อใช้ Google Drive', gdReportOk: 'อัปโหลดรายงานขึ้น Google Drive แล้ว', gdOpenLink: 'เปิดใน Drive', gdTest: 'ทดสอบเชื่อมต่อ', gdTestOk: 'เชื่อมต่อ Google Drive สำเร็จ',
  },
  en: {
    tabGantt: 'Gantt Plan', tabMaster: 'Master Schedule', tabFinance: 'Finance / IPC', tabSettings: 'Settings',
    mFile: 'File ▾', mExport: 'Export ▾', mSend: 'Send report ▾',
    aNew: 'New project', aSample: 'Sample: PLC/SCADA installation', aOpen: 'Open project file (.json)', aSave: 'Save to file (Ctrl+S)',
    aImport: 'Import MS Project (.xml/.mpp) / BOQ (.xlsx/.csv)',
    aPdf: 'PDF (print / save as PDF)', aXlsx: 'Excel (.xlsx)', aHtml: 'HTML Dashboard', aXml: 'MS Project XML (.xml)',
    aTelegram: 'Send to Telegram', aLine: 'Send to LINE', aShare: 'Share dashboard file (other apps)',
    tAdd: '+ Task', tMs: '◆ Milestone', tDel: 'Delete', tBaseline: 'Set baseline', tSnapshot: 'Record progress', tZoom: 'Scale',
    tCritOnly: 'Critical only', day: 'Day', week: 'Week', month: 'Month',
    dropHint: 'Drop MS Project (.xml) or BOQ (.xlsx / .csv) here',
    cId: 'ID', cWbs: 'WBS', cName: 'Task name', cDur: 'Days', cStart: 'Start', cFinish: 'Finish', cPred: 'Predecessors', cPct: '%', cCost: 'Value (THB)', cMp: 'Crew', cTf: 'Float',
    mPeriod: 'Period', hSCurve: 'S-Curve + Manpower', hTable: '% Baseline / % Plan / % Actual / Cash Flow',
    kFinish: 'Finish (CPM)', kPlan: 'Planned % at status', kActual: 'Actual %', kVar: 'Variance', kSpi: 'SPI', kCost: 'Total value', kCrit: 'Critical tasks', kMp: 'Peak manpower',
    pEnd: 'Period end', pBase: '% Baseline cum.', pPlan: '% Plan cum.', pAct: '% Actual cum.', pPlanP: '% Plan period', pCash: 'Cash flow period', pCashC: 'Cash flow cum.', pMp: 'Crew (avg/peak)',
    hContract: 'Contract & payment terms', hVO: 'Variation orders (VO)', hIPC: 'Interim Payment Certificates (IPC)', hForecast: 'Financial Forecast Worksheet (planned)',
    fContract: 'Contract value (excl. VAT)', fContractHint: '0 = use total planned value', fAdv: 'Advance payment (%)', fRet: 'Retention (%)', fRetCap: 'Retention cap (% of contract, 0 = none)',
    fVat: 'VAT (%)', fWht: 'Withholding tax WHT (%)', fVatBase: 'VAT/WHT base', fVatBase0: 'After advance recovery (before retention)', fVatBase1: 'After advance recovery and retention',
    fCostRatio: 'Cost-to-value ratio (%)', fClient: 'Client', fContractor: 'Contractor', fContractNo: 'Contract no.',
    vNo: 'No.', vDesc: 'Description', vAmt: 'Amount (+/-)', vAppr: 'Approved', vTot: 'Approved VO total', revised: 'Revised contract value',
    iNo: 'IPC', iDate: 'Date', iPct: 'Cum. % done', iGrossC: 'Cum. value', iGross: 'This period', iAdv: 'Advance rec.', iRet: 'Retention', iNet: 'Net', iVat: 'VAT', iWht: 'WHT', iPay: 'Net payable', iPrint: 'Print', iPull: 'Use actual %',
    fcMonth: 'Month', fcPlanC: 'Plan % cum.', fcBill: 'Planned billing', fcRecv: 'Net receipt', fcCost: 'Cost out', fcNet: 'Net cash flow', fcCum: 'Cumulative',
    total: 'Total', hProject: 'Project', hCalendar: 'Working calendar', hAbout: 'About',
    sStart: 'Project start', sStatus: 'Status date', sOwner: 'Owner', sLoc: 'Location', sPm: 'Project manager',
    sSat: 'Work on Saturday', sSun: 'Work on Sunday', sHol: 'Holidays (dd/mm/yyyy, comma or newline separated)', sThHol: 'Add Thai public holidays',
    tgToken: 'Bot token', tgChat: 'Chat ID', tgTest: 'Send test', tgFiles: 'Attach files', tgHint: 'Create a bot with @BotFather and paste its token. Data goes straight from your browser to Telegram only when you press send.',
    saved: 'Auto-saved', engWasm: 'CPM: WebAssembly', engJs: 'CPM: JavaScript', offlineReady: 'Offline ready', online: 'Online', offline: 'Offline',
    confirmNew: 'Create a new project? Current data will be replaced (save to file first if needed).', confirmSample: 'Load the sample project, replacing current data?',
    newTask: 'New task', newMs: 'Milestone', baselineSet: 'Baseline set', snapSaved: 'Progress recorded at status date',
    cycle: 'Circular dependency detected. Please check predecessors.', badPred: 'Invalid predecessor format, e.g. 3, 5FS+2, 7SS-1',
    mppMsg: '.mpp is a proprietary binary format that browsers cannot read directly.\n\nEasiest way: open it in MS Project → File → Save As → "XML Format (*.xml)", then drop the .xml file here (tasks, durations, outline, links, % complete and cost are imported).',
    imported: 'Imported', tasks: 'tasks', importFail: 'Import failed', ok: 'OK', cancel: 'Cancel', close: 'Close',
    tgNeed: 'Enter Bot Token and Chat ID in Settings first', tgOk: 'Sent to Telegram', tgFail: 'Telegram send failed',
    lineTitle: 'Send to LINE', lineBody: 'Choose:\n• Summary text → opens LINE to pick a chat\n• HTML dashboard file → download and drop it into a LINE chat (PC) or share it (mobile)',
    lineText: 'Send summary text', lineFile: 'Download dashboard', shareNo: 'File sharing not supported here — downloading instead',
    report: 'Project Progress Report', ipcTitle: 'Interim Payment Certificate', sign1: 'Contractor', sign2: 'Engineer / Inspector', sign3: 'Employer',
    statusAt: 'Status as of', gantt: 'Gantt Chart', critical: 'Critical', planned: 'Plan', baseline: 'Baseline', actual: 'Actual', manpower: 'Manpower (crew)',
    days: 'days', ahead: 'ahead', behind: 'behind', ontrack: 'on track', people: 'crew', baht: 'THB', projStart: 'Start', projEnd: 'Finish',
    summary: 'Project summary', aboutText: 'JP Planner runs entirely in your browser: CPM in WebAssembly, Excel via SheetJS, auto-save to local storage, installable PWA with offline use, and upload of files to the server (company Google Drive).\n\nShortcuts: Ctrl+S save · Ctrl+Z/Ctrl+Y undo/redo · Insert add task · Ctrl+Delete delete · Alt+→/← indent/outdent · Enter/↑/↓ move rows · drag bars to move, drag right edge to resize',
    installApp: 'Install app',
    aGdSave: 'Save to Google Drive', aGdOpen: 'Open from Google Drive', aGdReport: 'Upload report (Excel + Dashboard) to Google Drive',
    gdClient: 'Google OAuth Client ID', gdKey: 'Google API key (file picker)', gdFolder: 'Target folder (link or ID)', gdLink: 'Project file on Drive', gdNone: '— not saved yet —',
    gdHint: 'Enter the Client ID and API key from Google Cloud Console (set once in code by the admin, or per user here). Files upload straight from your browser to the signed-in Google Drive. The app can only reach files it created or that you pick.',
    gdNeed: 'Google Client ID not set (Settings → Google Drive)', gdSaved: 'Saved to Google Drive', gdOpened: 'Opened from Google Drive', gdFail: 'Google Drive error', gdOffline: 'Internet connection required for Google Drive', gdReportOk: 'Report uploaded to Google Drive', gdOpenLink: 'Open in Drive', gdTest: 'Test connection', gdTestOk: 'Connected to Google Drive',
  }
};
const TH_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const UI = { lang: 'th', era: 'be', dark: false, zoom: 'week', period: 'month', critOnly: false, tab: 'gantt' };
const T = k => (I18N[UI.lang][k] ?? I18N.th[k] ?? k);

/* ============================ utils ============================ */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DAY = 864e5;
const dn = iso => { const [y, m, d] = iso.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / DAY); };
const isoOf = n => new Date(n * DAY).toISOString().slice(0, 10);
const todayIso = () => { const d = new Date(); return isoOf(Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY)); };
const dow = n => ((n % 7) + 11) % 7; // 0=Sun (1970-01-01 = Thu)
const yr = y => UI.era === 'be' ? y + 543 : y;
function fmtD(n, short) {
  if (n == null || isNaN(n)) return '';
  const d = new Date(n * DAY), D = d.getUTCDate(), M = d.getUTCMonth(), Y = yr(d.getUTCFullYear());
  if (short) return `${D} ${(UI.lang === 'th' ? TH_MONTHS : EN_MONTHS)[M]} ${String(Y).slice(-2)}`;
  return `${String(D).padStart(2, '0')}/${String(M + 1).padStart(2, '0')}/${Y}`;
}
function parseD(s) {
  s = String(s || '').trim(); if (!s) return null;
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return Math.round(Date.UTC(+m[1] > 2400 ? m[1] - 543 : +m[1], m[2] - 1, +m[3]) / DAY);
  m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})$/);
  if (!m) return null;
  let y = +m[3]; if (y < 100) y += (y > 60 ? 2500 : 2000); if (y > 2400) y -= 543;
  if (UI.era === 'be' && y < 2400 && +m[3] < 100 && y > 2400 - 543) { /* already handled */ }
  return Math.round(Date.UTC(y, m[2] - 1, +m[1]) / DAY);
}
const num = v => { const x = parseFloat(String(v ?? '').replace(/[,\s฿]/g, '')); return isFinite(x) ? x : 0; };
const money = (v, d = 2) => (Math.round((v || 0) * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const pctf = v => (v || 0).toFixed(2) + '%';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), ms); }
let DL = null; // claude.ai artifact download capability (only when hosted there)
function download(name, data, type) {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  if (DL) { DL.save({ filename: name.replace(/\.xml$/i, '.xml.txt'), data: blob }).catch(e => { if (e && e.code !== 'declined') toast(e.message || e.code); }); return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function modal(html, buttons) {
  return new Promise(res => {
    $('#modalBody').innerHTML = html;
    const acts = $('#modalActions'); acts.innerHTML = '';
    (buttons || [{ label: T('ok'), value: true, primary: true }]).forEach(b => {
      const el = document.createElement('button'); el.className = 'btn' + (b.primary ? ' primary' : ''); el.textContent = b.label;
      el.onclick = () => { $('#modal').classList.remove('on'); res(b.value); }; acts.appendChild(el);
    });
    $('#modal').classList.add('on');
  });
}
const confirmBox = msg => modal(`<p style="white-space:pre-line">${esc(msg)}</p>`, [{ label: T('cancel'), value: false }, { label: T('ok'), value: true, primary: true }]);
const safeName = s => (s || 'project').replace(/[\\/:*?"<>|]+/g, '_').slice(0, 80);

/* ============================ state ============================ */
const STORE = 'jpplanner.project.v1', STORE_UI = 'jpplanner.ui.v1';
let P = null;            // project
let S = null;            // computed schedule
let sel = 0;
const undoStack = [], redoStack = [];

function blankProject() {
  const t = todayIso();
  return {
    v: 1, name: UI.lang === 'th' ? 'โครงการใหม่' : 'New project', start: t, status: t, owner: '', location: '', pm: '',
    cal: { sat: true, sun: false, holidays: [] },
    tasks: [{ id: 1, name: T('newTask'), level: 0, dur: 5, preds: '', cost: 0, mp: 1, pct: 0, cstart: '' }],
    snaps: [],
    fin: { contract: 0, adv: 0, ret: 5, retCap: 0, vat: 7, wht: 3, vatBase: 0, costRatio: 80, client: '', contractor: '', contractNo: '' },
    vo: [], ipc: [],
    tg: { token: '', chat: '', files: true },
    gd: { fileId: '', link: '', folder: '' },
  };
}

function sampleProject() {
  const p = blankProject();
  const st = todayIso();
  p.name = UI.lang === 'th' ? 'ติดตั้งระบบ PLC/SCADA และระบบคอนโทรล โรงงานผลิตน้ำประปา' : 'PLC/SCADA & Control System Installation – Water Plant';
  p.start = isoOf(dn(st) - 42); p.status = st;
  p.owner = UI.lang === 'th' ? 'การประปา (ตัวอย่าง)' : 'Waterworks Authority (sample)';
  p.location = UI.lang === 'th' ? 'ชลบุรี' : 'Chonburi'; p.pm = 'PM';
  const th = UI.lang === 'th';
  const L = [
    [0, th ? 'งานเตรียมการและออกแบบ' : 'Preparation & design'],
    [1, th ? 'สำรวจหน้างานและเก็บข้อมูล I/O' : 'Site survey & I/O data collection', 5, '', 60000, 3],
    [1, th ? 'ออกแบบระบบไฟฟ้าและระบบคอนโทรล' : 'Electrical & control design', 15, '2', 280000, 4],
    [1, th ? 'จัดทำ Shop Drawing / I/O List' : 'Shop drawings / I/O list', 10, '3', 150000, 3],
    [1, th ? 'ส่งอนุมัติแบบ' : 'Drawing approval', 7, '4', 20000, 1],
    [0, th ? 'จัดซื้อและผลิต' : 'Procurement & fabrication'],
    [1, th ? 'สั่งซื้อ PLC / HMI / อุปกรณ์เครือข่าย' : 'Procure PLC / HMI / network', 30, '5', 1850000, 1],
    [1, th ? 'ผลิตตู้ MCC / Control Panel' : 'Fabricate MCC / control panels', 35, '5', 1600000, 6],
    [1, th ? 'จัดซื้อสายไฟ รางเคเบิล และอุปกรณ์ติดตั้ง' : 'Procure cables, trays & materials', 20, '5', 950000, 1],
    [0, th ? 'พัฒนาโปรแกรม' : 'Software development'],
    [1, th ? 'เขียนโปรแกรม PLC' : 'PLC programming', 25, '4', 420000, 2],
    [1, th ? 'พัฒนา HMI / SCADA' : 'HMI / SCADA development', 20, '11SS+5', 360000, 2],
    [1, th ? 'ทดสอบโปรแกรมแบบจำลอง (Simulation)' : 'Simulation test', 5, '11,12', 60000, 2],
    [1, 'Factory Acceptance Test (FAT)', 3, '7,8,13', 80000, 4],
    [0, th ? 'งานติดตั้งหน้างาน' : 'Site installation'],
    [1, th ? 'ติดตั้งรางเคเบิล (Cable Tray / Ladder)' : 'Cable tray / ladder installation', 15, '9', 420000, 6],
    [1, th ? 'เดินสายไฟกำลังและสายคอนโทรล' : 'Power & control cable pulling', 20, '16SS+5', 650000, 8],
    [1, th ? 'ติดตั้งตู้ MCC / Control Panel' : 'Install MCC / control panels', 7, '14', 250000, 6],
    [1, th ? 'ติดตั้งเครื่องมือวัดและอุปกรณ์ภาคสนาม' : 'Install field instruments', 12, '16SS+3', 380000, 4],
    [1, th ? 'เข้าหัวสาย (Termination)' : 'Cable termination', 10, '17,18', 220000, 6],
    [0, th ? 'ทดสอบและส่งมอบ' : 'Testing & handover'],
    [1, th ? 'ตรวจสอบสายและ I/O Check' : 'Wiring & I/O check', 8, '19,20', 120000, 4],
    [1, 'Loop Test', 7, '22', 140000, 4],
    [1, 'Site Acceptance Test (SAT)', 5, '23', 150000, 5],
    [1, th ? 'Commissioning และเดินเครื่องจริง' : 'Commissioning & start-up', 7, '24', 200000, 6],
    [1, th ? 'ฝึกอบรมผู้ใช้งาน' : 'Operator training', 3, '25SS+2', 60000, 2],
    [1, th ? 'ส่งมอบงานและเอกสาร As-Built' : 'Handover & as-built documents', 0, '25,26', 0, 0],
  ];
  p.tasks = L.map((r, i) => ({ id: i + 1, level: r[0], name: r[1], dur: r[2] ?? 0, preds: r[3] ?? '', cost: r[4] ?? 0, mp: r[5] ?? 0, pct: 0, cstart: '' }));
  p.fin.contract = 0; p.fin.adv = 10; p.fin.client = p.owner; p.fin.contractor = 'JP Progress Engineering'; p.fin.contractNo = 'C-2026/001';
  P = p; compute();
  // baseline = current plan; then add realistic progress
  P.tasks.forEach((t, i) => { const r = S.rows[i]; t.bs = isoOf(r.sDn); t.bf = isoOf(r.fDn); });
  const stDn = dn(P.status);
  P.tasks.forEach((t, i) => {
    const r = S.rows[i]; if (r.summary) return;
    const f = r.dur ? clamp((S.cal.countThrough(stDn) - r.es) / r.dur, 0, 1) : (S.cal.countThrough(stDn) > r.es ? 1 : 0);
    t.pct = f >= 1 ? 100 : Math.round(f * (i % 3 === 0 ? 85 : 95) / 5) * 5;
  });
  compute();
  const weeks = []; for (let d = dn(P.start) + 7; d < stDn; d += 7) weeks.push(d);
  P.snaps = weeks.map(d => ({ date: isoOf(d), pct: +(planPctAt(d) * 0.93).toFixed(2) }));
  P.vo = [{ no: 1, desc: th ? 'เพิ่มจุด I/O ระบบสูบน้ำดิบ 32 จุด' : 'Additional 32 I/O raw-water pumps', amount: 185000, appr: true },
          { no: 2, desc: th ? 'ลดงานติดตั้งกล้อง CCTV' : 'Omit CCTV installation', amount: -60000, appr: true }];
  P.ipc = [{ no: 1, date: isoOf(stDn - 14), pct: +(S.actual * 0.45).toFixed(2) }, { no: 2, date: P.status, pct: +S.actual.toFixed(2) }];
  return P;
}

function saveLocal() {
  try { localStorage.setItem(STORE, JSON.stringify(P)); $('#stSave').textContent = `✓ ${T('saved')} ${new Date().toLocaleTimeString(UI.lang === 'th' ? 'th-TH' : 'en-GB', { hour: '2-digit', minute: '2-digit' })}`; } catch (e) { $('#stSave').textContent = '⚠ ' + e.message; }
}
let saveTimer = null;
const autosave = () => { clearTimeout(saveTimer); saveTimer = setTimeout(saveLocal, 400); };
function snapshotUndo() { undoStack.push(JSON.stringify(P)); if (undoStack.length > 80) undoStack.shift(); redoStack.length = 0; }
function commit(fn) { snapshotUndo(); fn(); compute(); renderAll(); autosave(); }
function undo() { if (!undoStack.length) return; redoStack.push(JSON.stringify(P)); P = JSON.parse(undoStack.pop()); compute(); renderAll(); autosave(); }
function redo() { if (!redoStack.length) return; undoStack.push(JSON.stringify(P)); P = JSON.parse(redoStack.pop()); compute(); renderAll(); autosave(); }
function normalize(p) {
  const b = blankProject();
  p = Object.assign(b, p); p.cal = Object.assign(b.cal, p.cal || {}); p.fin = Object.assign(blankProject().fin, p.fin || {}); p.tg = Object.assign(blankProject().tg, p.tg || {}); p.gd = Object.assign(blankProject().gd, p.gd || {});
  p.tasks = (p.tasks || []).map((t, i) => Object.assign({ id: i + 1, name: '', level: 0, dur: 1, preds: '', cost: 0, mp: 0, pct: 0, cstart: '' }, t));
  if (!p.tasks.length) p.tasks = b.tasks;
  return p;
}

/* ============================ calendar ============================ */
class Cal {
  constructor(startIso, c) {
    this.hol = new Set((c.holidays || []).map(h => typeof h === 'number' ? h : dn(h)));
    this.sat = !!c.sat; this.sun = !!c.sun;
    let s = dn(startIso); while (!this.isWork(s)) s++;
    this.s0 = s; this.days = [s];
  }
  isWork(n) { const w = dow(n); if (w === 0 && !this.sun) return false; if (w === 6 && !this.sat) return false; return !this.hol.has(n); }
  ensure(i) { const d = this.days; while (d.length <= i) { let n = d[d.length - 1] + 1; while (!this.isWork(n)) n++; d.push(n); } }
  dnOf(i) { if (i < 0) return this.s0 + i; this.ensure(i); return this.days[i]; }
  // index of first workday >= n
  idxOf(n) { if (n <= this.s0) return 0; const d = this.days; while (d[d.length - 1] < n) this.ensure(d.length + 64); let lo = 0, hi = d.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (d[m] >= n) hi = m; else lo = m + 1; } return lo; }
  countThrough(n) { return this.idxOf(n + 1); } // number of workdays in [start, n]
}

/* ============================ CPM engine ============================ */
let WASM = null;
async function loadWasm() {
  try {
    const r = await fetch('lib/cpm.wasm'); const buf = await r.arrayBuffer();
    const { instance } = await WebAssembly.instantiate(buf, {}); WASM = instance.exports;
  } catch (e) { WASM = null; console.warn('WASM unavailable, using JS', e); }
  $('#stEngine').textContent = '⚙ ' + T(WASM ? 'engWasm' : 'engJs');
}
function cpmJS(dur, minES, links) {
  const n = dur.length, es = minES.slice(), ef = es.map((e, i) => e + dur[i]);
  let ch = true, it = 0;
  while (ch) { ch = false; if (++it > n + 2) return null;
    for (const [p, s, t, g] of links) { const r = t === 0 ? ef[p] + g : t === 1 ? es[p] + g : t === 2 ? ef[p] + g - dur[s] : es[p] + g - dur[s]; if (r > es[s]) { es[s] = r; ef[s] = r + dur[s]; ch = true; } } }
  const fin = Math.max(0, ...ef), lf = dur.map(() => fin), ls = dur.map(d => fin - d);
  ch = true; it = 0;
  while (ch) { ch = false; if (++it > n + 2) return null;
    for (const [p, s, t, g] of links) { const l = t === 0 ? ls[s] - g : t === 1 ? ls[s] - g + dur[p] : t === 2 ? lf[s] - g : lf[s] - g + dur[p]; if (l < lf[p]) { lf[p] = l; ls[p] = l - dur[p]; ch = true; } } }
  return { es, ef, ls, lf, fin };
}
function cpmWasm(dur, minES, links) {
  const n = dur.length, m = links.length, base = 65536, bytes = (6 * n + 4 * m) * 4;
  const mem = WASM.memory; const need = base + bytes - mem.buffer.byteLength; if (need > 0) mem.grow(Math.ceil(need / 65536));
  const a = new Int32Array(mem.buffer, base, 6 * n + 4 * m);
  a.set(dur, 0); a.set(minES, n);
  links.forEach(([p, s, t, g], k) => { a[6 * n + k] = p; a[6 * n + m + k] = s; a[6 * n + 2 * m + k] = t; a[6 * n + 3 * m + k] = g; });
  const fin = WASM.cpm(n, m, base); if (fin < 0) return null;
  const b = new Int32Array(mem.buffer, base, 6 * n);
  return { es: Array.from(b.subarray(2 * n, 3 * n)), ef: Array.from(b.subarray(3 * n, 4 * n)), ls: Array.from(b.subarray(4 * n, 5 * n)), lf: Array.from(b.subarray(5 * n, 6 * n)), fin };
}
const TYPES = { FS: 0, SS: 1, FF: 2, SF: 3 };
function parsePreds(str) {
  const out = []; let bad = false;
  String(str || '').split(/[,;]/).map(s => s.trim()).filter(Boolean).forEach(tok => {
    const m = tok.toUpperCase().replace(/\s+/g, '').match(/^(\d+)(FS|SS|FF|SF)?([+-]\d+(?:\.\d+)?)?(D|DAYS|วัน)?$/);
    if (!m) { bad = true; return; }
    out.push({ id: +m[1], type: TYPES[m[2] || 'FS'], lag: Math.round(num(m[3] || 0)) });
  });
  return { list: out, bad };
}

function compute() {
  const tasks = P.tasks, n = tasks.length;
  const cal = new Cal(P.start, P.cal);
  const summary = tasks.map((t, i) => i + 1 < n && tasks[i + 1].level > t.level);
  const parent = new Array(n).fill(-1); const stack = [];
  tasks.forEach((t, i) => { while (stack.length && tasks[stack[stack.length - 1]].level >= t.level) stack.pop(); parent[i] = stack.length ? stack[stack.length - 1] : -1; stack.push(i); });
  const subEnd = i => { let j = i + 1; while (j < n && tasks[j].level > tasks[i].level) j++; return j - 1; };
  const leavesOf = i => { if (!summary[i]) return [i]; const r = []; for (let j = i + 1; j <= subEnd(i); j++) if (!summary[j]) r.push(j); return r; };
  const idIdx = new Map(tasks.map((t, i) => [t.id, i]));
  const dur = tasks.map((t, i) => summary[i] ? 0 : Math.max(0, Math.round(num(t.dur))));
  const minES = tasks.map(t => t.cstart ? cal.idxOf(dn(t.cstart)) : 0);
  const links = [], badPred = new Set(), linkView = [];
  tasks.forEach((t, si) => {
    // predecessors declared on the task itself and on its summary ancestors
    const chain = []; for (let a = si; a >= 0; a = parent[a]) chain.push(a);
    chain.forEach(a => {
      const { list, bad } = parsePreds(tasks[a].preds); if (bad && a === si) badPred.add(si);
      if (summary[si]) return;
      list.forEach(L => {
        const pi = idIdx.get(L.id); if (pi == null || pi === si) { if (a === si) badPred.add(si); return; }
        leavesOf(pi).forEach(pl => { if (pl !== si) links.push([pl, si, L.type, L.lag]); });
        if (a === si) linkView.push({ p: pi, s: si, type: L.type });
      });
    });
  });
  let r = WASM ? cpmWasm(dur, minES, links) : cpmJS(dur, minES, links);
  let cycle = false;
  if (!r) { cycle = true; r = cpmJS(dur, minES, []); }
  const rows = tasks.map((t, i) => ({ i, summary: summary[i], parent: parent[i], es: r.es[i], ef: r.ef[i], ls: r.ls[i], lf: r.lf[i], dur: dur[i], tf: r.ls[i] - r.es[i] }));
  // roll up summaries (bottom-up)
  for (let i = n - 1; i >= 0; i--) if (summary[i]) {
    let es = Infinity, ef = -Infinity, ls = Infinity, cost = 0, w = 0, wp = 0, mp = 0, tf = Infinity;
    for (let j = i + 1; j <= subEnd(i); j++) if (!summary[j]) {
      es = Math.min(es, rows[j].es); ef = Math.max(ef, rows[j].ef); tf = Math.min(tf, rows[j].tf);
      cost += num(tasks[j].cost);
    }
    rows[i].es = es === Infinity ? 0 : es; rows[i].ef = ef === -Infinity ? 0 : ef; rows[i].dur = rows[i].ef - rows[i].es; rows[i].tf = tf === Infinity ? 0 : tf; rows[i].cost = cost;
  }
  rows.forEach((row, i) => {
    row.sDn = cal.dnOf(row.es);
    row.fDn = row.dur > 0 ? cal.dnOf(row.ef - 1) : cal.dnOf(row.es);
    if (row.dur === 0 && !row.summary && row.es > 0) { row.sDn = cal.dnOf(row.es - 1); row.fDn = row.sDn; } // milestone at end of predecessor day
    row.crit = !cycle && row.tf <= 0;
    if (!row.summary) row.cost = num(tasks[i].cost);
    const t = tasks[i];
    if (t.bs && t.bf) { row.bes = cal.idxOf(dn(t.bs)); row.bef = Math.max(row.bes, cal.countThrough(dn(t.bf))); row.bsDn = dn(t.bs); row.bfDn = dn(t.bf); }
  });
  // weights & actual
  const leaves = rows.filter(x => !x.summary);
  const totCost = leaves.reduce((a, x) => a + x.cost, 0);
  const useCost = totCost > 0;
  leaves.forEach(x => x.w = useCost ? x.cost : Math.max(x.dur, 0));
  const totW = leaves.reduce((a, x) => a + x.w, 0) || 1;
  let actual = 0; leaves.forEach(x => actual += x.w * clamp(num(tasks[x.i].pct), 0, 100) / 100);
  for (let i = n - 1; i >= 0; i--) if (summary[i]) {
    let w = 0, a = 0; for (let j = i + 1; j <= subEnd(i); j++) if (!summary[j]) { w += rows[j].w; a += rows[j].w * num(tasks[j].pct); }
    rows[i].pct = w ? a / w : 0; rows[i].w = w;
  }
  const finDn = rows.length ? Math.max(...rows.map(x => x.fDn)) : dn(P.start);
  S = { cal, rows, links: linkView, cycle, badPred, totCost, totW, actual: actual / totW * 100, finIdx: r.fin, finDn, startDn: cal.s0, subEnd, leavesOf };
  // manpower daily (by workday idx)
  const mp = new Array(Math.max(1, r.fin)).fill(0);
  leaves.forEach(x => { const m = num(tasks[x.i].mp); if (m) for (let d = x.es; d < x.ef; d++) if (d >= 0 && d < mp.length) mp[d] += m; });
  S.mp = mp; S.mpPeak = Math.max(0, ...mp);
  return S;
}

/* ============================ analytics ============================ */
function planPctAt(d, base) {
  const c = S.cnt ? S.cnt(d) : S.cal.countThrough(d);
  let a = 0;
  for (const x of S.rows) { if (x.summary || !x.w) continue;
    let es = x.es, du = x.dur;
    if (base) { if (x.bes == null) { es = x.es; du = x.dur; } else { es = x.bes; du = x.bef - x.bes; } }
    a += x.w * (du > 0 ? clamp((c - es) / du, 0, 1) : (c > es ? 1 : 0));
  }
  return a / S.totW * 100;
}
const hasBaseline = () => S.rows.some(x => x.bes != null);
function actualSeries() {
  const st = dn(P.status);
  const pts = (P.snaps || []).map(s => ({ d: dn(s.date), v: +s.pct })).filter(p => p.d < st);
  pts.push({ d: st, v: S.actual }); pts.sort((a, b) => a.d - b.d);
  return [{ d: S.startDn - 1, v: 0 }, ...pts];
}
function actualAt(d) {
  const s = actualSeries(); if (d > dn(P.status)) return null;
  for (let k = 1; k < s.length; k++) if (d <= s[k].d) { const a = s[k - 1], b = s[k]; return a.v + (b.v - a.v) * (d - a.d) / Math.max(1, b.d - a.d); }
  return s[s.length - 1].v;
}
function contractTotal() { const f = P.fin; const base = num(f.contract) || S.totCost; return base + voTotal(); }
const voTotal = () => (P.vo || []).filter(v => v.appr).reduce((a, v) => a + num(v.amount), 0);
function periods(kind) {
  const out = []; const s = S.startDn, e = Math.max(S.finDn, dn(P.status));
  if (kind === 'week') { let d = s + ((7 - dow(s)) % 7); if (d < s) d += 7; // end on Sunday
    for (; ; d += 7) { out.push(d); if (d >= e) break; } }
  else { let dt = new Date(s * DAY); let y = dt.getUTCFullYear(), m = dt.getUTCMonth();
    for (; ;) { const end = Math.round(Date.UTC(y, m + 1, 0) / DAY); out.push(end); if (end >= e) break; m++; if (m > 11) { m = 0; y++; } } }
  return out;
}
function masterRows(kind) {
  const ends = periods(kind), CT = contractTotal(); let prevP = 0, prevEnd = S.startDn - 1, cum = 0;
  const hb = hasBaseline();
  return ends.map(e => {
    const pl = planPctAt(e), bl = hb ? planPctAt(e, true) : null, ac = actualAt(e);
    const dp = pl - prevP; const cash = CT * dp / 100; cum += cash;
    // manpower in period
    let sum = 0, cnt = 0, pk = 0; for (let d = prevEnd + 1; d <= e; d++) if (S.cal.isWork(d)) { const i = S.cal.idxOf(d); const v = S.mp[i] || 0; if (d >= S.startDn && i < S.mp.length) { sum += v; cnt++; pk = Math.max(pk, v); } }
    const row = { end: e, start: prevEnd + 1, base: bl, plan: pl, act: ac, planP: dp, cash, cum, mpAvg: cnt ? sum / cnt : 0, mpPeak: pk };
    prevP = pl; prevEnd = e; return row;
  });
}
function ipcCalc() {
  const f = P.fin, CT = contractTotal(); let prevC = 0, retTot = 0; const cap = num(f.retCap) ? CT * num(f.retCap) / 100 : Infinity;
  const advTot = CT * num(f.adv) / 100;
  let advRecTot = 0;
  return (P.ipc || []).map(r => {
    const gc = CT * num(r.pct) / 100, g = gc - prevC; prevC = gc;
    let adv = g * num(f.adv) / 100; if (advRecTot + adv > advTot) adv = advTot - advRecTot; advRecTot += adv;
    let ret = g * num(f.ret) / 100; if (retTot + ret > cap) ret = Math.max(0, cap - retTot); retTot += ret;
    const baseV = f.vatBase == 1 ? g - adv - ret : g - adv;
    const vat = baseV * num(f.vat) / 100, wht = baseV * num(f.wht) / 100;
    const net = g - adv - ret;
    return { ...r, gc, g, adv, ret, net, vat, wht, pay: net + vat - wht };
  });
}
function forecastRows() {
  const f = P.fin, CT = contractTotal(); const rows = masterRows('month'); let cumNet = 0, retTot = 0; const cap = num(f.retCap) ? CT * num(f.retCap) / 100 : Infinity;
  return rows.map(r => {
    const g = r.cash; const adv = g * num(f.adv) / 100; let ret = g * num(f.ret) / 100; if (retTot + ret > cap) ret = Math.max(0, cap - retTot); retTot += ret;
    const baseV = f.vatBase == 1 ? g - adv - ret : g - adv; const vat = baseV * num(f.vat) / 100, wht = baseV * num(f.wht) / 100;
    const recv = g - adv - ret + vat - wht, cost = g * num(f.costRatio) / 100, net = recv - cost; cumNet += net;
    return { end: r.end, plan: r.plan, g, adv, ret, vat, wht, recv, cost, net, cum: cumNet };
  });
}
function kpi() {
  const st = dn(P.status), pl = planPctAt(st), ac = S.actual;
  const crit = S.rows.filter(x => !x.summary && x.crit).length;
  return { finish: S.finDn, start: S.startDn, plan: pl, act: ac, varP: ac - pl, spi: pl > 0 ? ac / pl : 1, cost: contractTotal(), crit, mp: S.mpPeak, dur: S.finIdx };
}

/* ============================ Gantt rendering ============================ */
const RH = 28;
const ZOOM = { day: 26, week: 9, month: 3 };
let VIS = []; // visible task indices
let TL = null; // timeline geometry
const COLS = [
  { k: 'id', w: 38, l: 'cId' }, { k: 'wbs', w: 52, l: 'cWbs' }, { k: 'name', w: 250, l: 'cName' }, { k: 'dur', w: 48, l: 'cDur' },
  { k: 'start', w: 88, l: 'cStart' }, { k: 'finish', w: 88, l: 'cFinish' }, { k: 'preds', w: 84, l: 'cPred' }, { k: 'pct', w: 46, l: 'cPct' },
  { k: 'cost', w: 92, l: 'cCost' }, { k: 'mp', w: 40, l: 'cMp' }, { k: 'tf', w: 44, l: 'cTf' },
];
function wbsList() {
  const out = [], ctr = [];
  P.tasks.forEach(t => { ctr.length = t.level + 1; ctr[t.level] = (ctr[t.level] || 0) + 1; for (let k = 0; k < t.level; k++) if (!ctr[k]) ctr[k] = 1; out.push(ctr.slice(0, t.level + 1).join('.')); });
  return out;
}
function computeVisible() {
  VIS = []; const tasks = P.tasks; let hideBelow = Infinity;
  tasks.forEach((t, i) => {
    if (t.level > hideBelow) return; hideBelow = Infinity;
    if (UI.critOnly && !S.rows[i].summary && !S.rows[i].crit) return;
    VIS.push(i); if (t.collapsed && S.rows[i].summary) hideBelow = t.level;
  });
  if (UI.critOnly) VIS = VIS.filter(i => !S.rows[i].summary || VIS.some(j => S.rows[j].parent === i));
}
function renderGrid() {
  const W = COLS.reduce((a, c) => a + c.w, 0);
  const colg = `<colgroup>${COLS.map(c => `<col style="width:${c.w}px">`).join('')}</colgroup>`;
  $('#gridHead').innerHTML = `<table class="grid" style="width:${W}px">${colg}<tr>${COLS.map(c => `<th>${T(c.l)}</th>`).join('')}</tr></table>`;
  const wbs = wbsList();
  let h = `<table class="grid" style="width:${W}px">${colg}`;
  for (const i of VIS) {
    const t = P.tasks[i], r = S.rows[i], sm = r.summary, ro = sm ? 'readonly tabindex="-1"' : '';
    const cls = [sm ? 'sum' : '', r.crit && !sm ? 'crit' : '', i === sel ? 'sel' : ''].join(' ');
    const tw = sm ? `<span class="tw" data-tog="${i}">${t.collapsed ? '▶' : '▼'}</span>` : '<span class="tw"></span>';
    const pctv = sm ? r.pct.toFixed(0) : (t.pct || 0);
    const costv = sm ? money(r.cost, 0) : (t.cost ? money(t.cost, 0) : '');
    h += `<tr class="${cls}" data-i="${i}">
<td class="ctr">${t.id}</td><td class="ctr">${wbs[i]}</td>
<td class="c-name"><span class="ind" style="width:${t.level * 16}px"></span>${tw}<input data-f="name" value="${esc(t.name)}" title="${esc(t.name)}"></td>
<td class="num"><input data-f="dur" value="${r.dur}" ${ro}></td>
<td><input data-f="start" value="${fmtD(r.sDn)}" ${ro}></td>
<td><input data-f="finish" value="${fmtD(r.fDn)}" ${ro}></td>
<td><input data-f="preds" value="${esc(t.preds)}" ${S.badPred.has(i) ? 'style="color:var(--crit)"' : ''}></td>
<td class="num"><input data-f="pct" value="${pctv}" ${ro}></td>
<td class="num"><input data-f="cost" value="${costv}" ${ro}></td>
<td class="num"><input data-f="mp" value="${sm ? '' : (t.mp || '')}" ${ro}></td>
<td class="ctr ${r.tf <= 0 && !sm ? 'tf0' : ''}">${sm ? '' : r.tf}</td></tr>`;
  }
  h += `</table>`;
  const ae = document.activeElement, keep = ae && ae.dataset && ae.dataset.f && ae.closest('#gridBody') ? { i: ae.closest('tr').dataset.i, f: ae.dataset.f, sel: ae.selectionStart === 0 && ae.selectionEnd === ae.value.length } : null;
  $('#gridBody').innerHTML = h;
  if (keep) { const el = document.querySelector(`#gridBody tr[data-i="${keep.i}"] input[data-f="${keep.f}"]`); if (el) { el.focus({ preventScroll: true }); if (keep.sel) el.select(); } }
}
function timelineGeom() {
  const dw = ZOOM[UI.zoom];
  const pad = UI.zoom === 'month' ? 20 : UI.zoom === 'week' ? 7 : 3;
  let s = S.startDn - pad, e = Math.max(S.finDn, dn(P.status)) + (UI.zoom === 'month' ? 60 : UI.zoom === 'week' ? 28 : 10);
  S.rows.forEach(r => { if (r.bsDn != null) { s = Math.min(s, r.bsDn - pad); e = Math.max(e, r.bfDn + 7); } });
  if (UI.zoom === 'week') s -= dow(s) === 0 ? 6 : dow(s) - 1; // start Monday
  if (UI.zoom === 'month') { const d = new Date(s * DAY); s = Math.round(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) / DAY); }
  return { s, e, dw, x: n => (n - s) * dw, W: (e - s + 1) * dw };
}
function headerSVG(G, monthsName) {
  let top = '', bot = '';
  const MN = monthsName || (UI.lang === 'th' ? TH_MONTHS : EN_MONTHS);
  // top tier: months (or years for month zoom)
  for (let d = G.s; d <= G.e;) {
    const dt = new Date(d * DAY), y = dt.getUTCFullYear(), m = dt.getUTCMonth();
    const end = UI.zoom === 'month' ? Math.round(Date.UTC(y + 1, 0, 1) / DAY) : Math.round(Date.UTC(y, m + 1, 1) / DAY);
    const x1 = G.x(d), x2 = G.x(Math.min(end, G.e + 1));
    const lab = UI.zoom === 'month' ? `${yr(y)}` : `${MN[m]} ${yr(y)}`;
    top += `<rect x="${x1}" y="0" width="${x2 - x1}" height="22" class="h1"/><text x="${x1 + 5}" y="15" class="ht">${x2 - x1 > 40 ? lab : ''}</text>`;
    d = end;
  }
  if (UI.zoom === 'day') for (let d = G.s; d <= G.e; d++) { const x = G.x(d), w = dow(d); const nw = !S.cal.isWork(d);
    bot += `<rect x="${x}" y="22" width="${G.dw}" height="22" class="${nw ? 'h2n' : 'h2'}"/><text x="${x + G.dw / 2}" y="37" text-anchor="middle" class="ht2">${new Date(d * DAY).getUTCDate()}</text>`; }
  else if (UI.zoom === 'week') for (let d = G.s; d <= G.e; d += 7) { const x = G.x(d);
    bot += `<rect x="${x}" y="22" width="${7 * G.dw}" height="22" class="h2"/><text x="${x + 3}" y="37" class="ht2">${new Date(d * DAY).getUTCDate()}</text>`; }
  else for (let d = G.s; d <= G.e;) { const dt = new Date(d * DAY); const end = Math.round(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 1) / DAY); const x = G.x(d);
    bot += `<rect x="${x}" y="22" width="${(end - d) * G.dw}" height="22" class="h2"/><text x="${x + (end - d) * G.dw / 2}" y="37" text-anchor="middle" class="ht2">${MN[dt.getUTCMonth()].replace('.', '').slice(0, 3)}</text>`; d = end; }
  return top + bot;
}
const SVG_STYLE = `<style>
.h1{fill:var(--panel2,#f8fafc);stroke:var(--line,#dde3ea)}.h2{fill:var(--panel2,#f8fafc);stroke:var(--line,#dde3ea)}.h2n{fill:var(--line2,#eef1f5);stroke:var(--line,#dde3ea)}
.ht{font:700 12px Sarabun,sans-serif;fill:var(--text,#1d2733)}.ht2{font:11px Sarabun,sans-serif;fill:var(--muted,#66768a)}
.nw{fill:var(--nw,#eef1f5)}.gl{stroke:var(--line2,#eef1f5)}.rowsel{fill:var(--sel,#e7f0fb)}
.b{fill:var(--bar,#3b82c4)}.bc{fill:var(--crit,#d64545)}.bp{fill:rgba(0,0,0,.28)}.bb{fill:var(--base,#b9c2cc)}
.sm{fill:var(--sum,#2b3a4a)}.ms{fill:var(--sum,#2b3a4a)}.msc{fill:var(--crit,#d64545)}
.lk{fill:none;stroke:var(--muted,#66768a);stroke-width:1;opacity:.75}.lkc{fill:none;stroke:var(--crit,#d64545);stroke-width:1.2;opacity:.85}
.lab{font:11px Sarabun,sans-serif;fill:var(--muted,#66768a)}.today{stroke:#f4b400;stroke-width:2}.stl{stroke:#2e9e5b;stroke-width:1.5;stroke-dasharray:4 3}
</style><defs><marker id="ar" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L6,3L0,6z" fill="#66768a"/></marker><marker id="arc" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L6,3L0,6z" fill="#d64545"/></marker></defs>`;
function bodySVG(G, vis, opts = {}) {
  const H = vis.length * RH; let o = '';
  const rowOf = new Map(vis.map((i, k) => [i, k]));
  if (!opts.print && sel != null && rowOf.has(sel)) o += `<rect class="rowsel" x="0" y="${rowOf.get(sel) * RH}" width="${G.W}" height="${RH}"/>`;
  if (UI.zoom !== 'month') for (let d = G.s; d <= G.e; d++) if (!S.cal.isWork(d)) o += `<rect class="nw" x="${G.x(d)}" y="0" width="${G.dw}" height="${H}"/>`;
  if (UI.zoom === 'week') for (let d = G.s; d <= G.e; d += 7) o += `<line class="gl" x1="${G.x(d)}" x2="${G.x(d)}" y1="0" y2="${H}"/>`;
  if (UI.zoom === 'month') for (let d = G.s; d <= G.e; d++) if (new Date(d * DAY).getUTCDate() === 1) o += `<line class="gl" x1="${G.x(d)}" x2="${G.x(d)}" y1="0" y2="${H}"/>`;
  for (let k = 0; k < vis.length; k++) o += `<line class="gl" x1="0" x2="${G.W}" y1="${(k + 1) * RH - .5}" y2="${(k + 1) * RH - .5}"/>`;
  // links
  const pos = i => { const r = S.rows[i]; return { x1: G.x(r.sDn), x2: G.x(r.fDn + 1), ms: !r.summary && r.dur === 0 }; };
  S.links.forEach(L => {
    if (!rowOf.has(L.p) || !rowOf.has(L.s)) return;
    const a = pos(L.p), b = pos(L.s), ya = rowOf.get(L.p) * RH + RH / 2, yb = rowOf.get(L.s) * RH + RH / 2;
    const fromEnd = L.type === 0 || L.type === 2, toEnd = L.type === 2 || L.type === 3;
    const xa = a.ms ? (a.x1 + a.x2) / 2 + (fromEnd ? 5 : -5) : (fromEnd ? a.x2 : a.x1);
    const xb = b.ms ? (b.x1 + b.x2) / 2 + (toEnd ? 5 : -5) : (toEnd ? b.x2 : b.x1);
    const c = S.rows[L.p].crit && S.rows[L.s].crit;
    const dy = yb > ya ? -RH / 2 + 4 : RH / 2 - 4;
    let path;
    if (!toEnd && xb - 8 >= xa + 4) path = `M${xa},${ya}H${xb - 0}V${yb + dy}`; // drop into top of bar
    else { const out = fromEnd ? xa + 8 : xa - 8, inn = toEnd ? xb + 8 : xb - 8; path = `M${xa},${ya}H${out}V${(ya + yb) / 2}H${inn}V${yb}H${xb}`; }
    o += `<path class="${c ? 'lkc' : 'lk'}" d="${path}" marker-end="url(#${c ? 'arc' : 'ar'})"/>`;
  });
  // bars
  vis.forEach((i, k) => {
    const r = S.rows[i], t = P.tasks[i], y = k * RH;
    const x1 = G.x(r.sDn), x2 = G.x(r.fDn + 1);
    if (r.bsDn != null && !r.summary) {
      if (r.bef > r.bes) o += `<rect class="bb" x="${G.x(r.bsDn)}" y="${y + 19}" width="${Math.max(2, G.x(r.bfDn + 1) - G.x(r.bsDn))}" height="4" rx="1"/>`;
    }
    if (r.summary) {
      o += `<path class="sm" d="M${x1},${y + 8}H${x2}V${y + 18}L${x2 - 5},${y + 13}H${x1 + 5}L${x1},${y + 18}Z"/>`;
      o += `<text class="lab" x="${x2 + 6}" y="${y + 17}">${r.pct.toFixed(0)}%</text>`;
    } else if (r.dur === 0) {
      const cx = x1 + G.dw / 2 + (r.es > 0 ? G.dw / 2 : -G.dw / 2), cy = y + RH / 2 - 1;
      o += `<path class="${r.crit ? 'msc' : 'ms'} bar" data-i="${i}" d="M${cx},${cy - 7}L${cx + 7},${cy}L${cx},${cy + 7}L${cx - 7},${cy}Z"/>`;
      o += `<text class="lab" x="${cx + 10}" y="${y + 17}">${esc(fmtD(r.sDn, true))}</text>`;
    } else {
      const w = Math.max(3, x2 - x1);
      o += `<g class="bar" data-i="${i}"><rect class="${r.crit ? 'bc' : 'b'}" x="${x1}" y="${y + 6}" width="${w}" height="13" rx="3"/>`;
      if (t.pct > 0) o += `<rect class="bp" x="${x1}" y="${y + 10}" width="${w * clamp(t.pct, 0, 100) / 100}" height="5" rx="1"/>`;
      if (!opts.print) o += `<rect class="handle" data-h="${i}" x="${x1 + w - 5}" y="${y + 6}" width="7" height="13" fill="transparent"/>`;
      o += `</g><text class="lab" x="${x1 + w + 6}" y="${y + 17}">${opts.print ? esc(t.name.slice(0, 40)) + ' · ' : ''}${t.pct || 0}%</text>`;
    }
  });
  const td = dn(todayIso()); if (td >= G.s && td <= G.e) o += `<line class="today" x1="${G.x(td) + G.dw / 2}" x2="${G.x(td) + G.dw / 2}" y1="0" y2="${H}"/>`;
  const sd = dn(P.status); if (sd !== td && sd >= G.s && sd <= G.e) o += `<line class="stl" x1="${G.x(sd + 1)}" x2="${G.x(sd + 1)}" y1="0" y2="${H}"/>`;
  return o;
}
function renderGantt() {
  computeVisible();
  renderGrid();
  const G = TL = timelineGeom();
  const hd = $('#tlHead'), bd = $('#tlBody');
  hd.setAttribute('width', G.W); hd.setAttribute('height', 44); hd.innerHTML = SVG_STYLE + headerSVG(G);
  const H = Math.max(VIS.length * RH, 10);
  bd.setAttribute('width', G.W); bd.setAttribute('height', H); bd.innerHTML = SVG_STYLE + bodySVG(G, VIS);
  const k = kpi();
  const mini = `${T('projStart')} <b>${fmtD(k.start)}</b> · ${T('projEnd')} <b>${fmtD(k.finish)}</b> (${k.dur} ${T('days')}) · ${T('kPlan')} <b>${pctf(k.plan)}</b> · ${T('kActual')} <b>${pctf(k.act)}</b>`;
  $('#kpiMini').innerHTML = mini; $('#kpiMini2').innerHTML = mini;
  if (S.cycle) toast(T('cycle'), 4000);
}

/* ============================ charts (SVG strings) ============================ */
function sCurveSVG(width = 1100, height = 420, forPrint = false) {
  const ml = 52, mr = 52, mt = 16, mb = 40, hMain = (height - mt - mb) * 0.66, hMp = (height - mt - mb) * 0.28, gap = (height - mt - mb) * 0.06;
  const s = S.startDn - 1, e = Math.max(S.finDn, dn(P.status)) + 1, W = width - ml - mr;
  const X = d => ml + (d - s) / (e - s) * W, Y = v => mt + hMain - v / 100 * hMain;
  const c = forPrint ? { text: '#333', muted: '#666', line: '#ddd' } : { text: 'var(--text)', muted: 'var(--muted)', line: 'var(--line)' };
  let o = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="font-family:Sarabun,sans-serif;max-width:100%;height:auto">`;
  for (let v = 0; v <= 100; v += 20) o += `<line x1="${ml}" x2="${ml + W}" y1="${Y(v)}" y2="${Y(v)}" stroke="${c.line}"/><text x="${ml - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="${c.muted}">${v}%</text>`;
  // month ticks
  const MN = UI.lang === 'th' ? TH_MONTHS : EN_MONTHS;
  let lastX = -99;
  for (let d = s; d <= e; d++) { const dt = new Date(d * DAY); if ((dt.getUTCDate() === 1 || (d === s + 1 && dt.getUTCDate() < 20)) && X(d) - lastX > 45) { const x = lastX = X(d); o += `<line x1="${x}" x2="${x}" y1="${mt}" y2="${mt + hMain + gap + hMp}" stroke="${c.line}" stroke-dasharray="2 3"/><text x="${x + 3}" y="${height - 22}" font-size="11" fill="${c.muted}">${MN[dt.getUTCMonth()]} ${String(yr(dt.getUTCFullYear())).slice(-2)}</text>`; } }
  const step = Math.max(1, Math.round((e - s) / 160));
  const line = (fn, color, dash, upto) => { let p = ''; for (let d = s; d <= (upto ?? e); d += step) { const v = fn(d); if (v == null) continue; p += (p ? 'L' : 'M') + X(d).toFixed(1) + ',' + Y(v).toFixed(1); } if (upto != null) { const v = fn(upto); if (v != null) p += 'L' + X(upto).toFixed(1) + ',' + Y(v).toFixed(1); } return `<path d="${p}" fill="none" stroke="${color}" stroke-width="2.4" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`; };
  if (hasBaseline()) o += line(d => planPctAt(d, true), '#8a96a3', '6 4');
  o += line(d => planPctAt(d), '#2e75b6');
  const as = actualSeries(); o += `<path d="${as.map((p, k) => (k ? 'L' : 'M') + X(p.d).toFixed(1) + ',' + Y(p.v).toFixed(1)).join('')}" fill="none" stroke="#e8710a" stroke-width="2.6"/>`;
  as.slice(1).forEach(p => o += `<circle cx="${X(p.d)}" cy="${Y(p.v)}" r="2.6" fill="#e8710a"/>`);
  const sd = dn(P.status); o += `<line x1="${X(sd)}" x2="${X(sd)}" y1="${mt}" y2="${mt + hMain + gap + hMp}" stroke="#2e9e5b" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  const k = kpi(); o += `<text x="${X(sd) + 4}" y="${mt + 12}" font-size="11" fill="#2e9e5b">${fmtD(sd, true)} · ${T('planned')} ${k.plan.toFixed(1)}% / ${T('actual')} ${k.act.toFixed(1)}%</text>`;
  // manpower bars
  const y0 = mt + hMain + gap, mpMax = Math.max(1, S.mpPeak);
  o += `<line x1="${ml}" x2="${ml + W}" y1="${y0 + hMp}" y2="${y0 + hMp}" stroke="${c.line}"/><text x="${ml - 6}" y="${y0 + 10}" text-anchor="end" font-size="11" fill="${c.muted}">${mpMax}</text><text x="${ml + 4}" y="${y0 + 10}" font-size="11" fill="${c.muted}">${T('manpower')}</text>`;
  const bw = Math.max(1, W / (e - s) * .8);
  for (let d = S.startDn; d <= S.finDn; d++) { if (!S.cal.isWork(d)) continue; const v = S.mp[S.cal.idxOf(d)] || 0; if (!v) continue; const h = v / mpMax * hMp; o += `<rect x="${X(d)}" y="${y0 + hMp - h}" width="${bw}" height="${h}" fill="#7fb3dd"/>`; }
  o += `</svg>`;
  return o;
}
const legendHTML = () => `<div class="chart-legend"><span><i style="background:#8a96a3"></i>${T('baseline')}</span><span><i style="background:#2e75b6"></i>${T('planned')}</span><span><i style="background:#e8710a"></i>${T('actual')}</span><span><i style="background:#7fb3dd;height:8px"></i>${T('manpower')}</span><span><i style="background:#2e9e5b"></i>${T('sStatus')}</span></div>`;

/* ============================ Master / Finance / Settings ============================ */
function kpiCards(k) {
  const v = k.varP, vt = Math.abs(v) < 0.5 ? T('ontrack') : v > 0 ? T('ahead') : T('behind');
  return [
    [T('kFinish'), fmtD(k.finish), `${k.dur} ${T('days')}`],
    [T('kPlan'), pctf(k.plan), fmtD(dn(P.status))],
    [T('kActual'), pctf(k.act), ''],
    [T('kVar'), `<span class="${v < -0.5 ? 'neg' : ''}">${v >= 0 ? '+' : ''}${v.toFixed(2)}%</span>`, vt],
    [T('kSpi'), k.spi.toFixed(2), ''],
    [T('kCost'), money(k.cost, 0), T('baht')],
    [T('kCrit'), k.crit, T('tasks')],
    [T('kMp'), k.mp, T('people')],
  ].map(([a, b, c]) => `<div class="kpi"><div class="k">${a}</div><div class="v">${b}</div><div class="s">${c}</div></div>`).join('');
}
function masterTableHTML(kind) {
  const rows = masterRows(kind); const hb = hasBaseline();
  let h = `<table class="dt"><tr><th>#</th><th>${T('pEnd')}</th><th>${T('pBase')}</th><th>${T('pPlan')}</th><th>${T('pAct')}</th><th>${T('pPlanP')}</th><th>${T('pCash')}</th><th>${T('pCashC')}</th><th>${T('pMp')}</th></tr>`;
  rows.forEach((r, k) => {
    h += `<tr><td class="n">${k + 1}</td><td>${fmtD(r.end)}</td><td class="n">${hb ? pctf(r.base) : '-'}</td><td class="n">${pctf(r.plan)}</td><td class="n">${r.act == null ? '' : pctf(r.act)}</td><td class="n">${pctf(r.planP)}</td><td class="n">${money(r.cash)}</td><td class="n">${money(r.cum)}</td><td class="n">${r.mpAvg.toFixed(1)} / ${r.mpPeak}</td></tr>`;
  });
  return h + '</table>';
}
function renderMaster() {
  if (UI.tab !== 'master') return;
  $('#kpis').innerHTML = kpiCards(kpi());
  const w = Math.max(700, $('#chartS').clientWidth || 1100);
  $('#chartS').innerHTML = sCurveSVG(w, 430) + legendHTML();
  $('#masterTable').innerHTML = masterTableHTML(UI.period);
}
function field(label, key, obj, type = 'text', extra = '') {
  const v = obj[key] ?? '';
  if (type === 'check') return `<label>${label}</label><div><input type="checkbox" data-o="${obj === P ? 'P' : obj === P.fin ? 'fin' : obj === P.cal ? 'cal' : obj === P.gd ? 'gd' : 'tg'}" data-k="${key}" ${v ? 'checked' : ''}></div>`;
  return `<label>${label}</label><input type="${type}" data-o="${obj === P ? 'P' : obj === P.fin ? 'fin' : obj === P.cal ? 'cal' : obj === P.gd ? 'gd' : 'tg'}" data-k="${key}" value="${esc(v)}" ${extra}>`;
}
function renderFinance() {
  if (UI.tab !== 'finance') return;
  const f = P.fin;
  $('#finForm').innerHTML =
    field(T('fClient'), 'client', f) + field(T('fContractor'), 'contractor', f) + field(T('fContractNo'), 'contractNo', f) +
    field(`${T('fContract')} <small>(${T('fContractHint')})</small>`, 'contract', f, 'text', `placeholder="${money(S.totCost)}"`) +
    field(T('fAdv'), 'adv', f, 'number', 'step="0.5"') + field(T('fRet'), 'ret', f, 'number', 'step="0.5"') + field(T('fRetCap'), 'retCap', f, 'number', 'step="0.5"') +
    field(T('fVat'), 'vat', f, 'number', 'step="0.5"') + field(T('fWht'), 'wht', f, 'number', 'step="0.5"') +
    `<label>${T('fVatBase')}</label><select data-o="fin" data-k="vatBase"><option value="0" ${f.vatBase != 1 ? 'selected' : ''}>${T('fVatBase0')}</option><option value="1" ${f.vatBase == 1 ? 'selected' : ''}>${T('fVatBase1')}</option></select>` +
    field(T('fCostRatio'), 'costRatio', f, 'number', 'step="1"') +
    `<label><b>${T('revised')}</b></label><div><b>${money(contractTotal())}</b> ${T('baht')}</div>`;
  // VO
  let v = `<table class="dt"><tr><th>${T('vNo')}</th><th>${T('vDesc')}</th><th>${T('vAmt')}</th><th>${T('vAppr')}</th><th></th></tr>`;
  (P.vo || []).forEach((r, k) => v += `<tr><td><input data-vo="${k}" data-k="no" value="${esc(r.no)}" style="width:50px"></td><td><input data-vo="${k}" data-k="desc" value="${esc(r.desc)}" style="min-width:260px"></td><td class="n"><input data-vo="${k}" data-k="amount" value="${money(r.amount)}"></td><td style="text-align:center"><input type="checkbox" data-vo="${k}" data-k="appr" ${r.appr ? 'checked' : ''}></td><td><button class="btn sm danger" data-delvo="${k}">✕</button></td></tr>`);
  v += `<tr class="tot"><td colspan="2">${T('vTot')}</td><td class="n">${money(voTotal())}</td><td colspan="2"></td></tr></table>`;
  $('#voTable').innerHTML = v;
  // IPC
  const ip = ipcCalc(); const tot = k => ip.reduce((a, r) => a + r[k], 0);
  let h = `<table class="dt"><tr><th>${T('iNo')}</th><th>${T('iDate')}</th><th>${T('iPct')}</th><th>${T('iGrossC')}</th><th>${T('iGross')}</th><th>${T('iAdv')}</th><th>${T('iRet')}</th><th>${T('iNet')}</th><th>${T('iVat')}</th><th>${T('iWht')}</th><th>${T('iPay')}</th><th></th></tr>`;
  ip.forEach((r, k) => h += `<tr><td><input data-ipc="${k}" data-k="no" value="${esc(r.no)}" style="width:40px"></td><td><input data-ipc="${k}" data-k="date" value="${fmtD(dn(r.date))}" style="width:96px"></td>
<td class="n"><input data-ipc="${k}" data-k="pct" value="${r.pct}" style="width:64px"> <button class="btn sm" data-pull="${k}" title="${T('iPull')}">⟲</button></td>
<td class="n">${money(r.gc)}</td><td class="n">${money(r.g)}</td><td class="n">${money(-r.adv)}</td><td class="n">${money(-r.ret)}</td><td class="n">${money(r.net)}</td><td class="n">${money(r.vat)}</td><td class="n">${money(-r.wht)}</td><td class="n"><b>${money(r.pay)}</b></td>
<td><button class="btn sm" data-pipc="${k}">${T('iPrint')}</button> <button class="btn sm danger" data-delipc="${k}">✕</button></td></tr>`);
  h += `<tr class="tot"><td colspan="4">${T('total')}</td><td class="n">${money(tot('g'))}</td><td class="n">${money(-tot('adv'))}</td><td class="n">${money(-tot('ret'))}</td><td class="n">${money(tot('net'))}</td><td class="n">${money(tot('vat'))}</td><td class="n">${money(-tot('wht'))}</td><td class="n">${money(tot('pay'))}</td><td></td></tr></table>`;
  $('#ipcTable').innerHTML = h;
  $('#fcTable').innerHTML = forecastHTML();
}
function forecastHTML() {
  const fr = forecastRows(); const MN = UI.lang === 'th' ? TH_MONTHS : EN_MONTHS; const tot = k => fr.reduce((a, r) => a + r[k], 0);
  let h = `<table class="dt"><tr><th>${T('fcMonth')}</th><th>${T('fcPlanC')}</th><th>${T('fcBill')}</th><th>${T('iAdv')}</th><th>${T('iRet')}</th><th>${T('iVat')}</th><th>${T('iWht')}</th><th>${T('fcRecv')}</th><th>${T('fcCost')}</th><th>${T('fcNet')}</th><th>${T('fcCum')}</th></tr>`;
  fr.forEach(r => { const d = new Date(r.end * DAY); h += `<tr><td>${MN[d.getUTCMonth()]} ${yr(d.getUTCFullYear())}</td><td class="n">${pctf(r.plan)}</td><td class="n">${money(r.g)}</td><td class="n">${money(-r.adv)}</td><td class="n">${money(-r.ret)}</td><td class="n">${money(r.vat)}</td><td class="n">${money(-r.wht)}</td><td class="n">${money(r.recv)}</td><td class="n">${money(-r.cost)}</td><td class="n ${r.net < 0 ? 'neg' : ''}">${money(r.net)}</td><td class="n ${r.cum < 0 ? 'neg' : ''}">${money(r.cum)}</td></tr>`; });
  h += `<tr class="tot"><td colspan="2">${T('total')}</td><td class="n">${money(tot('g'))}</td><td class="n">${money(-tot('adv'))}</td><td class="n">${money(-tot('ret'))}</td><td class="n">${money(tot('vat'))}</td><td class="n">${money(-tot('wht'))}</td><td class="n">${money(tot('recv'))}</td><td class="n">${money(-tot('cost'))}</td><td class="n">${money(tot('net'))}</td><td></td></tr></table>`;
  return h;
}
function renderSettings() {
  if (UI.tab !== 'settings') return;
  $('#setForm').innerHTML = field(T('sStart'), 'start', P, 'text', 'data-date="1"') + field(T('sStatus'), 'status', P, 'text', 'data-date="1"') +
    field(T('sOwner'), 'owner', P) + field(T('sLoc'), 'location', P) + field(T('sPm'), 'pm', P);
  $('#setForm').querySelectorAll('[data-date]').forEach(el => el.value = fmtD(dn(P[el.dataset.k])));
  $('#calForm').innerHTML = field(T('sSat'), 'sat', P.cal, 'check') + field(T('sSun'), 'sun', P.cal, 'check') +
    `<label>${T('sHol')}</label><textarea id="holidays" rows="5">${esc((P.cal.holidays || []).map(h => fmtD(dn(h))).join(', '))}</textarea>
     <span></span><div><button class="btn" data-act="thHol">${T('sThHol')}</button></div>`;
  $('#tgForm').innerHTML = field(T('tgToken'), 'token', P.tg, 'password', 'autocomplete="off"') + field(T('tgChat'), 'chat', P.tg) + field(T('tgFiles'), 'files', P.tg, 'check') +
    `<span></span><div><button class="btn" data-act="tgTest">${T('tgTest')}</button></div>`;
  const gc = gdConf();
  $('#gdForm').innerHTML = `<label>${T('gdClient')}</label><input type="text" id="gdClient" value="${esc(gc.client)}" placeholder="xxxx.apps.googleusercontent.com">
    <label>${T('gdKey')}</label><input type="text" id="gdKey" value="${esc(gc.key)}" placeholder="AIza...">` + field(T('gdFolder'), 'folder', P.gd) +
    `<label>${T('gdLink')}</label><div>${P.gd.link ? `<a href="${esc(P.gd.link)}" target="_blank" rel="noopener">${T('gdOpenLink')}</a>` : T('gdNone')}</div>
    <span></span><div><button class="btn" data-act="gdTest">${T('gdTest')}</button></div>`;
  $('#about').innerHTML = esc(T('aboutText')).replace(/\n/g, '<br>') + `<br><br><button class="btn" id="btnInstall" ${deferredInstall ? '' : 'disabled'}>${T('installApp')}</button>`;
}
function applyI18n() {
  document.documentElement.lang = UI.lang;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = T(el.dataset.i18n));
  ['zoom', 'period'].forEach(id => $('#' + id).querySelectorAll('option').forEach(o => o.textContent = T(o.value)));
  $('#btnLang').textContent = UI.lang === 'th' ? 'TH' : 'EN';
  $('#btnEra').textContent = UI.era === 'be' ? (UI.lang === 'th' ? 'พ.ศ.' : 'BE') : (UI.lang === 'th' ? 'ค.ศ.' : 'AD');
  document.body.classList.toggle('dark', UI.dark);
  $('#zoom').value = UI.zoom; $('#period').value = UI.period; $('#critOnly').checked = UI.critOnly;
  $('#stEngine').textContent = '⚙ ' + T(WASM ? 'engWasm' : 'engJs');
  updateOnline();
}
function renderAll() {
  $('#projName').value = P.name;
  renderGantt(); renderMaster(); renderFinance(); renderSettings();
}
const saveUI = () => localStorage.setItem(STORE_UI, JSON.stringify(UI));

/* ============================ task editing ============================ */
function nextId() { return P.tasks.reduce((m, t) => Math.max(m, t.id), 0) + 1; }
function insertTask(ms) {
  commit(() => {
    const at = Math.min(sel + 1, P.tasks.length); const ref = P.tasks[sel];
    let level = ref ? ref.level : 0; if (ref && S.rows[sel]?.summary) level = ref.level + 1;
    const pos = ref && S.rows[sel]?.summary && P.tasks[sel].collapsed ? S.subEnd(sel) + 1 : at;
    const t = { id: nextId(), name: ms ? T('newMs') : T('newTask'), level, dur: ms ? 0 : 5, preds: ref && !S.rows[sel]?.summary ? String(ref.id) : '', cost: 0, mp: ms ? 0 : 1, pct: 0, cstart: '' };
    P.tasks.splice(pos, 0, t); sel = pos;
  });
  focusCell(sel, 'name', true);
}
function deleteTask() {
  if (!P.tasks.length) return;
  commit(() => {
    const end = S.subEnd(sel); const removed = P.tasks.splice(sel, end - sel + 1).map(t => t.id);
    const rm = new Set(removed);
    P.tasks.forEach(t => { const { list } = parsePreds(t.preds); if (list.some(l => rm.has(l.id))) t.preds = list.filter(l => !rm.has(l.id)).map(predStr).join(', '); });
    if (!P.tasks.length) P.tasks.push({ id: nextId(), name: T('newTask'), level: 0, dur: 5, preds: '', cost: 0, mp: 1, pct: 0, cstart: '' });
    sel = Math.min(sel, P.tasks.length - 1);
  });
}
const predStr = l => `${l.id}${l.type ? Object.keys(TYPES)[l.type] : ''}${l.lag ? (l.lag > 0 ? '+' : '') + l.lag : ''}`;
function indent(d) {
  const i = sel, t = P.tasks[i]; if (!t) return;
  if (d > 0 && (i === 0 || P.tasks[i - 1].level < t.level)) return;
  if (d < 0 && t.level === 0) return;
  commit(() => { const end = S.subEnd(i); for (let j = i; j <= end; j++) P.tasks[j].level += d; });
}
function move(d) {
  const i = sel, t = P.tasks[i]; if (!t) return; const end = S.subEnd(i);
  if (d < 0) { let j = i - 1; while (j >= 0 && P.tasks[j].level > t.level) j--; if (j < 0 || P.tasks[j].level !== t.level) return;
    commit(() => { const blk = P.tasks.splice(i, end - i + 1); P.tasks.splice(j, 0, ...blk); sel = j; }); }
  else { const j = end + 1; if (j >= P.tasks.length || P.tasks[j].level !== t.level) return; const e2 = S.subEnd(j);
    commit(() => { const blk = P.tasks.splice(j, e2 - j + 1); P.tasks.splice(i, 0, ...blk); sel = i + (e2 - j + 1); }); }
}
function editCell(i, f, val) {
  const t = P.tasks[i], r = S.rows[i];
  commit(() => {
    switch (f) {
      case 'name': t.name = val; break;
      case 'dur': t.dur = Math.max(0, Math.round(num(val))); break;
      case 'start': { const d = parseD(val); t.cstart = d == null ? '' : isoOf(d); break; }
      case 'finish': { const d = parseD(val); if (d != null) t.dur = Math.max(0, S.cal.countThrough(d) - r.es); break; }
      case 'preds': { const { bad } = parsePreds(val); if (bad) toast(T('badPred')); t.preds = val.trim(); break; }
      case 'pct': t.pct = clamp(Math.round(num(val)), 0, 100); break;
      case 'cost': t.cost = num(val); break;
      case 'mp': t.mp = Math.max(0, num(val)); break;
    }
  });
}
function focusCell(i, f, selectAll) {
  const inp = document.querySelector(`#gridBody tr[data-i="${i}"] input[data-f="${f}"]`);
  if (inp) { inp.focus({ preventScroll: false }); if (selectAll) inp.select(); }
}
function selectRow(i) {
  if (i === sel) return; sel = i;
  document.querySelectorAll('#gridBody tr.sel').forEach(tr => tr.classList.remove('sel'));
  document.querySelector(`#gridBody tr[data-i="${i}"]`)?.classList.add('sel');
  const k = VIS.indexOf(i); const rs = document.querySelector('#tlBody .rowsel');
  if (rs && k >= 0) rs.setAttribute('y', k * RH);
  else if (k >= 0) $('#tlBody').insertAdjacentHTML('afterbegin', `<rect class="rowsel" x="0" y="${k * RH}" width="${TL.W}" height="${RH}"/>`);
}

/* ============================ drag on bars ============================ */
let drag = null;
function onBarDown(e) {
  const h = e.target.closest('[data-h]'), b = e.target.closest('.bar'); if (!h && !b) return;
  const i = +(h ? h.dataset.h : b.dataset.i); selectRow(i);
  const g = b || h.closest('.bar');
  drag = { i, mode: h ? 'resize' : 'move', x0: e.clientX, g, moved: false };
  e.preventDefault();
}
function onMove(e) {
  if (!drag) return; const dx = e.clientX - drag.x0; if (Math.abs(dx) > 2) drag.moved = true;
  const days = Math.round(dx / TL.dw);
  if (drag.mode === 'move') drag.g.setAttribute('transform', `translate(${days * TL.dw},0)`);
  else { const r = drag.g.querySelector('rect'); if (!drag.w0) drag.w0 = +r.getAttribute('width'); r.setAttribute('width', Math.max(3, drag.w0 + days * TL.dw)); }
  drag.days = days;
}
function onUp() {
  if (!drag) return; const d = drag; drag = null;
  if (!d.moved || !d.days) { renderGantt(); return; }
  const r = S.rows[d.i], t = P.tasks[d.i];
  if (d.mode === 'move') { commit(() => t.cstart = isoOf(r.sDn + d.days)); }
  else { const fin = r.fDn + d.days; commit(() => t.dur = Math.max(1, S.cal.countThrough(fin) - r.es)); }
}

/* ============================ import ============================ */
async function importFile(file) {
  const name = file.name.toLowerCase();
  try {
    if (name.endsWith('.mpp')) { await modal(`<h3>MS Project .mpp</h3><p style="white-space:pre-line">${esc(T('mppMsg'))}</p>`); return; }
    if (name.endsWith('.json') || name.endsWith('.gcpm')) { const p = normalize(JSON.parse(await file.text())); snapshotUndo(); P = p; sel = 0; compute(); renderAll(); autosave(); toast(`${T('imported')}: ${P.tasks.length} ${T('tasks')}`); return; }
    if (name.endsWith('.xml')) { importMSPDI(await file.text()); return; }
    if (/\.(xlsx|xls|csv)$/.test(name)) { await importBOQ(file); return; }
    throw new Error('Unsupported file type');
  } catch (err) { console.error(err); modal(`<h3>${T('importFail')}</h3><p>${esc(err.message)}</p>`); }
}
function importMSPDI(xml) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('XML parse error');
  const g = (el, tag) => { const c = Array.from(el.children).find(x => x.localName === tag); return c ? c.textContent : ''; };
  const proj = doc.documentElement; const mpd = +g(proj, 'MinutesPerDay') || 480;
  const tasksEl = Array.from(doc.getElementsByTagNameNS('*', 'Task')).filter(t => t.parentElement.localName === 'Tasks');
  const list = [];
  const uidToId = new Map();
  tasksEl.forEach(t => {
    const uid = g(t, 'UID'), lvl = +g(t, 'OutlineLevel'); if (uid === '0' || lvl === 0 || g(t, 'IsNull') === '1') return;
    const durM = (g(t, 'Duration') || 'PT0H0M0S').match(/PT(\d+(?:\.\d+)?)H(\d+)M/);
    const hours = durM ? +durM[1] + +durM[2] / 60 : 0;
    const links = Array.from(t.children).filter(c => c.localName === 'PredecessorLink').map(l => ({ uid: g(l, 'PredecessorUID'), type: +(g(l, 'Type') || 1), lag: Math.round((+g(l, 'LinkLag') || 0) / (mpd * 10)) }));
    list.push({ uid, level: Math.max(0, lvl - 1), name: g(t, 'Name'), dur: Math.round(hours * 60 / mpd), start: g(t, 'Start').slice(0, 10), finish: g(t, 'Finish').slice(0, 10),
      cons: ['2', '4'].includes(g(t, 'ConstraintType')) ? g(t, 'ConstraintDate').slice(0, 10) : '',
      pct: +g(t, 'PercentComplete') || 0, cost: +g(t, 'Cost') / (g(t, 'Cost').includes('.') ? 1 : 100) || 0, links, ms: g(t, 'Milestone') === '1',
      bs: '', bf: '' });
    const bl = Array.from(t.children).find(c => c.localName === 'Baseline' && g(c, 'Number') === '0');
    if (bl) { list[list.length - 1].bs = g(bl, 'Start').slice(0, 10); list[list.length - 1].bf = g(bl, 'Finish').slice(0, 10); }
  });
  if (!list.length) throw new Error('No tasks found in XML');
  list.forEach((x, k) => uidToId.set(x.uid, k + 1));
  const msType = { 0: 'FF', 1: 'FS', 2: 'SF', 3: 'SS' };
  const tasks = list.map((x, k) => ({
    id: k + 1, name: x.name, level: x.level, dur: x.ms ? 0 : x.dur, pct: Math.round(x.pct), cost: x.cost, mp: 0,
    preds: x.links.filter(l => uidToId.has(l.uid)).map(l => `${uidToId.get(l.uid)}${msType[l.type] === 'FS' ? '' : msType[l.type]}${l.lag ? (l.lag > 0 ? '+' : '') + l.lag : ''}`).join(', '),
    cstart: x.cons || (x.links.length ? '' : x.start), bs: x.bs, bf: x.bf,
  }));
  const p = blankProject(); p.name = g(proj, 'Title') || g(proj, 'Name').replace(/\.xml$/i, '') || p.name;
  p.start = (g(proj, 'StartDate') || list[0].start || todayIso()).slice(0, 10); p.status = (g(proj, 'StatusDate') || '').slice(0, 10) || todayIso();
  p.tasks = tasks; p.cal.sat = (+g(proj, 'MinutesPerWeek') || 2400) >= 2880;
  // summary tasks from XML should not carry their own cstart
  snapshotUndo(); P = p; sel = 0; compute();
  P.tasks.forEach((t, i) => { if (S.rows[i].summary) t.cstart = ''; });
  compute(); renderAll(); autosave(); toast(`${T('imported')} MS Project: ${tasks.length} ${T('tasks')}`, 3500);
}
async function decodeText(buf) {
  let s = new TextDecoder('utf-8').decode(buf); if (s.includes('�')) { try { s = new TextDecoder('windows-874').decode(buf); } catch (e) { } } return s;
}
async function importBOQ(file) {
  if (!window.XLSX) throw new Error('SheetJS not loaded');
  const buf = await file.arrayBuffer();
  const wb = file.name.toLowerCase().endsWith('.csv') ? XLSX.read(await decodeText(buf), { type: 'string' }) : XLSX.read(buf, { type: 'array', cellDates: true });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '' });
  const K = {
    item: /^(ลำดับ|ลำดับที่|item|no\.?|ที่|wbs|รหัส)$/i, desc: /(รายการ|รายละเอียด|description|task|ชื่องาน|งาน)/i, qty: /(จำนวน$|^qty|quantity|ปริมาณ)/i, unit: /^(หน่วย|unit)$/i,
    rate: /(ราคาต่อหน่วย|unit ?price|rate|ราคา\/หน่วย)/i, amount: /(จำนวนเงิน|รวมเป็นเงิน|amount|total|มูลค่า|ราคารวม|รวมเงิน)/i, dur: /(ระยะเวลา|duration|วัน|days)/i,
    start: /(วันเริ่ม|start)/i, pred: /(งานก่อนหน้า|predecessor|pred)/i, mp: /(แรงงาน|manpower|คน|crew)/i,
  };
  let hr = -1, col = {};
  for (let r = 0; r < Math.min(25, aoa.length); r++) {
    const c = {}; aoa[r].forEach((v, j) => { const s = String(v).trim(); if (!s) return; for (const k in K) if (c[k] == null && K[k].test(s)) { c[k] = j; break; } });
    if (c.desc != null && (c.amount != null || c.qty != null || c.dur != null)) { hr = r; col = c; break; }
  }
  if (hr < 0) { col = { item: 0, desc: 1, qty: 2, unit: 3, rate: 4, amount: 5 }; hr = 0; }
  const rows = [];
  for (let r = hr + 1; r < aoa.length; r++) {
    const a = aoa[r]; const desc = String(a[col.desc] ?? '').trim(); if (!desc) continue;
    if (/^(รวม|total|ยอดรวม|grand total|ภาษี|vat|รวมทั้งสิ้น)/i.test(desc)) continue;
    const item = col.item != null ? String(a[col.item] ?? '').trim() : '';
    let amount = col.amount != null ? num(a[col.amount]) : 0;
    if (!amount && col.qty != null && col.rate != null) amount = num(a[col.qty]) * num(a[col.rate]);
    rows.push({ item, desc, amount, dur: col.dur != null ? num(a[col.dur]) : 0, start: col.start != null ? a[col.start] : '', pred: col.pred != null ? String(a[col.pred] ?? '') : '', mp: col.mp != null ? num(a[col.mp]) : 0 });
  }
  if (!rows.length) throw new Error('No BOQ rows found');
  // levels: from item numbering (1, 1.1, 1.1.1) or section rows without amounts
  const hasDots = rows.some(r => /^\d+(\.\d+)+$/.test(r.item));
  rows.forEach((r, k) => {
    if (hasDots && /^\d+(\.\d+)*$/.test(r.item)) r.level = r.item.split('.').length - 1;
    else if (!hasDots) { const next = rows[k + 1]; r.level = (!r.amount && next && next.amount) ? 0 : 1; }
    else r.level = 1;
  });
  if (!rows.some(r => r.level === 0)) rows.forEach(r => r.level = 0);
  // normalise levels (no jumps)
  let prev = -1; rows.forEach(r => { r.level = Math.min(r.level, prev + 1); prev = r.level; });
  const total = rows.reduce((a, r) => a + r.amount, 0) || 1;
  const tasks = rows.map((r, k) => ({ id: k + 1, name: r.desc, level: r.level, dur: r.dur || 0, preds: r.pred, cost: r.amount, mp: r.mp, pct: 0, cstart: '' }));
  // default durations + sequential logic when BOQ has none
  const isSum = k => k + 1 < tasks.length && tasks[k + 1].level > tasks[k].level;
  const anyPred = tasks.some(t => t.preds);
  let prevLeaf = null, prevSecFirst = null, secFirst = null;
  tasks.forEach((t, k) => {
    if (isSum(k)) { t.cost = 0; if (t.level === 0) { prevSecFirst = secFirst; secFirst = null; prevLeaf = null; } return; }
    if (!t.dur) t.dur = clamp(Math.round(t.cost / total * 160), 2, 30);
    if (!anyPred) {
      if (prevLeaf) t.preds = String(prevLeaf.id);
      else if (prevSecFirst) t.preds = `${prevSecFirst.id}SS+5`;
    }
    if (!secFirst) secFirst = t; prevLeaf = t;
  });
  const p = blankProject(); p.name = file.name.replace(/\.(xlsx|xls|csv)$/i, ''); p.tasks = tasks;
  snapshotUndo(); P = p; sel = 0; compute(); renderAll(); autosave();
  toast(`${T('imported')} BOQ: ${tasks.length} ${T('tasks')} · ${money(S.totCost, 0)} ${T('baht')}`, 4000);
}

/* ============================ export ============================ */
function exportXLSX(returnBlob) {
  const wb = XLSX.utils.book_new(); const wbs = wbsList();
  const tk = [[T('cId'), T('cWbs'), T('cName'), T('cDur'), T('cStart'), T('cFinish'), T('cPred'), T('cPct'), T('cCost'), T('cMp'), 'ES', 'EF', 'LS', 'LF', T('cTf'), T('critical'), 'Baseline ' + T('cStart'), 'Baseline ' + T('cFinish')]];
  P.tasks.forEach((t, i) => { const r = S.rows[i]; tk.push([t.id, wbs[i], '  '.repeat(t.level) + t.name, r.dur, fmtD(r.sDn), fmtD(r.fDn), t.preds, r.summary ? +r.pct.toFixed(1) : +t.pct, r.cost, r.summary ? '' : t.mp, r.es, r.ef, r.ls, r.lf, r.summary ? '' : r.tf, r.crit && !r.summary ? 'Y' : '', t.bs ? fmtD(dn(t.bs)) : '', t.bf ? fmtD(dn(t.bf)) : '']); });
  const s1 = XLSX.utils.aoa_to_sheet(tk); s1['!cols'] = [6, 8, 48, 7, 12, 12, 14, 7, 16, 6, 6, 6, 6, 6, 7, 7, 12, 12].map(w => ({ wch: w })); XLSX.utils.book_append_sheet(wb, s1, 'Schedule');
  const ms = [[T('pEnd'), T('pBase'), T('pPlan'), T('pAct'), T('pPlanP'), T('pCash'), T('pCashC'), 'Avg crew', 'Peak crew']];
  masterRows(UI.period).forEach(r => ms.push([fmtD(r.end), r.base == null ? '' : +r.base.toFixed(2), +r.plan.toFixed(2), r.act == null ? '' : +r.act.toFixed(2), +r.planP.toFixed(2), +r.cash.toFixed(2), +r.cum.toFixed(2), +r.mpAvg.toFixed(1), r.mpPeak]));
  const s2 = XLSX.utils.aoa_to_sheet(ms); s2['!cols'] = Array(9).fill({ wch: 16 }); XLSX.utils.book_append_sheet(wb, s2, 'Master Schedule');
  const fc = [[T('fcMonth'), T('fcPlanC'), T('fcBill'), T('iAdv'), T('iRet'), T('iVat'), T('iWht'), T('fcRecv'), T('fcCost'), T('fcNet'), T('fcCum')]];
  forecastRows().forEach(r => fc.push([fmtD(r.end), +r.plan.toFixed(2), ...['g', 'adv', 'ret', 'vat', 'wht', 'recv', 'cost', 'net', 'cum'].map(k => +r[k].toFixed(2))]));
  const s3 = XLSX.utils.aoa_to_sheet(fc); s3['!cols'] = Array(11).fill({ wch: 15 }); XLSX.utils.book_append_sheet(wb, s3, 'Financial Forecast');
  const ip = [[T('iNo'), T('iDate'), T('iPct'), T('iGrossC'), T('iGross'), T('iAdv'), T('iRet'), T('iNet'), T('iVat'), T('iWht'), T('iPay')]];
  ipcCalc().forEach(r => ip.push([r.no, fmtD(dn(r.date)), +r.pct, ...['gc', 'g', 'adv', 'ret', 'net', 'vat', 'wht', 'pay'].map(k => +r[k].toFixed(2))]));
  ip.push([]); ip.push([T('revised'), '', '', +contractTotal().toFixed(2)]);
  (P.vo || []).forEach(v => ip.push(['VO ' + v.no, v.desc, v.appr ? '✓' : '', +num(v.amount).toFixed(2)]));
  const s4 = XLSX.utils.aoa_to_sheet(ip); s4['!cols'] = Array(11).fill({ wch: 15 }); XLSX.utils.book_append_sheet(wb, s4, 'IPC & VO');
  const out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([out], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  if (returnBlob) return blob;
  download(safeName(P.name) + '.xlsx', blob);
}
function exportMSPDI() {
  const x = s => esc(s);
  const tm = n => isoOf(n) + 'T08:00:00', te = n => isoOf(n) + 'T17:00:00';
  const rev = { 0: 1, 1: 3, 2: 0, 3: 2 };
  let t = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Project xmlns="http://schemas.microsoft.com/project">\n<Name>${x(P.name)}.xml</Name><Title>${x(P.name)}</Title><ScheduleFromStart>1</ScheduleFromStart><StartDate>${tm(S.startDn)}</StartDate><StatusDate>${tm(dn(P.status))}</StatusDate><MinutesPerDay>480</MinutesPerDay><MinutesPerWeek>${P.cal.sat ? 2880 : 2400}</MinutesPerWeek><DaysPerMonth>${P.cal.sat ? 26 : 22}</DaysPerMonth><CurrencySymbol>฿</CurrencySymbol><CurrencyCode>THB</CurrencyCode>\n<Tasks>\n`;
  const wbs = wbsList();
  P.tasks.forEach((k, i) => {
    const r = S.rows[i];
    t += `<Task><UID>${k.id}</UID><ID>${i + 1}</ID><Name>${x(k.name)}</Name><WBS>${wbs[i]}</WBS><OutlineLevel>${k.level + 1}</OutlineLevel><Summary>${r.summary ? 1 : 0}</Summary><Milestone>${!r.summary && r.dur === 0 ? 1 : 0}</Milestone>` +
      `<Start>${tm(r.sDn)}</Start><Finish>${te(r.fDn)}</Finish><Duration>PT${r.dur * 8}H0M0S</Duration><DurationFormat>7</DurationFormat><Manual>0</Manual>` +
      `<PercentComplete>${Math.round(r.summary ? r.pct : k.pct)}</PercentComplete>${r.summary ? '' : `<Cost>${Math.round(num(k.cost) * 100)}</Cost><FixedCost>${Math.round(num(k.cost) * 100)}</FixedCost>`}` +
      (k.cstart && !r.summary ? `<ConstraintType>4</ConstraintType><ConstraintDate>${tm(dn(k.cstart))}</ConstraintDate>` : '');
    if (!r.summary) parsePreds(k.preds).list.forEach(l => { t += `<PredecessorLink><PredecessorUID>${l.id}</PredecessorUID><Type>${rev[l.type]}</Type><LinkLag>${l.lag * 4800}</LinkLag><LagFormat>7</LagFormat></PredecessorLink>`; });
    if (k.bs && k.bf) t += `<Baseline><Number>0</Number><Start>${tm(dn(k.bs))}</Start><Finish>${te(dn(k.bf))}</Finish></Baseline>`;
    t += `</Task>\n`;
  });
  t += `</Tasks>\n</Project>`;
  download(safeName(P.name) + '.xml', t, 'application/xml');
}
function ganttSVGStatic(rows, G, width) {
  const H = rows.length * RH + 44;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${G.W} ${H}" width="${width || G.W}" style="max-width:100%;height:auto;font-family:Sarabun,sans-serif">${SVG_STYLE}<g>${headerSVG(G)}</g><g transform="translate(0,44)">${bodySVG(G, rows, { print: true })}</g></svg>`;
}
function ganttTableHTML(rows) {
  const wbs = wbsList();
  return `<table><tr><th>${T('cWbs')}</th><th>${T('cName')}</th><th>${T('cDur')}</th><th>${T('cStart')}</th><th>${T('cFinish')}</th><th>${T('cPct')}</th><th>${T('cTf')}</th></tr>` +
    rows.map(i => { const t = P.tasks[i], r = S.rows[i]; return `<tr style="${r.summary ? 'font-weight:700' : ''}${r.crit && !r.summary ? ';color:#c62828' : ''}"><td>${wbs[i]}</td><td style="padding-left:${4 + t.level * 12}px">${esc(t.name)}</td><td class="n">${r.dur}</td><td>${fmtD(r.sDn)}</td><td>${fmtD(r.fDn)}</td><td class="n">${(r.summary ? r.pct : +t.pct).toFixed(0)}%</td><td class="n">${r.summary ? '' : r.tf}</td></tr>`; }).join('') + '</table>';
}
function reportHeader() {
  return `<h1>${esc(T('report'))}: ${esc(P.name)}</h1><div>${esc(T('sOwner'))}: ${esc(P.owner || '-')} · ${esc(T('sLoc'))}: ${esc(P.location || '-')} · ${esc(T('statusAt'))} ${fmtD(dn(P.status))}</div>`;
}
function printReport() {
  const all = P.tasks.map((_, i) => i); const savedZoom = UI.zoom;
  const span = S.finDn - S.startDn; UI.zoom = span > 240 ? 'month' : 'week';
  const G = timelineGeom(); const per = 22; let pages = '';
  for (let k = 0; k < all.length; k += per) {
    const chunk = all.slice(k, k + per);
    pages += `<div class="pg">${reportHeader()}<h2>${T('gantt')} (${k + 1}-${Math.min(all.length, k + per)} / ${all.length})</h2>${ganttSVGStatic(chunk, G, 1060)}</div>`;
  }
  UI.zoom = savedZoom;
  const tblPages = []; for (let k = 0; k < all.length; k += 30) tblPages.push(`<div class="pg">${reportHeader()}<h2>${T('gantt')} – ${T('cName')}</h2>${ganttTableHTML(all.slice(k, k + 30))}</div>`);
  const html = `<div class="pg">${reportHeader()}<h2>${T('summary')}</h2><div class="kpis">${kpiCards(kpi())}</div><h2>${T('hSCurve')}</h2>${sCurveSVG(1060, 400, true)}${legendHTML()}</div>` +
    pages + tblPages.join('') + `<div class="pg">${reportHeader()}<h2>${T('hTable')}</h2>${masterTableHTML(UI.period).replace(/class="dt"/, '')}</div>` +
    `<div class="pg">${reportHeader()}<h2>${T('hIPC')}</h2>${(document.createElement('div').innerHTML = '', ipcPrintTable())}<h2>${T('hForecast')}</h2>${forecastHTML().replace(/class="dt"/, '')}</div>`;
  doPrint(html);
}
function ipcPrintTable() {
  const ip = ipcCalc();
  return `<table><tr><th>${T('iNo')}</th><th>${T('iDate')}</th><th>${T('iPct')}</th><th>${T('iGrossC')}</th><th>${T('iGross')}</th><th>${T('iAdv')}</th><th>${T('iRet')}</th><th>${T('iVat')}</th><th>${T('iWht')}</th><th>${T('iPay')}</th></tr>` +
    ip.map(r => `<tr><td>${esc(r.no)}</td><td>${fmtD(dn(r.date))}</td><td class="n">${pctf(+r.pct)}</td><td class="n">${money(r.gc)}</td><td class="n">${money(r.g)}</td><td class="n">${money(-r.adv)}</td><td class="n">${money(-r.ret)}</td><td class="n">${money(r.vat)}</td><td class="n">${money(-r.wht)}</td><td class="n">${money(r.pay)}</td></tr>`).join('') + '</table>';
}
function bahtText(n) {
  const d = ['', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'], u = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน'];
  const rd = s => { let o = ''; const L = s.length; for (let k = 0; k < L; k++) { const v = +s[k], p = L - k - 1; if (!v) continue; if (p === 1 && v === 1) o += 'สิบ'; else if (p === 1 && v === 2) o += 'ยี่สิบ'; else if (p === 0 && v === 1 && L > 1) o += 'เอ็ด'; else o += d[v] + u[p]; } return o; };
  const big = s => { if (s.length > 6) return big(s.slice(0, -6)) + 'ล้าน' + rd(s.slice(-6)); return rd(s); };
  n = Math.round(Math.abs(n) * 100) / 100; const [b, s] = n.toFixed(2).split('.');
  return (+b ? big(String(+b)) + 'บาท' : 'ศูนย์บาท') + (+s ? rd(String(+s)) + 'สตางค์' : 'ถ้วน');
}
function printIPC(k) {
  const r = ipcCalc()[k]; const f = P.fin; const CT = contractTotal(); const prev = k ? ipcCalc()[k - 1] : null;
  const L = (a, b, bold) => `<tr${bold ? ' style="font-weight:700"' : ''}><td>${a}</td><td class="n">${b}</td></tr>`;
  const html = `<div class="pg" style="max-width:780px;margin:auto"><h1 style="text-align:center">${T('ipcTitle')} ${T('iNo')} ${esc(r.no)}</h1>
<table><tr><td>${T('fClient')}</td><td>${esc(f.client || P.owner)}</td><td>${T('fContractNo')}</td><td>${esc(f.contractNo)}</td></tr>
<tr><td>${T('fContractor')}</td><td>${esc(f.contractor)}</td><td>${T('iDate')}</td><td>${fmtD(dn(r.date))}</td></tr>
<tr><td>${UI.lang === 'th' ? 'โครงการ' : 'Project'}</td><td colspan="3">${esc(P.name)}</td></tr></table><br>
<table>${L(T('fContract'), money(num(f.contract) || S.totCost))}${L(T('vTot'), money(voTotal()))}${L(T('revised'), money(CT), 1)}
${L(T('iPct'), pctf(+r.pct))}${L(T('iGrossC'), money(r.gc))}${L((UI.lang === 'th' ? 'หัก มูลค่างานที่เบิกแล้ว' : 'Less previously certified'), money(-(prev ? prev.gc : 0)))}
${L(T('iGross'), money(r.g), 1)}${L(`${T('iAdv')} ${f.adv}%`, money(-r.adv))}${L(`${T('iRet')} ${f.ret}%`, money(-r.ret))}${L(T('iNet'), money(r.net), 1)}
${L(`${T('iVat')} ${f.vat}%`, money(r.vat))}${L(`${T('iWht')} ${f.wht}%`, money(-r.wht))}${L(T('iPay'), money(r.pay), 1)}</table>
<p style="text-align:right">(${UI.lang === 'th' ? bahtText(r.pay) : money(r.pay) + ' THB'})</p>
<div class="sig"><div>....................................<br>${T('sign1')}<br>${T('iDate')} ........./........./.........</div><div>....................................<br>${T('sign2')}<br>${T('iDate')} ........./........./.........</div><div>....................................<br>${T('sign3')}<br>${T('iDate')} ........./........./.........</div></div></div>`;
  doPrint(html, 'A4 portrait');
}
function doPrint(html, size) {
  const pr = $('#print'); pr.innerHTML = (size ? `<style>@page{size:${size};margin:14mm}</style>` : '') + html;
  document.title = safeName(P.name);
  setTimeout(() => { window.print(); document.title = 'JP Planner · Gantt + CPM'; }, 150);
}
function dashboardHTML() {
  const k = kpi(); const G0 = UI.zoom; UI.zoom = (S.finDn - S.startDn) > 240 ? 'month' : 'week';
  const G = timelineGeom(); const vis = P.tasks.map((_, i) => i); const g = ganttSVGStatic(vis, G); UI.zoom = G0;
  const css = `body{font-family:Sarabun,"Segoe UI",Tahoma,sans-serif;margin:0;background:#f4f6f9;color:#1d2733}header{background:#1f4e79;color:#fff;padding:14px 18px}h1{margin:0;font-size:20px}h2{color:#1f4e79;font-size:16px;margin:0 0 8px}
.wrap{padding:12px;display:grid;gap:12px}.card{background:#fff;border:1px solid #dde3ea;border-radius:10px;padding:12px;overflow:auto}.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.kpi{background:#fff;border:1px solid #dde3ea;border-radius:10px;padding:10px}.kpi .k{font-size:12px;color:#66768a}.kpi .v{font-size:20px;font-weight:700}.kpi .s{font-size:12px;color:#66768a}
table{border-collapse:collapse;width:100%;font-size:13px}th,td{border:1px solid #dde3ea;padding:4px 6px;white-space:nowrap}th{background:#f1f5f9}td.n{text-align:right}.neg{color:#c62828}
.chart-legend{display:flex;gap:14px;font-size:12px;color:#66768a;margin:4px 0 0 50px;flex-wrap:wrap}.chart-legend i{display:inline-block;width:18px;height:3px;vertical-align:middle;margin-right:4px}`;
  return `<!DOCTYPE html><html lang="${UI.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(P.name)} – Dashboard</title><style>${css}</style></head><body>
<header><h1>${esc(P.name)}</h1><div>${esc(T('statusAt'))} ${fmtD(dn(P.status))} · ${esc(P.owner || '')} ${P.location ? '· ' + esc(P.location) : ''}</div></header>
<div class="wrap"><div class="kpis">${kpiCards(k)}</div>
<div class="card"><h2>${T('hSCurve')}</h2>${sCurveSVG(1100, 420, true)}${legendHTML()}</div>
<div class="card"><h2>${T('gantt')}</h2>${ganttTableHTML(vis)}</div>
<div class="card"><h2>${T('gantt')}</h2>${g}</div>
<div class="card"><h2>${T('hTable')}</h2>${masterTableHTML(UI.period).replace(/class="dt"/, '')}</div>
<div class="card"><h2>${T('hIPC')}</h2>${ipcPrintTable()}</div>
<div class="card"><h2>${T('hForecast')}</h2>${forecastHTML().replace(/class="dt"/, '')}</div>
<p style="color:#66768a;font-size:12px">Generated by JP Planner · ${new Date().toLocaleString(UI.lang === 'th' ? 'th-TH' : 'en-GB')}</p></div></body></html>`;
}
const dashboardBlob = () => new Blob([dashboardHTML()], { type: 'text/html' });
function summaryText(html) {
  const k = kpi(); const b = s => html ? `<b>${esc(s)}</b>` : s;
  const v = k.varP; const vt = Math.abs(v) < 0.5 ? T('ontrack') : v > 0 ? T('ahead') : T('behind');
  const crit = S.rows.filter(r => !r.summary && r.crit && P.tasks[r.i].pct < 100 && r.sDn <= dn(P.status) + 14).slice(0, 5).map(r => `• ${P.tasks[r.i].name} (${P.tasks[r.i].pct}%)`);
  return [`📊 ${b(T('report'))}`, `🏗 ${html ? esc(P.name) : P.name}`, `📅 ${T('statusAt')} ${fmtD(dn(P.status))}`, '',
    `${T('kPlan')}: ${k.plan.toFixed(2)}%`, `${T('kActual')}: ${b(k.act.toFixed(2) + '%')}`, `${T('kVar')}: ${v >= 0 ? '+' : ''}${v.toFixed(2)}% (${vt}) · SPI ${k.spi.toFixed(2)}`,
    `${T('kFinish')}: ${fmtD(k.finish)}`, `${T('revised')}: ${money(k.cost, 0)} ${T('baht')}`, `${T('kMp')}: ${k.mp} ${T('people')}`,
    ...(crit.length ? ['', `🔴 ${T('critical')}:`, ...crit.map(s => html ? esc(s) : s)] : [])].join('\n');
}
async function sendTelegram(test) {
  const { token, chat, files } = P.tg; if (!token || !chat) { toast(T('tgNeed'), 4000); switchTab('settings'); return; }
  const api = `https://api.telegram.org/bot${encodeURIComponent(token).replace(/%3A/gi, ':')}`;
  try {
    let r = await fetch(api + '/sendMessage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text: test ? '✅ JP Planner test' : summaryText(true), parse_mode: 'HTML' }) });
    let j = await r.json(); if (!j.ok) throw new Error(j.description);
    if (!test && files) {
      for (const [blob, name] of [[dashboardBlob(), safeName(P.name) + '-dashboard.html'], [exportXLSX(true), safeName(P.name) + '.xlsx']]) {
        const fd = new FormData(); fd.append('chat_id', chat); fd.append('document', blob, name);
        r = await fetch(api + '/sendDocument', { method: 'POST', body: fd }); j = await r.json(); if (!j.ok) throw new Error(j.description);
      }
    }
    toast('✅ ' + T('tgOk'));
  } catch (e) { modal(`<h3>${T('tgFail')}</h3><p>${esc(e.message)}</p>`); }
}
async function sendLine() {
  const v = await modal(`<h3>${T('lineTitle')}</h3><p style="white-space:pre-line">${esc(T('lineBody'))}</p>`, [{ label: T('close'), value: 0 }, { label: T('lineFile'), value: 2 }, { label: T('lineText'), value: 1, primary: true }]);
  if (v === 1) window.open('https://line.me/R/share?text=' + encodeURIComponent(summaryText(false)), '_blank', 'noopener');
  if (v === 2) shareFile(true);
}
async function shareFile(lineHint) {
  const file = new File([dashboardHTML()], safeName(P.name) + '-dashboard.html', { type: 'text/html' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: P.name, text: summaryText(false) }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  if (!lineHint) toast(T('shareNo')); download(file.name, file);
}
async function saveFile() {
  const data = JSON.stringify(P, null, 1); const name = safeName(P.name) + '.json';
  if (window.showSaveFilePicker) {
    try { const h = await showSaveFilePicker({ suggestedName: name, types: [{ description: 'JP Planner project', accept: { 'application/json': ['.json'] } }] }); const w = await h.createWritable(); await w.write(data); await w.close(); toast('✓ ' + name); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  download(name, data, 'application/json');
}

/* ============================ Google Drive ============================ */
// Admin: put the company's OAuth Client ID / API key here so the team needs no setup.
const GD_DEFAULT = { client: '243774815714-i0sgro57e313vjstg9jpmge9fflihnng.apps.googleusercontent.com', key: 'AIzaSyDrqXGDlE82V_5QCk9tOh9xbe9YGmxNDDA' };
const GD_STORE = 'jpplanner.gdrive.v1';
const GD_SCOPE = 'https://www.googleapis.com/auth/drive.file';
let gdToken = null, gdTokenExp = 0;
function gdConf() { let c = {}; try { c = JSON.parse(localStorage.getItem(GD_STORE) || '{}'); } catch (e) { } return { client: c.client || GD_DEFAULT.client, key: c.key || GD_DEFAULT.key }; }
const loaded = {};
function loadScript(src) { return loaded[src] || (loaded[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.async = true; s.onload = res; s.onerror = () => { delete loaded[src]; rej(new Error('Cannot load ' + src)); }; document.head.appendChild(s); })); }
async function gdAuth() {
  if (!navigator.onLine) throw new Error(T('gdOffline'));
  const c = gdConf(); if (!c.client) { switchTab('settings'); throw new Error(T('gdNeed')); }
  if (gdToken && Date.now() < gdTokenExp - 60000) return gdToken;
  await loadScript('https://accounts.google.com/gsi/client');
  return new Promise((res, rej) => {
    const tc = google.accounts.oauth2.initTokenClient({ client_id: c.client, scope: GD_SCOPE,
      callback: r => { if (r.error) return rej(new Error(r.error_description || r.error)); gdToken = r.access_token; gdTokenExp = Date.now() + (r.expires_in || 3600) * 1000; res(gdToken); },
      error_callback: e => rej(new Error(e.message || e.type || 'auth')) });
    tc.requestAccessToken({ prompt: '' });
  });
}
async function gdFetch(url, opt = {}) {
  const tok = await gdAuth();
  const r = await fetch(url, { ...opt, headers: { ...(opt.headers || {}), Authorization: 'Bearer ' + tok } });
  if (!r.ok) { let m = r.status + ''; try { const j = await r.json(); m = j.error?.message || m; } catch (e) { } if (r.status === 401) gdToken = null; throw new Error(m); }
  return r;
}
const gdFolderId = () => { const f = (P.gd.folder || '').trim(); const m = f.match(/folders\/([\w-]+)/) || f.match(/[?&]id=([\w-]+)/); return m ? m[1] : f; };
async function gdUpload(name, blob, mime, fileId) {
  const meta = fileId ? { name } : { name, mimeType: mime, ...(gdFolderId() ? { parents: [gdFolderId()] } : {}) };
  const fd = new FormData(); fd.append('metadata', new Blob([JSON.stringify(meta)], { type: 'application/json' })); fd.append('file', blob, name);
  const url = fileId ? `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(fileId)}?uploadType=multipart&supportsAllDrives=true&fields=id,webViewLink`
                     : `https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,webViewLink`;
  return (await gdFetch(url, { method: fileId ? 'PATCH' : 'POST', body: fd })).json();
}
const gdErr = e => { console.error(e); modal(`<h3>${T('gdFail')}</h3><p>${esc(e.message || e)}</p>`); };
async function gdSaveProject() {
  try {
    toast('☁ …', 1500);
    const blob = new Blob([JSON.stringify(P, null, 1)], { type: 'application/json' }); const name = safeName(P.name) + '.json';
    let r; try { r = await gdUpload(name, blob, 'application/json', P.gd.fileId || null); }
    catch (e) { if (P.gd.fileId && /not ?found|404|permission/i.test(e.message)) r = await gdUpload(name, blob, 'application/json', null); else throw e; }
    P.gd.fileId = r.id; P.gd.link = r.webViewLink || ''; saveLocal(); renderSettings(); toast('✅ ' + T('gdSaved'), 3500);
  } catch (e) { gdErr(e); }
}
async function gdUploadReport() {
  try {
    const stamp = isoOf(dn(P.status)); const base = `${safeName(P.name)} - ${stamp}`;
    await gdUpload(base + '.xlsx', exportXLSX(true), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    const r = await gdUpload(base + ' - dashboard.html', dashboardBlob(), 'text/html');
    toast('✅ ' + T('gdReportOk'), 3500); if (r.webViewLink) console.log(r.webViewLink);
  } catch (e) { gdErr(e); }
}
async function gdTestConn() { try { await gdFetch('https://www.googleapis.com/drive/v3/about?fields=user(displayName)'); toast('✅ ' + T('gdTestOk')); } catch (e) { gdErr(e); } }
async function gdOpenProject() {
  try {
    const tok = await gdAuth(); const c = gdConf();
    if (!c.key) { // no picker: list project files this app created
      const q = encodeURIComponent("mimeType='application/json' and trashed=false");
      const j = await (await gdFetch(`https://www.googleapis.com/drive/v3/files?q=${q}&orderBy=modifiedTime desc&pageSize=50&fields=files(id,name,modifiedTime)&supportsAllDrives=true&includeItemsFromAllDrives=true`)).json();
      if (!j.files?.length) { modal(`<p>${T('gdNone')}</p>`); return; }
      const id = await modal(`<h3>${T('aGdOpen')}</h3>` + j.files.map(f => `<div><button class="btn" style="width:100%;text-align:left;margin:2px 0" onclick="document.getElementById('modal').classList.remove('on');gdLoad('${esc(f.id)}')">${esc(f.name)} · ${fmtD(dn(f.modifiedTime.slice(0, 10)))}</button></div>`).join(''), [{ label: T('close'), value: null }]);
      return;
    }
    await loadScript('https://apis.google.com/js/api.js'); await new Promise(r => gapi.load('picker', r));
    const view = new google.picker.DocsView(google.picker.ViewId.DOCS).setMimeTypes('application/json').setIncludeFolders(true).setOwnedByMe(false);
    const own = new google.picker.DocsView(google.picker.ViewId.DOCS).setMimeTypes('application/json').setOwnedByMe(true);
    const appId = (c.client.match(/^(\d+)-/) || [])[1];
    const pk = new google.picker.PickerBuilder().addView(own).addView(view).enableFeature(google.picker.Feature.SUPPORT_DRIVES)
      .setOAuthToken(tok).setDeveloperKey(c.key).setLocale(UI.lang).setTitle(T('aGdOpen'))
      .setCallback(d => { if (d.action === google.picker.Action.PICKED) gdLoad(d.docs[0].id); });
    if (appId) pk.setAppId(appId);
    pk.build().setVisible(true);
  } catch (e) { gdErr(e); }
}
async function gdLoad(id) {
  try {
    const meta = await (await gdFetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?fields=id,name,webViewLink,capabilities(canEdit)&supportsAllDrives=true`)).json();
    const txt = await (await gdFetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media&supportsAllDrives=true`)).text();
    const p = normalize(JSON.parse(txt)); snapshotUndo(); P = p;
    P.gd.fileId = meta.capabilities?.canEdit ? meta.id : ''; P.gd.link = meta.webViewLink || '';
    sel = 0; compute(); renderAll(); autosave(); toast('✅ ' + T('gdOpened') + ': ' + meta.name, 3500);
  } catch (e) { gdErr(e); }
}
window.gdLoad = gdLoad;

/* ============================ Thai holidays ============================ */
function thaiHolidays(y) {
  // fixed-date public holidays (lunar holidays vary each year — add manually)
  return ['01-01', '04-06', '04-13', '04-14', '04-15', '05-01', '06-03', '07-28', '08-12', '10-13', '10-23', '12-05', '12-10', '12-31'].map(d => `${y}-${d}`);
}

/* ============================ events ============================ */
function switchTab(t) {
  UI.tab = t; saveUI();
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
  document.querySelectorAll('.tab').forEach(s => s.classList.toggle('active', s.id === 'tab-' + t));
  renderMaster(); renderFinance(); renderSettings();
}
const ACTIONS = {
  new: async () => { if (await confirmBox(T('confirmNew'))) { snapshotUndo(); P = blankProject(); sel = 0; compute(); renderAll(); autosave(); } },
  sample: async () => { if (await confirmBox(T('confirmSample'))) { snapshotUndo(); sampleProject(); sel = 0; compute(); renderAll(); autosave(); } },
  open: () => $('#fileOpen').click(), save: saveFile, import: () => $('#fileImport').click(),
  pdf: printReport, xlsx: () => exportXLSX(), html: () => download(safeName(P.name) + '-dashboard.html', dashboardBlob()), xml: exportMSPDI,
  gdSave: () => gdSaveProject(), gdOpen: () => gdOpenProject(), gdReport: () => gdUploadReport(), gdTest: () => gdTestConn(),
  telegram: () => sendTelegram(false), tgTest: () => sendTelegram(true), line: sendLine, share: () => shareFile(false),
  addTask: () => insertTask(false), addMs: () => insertTask(true), del: deleteTask, indent: () => indent(1), outdent: () => indent(-1), up: () => move(-1), down: () => move(1),
  undo, redo,
  baseline: () => { commit(() => P.tasks.forEach((t, i) => { t.bs = isoOf(S.rows[i].sDn); t.bf = isoOf(S.rows[i].fDn); })); toast(T('baselineSet')); },
  snapshot: () => { commit(() => { P.snaps = (P.snaps || []).filter(s => s.date !== P.status); P.snaps.push({ date: P.status, pct: +S.actual.toFixed(2) }); P.snaps.sort((a, b) => a.date.localeCompare(b.date)); }); toast(T('snapSaved')); },
  addVO: () => commit(() => P.vo.push({ no: (P.vo.length + 1), desc: '', amount: 0, appr: false })),
  addIPC: () => commit(() => P.ipc.push({ no: P.ipc.length + 1, date: P.status, pct: +S.actual.toFixed(2) })),
  thHol: () => { const y = new Date(dn(P.status) * DAY).getUTCFullYear(); commit(() => { const s = new Set(P.cal.holidays || []); [y, y + 1].forEach(Y => thaiHolidays(Y).forEach(h => s.add(h))); P.cal.holidays = [...s].sort(); }); },
};
function bind() {
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-act]'); if (a && ACTIONS[a.dataset.act]) { ACTIONS[a.dataset.act](); a.closest('.menu')?.querySelector('.btn')?.blur(); document.activeElement?.blur?.(); return; }
    const tb = e.target.closest('.tabs button'); if (tb) { switchTab(tb.dataset.tab); return; }
    const tg = e.target.closest('[data-tog]'); if (tg) { const i = +tg.dataset.tog; commit(() => P.tasks[i].collapsed = !P.tasks[i].collapsed); return; }
    const tr = e.target.closest('#gridBody tr'); if (tr) selectRow(+tr.dataset.i);
    const bar = e.target.closest('#tlBody .bar'); if (bar) selectRow(+bar.dataset.i);
    if (e.target.closest('[data-pull]')) { const k = +e.target.closest('[data-pull]').dataset.pull; commit(() => P.ipc[k].pct = +S.actual.toFixed(2)); }
    if (e.target.closest('[data-pipc]')) printIPC(+e.target.closest('[data-pipc]').dataset.pipc);
    if (e.target.closest('[data-delipc]')) { const k = +e.target.closest('[data-delipc]').dataset.delipc; commit(() => P.ipc.splice(k, 1)); }
    if (e.target.closest('[data-delvo]')) { const k = +e.target.closest('[data-delvo]').dataset.delvo; commit(() => P.vo.splice(k, 1)); }
    if (e.target.id === 'btnInstall' && deferredInstall) { deferredInstall.prompt(); deferredInstall = null; }
  });
  $('#gridBody').addEventListener('focusin', e => { const tr = e.target.closest('tr'); if (tr) selectRow(+tr.dataset.i); });
  $('#gridBody').addEventListener('change', e => { const inp = e.target.closest('input[data-f]'); if (!inp) return; const i = +inp.closest('tr').dataset.i; const f = inp.dataset.f; const v = inp.value; setTimeout(() => editCell(i, f, v), 0); });
  $('#gridBody').addEventListener('keydown', e => {
    const inp = e.target.closest('input[data-f]'); if (!inp) return; const i = +inp.closest('tr').dataset.i, f = inp.dataset.f; const k = VIS.indexOf(i);
    if (e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); const nk = clamp(k + (e.key === 'ArrowUp' ? -1 : 1), 0, VIS.length - 1); const ni = VIS[nk];
      if (inp.value !== inp.defaultValue) { const v = inp.value; inp.defaultValue = v; editCell(i, f, v); } selectRow(ni); focusCell(ni, f, true);
    } else if (e.key === 'Escape') { inp.value = inp.defaultValue; inp.blur(); }
  });
  const gw = $('#gwrap');
  gw.addEventListener('mousedown', onBarDown); window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onUp);
  // finance & settings forms
  const formChange = e => {
    const el = e.target;
    if (el.dataset.o) {
      const obj = { P, fin: P.fin, cal: P.cal, tg: P.tg, gd: P.gd }[el.dataset.o]; const key = el.dataset.k;
      commit(() => {
        if (el.type === 'checkbox') obj[key] = el.checked;
        else if (el.dataset.date) { const d = parseD(el.value); if (d != null) obj[key] = isoOf(d); }
        else if (el.type === 'number' || key === 'contract' || key === 'vatBase') obj[key] = num(el.value);
        else obj[key] = el.value;
      });
    } else if (el.dataset.vo != null) { const r = P.vo[+el.dataset.vo], key = el.dataset.k; commit(() => r[key] = el.type === 'checkbox' ? el.checked : key === 'amount' ? num(el.value) : el.value); }
    else if (el.dataset.ipc != null) { const r = P.ipc[+el.dataset.ipc], key = el.dataset.k; commit(() => { if (key === 'date') { const d = parseD(el.value); if (d != null) r.date = isoOf(d); } else r[key] = key === 'pct' ? clamp(num(el.value), 0, 100) : el.value; }); }
    else if (el.id === 'gdClient' || el.id === 'gdKey') { const c = gdConf(); c[el.id === 'gdClient' ? 'client' : 'key'] = el.value.trim(); localStorage.setItem(GD_STORE, JSON.stringify(c)); gdToken = null; }
    else if (el.id === 'holidays') { commit(() => P.cal.holidays = el.value.split(/[,\n;]+/).map(s => parseD(s)).filter(x => x != null).map(isoOf).sort()); }
  };
  ['#tab-finance', '#tab-settings'].forEach(s => $(s).addEventListener('change', formChange));
  $('#projName').addEventListener('change', e => commit(() => P.name = e.target.value));
  $('#zoom').addEventListener('change', e => { UI.zoom = e.target.value; saveUI(); renderGantt(); });
  $('#period').addEventListener('change', e => { UI.period = e.target.value; saveUI(); renderMaster(); });
  $('#critOnly').addEventListener('change', e => { UI.critOnly = e.target.checked; saveUI(); renderGantt(); });
  $('#btnLang').onclick = () => { UI.lang = UI.lang === 'th' ? 'en' : 'th'; saveUI(); applyI18n(); renderAll(); };
  $('#btnEra').onclick = () => { UI.era = UI.era === 'be' ? 'ce' : 'be'; saveUI(); applyI18n(); renderAll(); };
  $('#btnDark').onclick = () => { UI.dark = !UI.dark; saveUI(); applyI18n(); renderMaster(); };
  $('#fileOpen').onchange = e => { const f = e.target.files[0]; if (f) importFile(f); e.target.value = ''; };
  $('#fileImport').onchange = e => { const f = e.target.files[0]; if (f) importFile(f); e.target.value = ''; };
  // drag & drop files
  let dc = 0; const dz = $('#dropzone');
  window.addEventListener('dragenter', e => { if (e.dataTransfer?.types?.includes('Files')) { dc++; dz.classList.add('on'); e.preventDefault(); } });
  window.addEventListener('dragleave', () => { if (--dc <= 0) { dc = 0; dz.classList.remove('on'); } });
  window.addEventListener('dragover', e => e.preventDefault());
  window.addEventListener('drop', e => { e.preventDefault(); dc = 0; dz.classList.remove('on'); const f = e.dataTransfer.files[0]; if (f) { switchTab('gantt'); importFile(f); } });
  // keyboard shortcuts
  window.addEventListener('keydown', e => {
    const c = e.ctrlKey || e.metaKey; const inInput = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
    if (c && e.key.toLowerCase() === 's') { e.preventDefault(); saveFile(); }
    else if (c && e.key.toLowerCase() === 'z' && !e.shiftKey) { e.preventDefault(); document.activeElement?.blur(); undo(); }
    else if (c && (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey))) { e.preventDefault(); redo(); }
    else if (c && e.key.toLowerCase() === 'p') { e.preventDefault(); printReport(); }
    else if (UI.tab === 'gantt' && e.key === 'Insert') { e.preventDefault(); insertTask(false); }
    else if (UI.tab === 'gantt' && c && e.key === 'Delete') { e.preventDefault(); deleteTask(); }
    else if (UI.tab === 'gantt' && e.altKey && e.key === 'ArrowRight') { e.preventDefault(); indent(1); }
    else if (UI.tab === 'gantt' && e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); indent(-1); }
    else if (UI.tab === 'gantt' && !inInput && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); const k = clamp(VIS.indexOf(sel) + (e.key === 'ArrowUp' ? -1 : 1), 0, VIS.length - 1); selectRow(VIS[k]); }
  });
  window.addEventListener('resize', () => { clearTimeout(bind._r); bind._r = setTimeout(renderMaster, 150); });
  window.addEventListener('online', updateOnline); window.addEventListener('offline', updateOnline);
}
function updateOnline() { $('#stOffline').textContent = (navigator.onLine ? '● ' + T('online') : '○ ' + T('offline')) + (swReady ? ' · ' + T('offlineReady') : ''); }

/* ============================ PWA ============================ */
let deferredInstall = null, swReady = false;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; renderSettings(); });
function registerSW() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.register('sw.js').then(r => navigator.serviceWorker.ready).then(() => { swReady = true; updateOnline(); }).catch(() => { });
}

/* ============================ init ============================ */
async function init() {
  try { Object.assign(UI, JSON.parse(localStorage.getItem(STORE_UI) || '{}')); } catch (e) { }
  if (!localStorage.getItem(STORE_UI) && window.matchMedia?.('(prefers-color-scheme: dark)').matches) UI.dark = true;
  await loadWasm();
  applyI18n();
  let saved = null; try { saved = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) { }
  if (saved) { P = normalize(saved); compute(); } else { sampleProject(); }
  bind(); switchTab(UI.tab || 'gantt'); renderAll();
  const ss = $('#gwrap'); setTimeout(() => { if (TL) ss.scrollLeft = Math.max(0, TL.x(dn(P.status)) - 300); }, 50);
  saveLocal(); registerSW();
  try { if (window.claude?.use) window.claude.use('downloads').then(ns => { DL = ns; }).catch(() => { }); } catch (e) { }
}
document.addEventListener('DOMContentLoaded', init);
