/* 认知实验模块 · 经典范式移植版
 * 移植自 byJming/psylab-classroom（Apache-2.0 代码 / CC0 程序化刺激 / CC BY 4.0 教学说明）
 * 适配脑力研究所研究周刊：浏览器原生、无外部依赖、仅本地描述性结果、无诊断或训练效果宣称。
 */
(function (root) {
  'use strict';
  var DEFS = [
    { id: 'simple-rt', title: '简单反应时', category: '反应速度', purpose: '观察看到目标后作出按键反应时的试次波动。', theory: '简单反应时把刺激出现与按键响应的时间间隔作为行为指标，可用于讨论反应准备、注意与设备输入延迟。', design: '被试内单一目标条件；随机注视期后出现圆形目标，注视期按键记为提前反应。', keys: '看到圆点按空格', iv: ['目标出现前的程序化等待时距'], dv: ['正确试次中位数反应时', '反应时四分位距'], metric: 'median_rt_ms', metricLabel: '通常反应时', metricHint: '受设备、浏览器和输入延迟影响，不是能力评分。', practice: 3, test: 12, response: 'space' },
    { id: 'stroop-color-word', title: '颜色词 Stroop', category: '冲突与注意', purpose: '观察文字语义与字体颜色一致或冲突时的反应差异。', theory: '自动化的词义加工可能干扰按字体颜色作答的控制过程。', design: '被试内比较一致与不一致条件；条件与目标颜色交叉平衡后随机呈现，词义始终不是作答依据。', keys: '红 F / 绿 J / 蓝 K', iv: ['词义与字体颜色的一致性'], dv: ['一致/不一致条件反应时差', '总体正确率'], metric: 'stroop_interference_ms', metricLabel: '颜色冲突影响', metricHint: '正值表示冲突条件通常更慢，只描述本次任务的条件差异。', practice: 4, test: 24, response: 'color' },
    { id: 'go-no-go', title: 'Go/No-Go 响应抑制', category: '反应抑制', purpose: '比较对 Go 刺激作出反应与对 No-Go 刺激保持不反应的表现。', theory: '在共同反应规则中抑制对 No-Go 刺激的按键，可用于讨论反应选择与抑制控制。', design: '圆形按空格，方形保持不按；注视期按键记为提前反应。', keys: '圆形按空格，方形不按', iv: ['目标类型（Go/No-Go）'], dv: ['Go 命中率', 'No-Go 虚报率'], metric: 'no_go_accuracy', metricLabel: '抑制准确度', metricHint: '漏答和虚报只描述任务质量，不解释为冲动性或临床特征。', practice: 4, test: 24, goRatio: 0.7, response: 'space' },
    { id: 'choice-rt', title: '选择反应时', category: '反应与选择', purpose: '观察可选项数量增加时，正确按键反应时间的变化。', theory: '对应 Hick-Hyman 定律：可选项越多，刺激辨别与反应选择的信息加工成本越高。', design: '被试内比较 2 选 1 与 4 选 1；每种集合的颜色—按键映射固定，交叉单元格平衡后随机呈现。', keys: '2 选 1：红 F / 蓝 J；4 选 1 加绿 G / 紫 K', iv: ['可选项数量（2 选 1 / 4 选 1）'], dv: ['两种条件中位数反应时差', '总体正确率'], metric: 'choice_cost_ms', metricLabel: '多选项时间成本', metricHint: '正值表示选项更多时通常更慢，不是反应能力评分。', practice: 4, test: 24, response: 'color' },
    { id: 'flanker', title: 'Flanker 侧抑制', category: '冲突与注意', purpose: '观察周围干扰箭头与中央目标方向一致或冲突时的反应差异。', theory: '要求只对中央目标作答，两侧干扰物用于观察注意选择与反应竞争。', design: '一致/不一致 × 中央方向（左/右）交叉平衡后随机呈现；作答依据始终是中央箭头。', keys: '中央箭头向左 F / 向右 J', iv: ['周围干扰物与中央目标的方向一致性'], dv: ['一致/不一致条件反应时差', '总体正确率'], metric: 'flanker_effect_ms', metricLabel: '侧翼冲突效应', metricHint: '正值表示冲突条件通常更慢，不代表注意能力等级。', practice: 4, test: 24, response: 'lr' },
    { id: 'simon', title: 'Simon 空间相容性', category: '冲突与注意', purpose: '观察刺激位置与反应规则无关时，位置仍影响反应的现象。', theory: '即使位置不是作答依据，刺激出现在反应手同侧时反应仍更快，反映自动空间映射。', design: '相容/不相容 × 位置（左/右）交叉平衡；作答依据仅为颜色（红 F / 绿 J）。', keys: '红 F / 绿 J（忽略位置）', iv: ['刺激位置与反应手是否相容'], dv: ['相容/不相容条件反应时差', '总体正确率'], metric: 'simon_effect_ms', metricLabel: '位置干扰效应', metricHint: '正值表示位置不相容时通常更慢，不代表稳定个人特征。', practice: 4, test: 24, response: 'rg' },
    { id: 'visual-search', title: 'Visual Search 视觉搜索', category: '注意与搜索', purpose: '比较特征搜索与结合搜索中，搜索时间随陈列大小变化的规律。', theory: '特征搜索目标可凭单一特征弹出，结合搜索需整合多个特征；陈列大小与搜索时间关系是注意分配的经典指标。', design: '搜索类型（特征/结合）× 陈列大小（4/8）× 目标出现（是/否）交叉平衡；找到红色圆形按 J，没有按 F。', keys: '找到红色圆形 J / 没有 F', iv: ['搜索类型', '陈列大小', '目标是否出现'], dv: ['两类搜索的陈列大小—反应时斜率', '总体正确率'], metric: 'conjunction_slope_ms_per_item', metricLabel: '结合搜索斜率', metricHint: '描述逐项搜索受陈列大小影响的程度，不是视觉能力评分。', practice: 4, test: 32, response: 'present' },
    { id: 'mental-rotation', title: 'Mental Rotation 心理旋转', category: '空间与表象', purpose: '观察抽象图形旋转角度与同异判断反应时的关系。', theory: '把抽象图形的空间变换作为认知操作来观察；角度与反应时的关系仅作本次任务的描述性现象。', design: '同形/镜像 × 角度（0/45/90/135°）交叉平衡；两侧图形从竖直方向各旋转角度一半。', keys: '同形 F / 镜像 J', iv: ['图形关系（同形/镜像）', '相对旋转角度'], dv: ['角度—反应时斜率', '总体正确率'], metric: 'rotation_slope_ms_per_degree', metricLabel: '角度—反应时斜率', metricHint: '不输出空间能力等级或智力评分。', practice: 4, test: 24, response: 'same' },
    { id: 'posner-cueing', title: 'Posner 空间线索', category: '空间注意', purpose: '观察空间线索有效、无效或中性时，注意定向对目标反应的影响。', theory: '通过比较有效、无效与中性线索下的反应表现，讨论空间注意的定向与重新定向。', design: '线索（有效/无效/中性）× 目标位置（左/右）交叉平衡；按目标实际位置作答。', keys: '目标在左 F / 在右 J', iv: ['线索有效性（有效/无效/中性）'], dv: ['线索效应（无效减有效）', '总体正确率'], metric: 'posner_cue_effect_ms', metricLabel: '空间线索效应', metricHint: '线索与目标在同一响应画面，适合课堂演示；严格 SOA 研究需专门时序校准。', practice: 6, test: 36, response: 'lr' },
    { id: 'signal-detection', title: '信号检测', category: '知觉判断', purpose: '观察在噪声背景中判断微弱信号时的命中、虚报与反应时。', theory: '信号检测理论区分敏感性与判断标准：同样的辨别能力下，不同反应标准会产生不同的命中/虚报模式。', design: '有信号与无信号试次交叉平衡；圆形纹理背景中判断是否有较亮小圆点。', keys: '有信号 F / 无信号 J', iv: ['信号是否存在'], dv: ['命中率', '虚报率', "敏感性 d'", '判断标准 c'], metric: 'signal_detection_dprime', metricLabel: "敏感性 d'", metricHint: '试次数少时使用连续性校正；不是感官能力等级或临床指标。', practice: 8, test: 40, response: 'present' },
    { id: 'n-back', title: 'N-back 工作记忆', category: '工作记忆', purpose: '观察持续更新工作记忆并判断当前项目是否匹配若干步之前项目时的表现。', theory: '要求持续保持并更新最近项目；以 1-back 与 2-back 区块比较不同更新负荷。', design: '每区块先提示规则并呈现 n 个无需作答的准备字母，再逐个呈现需作答字母。', keys: '匹配 F / 不匹配 J', iv: ['工作记忆负荷（1-back/2-back）', '当前项目是否匹配'], dv: ['命中率', '虚报率', '反应时', '负荷差异'], metric: 'nback_load_cost_ms', metricLabel: '工作记忆负荷成本', metricHint: '只描述当前字母序列的更新与匹配表现，不等同于工作记忆容量或智力评分。', practice: 8, test: 48, response: 'match' },
    { id: 'task-switching', title: '任务切换', category: '执行控制', purpose: '观察在颜色判断与形状判断之间切换时产生的反应时间与准确率成本。', theory: '比较重复试次与切换试次，讨论任务规则重配置与执行控制成本。', design: '每题先给出颜色或形状规则提示，再呈现彩色几何图形；重复/切换交叉平衡。', keys: '颜色规则：红 F / 蓝 J；形状规则：圆 F / 方 J', iv: ['任务转移（重复/切换）', '当前规则（颜色/形状）'], dv: ['切换成本', '总体正确率', '条件反应时'], metric: 'task_switch_cost_ms', metricLabel: '任务切换成本', metricHint: '受规则熟悉度、提示阅读和键盘反应影响，不解释为执行功能等级。', practice: 8, test: 48, response: 'switch' }
  ];
  var DEF_MAP = {};
  DEFS.forEach(function (d) { DEF_MAP[d.id] = d; });

  /* ---------- 确定性随机与均衡单元格（移植自 core/hash.ts 与 experiments/index.ts） ---------- */
  function seededRandom(seed) {
    var state = 2166136261;
    for (var i = 0; i < seed.length; i += 1) state = Math.imul(state ^ seed.charCodeAt(i), 16777619);
    return function () {
      state = (state + 0x6d2b79f5) | 0;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(items, seed) {
    var random = seededRandom(seed), copy = items.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var j = Math.floor(random() * (i + 1)), tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
    }
    return copy;
  }
  function balancedCells(count, base) {
    var cells = [], per = Math.floor(count / base.length), i, j;
    for (i = 0; i < per; i += 1) for (j = 0; j < base.length; j += 1) cells.push(base[j]);
    for (i = count - cells.length, j = 0; i > 0; i -= 1, j += 1) cells.push(base[j % base.length]);
    return cells;
  }
  function seededRange(seed, min, max) { return min + Math.round(seededRandom(seed)() * (max - min)); }
  function pacingData(id, seedKey, noResponse) {
    var range = id === 'simple-rt' ? [800, 3000] : [400, 1000];
    return {
      fixationMs: seededRange(seedKey, range[0], range[1]),
      itiMs: seededRange(seedKey + ':iti', 300, 700),
      responseWindowMs: noResponse ? 1000 : 2500
    };
  }
  function plan(phase, condition, stimulusId, correctResponse, stimulus, data) {
    return { phase: phase, condition: condition, stimulusId: stimulusId, correctResponse: correctResponse, stimulus: stimulus, data: data || {} };
  }

  var STROOP = [
    { word: '红', color: '#d94841', key: 'f', name: 'red' },
    { word: '绿', color: '#2f9e44', key: 'j', name: 'green' },
    { word: '蓝', color: '#1971c2', key: 'k', name: 'blue' }
  ];
  var CHOICE_SETS = [
    { setSize: 2, keys: 'f|j', colors: [{ name: 'red', color: '#d94841', key: 'f' }, { name: 'blue', color: '#1971c2', key: 'j' }] },
    { setSize: 4, keys: 'f|g|j|k', colors: [{ name: 'red', color: '#d94841', key: 'f' }, { name: 'green', color: '#2f9e44', key: 'g' }, { name: 'blue', color: '#1971c2', key: 'j' }, { name: 'purple', color: '#7048e8', key: 'k' }] }
  ];
  var FLANKER_BASE = [
    { condition: 'congruent', direction: 'left' }, { condition: 'congruent', direction: 'right' },
    { condition: 'incongruent', direction: 'left' }, { condition: 'incongruent', direction: 'right' }
  ];
  var SIMON_COLORS = [{ name: 'red', color: '#d94841', key: 'f' }, { name: 'green', color: '#2f9e44', key: 'j' }];
  var SIMON_BASE = [
    { condition: 'compatible', position: 'left' }, { condition: 'compatible', position: 'right' },
    { condition: 'incompatible', position: 'left' }, { condition: 'incompatible', position: 'right' }
  ];
  var SEARCH_BASE = [], ANGLES = [0, 45, 90, 135], NBACK_LETTERS = ['B', 'C', 'F', 'H', 'K', 'L', 'P', 'R', 'T', 'Y'];
  ['feature', 'conjunction'].forEach(function (st) { [4, 8].forEach(function (sz) { [true, false].forEach(function (tp) { SEARCH_BASE.push({ searchType: st, setSize: sz, targetPresent: tp }); }); }); });
  var POSNER_BASE = [];
  ['valid', 'invalid', 'neutral'].forEach(function (ct) { ['left', 'right'].forEach(function (pos) { POSNER_BASE.push({ cueType: ct, position: pos }); }); });

  function makePlans(id, phase, count, seed, cfg) {
    var p = phase === 'practice' ? 'p' : 't', i, cells, out = [];
    var pace = function (index, noResponse) { return pacingData(id, seed + '-' + phase + '-' + index, noResponse); };
    if (id === 'simple-rt') {
      for (i = 0; i < count; i += 1) out.push(plan(phase, 'target', 'rt-' + p + '-' + i, ' ', '●', Object.assign({ anticipationSensitive: true }, pace(i, false))));
      return out;
    }
    if (id === 'stroop-color-word') {
      var sc = [];
      for (i = 0; i < Math.floor(count / 6); i += 1) ['congruent', 'incongruent'].forEach(function (c) { for (var k = 0; k < 3; k += 1) sc.push({ condition: c, colorIndex: k }); });
      for (var r = count - sc.length, cur = 0; r > 0; r -= 1, cur += 1) sc.push({ condition: cur % 2 === 0 ? 'congruent' : 'incongruent', colorIndex: Math.floor(cur / 2) % 3 });
      return shuffle(sc, seed + '-' + p + '-shuffle').map(function (cell, index) {
        var target = STROOP[cell.colorIndex], distractor = STROOP[(cell.colorIndex + (index % 2 === 0 ? 1 : 2)) % 3], word = cell.condition === 'congruent' ? target : distractor;
        return plan(phase, cell.condition, 'stroop-' + p + '-' + index, target.key, word.word, Object.assign({ color: target.color, colorName: target.name, word: word.name, congruent: cell.condition === 'congruent' }, pace(index, false)));
      });
    }
    if (id === 'go-no-go') {
      var ratio = Number(cfg && cfg.goRatio != null ? cfg.goRatio : 0.7);
      var targets = Array.from({ length: count }, function (_, index) { return index / count < ratio ? 'go' : 'no-go'; });
      return shuffle(targets, seed + '-' + p + '-shuffle').map(function (t, index) {
        return plan(phase, t, 'gng-' + p + '-' + index, t === 'go' ? ' ' : null, t === 'go' ? '●' : '■', Object.assign({ targetType: t, anticipationSensitive: true }, pace(index, t === 'no-go')));
      });
    }
    if (id === 'choice-rt') {
      var cc = [];
      CHOICE_SETS.forEach(function (set) { for (var k = 0; k < set.colors.length; k += 1) cc.push({ setSize: set.setSize, colorIndex: k }); });
      return shuffle(balancedCells(count, cc), seed + '-' + p + '-shuffle').map(function (cell, index) {
        var set = CHOICE_SETS.filter(function (s) { return s.setSize === cell.setSize; })[0], target = set.colors[cell.colorIndex];
        return plan(phase, 'set-' + cell.setSize, 'choice-' + p + '-' + index, target.key, 'choice-circle', Object.assign({ setSize: cell.setSize, colorName: target.name, color: target.color, responseKeys: set.keys }, pace(index, false)));
      });
    }
    if (id === 'flanker') {
      return shuffle(balancedCells(count, FLANKER_BASE), seed + '-' + p + '-shuffle').map(function (cell, index) {
        return plan(phase, cell.condition, 'flanker-' + p + '-' + index, cell.direction === 'left' ? 'f' : 'j', 'arrows', Object.assign({ direction: cell.direction, flankerCompatible: cell.condition === 'congruent' }, pace(index, false)));
      });
    }
    if (id === 'simon') {
      return shuffle(balancedCells(count, SIMON_BASE), seed + '-' + p + '-shuffle').map(function (cell, index) {
        var color = (cell.condition === 'compatible') === (cell.position === 'left') ? SIMON_COLORS[0] : SIMON_COLORS[1];
        return plan(phase, cell.condition, 'simon-' + p + '-' + index, color.key, 'simon-circle', Object.assign({ position: cell.position, colorName: color.name, color: color.color }, pace(index, false)));
      });
    }
    if (id === 'visual-search') {
      return shuffle(balancedCells(count, SEARCH_BASE), seed + '-' + p + '-shuffle').map(function (cell, index) {
        return plan(phase, cell.searchType + '-' + cell.setSize, 'search-' + p + '-' + index, cell.targetPresent ? 'j' : 'f', 'search-display', Object.assign({ searchType: cell.searchType, setSize: cell.setSize, targetPresent: cell.targetPresent }, pace(index, false)));
      });
    }
    if (id === 'mental-rotation') {
      var rc = [];
      for (i = 0; i < Math.floor(count / 8); i += 1) [true, false].forEach(function (same) { ANGLES.forEach(function (angle) { rc.push({ same: same, angle: angle }); }); });
      for (var rr = count - rc.length, rc2 = 0; rr > 0; rr -= 1, rc2 += 1) rc.push({ same: rc2 % 2 === 0, angle: ANGLES[Math.floor(rc2 / 2) % 4] });
      return shuffle(rc, seed + '-' + p + '-shuffle').map(function (cell, index) {
        return plan(phase, (cell.same ? 'same' : 'mirror') + '-' + cell.angle, 'rotation-' + p + '-' + index, cell.same ? 'f' : 'j', 'geometry', Object.assign({ angle: cell.angle, same: cell.same }, pace(index, false)));
      });
    }
    if (id === 'posner-cueing') {
      return shuffle(balancedCells(count, POSNER_BASE), seed + '-' + p + '-shuffle').map(function (cell, index) {
        var cuePos = cell.cueType === 'valid' ? cell.position : cell.cueType === 'invalid' ? (cell.position === 'left' ? 'right' : 'left') : 'neutral';
        return plan(phase, cell.cueType, 'posner-' + p + '-' + index, cell.position === 'left' ? 'f' : 'j', 'posner-target', Object.assign({ cueType: cell.cueType, cuePosition: cuePos, position: cell.position, cueMs: 300 }, pace(index, false)));
      });
    }
    if (id === 'signal-detection') {
      return shuffle(balancedCells(count, [true, false]), seed + '-' + p + '-shuffle').map(function (signal, index) {
        return plan(phase, signal ? 'signal' : 'noise', 'sd-' + p + '-' + index, signal ? 'f' : 'j', signal ? 'signal-present' : 'signal-absent', Object.assign({ signalPresent: signal }, pace(index, false)));
      });
    }
    if (id === 'n-back') {
      var blockCount = phase === 'practice' ? 2 : 4;
      var levels = shuffle(balancedCells(blockCount, [1, 2]), seed + '-' + p + '-levels');
      var blockSizes = Array.from({ length: blockCount }, function (_, index) { return Math.floor(count / blockCount) + (index < count % blockCount ? 1 : 0); });
      var random = seededRandom(seed + '-' + p + ':letters');
      levels.forEach(function (n, blockIndex) {
        var nTrials = blockSizes[blockIndex];
        if (nTrials <= 0) return;
        var leadIn = Array.from({ length: n }, function () { return NBACK_LETTERS[Math.floor(random() * NBACK_LETTERS.length)]; });
        var seq = leadIn.slice();
        for (var t = 0; t < nTrials; t += 1) {
          var shouldMatch = t % 2 === 0, previous = seq[seq.length - n];
          var letter = NBACK_LETTERS[Math.floor(random() * NBACK_LETTERS.length)];
          if (shouldMatch) letter = previous;
          else if (letter === previous) letter = NBACK_LETTERS[(NBACK_LETTERS.indexOf(letter) + 1) % NBACK_LETTERS.length];
          seq.push(letter);
          var match = letter === previous, index = out.length;
          out.push(plan(phase, n + '-back', 'nback-' + p + '-' + index, match ? 'f' : 'j', letter, Object.assign({ n: n, letter: letter, match: match, ruleCue: t === 0, leadInLetters: t === 0 ? leadIn.join('|') : '', blockIndex: blockIndex }, pace(index, false))));
        }
      });
      return out;
    }
    if (id === 'task-switching') {
      var switchTypes = shuffle(balancedCells(count, ['repeat', 'switch']), seed + '-' + p + '-types');
      var firstRepeat = switchTypes.indexOf('repeat');
      if (firstRepeat > 0) { var tmp = switchTypes[0]; switchTypes[0] = switchTypes[firstRepeat]; switchTypes[firstRepeat] = tmp; }
      var features = shuffle(balancedCells(count, [
        { color: 'red', shape: 'circle' }, { color: 'red', shape: 'square' },
        { color: 'blue', shape: 'circle' }, { color: 'blue', shape: 'square' }
      ]), seed + '-' + p + '-features');
      var rule = seededRandom(seed + '-' + p + ':rule')() < 0.5 ? 'color' : 'shape';
      return switchTypes.map(function (switchType, index) {
        if (index > 0 && switchType === 'switch') rule = rule === 'color' ? 'shape' : 'color';
        var f = features[index];
        var correct = rule === 'color' ? (f.color === 'red' ? 'f' : 'j') : (f.shape === 'circle' ? 'f' : 'j');
        return plan(phase, switchType, 'switch-' + p + '-' + index, correct, rule + ':' + f.color + ':' + f.shape, Object.assign({ rule: rule, switchType: switchType, colorName: f.color, shape: f.shape }, pace(index, false)));
      });
    }
    return out;
  }
  function generateTrials(id, seed, cfg) {
    var def = DEF_MAP[id];
    if (!def) return [];
    cfg = cfg || {};
    var practice = Number(cfg.practiceTrials || def.practice), test = Number(cfg.testTrials || def.test);
    return makePlans(id, 'practice', practice, seed, cfg).concat(makePlans(id, 'test', test, seed, cfg));
  }

  /* ---------- 程序化刺激（均为原创几何/文字绘制） ---------- */
  var ROTATION_PATH = 'M 12 12 H 46 V 28 H 30 V 68 H 12 Z';
  var SEARCH_SLOTS = [45, 135, 225, 315, 0, 90, 180, 270];
  function safeColor(c) { return /^#[0-9a-f]{6}$/i.test(String(c || '')) ? c : '#1f2933'; }
  function stimulusMarkup(planObj, id) {
    var d = planObj.data, s = planObj.stimulus;
    if (s === '●' || s === '■') return '<div class="labGng ' + (s === '●' ? 'go' : 'nogo') + '">' + s + '</div>';
    if (s === 'choice-circle') return '<div class="labCircle" style="background:' + safeColor(d.color) + '"></div>';
    if (s === 'arrows') {
      var target = d.direction === 'left' ? '←' : '→', flank = d.flankerCompatible ? target : (d.direction === 'left' ? '→' : '←');
      return '<div class="labFlanker"><span>' + [flank, flank, target, flank, flank].map(function (a, i) { return '<b class="' + (i === 2 ? 't' : 'f') + '">' + a + '</b>'; }).join('') + '</span></div>';
    }
    if (s === 'simon-circle') return '<div class="labSimon ' + d.position + '"><div class="labCircle" style="background:' + safeColor(d.color) + '"></div></div>';
    if (s === 'search-display') {
      var size = d.setSize === 8 ? 8 : 4, items = [];
      if (d.targetPresent) items.push('target');
      var toggle = 0;
      while (items.length < size) items.push(d.searchType === 'feature' ? 'green-circle' : ((toggle += 1) % 2 === 1 ? 'red-square' : 'green-circle'));
      var orderedItems = shuffle(items, planObj.stimulusId + '-items'), orderedSlots = shuffle(SEARCH_SLOTS.slice(0, size), planObj.stimulusId + '-slots');
      var shapes = orderedItems.map(function (item, index) {
        var deg = orderedSlots[index] * Math.PI / 180, cx = Math.round((180 + 118 * Math.cos(deg)) * 10) / 10, cy = Math.round((180 + 118 * Math.sin(deg)) * 10) / 10;
        if (item === 'red-square') return '<rect x="' + (cx - 20) + '" y="' + (cy - 20) + '" width="40" height="40" fill="#d94841"/>';
        return '<circle cx="' + cx + '" cy="' + cy + '" r="20" fill="' + (item === 'green-circle' ? '#2f9e44' : '#d94841') + '"/>';
      }).join('');
      return '<svg class="labSearch" viewBox="0 0 360 360" role="img" aria-label="程序化搜索陈列">' + shapes + '</svg>';
    }
    if (s === 'geometry') {
      var half = Math.round((d.angle / 2) * 10) / 10;
      return '<svg class="labRotation" viewBox="0 0 300 120" role="img" aria-label="左右两组几何图形">' +
        '<g transform="translate(34 26) rotate(' + (-half) + ' 29 40)"><path d="' + ROTATION_PATH + '"/></g>' +
        '<g transform="translate(230 26) ' + (d.same ? '' : 'scale(-1 1)') + 'rotate(' + half + ' 29 40)"><path d="' + ROTATION_PATH + '"/></g></svg>';
    }
    if (s === 'posner-target') {
      var left = d.position === 'left';
      return '<div class="labPosnerLine"><div class="labPosnerSlot ' + (left ? 'on' : '') + '">' + (left ? '<div class="labCircle small"></div>' : '') + '</div><span>＋</span><div class="labPosnerSlot ' + (left ? '' : 'on') + '">' + (left ? '' : '<div class="labCircle small"></div>') + '</div></div>';
    }
    if (s === 'signal-present' || s === 'signal-absent') return '<div class="labSignal ' + (d.signalPresent ? 'signal' : 'noise') + '"><span></span></div>';
    if (id === 'task-switching') {
      var color = d.colorName === 'red' ? '#d94841' : '#1971c2';
      var shapeSvg = d.shape === 'circle' ? '<circle cx="60" cy="60" r="38" fill="' + color + '"/>' : '<rect x="22" y="22" width="76" height="76" fill="' + color + '"/>';
      return '<div class="labSwitch"><span class="labSwitchRule">' + (d.rule === 'color' ? '颜色规则' : '形状规则') + '</span><svg viewBox="0 0 120 120" aria-label="彩色几何图形">' + shapeSvg + '</svg></div>';
    }
    if (id === 'stroop-color-word') return '<div class="labStroop" style="color:' + safeColor(d.color) + '">' + planObj.stimulus + '</div>';
    return '<div class="labLetter">' + planObj.stimulus + '</div>';
  }
  function cueMarkup(planObj) {
    var d = planObj.data, cue = d.cueType === 'neutral' ? '＋' : d.cuePosition === 'left' ? '←' : '→';
    return '<div class="labCue">' + cue + '</div>';
  }

  /* ---------- 描述性指标（移植自 experiments/index.ts） ---------- */
  function median(a) { if (!a.length) return null; var s = a.slice().sort(function (x, y) { return x - y; }), m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function linearSlope(points) {
    var valid = points.filter(function (p) { return p.y !== null && isFinite(p.y); });
    if (valid.length < 2) return null;
    var mx = mean(valid.map(function (p) { return p.x; })), my = mean(valid.map(function (p) { return p.y; }));
    var den = valid.reduce(function (s, p) { return s + (p.x - mx) ** 2; }, 0);
    return den ? valid.reduce(function (s, p) { return s + (p.x - mx) * (p.y - my); }, 0) / den : null;
  }
  function inverseNormalCdf(p) {
    p = Math.min(1 - 1e-7, Math.max(1e-7, p));
    var a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924];
    var b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857];
    var c = [-0.00778489400243029, -0.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878];
    var d = [0.00778469570904146, 0.32246712907004, 2.445134137143, 3.75440866190742], q, num, den;
    if (p < 0.02425) { q = Math.sqrt(-2 * Math.log(p)); num = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]); den = ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); return num / den; }
    if (p > 0.97575) return -inverseNormalCdf(1 - p);
    q = p - 0.5; var r = q * q;
    num = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q;
    den = ((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1;
    return num / den;
  }
  function correctedRate(success, total) { return total ? (success <= 0 ? 0.5 / total : success >= total ? 1 - 0.5 / total : success / total) : null; }
  function calcMetrics(id, rows) {
    var test = rows.filter(function (r) { return r.phase === 'test'; });
    var valid = test.filter(function (r) { return !r.excluded; });
    var conditions = {}, condNames = [];
    test.forEach(function (r) { if (condNames.indexOf(r.condition) < 0) condNames.push(r.condition); });
    condNames.forEach(function (name) {
      var cRows = test.filter(function (r) { return r.condition === name; });
      var rts = valid.filter(function (r) { return r.condition === name && r.correct && r.rtMs !== null; }).map(function (r) { return r.rtMs; });
      conditions[name] = { n: cRows.length, accuracy: cRows.length ? cRows.filter(function (r) { return r.correct; }).length / cRows.length * 100 : null, medianRtMs: median(rts) };
    });
    var rts = valid.filter(function (r) { return r.correct && r.rtMs !== null; }).map(function (r) { return r.rtMs; });
    var acc = test.length ? test.filter(function (r) { return r.correct; }).length / test.length * 100 : null;
    var diff = function (a, b) { return conditions[a] && conditions[b] && conditions[a].medianRtMs !== null && conditions[b].medianRtMs !== null ? conditions[a].medianRtMs - conditions[b].medianRtMs : null; };
    var values = {};
    if (id === 'simple-rt') { var sorted = rts.slice().sort(function (x, y) { return x - y; }); values.median_rt_ms = median(rts); values.rt_iqr_ms = sorted.length > 3 ? sorted[Math.floor(sorted.length * 0.75)] - sorted[Math.floor(sorted.length * 0.25)] : null; }
    else if (id === 'stroop-color-word') values.stroop_interference_ms = diff('incongruent', 'congruent');
    else if (id === 'go-no-go') { values.go_accuracy = conditions.go ? conditions.go.accuracy : null; values.no_go_accuracy = conditions['no-go'] ? conditions['no-go'].accuracy : null; values.no_go_false_alarm = conditions['no-go'] && conditions['no-go'].accuracy !== null ? 100 - conditions['no-go'].accuracy : null; }
    else if (id === 'choice-rt') values.choice_cost_ms = diff('set-4', 'set-2');
    else if (id === 'flanker') values.flanker_effect_ms = diff('incongruent', 'congruent');
    else if (id === 'simon') values.simon_effect_ms = diff('incompatible', 'compatible');
    else if (id === 'visual-search') {
      var slopeFor = function (type) { return linearSlope(Object.keys(conditions).filter(function (k) { return k.indexOf(type + '-') === 0; }).map(function (k) { return { x: Number(k.split('-').pop()), y: conditions[k].medianRtMs }; })); };
      values.feature_slope_ms_per_item = slopeFor('feature'); values.conjunction_slope_ms_per_item = slopeFor('conjunction');
    }
    else if (id === 'posner-cueing') values.posner_cue_effect_ms = diff('invalid', 'valid');
    else if (id === 'signal-detection') {
      var sig = test.filter(function (r) { return r.data.signalPresent === true; }), noi = test.filter(function (r) { return r.data.signalPresent === false; });
      var hr = correctedRate(sig.filter(function (r) { return r.response === 'f'; }).length, sig.length), far = correctedRate(noi.filter(function (r) { return r.response === 'f'; }).length, noi.length);
      if (hr !== null && far !== null) { var zh = inverseNormalCdf(hr), zf = inverseNormalCdf(far); values.signal_detection_dprime = zh - zf; values.signal_detection_criterion = -0.5 * (zh + zf); values.hit_rate = hr * 100; values.false_alarm_rate = far * 100; }
    }
    else if (id === 'n-back') {
      var match = test.filter(function (r) { return r.data.match === true; }), non = test.filter(function (r) { return r.data.match === false; });
      values.nback_load_cost_ms = diff('2-back', '1-back');
      values.nback_hit_rate = match.length ? match.filter(function (r) { return r.response === 'f'; }).length / match.length * 100 : null;
      values.nback_false_alarm_rate = non.length ? non.filter(function (r) { return r.response === 'f'; }).length / non.length * 100 : null;
    }
    else if (id === 'task-switching') values.task_switch_cost_ms = diff('switch', 'repeat');
    else values.rotation_slope_ms_per_degree = linearSlope(Object.keys(conditions).map(function (k) { return { x: Number(k.split('-').pop()), y: conditions[k].medianRtMs }; }));
    values.accuracy = acc;
    var flags = [];
    if (!valid.length) flags.push('无有效正式试次');
    if (test.length && acc < 50) flags.push('正确率偏低');
    return { values: values, conditions: conditions, byMetric: { median_rt_ms: '毫秒', rt_iqr_ms: '毫秒', accuracy: '%' }, qualityFlags: flags };
  }

  /* ---------- 样式（模块内注入，不改动站点样式文件） ---------- */
  function injectStyle() {
    if (typeof document === 'undefined' || document.getElementById('psylab-port-style')) return;
    var st = document.createElement('style'); st.id = 'psylab-port-style';
    st.textContent = '.labHall{margin:14px 0}.labHall h3{font-size:16px;margin:10px 0}.labGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}.labCard{border:1px solid #dbe4f0;border-radius:10px;padding:10px 12px;background:#fff;cursor:pointer;text-align:left;font:inherit;color:#1f2933}.labCard:hover,.labCard:focus{border-color:#539ee4;box-shadow:0 2px 10px rgba(83,158,228,.15)}.labCard b{display:block;font-size:14px}.labCard small{display:block;color:#64748b;margin-top:4px;line-height:1.4}.labStage{border:1px solid #dbe4f0;border-radius:12px;background:#fff;min-height:300px;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;text-align:center;gap:12px}.labKeys{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.labKeys span{border:1px solid #cbd5e1;border-radius:6px;padding:3px 8px;font-size:12px;color:#475569}.labCircle{width:64px;height:64px;border-radius:50%}.labCircle.small{width:26px;height:26px}.labGng{font-size:80px;line-height:1}.labGng.nogo{color:#475569}.labFlanker{font-size:48px;letter-spacing:6px}.labFlanker .f{color:#94a3b8}.labFlanker .t{color:#111827}.labSimon{width:220px;display:flex;justify-content:space-between;align-items:center}.labSearch,.labRotation{width:min(300px,90%);height:auto}.labStroop{font-size:64px;font-weight:700}.labLetter{font-size:72px;font-weight:700;letter-spacing:4px}.labPosnerLine{display:flex;align-items:center;gap:24px;font-size:24px;color:#94a3b8}.labPosnerSlot{width:80px;height:80px;border:1px dashed #cbd5e1;border-radius:8px;display:flex;align-items:center;justify-content:center}.labSignal{width:150px;height:150px;border-radius:50%;background:repeating-linear-gradient(45deg,#e2e8f0 0 4px,#cbd5e1 4px 8px);position:relative;display:flex;align-items:center;justify-content:center}.labSignal.signal span{width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 6px #64748b}.labSwitch{display:flex;flex-direction:column;align-items:center;gap:8px}.labSwitchRule{font-size:14px;color:#475569;border:1px solid #cbd5e1;border-radius:6px;padding:2px 10px}.labSwitch svg{width:120px;height:120px}.labCue{font-size:56px;font-weight:700;color:#1971c2}.labBar{display:flex;justify-content:space-between;align-items:center;width:100%;font-size:12px;color:#64748b}.labMsg{font-size:22px;min-height:28px}.labMsg.ok{color:#2f9e44}.labMsg.err{color:#d94841}.labResult{width:100%;max-width:520px;text-align:left;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px}.labResult table{width:100%;border-collapse:collapse;font-size:13px}.labResult td{padding:5px 4px;border-bottom:1px solid #e2e8f0}.labResult td:last-child{text-align:right;font-weight:600}.labBtns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.labBtns button{padding:6px 12px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;font:inherit;cursor:pointer}.labBtns button.primary{background:#539ee4;border-color:#539ee4;color:#fff}.labNote{font-size:12px;color:#64748b;line-height:1.6;max-width:520px}';
    document.head.appendChild(st);
  }

  /* ---------- 运行器 ---------- */
  function start(id, mount, onExit) {
    var def = DEF_MAP[id];
    if (!def || !mount) return null;
    injectStyle();
    var seed = 'brainlab-' + id + '-' + Date.now().toString(36);
    var plans = generateTrials(id, seed);
    var practice = plans.filter(function (p) { return p.phase === 'practice'; });
    var test = plans.filter(function (p) { return p.phase === 'test'; });
    var index = 0, phase = 'practice', records = [], timers = [], stopped = false, startTime = 0, responseOpen = false, anticipation = false;

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function later(fn, ms) { var t = setTimeout(function () { if (!stopped) fn(); }, ms); timers.push(t); return t; }
    function stop() { stopped = true; clearTimers(); document.removeEventListener('keydown', onKey); }

    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
    function btns(items) { return '<div class="labBtns">' + items.map(function (b) { return '<button type="button" class="' + (b.primary ? 'primary' : '') + '" data-act="' + b.act + '">' + esc(b.label) + '</button>'; }).join('') + '</div>'; }
    function wire() {
      Array.prototype.forEach.call(mount.querySelectorAll('[data-act]'), function (b) {
        b.onclick = function () {
          var act = b.getAttribute('data-act');
          if (act === 'exit') { stop(); if (onExit) onExit(); }
          else if (act === 'start-practice') { index = 0; phase = 'practice'; records = []; runTrial(); }
          else if (act === 'retry-practice') { index = 0; phase = 'practice'; records = []; runTrial(); }
          else if (act === 'begin-test') { index = 0; phase = 'test'; records = []; runTrial(); }
          else if (act === 'restart') { start(id, mount, onExit); }
          else if (act === 'respond') respond(b.getAttribute('data-key'));
          else if (act === 'download') download();
        };
      });
    }
    function download() {
      try {
        var payload = { experimentId: id, title: def.title, seed: seed, exportedAt: new Date().toISOString(), trials: records, metrics: calcMetrics(id, records), note: '仅本地描述性结果，不含身份信息，不作诊断或能力评分。' };
        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'brainlab-' + id + '.json'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      } catch (e) { /* 本地文件下载受限时静默 */ }
    }
    function keyChoices(planObj) {
      if (def.response === 'color') return [{ key: 'f', label: 'F 红' }, { key: 'j', label: 'J 绿' }, { key: 'k', label: 'K 蓝' }, { key: 'g', label: 'G 紫' }].filter(function (c, i) { return id !== 'choice-rt' || planObj.data.setSize === 4 || c.key !== 'g' && c.key !== 'k'; });
      if (def.response === 'lr') return [{ key: 'f', label: 'F 左' }, { key: 'j', label: 'J 右' }];
      if (def.response === 'rg') return [{ key: 'f', label: 'F 红' }, { key: 'j', label: 'J 绿' }];
      if (def.response === 'present') return [{ key: 'f', label: 'F 无/没有' }, { key: 'j', label: 'J 有/找到' }];
      if (def.response === 'same') return [{ key: 'f', label: 'F 同形' }, { key: 'j', label: 'J 镜像' }];
      if (def.response === 'match') return [{ key: 'f', label: 'F 匹配' }, { key: 'j', label: 'J 不匹配' }];
      if (def.response === 'switch') return [{ key: 'f', label: 'F' }, { key: 'j', label: 'J' }];
      if (def.response === 'space') return [{ key: ' ', label: '空格' }, { key: 'wait', label: '不按（No-Go）' }];
      return [];
    }
    function intro() {
      mount.innerHTML = '<article><h1>' + esc(def.title) + '</h1><div class="meta">' + esc(def.category) + '　·　开放层课堂范式　·　移植自 PsyLab Classroom</div>' +
        '<p><b>目的：</b>' + esc(def.purpose) + '</p><p><b>背景：</b>' + esc(def.theory) + '</p><p><b>设计：</b>' + esc(def.design) + '</p>' +
        '<p><b>按键：</b>' + esc(def.keys) + '</p>' +
        '<p class="labNote">自变量：' + def.iv.map(esc).join('、') + '；因变量：' + def.dv.map(esc).join('、') + '。含练习阶段（逐题反馈）与正式阶段（无反馈），可随时退出；结果仅描述本次任务表现，受设备与输入延迟影响，不用于诊断、排名或能力评估。</p>' +
        btns([{ act: 'start-practice', label: '开始练习（' + practice.length + ' 题）', primary: true }, { act: 'exit', label: '返回实验目录' }]) + '</article>';
      wire();
    }
    function transition() {
      var ok = records.filter(function (r) { return r.correct; }).length;
      mount.innerHTML = '<article><h1>练习结束</h1><p>练习正确率 ' + (records.length ? Math.round(ok / records.length * 100) : 0) + '%。正式阶段共 ' + test.length + ' 题，不再显示对错反馈。</p>' +
        '<p class="labNote">请确认已理解按键规则；浏览器反应时受设备与输入延迟影响，结果只描述本次任务表现。</p>' +
        btns([{ act: 'begin-test', label: '开始正式测试', primary: true }, { act: 'retry-practice', label: '再练一次' }, { act: 'exit', label: '退出实验' }]) + '</article>';
      wire();
    }
    function feedbackText(rec) {
      if (rec.anticipation) return '按早了';
      if (rec.timedOut) return '未响应';
      return rec.correct ? '正确' : '再看看规则';
    }
    function results() {
      var m = calcMetrics(id, records), key = def.metric, val = m.values[key];
      var pretty = typeof val === 'number' ? (Math.round(val * 100) / 100).toLocaleString('zh-CN') : '数据不足';
      var unit = { accuracy: '%', 'no_go_accuracy': '%', 'hit_rate': '%', 'false_alarm_rate': '%', 'nback_hit_rate': '%', 'nback_false_alarm_rate': '%', 'signal_detection_criterion': '', 'signal_detection_dprime': '', 'rotation_slope_ms_per_degree': ' ms/度', 'feature_slope_ms_per_item': ' ms/项', 'conjunction_slope_ms_per_item': ' ms/项' }[key] || (key.indexOf('ms') >= 0 ? ' ms' : '');
      var rows = Object.keys(m.values).filter(function (k) { return typeof m.values[k] === 'number'; }).map(function (k) { return '<tr><td>' + esc(k.replace(/_/g, ' ')) + '</td><td>' + (Math.round(m.values[k] * 100) / 100) + '</td></tr>'; }).join('');
      mount.innerHTML = '<article><h1>' + esc(def.title) + ' · 本次描述性结果</h1>' +
        '<div class="labResult"><p><b>' + esc(def.metricLabel) + '：</b>' + esc(pretty + unit) + '</p><p class="labNote">' + esc(def.metricHint) + '</p>' +
        '<table><tbody>' + rows + '</tbody></table>' +
        (m.qualityFlags.length ? '<p class="labNote">数据质量提示：' + m.qualityFlags.map(esc).join('、') + '</p>' : '') + '</div>' +
        '<p class="labNote">以上仅为本次浏览器任务的描述性统计。条件差异不等于因果或个人能力标签；不用于诊断、测脑、治疗或保证训练提升，也不做跨设备排名。可下载本地结果包（不含姓名等身份信息）。</p>' +
        btns([{ act: 'download', label: '下载本次结果 JSON' }, { act: 'restart', label: '重做本范式' }, { act: 'exit', label: '返回实验目录', primary: true }]) + '</article>';
      wire();
    }
    function respond(key) {
      if (!responseOpen) {
        if (id === 'simple-rt' || id === 'go-no-go') {
          var curPractice = practice[index];
          if (curPractice && curPractice.data.anticipationSensitive) anticipation = true;
        }
        return;
      }
      responseOpen = false;
      clearTimers();
      var list = phase === 'practice' ? practice : test;
      var planObj = list[index], rt = Math.round(performance.now() - startTime);
      var correct;
      if (key === 'wait') correct = planObj.correctResponse === null;
      else correct = key === planObj.correctResponse;
      var rec = { phase: phase, condition: planObj.condition, stimulusId: planObj.stimulusId, correctResponse: planObj.correctResponse, response: key === 'wait' ? null : key, rtMs: key === 'wait' ? null : rt, correct: correct, anticipation: false, timedOut: false, excluded: false, data: planObj.data };
      records.push(rec);
      if (phase === 'practice') {
        mount.querySelector('.labMsg').className = 'labMsg ' + (correct ? 'ok' : 'err');
        mount.querySelector('.labMsg').textContent = feedbackText(rec);
        later(function () { index += 1; runTrial(); }, 650);
      } else {
        later(function () { index += 1; runTrial(); }, planObj.data.itiMs || 500);
      }
    }
    function onKey(e) {
      if (stopped) return;
      var k = e.key === ' ' ? ' ' : String(e.key || '').toLowerCase();
      if (k === 'escape') { stop(); if (onExit) onExit(); return; }
      var allowed = ['f', 'g', 'j', 'k', ' '];
      if (allowed.indexOf(k) < 0) return;
      e.preventDefault();
      respond(k);
    }
    function runTrial() {
      if (stopped) return;
      var list = phase === 'practice' ? practice : test;
      if (index >= list.length) { phase === 'practice' ? transition() : results(); return; }
      var planObj = list[index], d = planObj.data;
      responseOpen = false; anticipation = false;
      var keys = keyChoices(planObj);
      mount.innerHTML = '<div class="labStage">' +
        '<div class="labBar"><span>' + esc(def.title) + ' · ' + (phase === 'practice' ? '练习' : '正式') + ' ' + (index + 1) + ' / ' + list.length + '</span><button type="button" data-act="exit">退出 (Esc)</button></div>' +
        '<div class="labMsg"></div><div class="labContent"></div>' +
        '<div class="labKeys">' + keys.map(function (c) { return '<span>' + esc(c.label) + '</span>'; }).join('') + '</div>' +
        '<div class="labBtns">' + keys.map(function (c) { return '<button type="button" data-act="respond" data-key="' + esc(c.key) + '">' + esc(c.label) + '</button>'; }).join('') + '</div>' +
        '</div>';
      wire();
      var content = mount.querySelector('.labContent');
      var showStimulus = function () {
        content.innerHTML = stimulusMarkup(planObj, id);
        responseOpen = true;
        startTime = performance.now();
        later(function () {
          if (!responseOpen) return;
          responseOpen = false;
          var rec = { phase: phase, condition: planObj.condition, stimulusId: planObj.stimulusId, correctResponse: planObj.correctResponse, response: null, rtMs: null, correct: planObj.correctResponse === null, anticipation: false, timedOut: true, excluded: false, data: d };
          records.push(rec);
          if (phase === 'practice') {
            mount.querySelector('.labMsg').className = 'labMsg err'; mount.querySelector('.labMsg').textContent = planObj.correctResponse === null ? '正确（成功抑制）' : '未响应';
            later(function () { index += 1; runTrial(); }, 650);
          } else later(function () { index += 1; runTrial(); }, d.itiMs || 500);
        }, d.responseWindowMs || 2500);
      };
      var afterFixation = function () {
        if (d.ruleCue && d.leadInLetters) {
          content.innerHTML = '<div><p>本区块规则：' + esc(d.n) + '-back</p><p class="labNote">准备字母（不需作答）：' + esc(d.leadInLetters.replace(/\|/g, ' ')) + '</p></div>';
          later(showStimulus, 1800);
        } else if (d.cueMs) {
          content.innerHTML = cueMarkup(planObj);
          later(showStimulus, d.cueMs);
        } else showStimulus();
      };
      content.innerHTML = '<div class="labCue">＋</div>';
      later(afterFixation, d.fixationMs || 700);
    }
    document.addEventListener('keydown', onKey);
    intro();
    return { stop: stop };
  }

  root.BrainLabExperiments = {
    definitions: DEFS,
    generateTrials: generateTrials,
    calcMetrics: calcMetrics,
    stimulusMarkup: stimulusMarkup,
    start: start,
    source: 'byJming/psylab-classroom（Apache-2.0 / CC0）'
  };
})(typeof window !== 'undefined' ? window : globalThis);
