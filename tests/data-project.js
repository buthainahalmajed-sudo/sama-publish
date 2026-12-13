// بوصلة المشروع الواقعي (16 سؤال، 4 طبقات)
(function () {
  var S5 = ["أبدًا", "قليلًا", "أحيانًا", "غالبًا", "جدًا"];
  var qs = [
    { t: "بعد يوم طويل، يظل عندي طاقة للإبداع.", o: S5, k: "cr" },
    { t: "التعامل مع الناس يعطيني طاقة.", o: S5, k: "co" },
    { t: "التكرار اليومي مريح لي.", o: S5, k: "mi" },
    { t: "أحب العمل الملموس بيدي (منتج، قماش، متجر).", o: S5, k: "ph" },
    { t: "أستمتع بالجلوس الطويل خلف الشاشة.", o: S5, k: "mi" },
    { t: "هل أنتِ موظفة حاليًا؟", o: ["نعم، بدوام كامل", "نعم، بدوام جزئي", "لا"], k: "job" },
    { t: "هل تقدرين تلتزمين بساعات ثابتة لمشروعك؟", o: ["نعم", "لا", "متذبذب"], k: "hours" },
    { t: "إذا غبتِ أسبوعين، وش يصير لمشروعك؟", o: ["يتوقف", "يتباطأ", "يستمر"], k: "away" },
    { t: "تبين يكون المشروع امتداد لهويتك؟", o: S5, k: "ex" },
    { t: "تحبين الناس يشوفونك من خلال مشروعك؟", o: S5, k: "ex" },
    { t: "يهمك الذوق والشكل والتجربة؟", o: S5, k: "ex" },
    { t: "تحسين برغبة في صناعة شي يحمل اسمك؟", o: S5, k: "ex" },
    { t: "تحسين إنك تكبتين جانبك الإبداعي؟", o: S5, k: "ex" },
    { t: "أيهما أقرب لك؟", o: ["دخل سريع حتى لو متعب", "دخل بطيء لكنه مستقر"], k: "speed" },
    { t: "تحبين:", o: ["تبيعين قطعة بسعر أعلى", "تبيعين كميات بسعر أقل"], k: "price" },
    { t: "تفضلين:", o: ["مشروع يعتمد عليك", "مشروع يعتمد على نظام"], k: "sys" }
  ];

  var EN = {
    ph: { n: "جسدية", s: ["منتجات ملموسة: عبايات، شنط، إكسسوارات", "متجر منتجات بإنتاج دفعات"] },
    mi: { n: "ذهنية", s: ["خدمات تنظيم وإدارة عن بُعد", "تحليل وتنظيم للمشاريع الصغيرة"] },
    co: { n: "تواصلية", s: ["بيع مباشر وتسويق بالعمولة", "براند يعتمد على علاقاتك"] },
    cr: { n: "إبداعية", s: ["تصميم ومنتجات تعبّر عنك", "محتوى ومنتجات رقمية"] }
  };

  window.TEST = {
    id: "project",
    title: "بوصلة المشروع الواقعي",
    tag: "اختبار مجاني · ٣ دقائق",
    h1: 'وش <span class="hl">المشروع</span> اللي يناسبك فعلًا؟',
    lead: "مو كل مشروع ناجح يناسبك. المشروع الصح يمشي مع طاقتك ووقتك وطريقتك.",
    intro: "16 سؤال عن طاقتك، ووقتك، وهويتك، ونوع الدخل اللي تبينه.",
    note: "أداة توجيه تدريبية، وليست دراسة جدوى ولا توصية مالية.",
    questions: qs,
    leadTitle: "نتيجتك جاهزة: اكتبي بياناتك وتظهر لك",
    leadText: "بروفايل مشروعك، والمشاريع الأنسب لك، واللي ما يناسبك حاليًا.",
    score: function (a) {
      var v = {}; qs.forEach(function (q, i) { (v[q.k] = v[q.k] || []).push(a[i]); });
      var avg = function (x) { return x.reduce(function (p, c) { return p + c; }, 0) / x.length; };
      var en = { cr: avg(v.cr), co: avg(v.co), mi: avg(v.mi), ph: avg(v.ph) };
      var eo = ["cr", "co", "mi", "ph"].sort(function (x, y) { return en[y] - en[x]; });
      var job = v.job[0], hours = v.hours[0], away = v.away[0];
      var commit = job === 1 || hours !== 1 ? "side" : job === 3 ? "found" : "side";
      var flex = hours === 3 || away === 1;
      var ex = avg(v.ex), exl = ex >= 4 ? "high" : ex >= 2.75 ? "mid" : "low";
      return { en: en, top: eo.slice(0, 2), job: job, hours: hours, away: away, commit: commit, flex: flex, ex: Math.round(ex * 10) / 10, exl: exl, speed: v.speed[0], price: v.price[0], sys: v.sys[0] };
    },
    profile: function (r) {
      var jobT = ["موظفة بدوام كامل", "موظفة بدوام جزئي", "غير موظفة"][r.job - 1];
      return {
        energy: EN[r.top[0]].n + " + " + EN[r.top[1]].n,
        status: jobT + (r.commit === "side" ? "، وقتك محدود" : "، عندك وقت للتأسيس"),
        expr: { high: "عالي", mid: "متوسط", low: "منخفض" }[r.exl],
        income: (r.price === 1 ? "بيع عالي القيمة" : "بيع كميات") + "، " + (r.sys === 1 ? "يعتمد عليك" : "يعتمد على نظام") + "، " + (r.speed === 1 ? "تبين دخل سريع" : "تبين دخل مستقر")
      };
    },
    picks: function (r) {
      var good = EN[r.top[0]].s.concat([EN[r.top[1]].s[0]]);
      if (r.exl === "high") good.push("براند باسمك (عبايات، شنط، عطور، ديكور)");
      else if (r.exl === "mid") good.push("علامة بدون ظهور شخصي أو متجر إلكتروني");
      else good.push("مشروع تشغيلي أو استثماري ما يعتمد على ظهورك");
      if (r.sys === 2 || r.price === 2) good.push("متجر أو توزيع يمشي بنظام");
      if (r.price === 1 && r.sys === 1) good.push("خدمات أو قطع مميزة بسعر أعلى");
      var bad = [];
      if (r.commit === "side") bad.push("خدمات يومية", "مشاريع تتطلب حضور دائم");
      if (r.flex) bad.push("مشروع يتوقف إذا غبتِ، اختاري شي يمشي بدفعات أو بنظام");
      if (r.exl === "low") bad.push("مشاريع تعتمد على ظهورك اليومي");
      return { good: good.filter(function (x, i, A) { return A.indexOf(x) === i; }).slice(0, 5), bad: bad };
    },
    coach: function (r) {
      var p = this.profile(r), k = this.picks(r);
      return { cm: "طاقة " + p.energy + " · تعبير " + p.expr, cs: p.status + " · " + p.income, sc: "يناسبها: " + k.good.join("، ") + (k.bad.length ? " | ما يناسبها: " + k.bad.join("، ") : "") };
    },
    result: function (r) {
      var p = this.profile(r), k = this.picks(r);
      return '<div class="tag">نتيجتك</div><h1>بروفايل <span class="hl">مشروعك</span></h1>' +
        '<div class="box"><b>طاقتك:</b> ' + p.energy + "<br><b>وضعك:</b> " + p.status + "<br><b>التعبير والهوية:</b> " + p.expr + "<br><b>نوع الدخل:</b> " + p.income + "</div>" +
        '<h3>المشاريع الأنسب لك</h3><ul class="list">' + k.good.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
        (k.bad.length ? '<h3>ما يناسبك حاليًا</h3><ul class="list">' + k.bad.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : "") +
        '<div class="quote">«كثير يتعثرون لأن مشروعهم ما يناسب طاقتهم، مو لأنهم ما يقدرون.»</div>';
    }
  };
})();
