// محرك اختبارات سما: يعرض الأسئلة، ويجمع البيانات، ويرسل النتيجة للجدول، ويعرض النتيجة
(function () {
  var ENDPOINT = "https://script.google.com/macros/s/AKfycbxgMkaTxFBoj8WvMnrwF0ygPnR4R-kd_x8-04_lQZleguXFnT6yjyO37g9w7gVSMZ6T/exec";
  var WEBINAR = ""; // رابط التسجيل في الورشة المجانية
  var T = window.TEST, P = new URLSearchParams(location.search);
  var trainee = P.get("m") === "1", src = P.get("src") || (trainee ? "marathon" : "direct");
  var a = [], i = 0;
  function $(id) { return document.getElementById(id); }
  function show(id) { ["intro", "quiz", "lead", "out"].forEach(function (s) { $(s).classList.toggle("hidden", s !== id); }); window.scrollTo(0, 0); }

  document.title = T.title + " | بثينة الماجد";
  $("tag").textContent = T.tag; $("h1").innerHTML = T.h1; $("leadp").textContent = T.lead;
  $("introp").textContent = T.intro; $("note").textContent = T.note;
  $("lt").textContent = trainee ? "آخر خطوة: اكتبي بياناتك" : T.leadTitle;
  try { var me = JSON.parse(localStorage.getItem("sama_me") || "{}"); if (me.name) $("fn").value = me.name; if (me.email) $("fe").value = me.email; } catch (x) {}
  $("ltx").textContent = trainee ? "اكتبي الإيميل اللي اشتركتِ فيه في الماراثون، عشان توصل نتيجتك لملفك عند الكوتش." : T.leadText;

  function render() {
    var q = T.questions[i], opts = q.o || T.scale;
    $("count").textContent = "السؤال " + (i + 1) + " من " + T.questions.length;
    $("bar").style.width = (i / T.questions.length * 100) + "%";
    $("qtext").textContent = q.t;
    $("back").style.visibility = i === 0 ? "hidden" : "visible";
    var box = $("opts"); box.innerHTML = "";
    opts.forEach(function (label, k) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt" + (a[i] === k + 1 ? " on" : "");
      b.innerHTML = "<b>" + (k + 1) + "</b>";
      b.appendChild(document.createTextNode(label));
      b.onclick = function () { a[i] = k + 1; if (i < T.questions.length - 1) { i++; setTimeout(render, 120); } else { $("bar").style.width = "100%"; show("lead"); } };
      box.appendChild(b);
    });
  }

  $("start").onclick = function () { show("quiz"); render(); };
  $("back").onclick = function () { if (i > 0) { i--; render(); } };

  $("form").onsubmit = function (e) {
    e.preventDefault();
    var name = $("fn").value.trim(), email = $("fe").value.trim(), phone = $("fp").value.trim();
    try { if (trainee && email) localStorage.setItem("sama_me", JSON.stringify({ name: name, email: email })); } catch (x) {}
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { $("err").textContent = "اكتبي اسمك وإيميل صحيح."; return; }
    var r = T.score(a), c = T.coach(r);
    var body = { kind: "test", test: T.id, title: T.title, name: name, email: email, phone: phone, src: src, trainee: trainee, cm: c.cm, cs: c.cs, sc: c.sc, answers: a.join(","), at: new Date().toISOString() };
    try { localStorage.setItem("sama_test_" + T.id, JSON.stringify(body)); } catch (x) {}
    try { fetch(ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) }); } catch (x) {}
    var cta = trainee
      ? '<div class="box">✓ وصلت نتيجتك لملفك عند الكوتش بثينة.</div>'
      : (WEBINAR ? '<a class="btn alt" href="' + WEBINAR + '">احجزي مقعدك في الورشة المجانية «خارطة أول 100 ألف»</a>' : "");
    $("out").innerHTML = T.result(r) + cta + '<p class="note">' + T.note + "</p>";
    show("out");
  };
})();
