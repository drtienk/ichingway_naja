(function () {
  'use strict';

  const core = window.NaJiaCore;
  const state = {lower:'乾', upper:'乾'};
  let lastCast = null;
  let lang = localStorage.getItem('najia_display_language') || 'zh';
  let showTrigramSymbols = localStorage.getItem('najia_show_trigram_symbols') === 'true';
  let trigramTextSize = localStorage.getItem('najia_trigram_text_size') || 'large';
  let trigramNumberMode = localStorage.getItem('najia_trigram_number_mode') === 'true';
  if (!['zh','en','bi'].includes(lang)) lang = 'zh';
  if (!['normal','large'].includes(trigramTextSize)) trigramTextSize = 'large';

  const UI = {
    zh:{eyebrow:'I-ChingWay',title:'京房納甲裝卦',subtitle:'排本卦、變卦、納干支、六親、世應、六獸、旬空與伏神',navCast:'裝卦',navStock:'股市應證',navCalendar:'萬年曆',navLife:'命卦',navCompass:'風水羅盤',navFlying:'24山',settings:'設定卦象',lineHint:'由下往上選爻，初爻為第一爻。',showTrigramSymbols:'顯示卦象',numberMode:'使用 1 到 8 數字選卦',matterLabel:'占事（這次要問的事）',matterPlaceholder:'例如：問工作、投資、健康或某件事情的發展',upper:'上卦・外卦',lower:'下卦・內卦',moving:'動爻（可複選，也可不選）',localDate:'日期時間（本地）',castButton:'排出納甲卦盤',footer:'干支與卦盤日期均以中原標準時間（UTC+8）推算；本工具不連線、不抓股價。',chinaTime:'中原標準時間',year:'年',month:'月',day:'日',void:'旬空',matter:'占事',to:'之',palace:'宮',hexagram:'卦',hidden:'伏',change:'化',save:'▣ 儲存卦盤到手機',creating:'正在產生圖片…',selectDate:'請先選擇起卦日期。',historyTitle:'占卦紀錄',historyClear:'清除全部',historyNote:'只保存在這台裝置的瀏覽器，最多 1000 筆；點一下可重新載入該次卦盤。',historyMatterEmpty:'（未填占事）',historyOpen:'載入這筆卦盤',historyDelete:'刪除這筆紀錄',historyClearConfirm:'確定要清除全部占卦紀錄嗎？此動作無法復原。',historyMoving:'動爻',historyNoMoving:'無動爻',headers:['六親','納甲','伏神','旬空','本卦','變卦','變卦六親','變卦納甲','六獸'],lineNames:['初爻','二爻','三爻','四爻','五爻','上爻']},
    en:{eyebrow:'I-ChingWay',title:'Jing Fang Najia Casting',subtitle:'Original and changed hexagrams, Najia, Six Kin, Shi/Ying, Six Beasts, Xunkong and hidden spirits',navCast:'Cast',navStock:'Stock Study',navCalendar:'Calendar',navLife:'Life Hexagram',navCompass:'Feng Shui Compass',navFlying:'Flying Stars',settings:'Cast Settings',lineHint:'Lines are counted upward; the first line is at the bottom.',showTrigramSymbols:'Show Trigram Symbols',numberMode:'Use numbers 1 through 8 to select trigrams',matterLabel:'Question',matterPlaceholder:'For example: career, investment, health, or the outcome of an event',upper:'Upper Trigram・Outer',lower:'Lower Trigram・Inner',moving:'Moving Lines (optional, multi-select)',localDate:'Date & Time (local)',castButton:'CAST HEXAGRAM',footer:'Ganzhi and casting dates use China Standard Time (UTC+8). This tool works offline.',chinaTime:'China Standard Time',year:' Year',month:' Month',day:' Day',void:'Xunkong',matter:'Question',to:'to',palace:' Palace',hexagram:' Hex.',hidden:'Hidden',change:'Changed',save:'▣ Save Cast Image',creating:'Creating image…',selectDate:'Please select a casting date.',historyTitle:'Cast History',historyClear:'Clear All',historyNote:'Stored only in this browser on this device, up to 1000 records; tap one to reload that cast.',historyMatterEmpty:'(No question)',historyOpen:'Load this cast',historyDelete:'Delete this record',historyClearConfirm:'Clear all cast history? This cannot be undone.',historyMoving:'Moving',historyNoMoving:'No moving lines',headers:['Six Kin','Najia','Hidden Spirit','Xunkong','Original','Changed Hex.','Changed Kin','Changed Najia','Six Beasts'],lineNames:['1st','2nd','3rd','4th','5th','6th']}
  };
  Object.assign(UI.zh, {
    historySearchPlaceholder:'搜尋占事、卦名或日期',
    historySearchLabel:'搜尋占卦紀錄',
    historySearchCount:'找到 {shown} / {total} 筆紀錄',
    historySearchEmpty:'找不到符合的紀錄',
    historyManage:'紀錄管理',
    historyManageWarning:'清除全部會永久移除此裝置的所有占卦紀錄。',
    historyClear:'清除全部紀錄',
    historyClearConfirm:'確定清除這台裝置上的全部 {count} 筆占卦紀錄嗎？此動作無法復原。',
    historyDeleteConfirm:'確定刪除這筆占卦紀錄嗎？此動作無法復原。'
  });
  Object.assign(UI.zh, {
    historyBackupTitle:'保存占卦紀錄',
    historyBackupNote:'新增占卦後，請重新備份到「檔案」→「我的 iPhone」。刪除桌面捷徑前也要備份；重新加入後，選取同一個檔案即可恢復。',
    historyExport:'備份到 iPhone 檔案',
    historyImport:'從檔案恢復紀錄',
    historyBackupEmpty:'目前沒有可備份的占卦紀錄。',
    historyBackupShare:'請在分享選單選擇「儲存到檔案」，並選「我的 iPhone」。',
    historyBackupDownloaded:'備份檔已下載；請確認檔案已存到 iPhone「檔案」。',
    historyBackupError:'備份失敗，請再試一次。',
    historyImportInvalid:'這不是有效的 I-ChingWay 占卦備份檔。',
    historyImportLarge:'檔案太大，無法匯入。',
    historyImportConfirm:'將備份的 {count} 筆紀錄加入目前的紀錄？相同紀錄不會重複，最多保留 1000 筆。',
    historyImportDone:'已恢復 {count} 筆紀錄。',
    historyImportError:'無法儲存紀錄，請檢查 iPhone 儲存空間。'
  });
  Object.assign(UI.en, {
    historyBackupTitle:'Keep Your Cast History',
    historyBackupNote:'After adding casts, save a new backup to Files → On My iPhone. Back up again before removing the Home Screen icon. After adding it again, select that file to restore.',
    historyExport:'Save Backup to Files',
    historyImport:'Restore from File',
    historyBackupEmpty:'There are no cast records to back up.',
    historyBackupShare:'Choose Save to Files, then On My iPhone.',
    historyBackupDownloaded:'Backup downloaded. Check that it is saved in Files on your iPhone.',
    historyBackupError:'Could not create the backup. Please try again.',
    historyImportInvalid:'This is not a valid I-ChingWay cast backup file.',
    historyImportLarge:'This file is too large to import.',
    historyImportConfirm:'Add {count} records from this backup? Matching records will not be duplicated. Up to 1000 records are kept.',
    historyImportDone:'Restored {count} records.',
    historyImportError:'Could not save the records. Check your iPhone storage.'
  });
  Object.assign(UI.en, {
    historySearchPlaceholder:'Search questions, hexagrams, or dates',
    historySearchLabel:'Search cast history',
    historySearchCount:'{shown} of {total} records',
    historySearchEmpty:'No matching records',
    historyManage:'Manage records',
    historyManageWarning:'Clear All permanently removes every cast record on this device.',
    historyClear:'Clear All Records',
    historyClearConfirm:'Clear all {count} cast records on this device? This cannot be undone.',
    historyDeleteConfirm:'Delete this cast record? This cannot be undone.'
  });
  const SIX_KIN_EN = {'父母':'Parents','兄弟':'Brothers','官鬼':'Officer/Ghost','妻財':'Wealth','子孫':'Offspring'};
  const SIX_KIN_SHORT = {'父母':'父','兄弟':'兄','官鬼':'官','妻財':'財','子孫':'孫'};
  const SIX_KIN_EN_SHORT = {'父母':'P','兄弟':'B','官鬼':'O','妻財':'W','子孫':'C'};
  const BEAST_EN = {'青龍':'Azure Dragon','朱雀':'Vermilion Bird','勾陳':'Curved Array','呈蛇':'Soaring Serpent','白虎':'White Tiger','玄武':'Black Tortoise'};
  const BEAST_SHORT = {'青龍':'青','朱雀':'朱','勾陳':'勾','呈蛇':'呈','白虎':'白','玄武':'玄'};
  const BEAST_EN_SHORT = {'青龍':'AD','朱雀':'VB','勾陳':'CA','呈蛇':'SS','白虎':'WT','玄武':'BT'};
  const ELEMENT_EN = {'金':'Metal','木':'Wood','水':'Water','火':'Fire','土':'Earth'};
  const STEM_EN = {'甲':'Jia','乙':'Yi','丙':'Bing','丁':'Ding','戊':'Wu','己':'Ji','庚':'Geng','辛':'Xin','壬':'Ren','癸':'Gui'};
  const BRANCH_EN = {'子':'Zi','丑':'Chou','寅':'Yin','卯':'Mao','辰':'Chen','巳':'Si','午':'Wu','未':'Wei','申':'Shen','酉':'You','戌':'Xu','亥':'Hai'};
  const TRIGRAM_EN = {乾:['Heaven','Qian'],兌:['Lake','Dui'],離:['Fire','Li'],震:['Thunder','Zhen'],巽:['Wind','Xun'],坎:['Water','Kan'],艮:['Mountain','Gen'],坤:['Earth','Kun']};
  const POSITION_EN = {'本宮':'Pure','一世':'1st Generation','二世':'2nd Generation','三世':'3rd Generation','四世':'4th Generation','五世':'5th Generation','游魂':'Wandering Soul','歸魂':'Returning Soul'};
  const HEX_EN = {
    '乾為天':['Qian','The Creative'],'坤為地':['Kun','The Receptive'],'水雷屯':['Zhun','Difficulty at the Beginning'],'山水蒙':['Meng','Youthful Folly'],
    '水天需':['Xu','Waiting'],'天水訟':['Song','Conflict'],'地水師':['Shi','The Army'],'水地比':['Bi','Holding Together'],
    '風天小畜':['Xiaoxu','Taming Power of the Small'],'天澤履':['Lü','Treading'],'地天泰':['Tai','Peace'],'天地否':['Pi','Standstill'],
    '天火同人':['Tongren','Fellowship'],'火天大有':['Dayou','Possession in Great Measure'],'地山謙':['Qian','Modesty'],'雷地豫':['Yu','Enthusiasm'],
    '澤雷隨':['Sui','Following'],'山風蠱':['Gu','Work on the Decayed'],'地澤臨':['Lin','Approach'],'風地觀':['Guan','Contemplation'],
    '火雷噬嗑':['Shihe','Biting Through'],'山火賁':['Bi','Grace'],'山地剝':['Bo','Splitting Apart'],'地雷復':['Fu','Return'],
    '天雷無妄':['Wuwang','Innocence'],'山天大畜':['Daxu','Taming Power of the Great'],'山雷頤':['Yi','Corners of the Mouth'],'澤風大過':['Daguo','Preponderance of the Great'],
    '坎為水':['Kan','The Abysmal'],'離為火':['Li','The Clinging'],'澤山咸':['Xian','Influence'],'雷風恒':['Heng','Duration'],
    '天山遯':['Dun','Retreat'],'雷天大壯':['Dazhuang','Power of the Great'],'火地晉':['Jin','Progress'],'地火明夷':['Mingyi','Darkening of the Light'],
    '風火家人':['Jiaren','The Family'],'火澤睽':['Kui','Opposition'],'水山蹇':['Jian','Obstruction'],'雷水解':['Xie','Deliverance'],
    '山澤損':['Sun','Decrease'],'風雷益':['Yi','Increase'],'澤天夬':['Guai','Break-through'],'天風姤':['Gou','Coming to Meet'],
    '澤地萃':['Cui','Gathering Together'],'地風升':['Sheng','Pushing Upward'],'澤水困':['Kun','Oppression'],'水風井':['Jing','The Well'],
    '澤火革':['Ge','Revolution'],'火風鼎':['Ding','The Cauldron'],'震為雷':['Zhen','The Arousing'],'艮為山':['Gen','Keeping Still'],
    '風山漸':['Jian','Development'],'雷澤歸妹':['Guimei','The Marrying Maiden'],'雷火豐':['Feng','Abundance'],'火山旅':['Lü','The Wanderer'],
    '巽為風':['Xun','The Gentle'],'兌為澤':['Dui','The Joyous'],'風水渙':['Huan','Dispersion'],'水澤節':['Jie','Limitation'],
    '風澤中孚':['Zhongfu','Inner Truth'],'雷山小過':['Xiaoguo','Preponderance of the Small'],'水火既濟':['Jiji','After Completion'],'火水未濟':['Weiji','Before Completion']
  };

  function text(zh, en) { return lang === 'en' ? en : (lang === 'bi' ? zh + ' / ' + en : zh); }
  function ui(key) { return lang === 'bi' ? (UI.zh[key] === UI.en[key] ? UI.zh[key] : UI.zh[key] + ' / ' + UI.en[key]) : UI[lang][key]; }
  function sixKinText(value) { return text(value, SIX_KIN_EN[value] || value); }
  function sixKinCompactText(value) {
    const zh = SIX_KIN_SHORT[value] || value;
    const en = SIX_KIN_EN_SHORT[value] || value;
    return lang === 'en' ? en : (lang === 'bi' ? zh + '/' + en : zh);
  }
  function beastText(value) { return text(value, BEAST_EN[value] || value); }
  function beastCompactText(value) {
    const zh = BEAST_SHORT[value] || value;
    const en = BEAST_EN_SHORT[value] || value;
    return lang === 'en' ? en : (lang === 'bi' ? zh + '/' + en : zh);
  }
  function boardLabel(zh, en) {
    return lang === 'bi' ? '<span class="bi-primary">' + zh + '</span><small class="bi-english">' + en + '</small>' : (lang === 'en' ? en : zh);
  }
  function boardKin(value) { return boardLabel(SIX_KIN_SHORT[value] || value, SIX_KIN_EN_SHORT[value] || value); }
  function boardBeast(value) { return boardLabel(BEAST_SHORT[value] || value, BEAST_EN_SHORT[value] || value); }
  function boardStem(value) { return boardLabel(value, STEM_EN[value] || value); }
  function boardBranch(value) { return boardLabel(value, BRANCH_EN[value] || value); }
  function elementText(value) { return text(value, ELEMENT_EN[value] || value); }
  function stemText(value) { return text(value, STEM_EN[value] || value); }
  function branchText(value) { return text(value, BRANCH_EN[value] || value); }
  function najiaText(line) { return text(line.stem + line.branch + '・' + line.element, (STEM_EN[line.stem] || line.stem) + ' ' + (BRANCH_EN[line.branch] || line.branch) + ' · ' + (ELEMENT_EN[line.element] || line.element)); }
  function relationText(line) { return line.shi ? text('世','Shi Yao') : (line.ying ? text('應','Ying Yao') : ''); }
  function hexText(value) { const item=HEX_EN[value] || [value,value]; return text(value,item[0] + ' — ' + item[1]); }
  function pillarGanzhiText(pillar) { return text(pillar.stem + pillar.branch, (STEM_EN[pillar.stem] || pillar.stem) + ' ' + (BRANCH_EN[pillar.branch] || pillar.branch)); }
  function pillarSuffixText(suffixKey) { return text(UI.zh[suffixKey], UI.en[suffixKey]); }
  function pillarText(pillar, suffixKey) { return text(pillar.stem + pillar.branch + UI.zh[suffixKey], (STEM_EN[pillar.stem] || pillar.stem) + ' ' + (BRANCH_EN[pillar.branch] || pillar.branch) + UI.en[suffixKey]); }
  function palaceMetaText(base) { return text(base.palace + '宮' + base.palaceElement + '・' + base.positionName + '卦', TRIGRAM_EN[base.palace][1] + UI.en.palace + ' · ' + ELEMENT_EN[base.palaceElement] + ' · ' + (POSITION_EN[base.positionName] || base.positionName) + UI.en.hexagram); }

  function localDateTimeValue(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    return year + '-' + month + '-' + day + 'T' + hour + ':' + minute;
  }

  function escapeHTML(value) {
    return value.replace(/[&<>'"]/g, function (character) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character];
    });
  }

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function chinaDateTimeText(fields) {
    return fields.year + '/' + pad2(fields.month) + '/' + pad2(fields.day) + ' ' + pad2(fields.hour) + ':' + pad2(fields.minute);
  }

  function updateChinaTimePreview() {
    const value = document.getElementById('castDate').value;
    const preview = document.getElementById('chinaTimePreview');
    if (!value) { preview.textContent = ''; return; }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) { preview.textContent = ''; return; }
    const pillars = core.chinaGanzhi(date);
    const year = pillarText(pillars.year, 'year');
    const month = pillarText(pillars.month, 'month');
    const day = pillarText(pillars.day, 'day');
    preview.textContent = ui('chinaTime') + ' ' + chinaDateTimeText(pillars.fields) + '（UTC+8）｜' + year + ' ' + month + ' ' + day;
  }

  function createTrigramGrid(elementId, key) {
    const grid = document.getElementById(elementId);
    grid.innerHTML = '';
    core.TRIGS.forEach(function (trigram, index) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'trigram-button' + (showTrigramSymbols ? ' show-symbol' : '');
      button.dataset.name = trigram.name;
      button.setAttribute('aria-pressed', String(state[key] === trigram.name));
      const trigramEnglish = TRIGRAM_EN[trigram.name];
      button.setAttribute('aria-label', text(trigram.nature + '卦，' + trigram.name, trigramEnglish[0] + ', ' + trigramEnglish[1]));
      button.innerHTML = (showTrigramSymbols ? '<span class="trigram-symbol">' + trigram.symbol + '</span>' : '') +
        '<span class="trigram-name' + (trigramNumberMode ? ' number-name' : '') + '">' + (trigramNumberMode ? String(index + 1) : text(trigram.nature, trigramEnglish[0])) + '</span>';
      button.addEventListener('click', function () {
        state[key] = trigram.name;
        grid.querySelectorAll('.trigram-button').forEach(function (item) {
          item.setAttribute('aria-pressed', String(item.dataset.name === trigram.name));
        });
      });
      grid.appendChild(button);
    });
  }

  function createMovingOptions() {
    const grid = document.getElementById('movingGrid');
    const checked = new Set(Array.from(grid.querySelectorAll('input:checked')).map(function (input) { return Number(input.value); }));
    grid.innerHTML = '';
    UI[lang === 'bi' ? 'zh' : lang].lineNames.forEach(function (name, index) {
      const label = document.createElement('label');
      label.className = 'moving-option';
      const displayName = lang === 'bi' ? UI.zh.lineNames[index] + ' / ' + UI.en.lineNames[index] : name;
      label.innerHTML = '<input type="checkbox" value="' + index + '"' + (checked.has(index) ? ' checked' : '') + '><span>' + displayName + '</span>';
      grid.appendChild(label);
    });
  }

  function lineGraphic(line, moving) {
    const marker = moving ? '<span class="move-mark ' + (line.yang ? 'move-yang' : 'move-yin') + '" aria-label="' + ui('moving') + '">' + (line.yang ? '' : '×') + '</span>' : '';
    return '<div class="line-wrap"><span class="yao ' + (line.yang ? 'yang' : 'yin') + '">' + marker + '</span></div>';
  }

  function relationLabel(line) {
    if (line.shi) return '<span class="shi">' + relationText(line) + '</span>';
    if (line.ying) return '<span class="ying">' + relationText(line) + '</span>';
    return '';
  }

  function yaoDisplay(line, moving) {
    return '<div class="yao-display">' + lineGraphic(line, moving) + '<div class="sy-under">' + relationLabel(line) + '</div></div>';
  }

  function yaoOnlyDisplay(line) {
    return '<div class="yao-display">' + lineGraphic(line, false) + '<div class="sy-under"></div></div>';
  }

  function renderTable(result) {
    let rows = '';
    let traditionalRows = '';
    for (let index = 5; index >= 0; index -= 1) {
      const line = result.base.lines[index];
      const changedLine = result.changed ? result.changed.lines[index] : null;
      const moving = result.movingIndexes.includes(index);
      const hidden = result.hidden[line.position];
      const hiddenText = hidden ? ui('hidden') + ' ' + sixKinText(hidden.sixKin) + ' ' + najiaText(hidden) : '—';
      const voidText = result.voidBranches.includes(line.branch) ? (lang === 'en' ? 'XK' : (lang === 'bi' ? '空 / XK' : '空')) : '';
      rows += '<tr class="' + (moving ? 'moving-row' : '') + '">' +
        (result.changed ? '<td class="changed-cell kin">' + (moving ? sixKinText(changedLine.sixKin) : '') + '</td>' +
          '<td class="changed-cell">' + (moving ? branchText(changedLine.branch) : '') + '</td>' +
          '<td class="changed-cell">' + (moving ? yaoOnlyDisplay(changedLine) : '') + '</td>' : '') +
        '<td class="kin">' + sixKinText(line.sixKin) + '</td>' +
        '<td>' + najiaText(line) + '</td>' +
        '<td class="hidden">' + hiddenText + '</td>' +
        '<td class="void">' + voidText + '</td>' +
        '<td>' + yaoDisplay(line, moving) + '</td>' +
        '<td class="beast">' + beastText(result.beasts[index]) + '</td></tr>';
      const originalInfo = '<div class="traditional-info"><b aria-label="' + sixKinText(line.sixKin) + '" title="' + sixKinText(line.sixKin) + '">' + boardKin(line.sixKin) + '</b>' +
        '<span class="traditional-najia"><small class="traditional-stem">' + boardStem(line.stem) + '</small><span class="traditional-branch">' + boardBranch(line.branch) + '</span>' +
        (voidText ? '<em>' + voidText + '</em>' : '') + '</span></div>';
      const traditionalHidden = hidden ? '<span class="traditional-hidden" aria-label="' + hiddenText + '" title="' + hiddenText + '">' +
        '<small>' + text('伏','H') + '</small><b>' + sixKinCompactText(hidden.sixKin) + '</b>' +
        '<span class="traditional-hidden-najia">' + branchText(hidden.branch) + '</span></span>' : '';
      const changedInfo = changedLine && moving ? '<div class="traditional-change-slot"><div class="traditional-change-info"><b aria-label="' + sixKinText(changedLine.sixKin) + '" title="' + sixKinText(changedLine.sixKin) + '">' + boardKin(changedLine.sixKin) + '</b>' +
        '<span class="traditional-najia traditional-branch">' + boardBranch(changedLine.branch) + '</span></div></div>' : '<div class="traditional-change-slot" aria-hidden="true"></div>';
      traditionalRows += '<div class="traditional-line ' + (moving ? 'moving-row has-changed-yao' : '') + '">' +
        changedInfo + '<div class="traditional-original">' + originalInfo + yaoDisplay(line, moving) + '</div>' +
        '<div class="traditional-side">' + traditionalHidden + '<div class="traditional-beast" aria-label="' + beastText(result.beasts[index]) + '" title="' + beastText(result.beasts[index]) + '">' + boardBeast(result.beasts[index]) + '</div></div></div>';
    }
    const headers = result.changed ? [text('變卦六親','Changed Kin'),text('變卦納甲','Changed Najia'),text('變卦','Changed'),text('六親','Six Kin'),text('納甲','Najia'),text('伏神','Hidden Spirit'),text('旬空','Xunkong'),text('本卦','Original'),text('六獸','Six Beasts')] : [text('六親','Six Kin'),text('納甲','Najia'),text('伏神','Hidden Spirit'),text('旬空','Xunkong'),text('本卦','Original'),text('六獸','Six Beasts')];
    return '<div class="table-scroll"><table class="hex-table">' +
      '<thead><tr>' + headers.map(function (header) { return '<th>' + header + '</th>'; }).join('') + '</tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>' +
      '<div class="traditional-board ' + (result.changed ? 'has-change' : '') + '"><aside class="traditional-meta" aria-label="' + text('卦象資訊','Hexagram information') + '">' +
      '<div class="traditional-meta-date"><span class="traditional-date-year">' + pillarText(result.yearGanzhi, 'year') + '</span>' +
      '<span class="traditional-date-month"><span class="traditional-date-ganzhi">' + pillarGanzhiText(result.monthGanzhi) + '</span><span class="traditional-date-suffix">' + pillarSuffixText('month') + '</span></span>' +
      '<span class="traditional-date-day"><span class="traditional-date-ganzhi">' + pillarGanzhiText(result.ganzhi) + '</span><span class="traditional-date-suffix">' + pillarSuffixText('day') + '</span></span>' +
      '<span class="traditional-date-void">' + result.voidBranches.map(branchText).join('') + text('空亡',' Xunkong') + '</span></div>' +
      '<div class="traditional-meta-lower"><div class="traditional-meta-hex"><span class="traditional-meta-base-name">' + hexText(result.base.name) + text('卦',' Hexagram') + '</span>' +
      (result.changed ? '<small>' + ui('to') + hexText(result.changed.name) + '</small>' : '') + '</div>' +
      '<div class="traditional-meta-palace">' + text(result.base.palace + '宮屬' + result.base.palaceElement, TRIGRAM_EN[result.base.palace][1] + ' Palace · ' + ELEMENT_EN[result.base.palaceElement]) + '</div></div></aside>' +
      '<div class="traditional-lines">' + traditionalRows + '</div></div>';
  }

  function renderResult(result, dateValue, matter) {
    const changedTitle = result.changed ? '<span class="to">' + ui('to') + '</span><h2>' + hexText(result.changed.name) + '</h2>' : '';
    const palaceMeta = palaceMetaText(result.base);
    document.getElementById('result').innerHTML = '<section class="card result-card">' +
      '<div class="result-banner"><strong>' + pillarText(result.yearGanzhi, 'year') + '</strong>' +
      '<span class="pillar">' + pillarText(result.monthGanzhi, 'month') + '</span>' +
      '<span class="pillar">' + pillarText(result.ganzhi, 'day') + '</span>' +
      '<span>' + ui('void') + ' <b>' + result.voidBranches.map(branchText).join(' ') + '</b></span>' +
      '<span class="china-date">' + ui('chinaTime') + ' ' + chinaDateTimeText(result.chinaFields) + '（UTC+8）</span></div>' +
      (matter ? '<div class="matter-result"><strong>' + ui('matter') + '</strong>' + escapeHTML(matter) + '</div>' : '') +
      '<div class="hex-title"><h2>' + hexText(result.base.name) + '</h2>' + changedTitle +
      '<span class="hex-meta">' + palaceMeta + '</span></div>' +
      renderTable(result) +
      '<button class="save-button" id="saveImageButton" type="button">' + ui('save') + '</button>' +
      '</section>';
    lastCast = {result:result, dateValue:dateValue, matter:matter};
    document.getElementById('saveImageButton').addEventListener('click', saveCastImage);
    document.getElementById('result').scrollIntoView({behavior:'smooth', block:'start'});
  }

  function wrapCanvasText(context, text, x, y, maxWidth, lineHeight) {
    if (!text) return y;
    let line = '';
    for (const character of text) {
      const candidate = line + character;
      if (line && context.measureText(candidate).width > maxWidth) {
        context.fillText(line, x, y);
        line = character;
        y += lineHeight;
      } else {
        line = candidate;
      }
    }
    if (line) context.fillText(line, x, y);
    return y;
  }

  function drawYaoOnCanvas(context, line, moving, x, y, width) {
    width = width || 220;
    const gap = Math.max(28, Math.round(width * 0.15));
    const segment = (width - gap) / 2;
    const center = x + width / 2;
    context.fillStyle = '#20243a';
    if (line.yang) {
      context.fillRect(x, y, width, 14);
    } else {
      context.fillRect(x, y, segment, 14);
      context.fillRect(x + segment + gap, y, segment, 14);
    }
    if (!moving) return;
    context.strokeStyle = '#b9413a';
    context.lineWidth = 7;
    if (line.yang) {
      context.beginPath();
      context.arc(center, y + 7, 24, 0, Math.PI * 2);
      context.stroke();
    } else {
      context.beginPath();
      context.moveTo(center - 21, y - 16);
      context.lineTo(center + 21, y + 30);
      context.moveTo(center + 21, y - 16);
      context.lineTo(center - 21, y + 30);
      context.stroke();
    }
  }

  function buildCastCanvas(record) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = record.matter ? 1450 : 1170;
    const context = canvas.getContext('2d');
    const result = record.result;

    context.fillStyle = '#fffdf8';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#20243a';
    context.fillRect(0, 0, 18, canvas.height);

    context.fillStyle = '#a64e48';
    context.font = '700 24px "Microsoft JhengHei", sans-serif';
    context.fillText('I-CHING WAY', 58, 58);
    context.fillStyle = '#20243a';
    context.font = '800 48px "Microsoft JhengHei", sans-serif';
    context.fillText(ui('title'), 58, 116);

    let contentY = 164;
    if (record.matter) {
      context.fillStyle = '#f2eee5';
      context.fillRect(48, contentY, 1104, 150);
      context.fillStyle = '#a64e48';
      context.font = '800 25px "Microsoft JhengHei", sans-serif';
      context.fillText(ui('matter'), 70, contentY + 38);
      context.fillStyle = '#383528';
      context.font = '500 25px "Microsoft JhengHei", sans-serif';
      wrapCanvasText(context, record.matter, lang === 'en' ? 190 : 142, contentY + 38, lang === 'en' ? 920 : 970, 33);
      contentY += 178;
    }

    context.fillStyle = '#20243a';
    context.fillRect(48, contentY, 1104, 72);
    context.fillStyle = '#fff';
    context.font = (lang === 'zh' ? '800 31px' : '800 23px') + ' "Microsoft JhengHei", sans-serif';
    context.fillText(pillarText(result.yearGanzhi, 'year'), 70, contentY + 47);
    context.fillText(pillarText(result.monthGanzhi, 'month'), 280, contentY + 47);
    context.fillText(pillarText(result.ganzhi, 'day'), 500, contentY + 47);
    context.fillStyle = '#ffb2aa';
    context.font = '700 25px "Microsoft JhengHei", sans-serif';
    context.fillText(ui('void') + ' ' + result.voidBranches.map(branchText).join(' '), 710, contentY + 46);
    context.fillStyle = '#ded7c8';
    context.font = '500 23px "Microsoft JhengHei", sans-serif';
    context.fillText('UTC+8 ' + chinaDateTimeText(result.chinaFields), 940, contentY + 45);
    contentY += 112;

    const changedName = result.changed ? '　' + ui('to') + '　' + hexText(result.changed.name) : '';
    context.fillStyle = '#20243a';
    context.font = '800 42px "Microsoft JhengHei", sans-serif';
    context.fillText(hexText(result.base.name) + changedName, 58, contentY);
    context.fillStyle = '#777061';
    context.font = '600 22px "Microsoft JhengHei", sans-serif';
    context.fillText(palaceMetaText(result.base), 720, contentY);
    contentY += 54;

    context.fillStyle = '#f2eee5';
    context.fillRect(48, contentY, 1104, 46);
    context.fillStyle = '#777061';
    context.font = '700 19px "Microsoft JhengHei", sans-serif';
    context.fillText(result.changed ? text('變卦・僅顯示動爻','Changed · Moving Lines Only') : text('本卦・六親／納甲','Original · Six Kin / Najia'), 68, contentY + 30);
    if (result.changed) context.fillText(text('本卦・六親／納甲','Original · Six Kin / Najia'), 590, contentY + 30);
    context.fillText(text('伏神／六獸','Hidden / Beasts'), 1010, contentY + 30);
    contentY += 62;

    for (let index = 5; index >= 0; index -= 1) {
      const line = result.base.lines[index];
      const moving = result.movingIndexes.includes(index);
      const hidden = result.hidden[line.position];
      const changedLine = result.changed ? result.changed.lines[index] : null;
      const rowY = contentY + (5 - index) * 124;

      context.strokeStyle = '#e5dfd2';
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(48, rowY + 105);
      context.lineTo(1152, rowY + 105);
      context.stroke();

      const originalInfoX = result.changed ? 590 : 68;
      const originalNajiaX = result.changed ? (lang === 'zh' ? 685 : 710) : (lang === 'zh' ? 165 : 185);
      const originalYaoX = result.changed ? 840 : 340;
      const originalYaoWidth = result.changed ? 160 : 190;
      context.fillStyle = '#20243a';
      context.font = (lang === 'zh' ? '800 27px' : '800 20px') + ' "Microsoft JhengHei", sans-serif';
      context.fillText(sixKinText(line.sixKin), originalInfoX, rowY + 36);
      context.font = (lang === 'zh' ? '500 23px' : '500 18px') + ' "Microsoft JhengHei", sans-serif';
      context.fillText(najiaText(line), originalNajiaX, rowY + 36);
      if (result.voidBranches.includes(line.branch)) {
        context.fillStyle = '#b9413a';
        context.font = '800 20px "Microsoft JhengHei", sans-serif';
        context.fillText(lang === 'en' ? 'XK' : (lang === 'bi' ? '空/XK' : '空'), result.changed ? 790 : 300, rowY + 36);
      }

      drawYaoOnCanvas(context, line, moving, originalYaoX, rowY + 27, originalYaoWidth);
      if (line.shi || line.ying) {
        context.fillStyle = line.shi ? '#b9413a' : '#315f88';
        context.font = (lang === 'zh' ? '900 24px' : '800 18px') + ' "Microsoft JhengHei", sans-serif';
        context.textAlign = 'center';
        context.fillText(relationText(line), originalYaoX + originalYaoWidth / 2, rowY + 78);
        context.textAlign = 'start';
      }
      context.fillStyle = '#20243a';
      context.font = '700 25px "Microsoft JhengHei", sans-serif';
      if (changedLine && moving) {
        context.fillStyle = '#a64e48';
        context.font = (lang === 'zh' ? '700 24px' : '700 17px') + ' "Microsoft JhengHei", sans-serif';
        context.fillText(sixKinText(changedLine.sixKin), 68, rowY + 36);
        context.font = (lang === 'zh' ? '500 21px' : '500 15px') + ' "Microsoft JhengHei", sans-serif';
        context.fillText(branchText(changedLine.branch), lang === 'zh' ? 165 : 185, rowY + 36);
        drawYaoOnCanvas(context, changedLine, false, 340, rowY + 27, 190);
      }
      context.textAlign = 'center';
      if (hidden) {
        context.fillStyle = '#80652f';
        context.font = (lang === 'zh' ? '700 17px' : '700 13px') + ' "Microsoft JhengHei", sans-serif';
        context.fillText(text('伏 ','H ') + sixKinCompactText(hidden.sixKin) + ' ' + branchText(hidden.branch), 1070, rowY + 25);
      }
      context.fillStyle = '#20243a';
      context.font = (lang === 'zh' ? '700 25px' : '700 17px') + ' "Microsoft JhengHei", sans-serif';
      context.fillText(beastCompactText(result.beasts[index]), 1070, rowY + (hidden ? 62 : 42));
      context.textAlign = 'start';
    }

    return canvas;
  }

  function canvasBlob(canvas) {
    return new Promise(function (resolve) { canvas.toBlob(resolve, 'image/png'); });
  }

  function captureStyleText() {
    const chunks = [];
    Array.from(document.styleSheets).forEach(function (sheet) {
      try {
        Array.from(sheet.cssRules || []).forEach(function (rule) { chunks.push(rule.cssText); });
      } catch (error) {}
    });
    return chunks.join('\n')
      .replace(/:root/g, '.capture-root')
      .replace(/html(?=\[data-)/g, '.capture-root');
  }

  function loadCaptureImage(svg) {
    return new Promise(function (resolve, reject) {
      const image = new Image();
      image.onload = function () { resolve(image); };
      image.onerror = function () { reject(new Error(text('無法讀取目前卦盤畫面。','The current casting view could not be read.'))); };
      image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  async function captureVisibleResultCanvas() {
    const source = document.querySelector('.result-card');
    if (!source) throw new Error(text('找不到目前卦盤。','The current casting board was not found.'));

    const sourceRect = source.getBoundingClientRect();
    const clone = source.cloneNode(true);
    const saveButton = clone.querySelector('.save-button');
    if (saveButton) saveButton.remove();
    clone.querySelectorAll('[id]').forEach(function (element) { element.removeAttribute('id'); });
    clone.style.setProperty('width', sourceRect.width + 'px', 'important');
    clone.style.setProperty('margin', '0', 'important');
    clone.style.setProperty('box-sizing', 'border-box');

    const measureStage = document.createElement('div');
    measureStage.style.cssText = 'position:fixed;left:-10000px;top:0;width:' + sourceRect.width + 'px;visibility:hidden;pointer-events:none;z-index:-1;';
    measureStage.appendChild(clone);
    document.body.appendChild(measureStage);
    await new Promise(function (resolve) { requestAnimationFrame(function () { requestAnimationFrame(resolve); }); });
    const measuredRect = clone.getBoundingClientRect();
    const width = Math.max(1, Math.ceil(measuredRect.width));
    const height = Math.max(1, Math.ceil(measuredRect.height));
    measureStage.remove();

    clone.style.setProperty('width', width + 'px', 'important');
    clone.style.setProperty('height', height + 'px', 'important');
    const wrapper = document.createElement('div');
    wrapper.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
    wrapper.className = 'capture-root';
    wrapper.dataset.lang = document.documentElement.dataset.lang || lang;
    wrapper.dataset.trigramSize = document.documentElement.dataset.trigramSize || 'normal';
    wrapper.style.cssText = 'width:' + width + 'px;height:' + height + 'px;overflow:hidden;' +
      'box-sizing:border-box;background:#f1f0e8;color:#20243a;' +
      'font-family:"Noto Serif TC","Songti TC","Microsoft JhengHei",sans-serif;' +
      '--paper:#f3f0e7;--card:#fffdf8;--ink:#20243a;--muted:#716d60;--line:#d8d0bc;' +
      '--gold:#b99350;--red:#a64e48;--blue:#315f88;';
    const style = document.createElement('style');
    style.textContent = captureStyleText();
    wrapper.appendChild(style);
    wrapper.appendChild(clone);

    const markup = new XMLSerializer().serializeToString(wrapper);
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '">' +
      '<foreignObject x="0" y="0" width="100%" height="100%">' + markup + '</foreignObject></svg>';
    const image = await loadCaptureImage(svg);
    const scale = Math.min(3, Math.max(2, window.devicePixelRatio || 2));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const context = canvas.getContext('2d');
    if (!context) throw new Error(text('手機無法建立圖片畫布。','The device could not create an image canvas.'));
    context.scale(scale, scale);
    context.drawImage(image, 0, 0, width, height);
    return canvas;
  }

  function downloadImage(dataUrl, filename) {
    const anchor = document.createElement('a');
    anchor.href = dataUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }

  function showSaveOverlay(dataUrl, file, filename) {
    const canShare = Boolean(file && navigator.canShare && navigator.canShare({files:[file]}));
    const overlay = document.createElement('div');
    overlay.className = 'save-overlay';
    overlay.innerHTML = '<div class="save-tip">' +
      (canShare
        ? text('按「儲存圖片」後，在手機選單選擇「儲存影像」；也可以長按下方圖片儲存。','Tap “Save Image,” then choose “Save Image” on your phone; you can also press and hold the image below.')
        : text('請長按下方圖片儲存到手機；桌面也可按「下載圖片」。','Press and hold the image below to save it on a phone; on desktop, select “Download Image.”')) +
      '</div><img alt="' + text('裝卦結果','Casting result') + '"><div class="save-actions"><button class="download-image">' +
      (canShare ? text('儲存圖片','Save Image') : text('下載圖片','Download Image')) + '</button><button class="close-overlay">' + text('關閉','Close') + '</button></div>';
    overlay.querySelector('img').src = dataUrl;
    overlay.querySelector('.download-image').addEventListener('click', function () {
      if (canShare) navigator.share({files:[file], title:filename}).catch(function () {});
      else downloadImage(dataUrl, filename);
    });
    overlay.querySelector('.close-overlay').addEventListener('click', function () { overlay.remove(); });
    overlay.addEventListener('click', function (event) { if (event.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
  }

  async function saveCastImage() {
    if (!lastCast) return;
    const button = document.getElementById('saveImageButton');
    const oldText = button.textContent;
    button.disabled = true;
    button.textContent = ui('creating');
    try {
      let canvas;
      try {
        canvas = await captureVisibleResultCanvas();
      } catch (captureError) {
        console.warn('Visible casting capture failed; using the compatible canvas fallback.', captureError);
        canvas = buildCastCanvas(lastCast);
      }
      const blob = await canvasBlob(canvas);
      const dataUrl = canvas.toDataURL('image/png');
      const englishHex = HEX_EN[lastCast.result.base.name] || [lastCast.result.base.name];
      const filename = (lang === 'en' ? 'Cast_' + englishHex[0] : '裝卦_' + lastCast.result.base.name) + '_' + lastCast.dateValue.slice(0, 10) + '.png';
      let file = null;
      try { if (blob) file = new File([blob], filename, {type:'image/png'}); } catch (error) {}
      const mobile = window.matchMedia('(max-width: 820px)').matches || navigator.maxTouchPoints > 0;
      if (mobile) showSaveOverlay(dataUrl, file, filename);
      else downloadImage(dataUrl, filename);
    } catch (error) {
      alert(text('產生圖片失敗：','Image creation failed: ') + error.message);
    } finally {
      button.disabled = false;
      button.textContent = oldText;
    }
  }

  const HISTORY_KEY = 'najia_cast_history';
  const HISTORY_LIMIT = 1000;

  function isTrigramName(value) {
    return core.TRIGS.some(function (trigram) { return trigram.name === value; });
  }

  function isHistoryDateValue(value) {
    if (typeof value !== 'string') return false;
    const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);
    if (!match) return false;
    const parts = match.slice(1).map(Number);
    const checked = new Date(0);
    checked.setUTCFullYear(parts[0], parts[1] - 1, parts[2]);
    checked.setUTCHours(parts[3], parts[4], 0, 0);
    return checked.getUTCFullYear() === parts[0] &&
      checked.getUTCMonth() === parts[1] - 1 &&
      checked.getUTCDate() === parts[2] &&
      checked.getUTCHours() === parts[3] &&
      checked.getUTCMinutes() === parts[4];
  }

  function normalizeMoving(value) {
    if (!Array.isArray(value)) return null;
    if (value.some(function (item) { return !Number.isInteger(item) || item < 0 || item > 5; })) return null;
    const list = Array.from(new Set(value));
    if (list.length !== value.length) return null;
    return list.sort(function (a, b) { return a - b; });
  }

  function normalizeRecord(item) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
    if (!isTrigramName(item.upper) || !isTrigramName(item.lower)) return null;
    if (!isHistoryDateValue(item.dateValue)) return null;
    if (typeof item.id !== 'string' || !item.id || item.id.length > 120) return null;
    if (typeof item.matter !== 'string' || item.matter.length > 120) return null;
    if (typeof item.savedAt !== 'string' || Number.isNaN(new Date(item.savedAt).getTime())) return null;
    if (typeof item.baseName !== 'string' || typeof item.changedName !== 'string') return null;
    const moving = normalizeMoving(item.moving);
    if (!moving) return null;
    let expected = null;
    try { expected = core.cast(item.upper, item.lower, moving, new Date(item.dateValue)); } catch (error) { return null; }
    const expectedChangedName = expected.changed ? expected.changed.name : '';
    if (item.baseName !== expected.base.name || item.changedName !== expectedChangedName) return null;
    return {
      id: item.id,
      upper: item.upper,
      lower: item.lower,
      moving: moving,
      dateValue: item.dateValue,
      matter: item.matter,
      baseName: item.baseName,
      changedName: item.changedName,
      savedAt: item.savedAt
    };
  }

  function loadHistory() {
    let raw = null;
    try { raw = localStorage.getItem(HISTORY_KEY); } catch (error) { return []; }
    if (!raw) return [];
    let parsed = null;
    try { parsed = JSON.parse(raw); } catch (error) { return []; }
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeRecord).filter(Boolean).slice(0, HISTORY_LIMIT);
  }

  function storeHistory(list) {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, HISTORY_LIMIT)));
      return true;
    } catch (error) { return false; }
  }

  function historySignature(record) {
    return [record.upper, record.lower, record.moving.join(','), record.dateValue, record.matter].join('|');
  }

  function backupStatus(message) {
    const status = document.getElementById('historyBackupStatus');
    status.textContent = message;
    status.hidden = !message;
  }

  async function exportHistory() {
    const records = loadHistory();
    if (!records.length) return backupStatus(ui('historyBackupEmpty'));
    const payload = {app:'I-ChingWay Najia', version:1, exportedAt:new Date().toISOString(), records:records};
    const filename = 'I-ChingWay-占卦紀錄-' + new Date().toISOString().slice(0, 10) + '.json';
    const file = new File([JSON.stringify(payload, null, 2)], filename, {type:'application/json'});
    if (navigator.share && navigator.canShare && navigator.canShare({files:[file]})) {
      backupStatus(ui('historyBackupShare'));
      try { await navigator.share({files:[file], title:filename}); }
      catch (error) {
        if (error.name !== 'AbortError') backupStatus(ui('historyBackupError'));
      }
      return;
    }
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    backupStatus(ui('historyBackupDownloaded'));
  }

  async function importHistory(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return backupStatus(ui('historyImportLarge'));
    let parsed;
    try { parsed = JSON.parse(await file.text()); }
    catch (error) { return backupStatus(ui('historyImportInvalid')); }
    if (!parsed || parsed.app !== 'I-ChingWay Najia' || parsed.version !== 1 ||
        !Array.isArray(parsed.records) || parsed.records.length > HISTORY_LIMIT) {
      return backupStatus(ui('historyImportInvalid'));
    }
    const imported = parsed.records.map(normalizeRecord);
    if (imported.some(function (record) { return !record; })) return backupStatus(ui('historyImportInvalid'));
    if (!window.confirm(ui('historyImportConfirm').replace(/\{count\}/g, imported.length))) return;
    const bySignature = new Map();
    loadHistory().concat(imported).forEach(function (record) {
      const signature = historySignature(record);
      const previous = bySignature.get(signature);
      if (!previous || record.savedAt > previous.savedAt) bySignature.set(signature, record);
    });
    const merged = Array.from(bySignature.values()).sort(function (a, b) {
      return b.savedAt.localeCompare(a.savedAt);
    }).slice(0, HISTORY_LIMIT);
    if (!storeHistory(merged)) return backupStatus(ui('historyImportError'));
    renderHistory();
    backupStatus(ui('historyImportDone').replace(/\{count\}/g, imported.length));
  }

  function rememberCast(result, dateValue, matter) {
    const record = normalizeRecord({
      id: String(Date.now()) + '-' + Math.random().toString(36).slice(2, 8),
      upper: state.upper,
      lower: state.lower,
      moving: result.movingIndexes,
      dateValue: dateValue,
      matter: matter,
      baseName: result.base.name,
      changedName: result.changed ? result.changed.name : '',
      savedAt: new Date().toISOString()
    });
    if (!record) return;
    const signature = historySignature(record);
    const list = loadHistory().filter(function (item) { return historySignature(item) !== signature; });
    list.unshift(record);
    storeHistory(list);
    renderHistory();
  }

  function historyDateText(value) {
    const parts = value.split('T');
    return parts[0].replace(/-/g, '/') + (parts[1] ? ' ' + parts[1].slice(0, 5) : '');
  }

  function historyMovingText(moving) {
    if (!moving.length) return ui('historyNoMoving');
    const separator = lang === 'zh' ? '、' : ', ';
    const names = moving.map(function (index) {
      return lang === 'bi' ? UI.zh.lineNames[index] + '/' + UI.en.lineNames[index] : UI[lang].lineNames[index];
    });
    return ui('historyMoving') + ' ' + names.join(separator);
  }

  function filterHistory(records, query) {
    const terms = query.normalize('NFKC').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return records;
    return records.filter(function (record) {
      const names = [record.baseName, record.changedName];
      const englishNames = names.flatMap(function (name) { return HEX_EN[name] || []; });
      const searchable = [record.matter, record.dateValue, historyDateText(record.dateValue), record.upper, record.lower]
        .concat(names, englishNames).join(' ').normalize('NFKC').toLocaleLowerCase();
      return terms.every(function (term) { return searchable.includes(term); });
    });
  }

  function renderHistory() {
    const card = document.getElementById('historyCard');
    const list = document.getElementById('historyList');
    const search = document.getElementById('historySearch');
    const status = document.getElementById('historySearchStatus');
    if (!card || !list || !search || !status) return;
    const records = loadHistory();
    document.getElementById('historyExport').disabled = !records.length;
    if (!records.length) {
      list.innerHTML = '';
      status.hidden = true;
      card.hidden = true;
      return;
    }
    card.hidden = false;
    const filtered = filterHistory(records, search.value);
    status.hidden = !search.value.trim();
    if (!status.hidden) {
      status.textContent = filtered.length ? ui('historySearchCount').replace(/\{shown\}/g, filtered.length).replace(/\{total\}/g, records.length) : ui('historySearchEmpty');
    }
    list.innerHTML = filtered.map(function (record) {
      const baseName = record.baseName || (record.upper + record.lower);
      const hexLine = escapeHTML(hexText(baseName)) +
        (record.changedName ? ' <span class="to">' + escapeHTML(ui('to')) + '</span> ' + escapeHTML(hexText(record.changedName)) : '');
      return '<li class="history-item">' +
        '<button class="history-open" type="button" data-history-id="' + escapeHTML(record.id) + '" title="' + escapeHTML(ui('historyOpen')) + '">' +
        '<span class="history-matter' + (record.matter ? '' : ' is-empty') + '">' + escapeHTML(record.matter || ui('historyMatterEmpty')) + '</span>' +
        '<span class="history-hex">' + hexLine + '</span>' +
        '<span class="history-meta">' + escapeHTML(historyDateText(record.dateValue)) + ' ・ ' + escapeHTML(historyMovingText(record.moving)) + '</span>' +
        '</button>' +
        '<button class="history-delete" type="button" data-history-delete="' + escapeHTML(record.id) + '" aria-label="' + escapeHTML(ui('historyDelete')) + '">✕</button>' +
        '</li>';
    }).join('');
  }

  function applyHistoryRecord(record) {
    state.upper = record.upper;
    state.lower = record.lower;
    document.getElementById('castMatter').value = record.matter;
    document.getElementById('castDate').value = record.dateValue;
    createTrigramGrid('lowerGrid', 'lower');
    createTrigramGrid('upperGrid', 'upper');
    document.querySelectorAll('#movingGrid input').forEach(function (input) {
      input.checked = record.moving.includes(Number(input.value));
    });
    updateChinaTimePreview();
    castFromUI();
  }

  function castFromUI() {
    const dateValue = document.getElementById('castDate').value;
    if (!dateValue) {
      document.getElementById('result').innerHTML = '<div class="card empty-result">' + ui('selectDate') + '</div>';
      return;
    }
    const matter = document.getElementById('castMatter').value.trim();
    const moving = Array.from(document.querySelectorAll('#movingGrid input:checked')).map(function (input) { return Number(input.value); });
    const result = core.cast(state.upper, state.lower, moving, new Date(dateValue));
    renderResult(result, dateValue, matter);
    rememberCast(result, dateValue, matter);
  }

  function applyLanguage() {
    document.documentElement.dataset.lang = lang;
    document.documentElement.dataset.trigramSize = trigramTextSize;
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';
    document.title = ui('title');
    document.querySelectorAll('[data-i18n]').forEach(function (element) { element.textContent = ui(element.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (element) { element.placeholder = ui(element.dataset.i18nPlaceholder); });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (element) { element.setAttribute('aria-label', ui(element.dataset.i18nAriaLabel)); });
    document.querySelectorAll('.language-switch button').forEach(function (button) {
      const active = button.dataset.lang === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.trigram-size-switch button').forEach(function (button) {
      const active = button.dataset.trigramSize === trigramTextSize;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.getElementById('showTrigramSymbols').checked = showTrigramSymbols;
    document.getElementById('trigramNumberToggle').setAttribute('aria-pressed', String(trigramNumberMode));
    createTrigramGrid('lowerGrid', 'lower');
    createTrigramGrid('upperGrid', 'upper');
    createMovingOptions();
    updateChinaTimePreview();
    renderHistory();
    if (lastCast) renderResult(lastCast.result, lastCast.dateValue, lastCast.matter);
  }

  document.querySelectorAll('.language-switch button').forEach(function (button) {
    button.addEventListener('click', function () {
      lang = button.dataset.lang;
      localStorage.setItem('najia_display_language', lang);
      applyLanguage();
    });
  });
  document.getElementById('castDate').value = localDateTimeValue(new Date());
  document.getElementById('castDate').addEventListener('input', updateChinaTimePreview);
  document.querySelectorAll('.trigram-size-switch button').forEach(function (button) {
    button.addEventListener('click', function () {
      trigramTextSize = button.dataset.trigramSize;
      localStorage.setItem('najia_trigram_text_size', trigramTextSize);
      document.documentElement.dataset.trigramSize = trigramTextSize;
      document.querySelectorAll('.trigram-size-switch button').forEach(function (item) {
        const active = item.dataset.trigramSize === trigramTextSize;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
    });
  });
  document.getElementById('showTrigramSymbols').addEventListener('change', function (event) {
    showTrigramSymbols = event.target.checked;
    localStorage.setItem('najia_show_trigram_symbols', String(showTrigramSymbols));
    createTrigramGrid('lowerGrid', 'lower');
    createTrigramGrid('upperGrid', 'upper');
  });

  document.getElementById('trigramNumberToggle').addEventListener('click', function (event) {
    trigramNumberMode = !trigramNumberMode;
    localStorage.setItem('najia_trigram_number_mode', String(trigramNumberMode));
    event.currentTarget.setAttribute('aria-pressed', String(trigramNumberMode));
    createTrigramGrid('upperGrid', 'upper');
    createTrigramGrid('lowerGrid', 'lower');
  });
  document.getElementById('historyList').addEventListener('click', function (event) {
    const removeButton = event.target.closest('[data-history-delete]');
    if (removeButton) {
      if (!window.confirm(ui('historyDeleteConfirm'))) return;
      const id = removeButton.dataset.historyDelete;
      storeHistory(loadHistory().filter(function (item) { return item.id !== id; }));
      renderHistory();
      return;
    }
    const openButton = event.target.closest('[data-history-id]');
    if (!openButton) return;
    const record = loadHistory().find(function (item) { return item.id === openButton.dataset.historyId; });
    if (record) applyHistoryRecord(record);
  });
  document.getElementById('historySearch').addEventListener('input', renderHistory);
  document.getElementById('historyExport').addEventListener('click', function () {
    exportHistory().catch(function () { backupStatus(ui('historyBackupError')); });
  });
  document.getElementById('historyImport').addEventListener('click', function () {
    document.getElementById('historyImportFile').click();
  });
  document.getElementById('historyImportFile').addEventListener('change', function (event) {
    const file = event.target.files[0];
    event.target.value = '';
    importHistory(file).catch(function () { backupStatus(ui('historyImportInvalid')); });
  });
  document.getElementById('historyClear').addEventListener('click', function () {
    const count = loadHistory().length;
    if (!count || !window.confirm(ui('historyClearConfirm').replace(/\{count\}/g, count))) return;
    storeHistory([]);
    document.getElementById('historyManage').open = false;
    renderHistory();
  });
  applyLanguage();
  document.getElementById('castButton').addEventListener('click', castFromUI);
})();
