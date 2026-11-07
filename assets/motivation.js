(function () {
  var STAGES = {
    "科学家": ["求学", "受挫", "坚持", "突破", "发表", "承认", "传承"],
    "物理学家": ["求学", "质疑", "实验", "突破", "争议", "确立", "传承"],
    "政治家": ["立志", "挫折", "坚持", "转机", "攻坚", "胜利", "传承"],
    "军事家": ["立志", "受挫", "练兵", "奇袭", "坚持", "决胜", "传承"],
    "历史学家": ["立志", "游历", "考证", "受挫", "坚持", "成书", "传承"]
  };
  var HISTORY = {
    jc01: { kind: "科学家", name: "柯西", msgs: [
      "柯西少年时专心数学，常独自演算到深夜。",
      "他早期的论文曾被同行忽视。",
      "他坚持把微积分的基础严格化。",
      "他建立极限、连续、收敛的严格定义。",
      "他一生发表大量论文，也经历政治动荡。",
      "他的分析严格化影响后世数学。",
      "柯西序列、柯西积分都以他的名字命名。"
    ] },
    jc02: { kind: "物理学家", name: "牛顿", msgs: [
      "牛顿少年时在乡下读书，喜欢动手做模型。",
      "1665年瘟疫停课，他回乡独自思考。",
      "他坚持研究运动与变化率。",
      "他建立微积分的基本思想。",
      "他与莱布尼茨的微积分优先权之争持续多年。",
      "《自然哲学的数学原理》确立经典力学。",
      "牛顿的方法成为现代科学的基础。"
    ] },
    jc03: { kind: "科学家", name: "黎曼", msgs: [
      "黎曼少年时体弱，却坚持学习数学。",
      "他在哥廷根听高斯讲课，受到启发。",
      "他长期思考几何与函数的基础。",
      "他提出黎曼积分与黎曼几何。",
      "他的思想起初并不容易被接受。",
      "黎曼几何后来成为相对论的数学工具。",
      "积分、曲面与几何中都留下了他的名字。"
    ] },
    jc04: { kind: "科学家", name: "高斯", msgs: [
      "高斯少年时展现出惊人的数学天赋。",
      "他长期坚持每天记录数学想法。",
      "他解决正十七边形尺规作图难题。",
      "他建立最小二乘法与数论基础。",
      "他治学严谨，许多成果迟迟不发表。",
      "《算术研究》奠定现代数论。",
      "高斯被称为“数学王子”。"
    ] },
    jc05: { kind: "科学家", name: "阿基米德", msgs: [
      "阿基米德少年赴亚历山大求学。",
      "他长期研究面积、体积与杠杆。",
      "他坚持用穷竭法逼近圆周与曲面。",
      "他发现浮力原理与杠杆原理。",
      "罗马围城时，他仍沉迷几何研究。",
      "他的方法成为积分思想的先驱。",
      "阿基米德成为古代科学精神的象征。"
    ] },
    jc06: { kind: "科学家", name: "欧拉", msgs: [
      "欧拉少年时勤奋好学，早年进入巴塞尔大学。",
      "他后来一只眼失明，仍坚持研究。",
      "他长期高产写作，处理无数数学问题。",
      "他建立函数记号、欧拉公式与图论。",
      "他晚年双目失明，仍口述论文。",
      "他的著作影响几乎所有数学分支。",
      "欧拉被称为“最多产的数学家”。"
    ] },
    jc07: { kind: "科学家", name: "莱布尼茨", msgs: [
      "莱布尼茨少年时广泛阅读，兴趣横跨哲学与数学。",
      "他长期思考符号与推理的规律。",
      "他独立创立微积分记号。",
      "他与牛顿发生微积分优先权之争。",
      "他坚持推广简洁的微分记号。",
      "他的记号成为现代微积分通用语言。",
      "莱布尼茨的思想影响逻辑学与计算机科学。"
    ] },
    jc08: { kind: "科学家", name: "凯莱", msgs: [
      "凯莱少年时喜欢计算与谜题。",
      "他长期从事律师工作，业余坚持数学。",
      "他系统研究矩阵运算。",
      "他建立矩阵代数与凯莱-哈密顿定理。",
      "他的工作起初少有人关注。",
      "矩阵后来成为线性代数的核心工具。",
      "凯莱成为矩阵理论的奠基人之一。"
    ] },
    jc09: { kind: "物理学家", name: "哈密顿", msgs: [
      "哈密顿少年时自学多种语言与数学。",
      "他长期思考光学与力学的统一。",
      "他提出哈密顿原理与四元数。",
      "四元数起初遭到不少质疑。",
      "他坚持推广四元数与向量思想。",
      "哈密顿量成为现代物理的核心概念。",
      "他的思想连接了数学与物理。"
    ] },
    jc10: { kind: "科学家", name: "华罗庚", msgs: [
      "华罗庚少年家境贫寒，自学数学。",
      "他因伤寒留下腿疾，仍坚持研究。",
      "他在杂货店当学徒时发表论文。",
      "他被熊庆来发现，进入清华。",
      "他坚持研究数论与矩阵几何。",
      "他成为世界著名数学家。",
      "他回国培养了大批数学人才。"
    ] },
    jc11: { kind: "科学家", name: "冯·诺依曼", msgs: [
      "冯·诺依曼少年时记忆力惊人，广泛阅读。",
      "他长期研究数学基础与算子理论。",
      "他提出冯·诺依曼代数与博弈论。",
      "他参与早期计算机设计。",
      "他的兴趣横跨数学、物理与计算。",
      "冯·诺依曼体系影响现代计算机。",
      "他成为跨学科研究的典范。"
    ] },
    jc12: { kind: "科学家", name: "陈景润", msgs: [
      "陈景润少年时沉默寡言，却痴迷数学。",
      "他在艰苦条件下坚持研究数论。",
      "他长期攻关哥德巴赫猜想。",
      "他经历疾病与生活困难，仍不放弃。",
      "1966年，他证明“1+2”。",
      "他的成果震动国际数学界。",
      "陈景润成为坚持与专注的象征。"
    ] },
    gs01: { kind: "政治家", name: "华盛顿", msgs: [
      "1775年，华盛顿在剑桥接手缺枪少弹的民兵。",
      "长岛战败后，他保存力量，没有解散军队。",
      "圣诞夜渡特拉华河，特伦顿小胜扭转士气。",
      "萨拉托加大捷让战争迎来转折。",
      "福吉谷寒冬缺衣少食，他仍坚持训练军队。",
      "约克镇合围，他把力量集中到最后一点。",
      "1783年和约签订，1787年制宪，美国建国。"
    ] },
    gs02: { kind: "物理学家", name: "拉格朗日", msgs: [
      "拉格朗日少年时家境富裕，却选择数学。",
      "他长期研究变分法与力学。",
      "他建立分析力学体系。",
      "他的《分析力学》几乎不用几何图。",
      "他坚持用统一方法处理复杂运动。",
      "拉格朗日方程成为力学核心工具。",
      "他的思想影响数学与物理。"
    ] },
    gs03: { kind: "政治家", name: "林肯", msgs: [
      "林肯年轻时经商失败，债务缠身。",
      "他多次竞选公职，屡败屡战。",
      "1858年，他与道格拉斯辩论奴隶制。",
      "南北矛盾激化，国家面临分裂。",
      "他坚持反对奴隶制扩张。",
      "1865年，他推动废除奴隶制并维护联邦统一。",
      "他成为美国历史上最受敬重的总统之一。"
    ] },
    gs04: { kind: "物理学家", name: "拉普拉斯", msgs: [
      "拉普拉斯少年时家境普通，靠才华进入学界。",
      "他长期研究天体力学与概率。",
      "他提出拉普拉斯方程与变换。",
      "他的工作连接数学、物理与统计。",
      "他坚持用数学描述宇宙运动。",
      "《天体力学》总结了他的长期研究。",
      "拉普拉斯成为概率与分析的桥梁。"
    ] },
    gs05: { kind: "政治家", name: "孙中山", msgs: [
      "少年孙中山立志“振兴中华”。",
      "1894年，他上书李鸿章，提出改革主张。",
      "上书未果后，他转向革命，组织多次起义。",
      "起义失败，他被迫流亡海外。",
      "流亡中他继续宣传革命、筹集力量。",
      "1911年辛亥革命成功，他推动建立共和。",
      "他“天下为公”的理想影响至今。"
    ] },
    gs06: { kind: "政治家", name: "丘吉尔", msgs: [
      "丘吉尔青年时多次考试失利，仍坚持从军写作。",
      "他通过写作和演讲积累影响力。",
      "1930年代，他反复警告纳粹德国的威胁。",
      "当时很多人主张绥靖，他一度被孤立。",
      "他坚持自己的判断，不随波逐流。",
      "二战中他领导英国坚持抵抗。",
      "他的演讲成为危难中鼓舞人心的力量。"
    ] },
    la01: { kind: "军事家", name: "孙武", msgs: [
      "孙武长期研究战争规律。",
      "他写成《孙子兵法》十三篇。",
      "他带着兵法见吴王阖闾。",
      "吴宫练兵，他坚持军令如山。",
      "他的做法一度引发争议。",
      "后来他辅佐吴国伐楚取胜。",
      "《孙子兵法》成为兵学经典。"
    ] },
    la02: { kind: "军事家", name: "韩信", msgs: [
      "韩信年轻时曾受胯下之辱。",
      "他投奔项梁、项羽，却未受重用。",
      "转投刘邦后，他多次献计。",
      "井陉之战，他背水列阵，置之死地而后生。",
      "他坚持自己的兵法判断，最终大破赵军。",
      "他成为刘邦夺取天下的关键将领。",
      "“背水一战”成为后世坚持与决断的典故。"
    ] },
    la03: { kind: "军事家", name: "拿破仑", msgs: [
      "拿破仑少年求学，专攻炮兵。",
      "法国大革命中，他凭战功崛起。",
      "他指挥多次战役，横扫欧洲。",
      "远征失败后，他被流放。",
      "他仍不放弃，重返巴黎发动“百日王朝”。",
      "滑铁卢战败，他再次退场。",
      "他的军事与法典影响深远。"
    ] },
    la04: { kind: "军事家", name: "亚历山大", msgs: [
      "亚历山大少年师从亚里士多德。",
      "他二十岁即位，开始远征。",
      "面对戈尔迪乌姆之结，他挥剑斩开。",
      "他率军东征波斯、埃及、印度。",
      "远征途中，他坚持推进目标。",
      "他建立横跨欧亚的帝国。",
      "他的远征促进东西方交流。"
    ] },
    la05: { kind: "历史学家", name: "司马迁", msgs: [
      "司马迁少年立志，要写一部贯通古今的史书。",
      "他游历各地，搜集遗闻旧事。",
      "父亲去世后，他继承遗志开始著史。",
      "因李陵事件，他遭受宫刑。",
      "他忍辱负重，把痛苦转化为写作动力。",
      "他最终完成《史记》。",
      "《史记》成为“史家之绝唱”。"
    ] },
    la06: { kind: "历史学家", name: "司马光", msgs: [
      "司马光少年立志读书，勤学不辍。",
      "他长期研读史书，想编一部简明通史。",
      "他采用编年体，按年逐月整理。",
      "编书过程中他面对大量争议与取舍。",
      "他坚持十九年，反复修改。",
      "他完成《资治通鉴》。",
      "这部史书成为后世治国理政的重要参考。"
    ] },
    la07: { kind: "历史学家", name: "修昔底德", msgs: [
      "修昔底德曾作为雅典将领参加伯罗奔尼撒战争。",
      "他因战败被流放。",
      "流亡期间，他走访双方阵营。",
      "他采访亲历者，比较不同说法。",
      "他坚持用证据核对事实。",
      "他写成《伯罗奔尼撒战争史》。",
      "他被视为实证史学的奠基人之一。"
    ] }
  };
  var DEFAULT_HISTORY = { kind: "政治家", name: "华盛顿", msgs: HISTORY.gs01.msgs };
  var TH = [0, 18, 36, 54, 72, 86, 100];
  var refs = null;

  function chapterId() {
    return (document.body && document.body.dataset.chapter) || "";
  }
  function chapterMeta() {
    var cid = chapterId();
    return (window.MANIFEST || []).filter(function (m) { return m.id === cid; })[0] || null;
  }
  function progress() {
    var cid = chapterId(), meta = chapterMeta(), n = meta ? meta.nsec : 0, done = 0;
    var mk = (window.MathApp && MathApp.marks) ? MathApp.marks() : {};
    for (var i = 0; i < n; i++) if ((mk[cid + "_s" + i] || {}).read) done++;
    return { done: done, total: n, pct: n ? Math.round(done / n * 100) : 0 };
  }
  function currentSection() {
    var secs = document.querySelectorAll("#chapter section.sec");
    var cur = null;
    for (var i = 0; i < secs.length; i++) {
      if (secs[i].getBoundingClientRect().top <= 88) cur = secs[i];
    }
    if (!cur && secs.length) cur = secs[0];
    if (!cur) return "";
    var L = (window.LESSONS || {})[cur.id];
    if (L && L.title) return L.title;
    var h = cur.querySelector("h2");
    return h ? (h.firstChild && h.firstChild.nodeValue || h.textContent || "").trim() : "";
  }
  function update() {
    if (!refs) return;
    var cid = chapterId(), h = HISTORY[cid] || DEFAULT_HISTORY;
    var stages = STAGES[h.kind] || STAGES["科学家"];
    var p = progress(), idx = 0;
    for (var i = 0; i < TH.length; i++) if (p.pct >= TH[i]) idx = i;
    var stage = stages[Math.min(idx, stages.length - 1)];
    var msg = (h.msgs && h.msgs[Math.min(idx, h.msgs.length - 1)]) || "";
    var full = msg + (p.pct < 100 ? " 不要放弃，下一关就在前面。" : " 你已通关，继续下一章！");
    refs.sec.textContent = currentSection() || chapterId();
    refs.stage.textContent = h.kind + " " + h.name + " · " + stage;
    refs.pct.textContent = p.pct + "%";
    refs.bar.style.width = p.pct + "%";
    refs.msg.setAttribute("data-full", full);
    var t = refs.msg.querySelector(".mm-msg-t");
    if (t) t.textContent = full; else refs.msg.textContent = full;
  }
  var raf = null;
  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = null; update(); });
  }
  function create() {
    if (!document.body || document.body.dataset.page !== "chapter") return;
    var bar = document.createElement("div");
    bar.className = "math-motiv";
    bar.innerHTML = '<span class="mm-flag">🚩</span>' +
      '<span class="mm-sec">本章</span>' +
      '<span class="mm-stage">历史人物 · 阶段</span>' +
      '<div class="mm-bar"><i></i></div>' +
      '<span class="mm-pct">0%</span>' +
      '<div class="mm-msg" data-full=""><span class="mm-msg-t">正在加载鼓励故事…</span></div>';
    document.body.insertBefore(bar, document.body.firstChild);
    document.body.classList.add("has-motiv");
    refs = {
      sec: bar.querySelector(".mm-sec"),
      stage: bar.querySelector(".mm-stage"),
      pct: bar.querySelector(".mm-pct"),
      bar: bar.querySelector(".mm-bar>i"),
      msg: bar.querySelector(".mm-msg")
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
  }
  document.addEventListener("DOMContentLoaded", create);
  window.MathMotiv = { update: update };
})();
