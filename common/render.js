(function () {
  var p = window.PROFILE, root = document.getElementById("page");
  // 주소 끝에 ?lang=en 이 붙으면 영어로 보여줍니다. data.js에 en이 없으면 버튼도 숨깁니다.
  var hasEn = !!p.en, isEn = hasEn && new URLSearchParams(location.search).get("lang") === "en";
  if (isEn) p = Object.assign({}, p, p.en);
  var T = isEn
    ? { home: "Law mission Website", contact: "Contact", recent: "Recent Work", logo: "MISSION Law Firm" }
    : { home: "법무법인 미션 홈페이지", contact: "문의하기", recent: "최근 작업", logo: "법무법인 미션" };
  document.documentElement.lang = isEn ? "en" : "ko";
  document.title = p.name + (isEn ? ", " : " ") + p.title + " | " + T.logo;
  var ICONS = {
    linkedin: '<svg viewBox="0 0 24 24"><path d="M22.2 0H1.8C.8 0 0 .8 0 1.8v20.4c0 1 .8 1.8 1.8 1.8h20.4c1 0 1.8-.8 1.8-1.8V1.8c0-1-.8-1.8-1.8-1.8zM7.2 20.4H3.5V9h3.6v11.4zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zm15.1 13h-3.6v-6.2c0-1.8-.8-2.4-1.8-2.4-1.1 0-2.1.8-2.1 2.4v6.2H9.3V9h3.5v1.6c.4-.7 1.6-1.9 3.5-1.9 2 0 4.2 1.2 4.2 4.7v7z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" style="fill:none;stroke:#002856;stroke-width:2.2"><rect x="1.2" y="1.2" width="21.6" height="21.6" rx="6"/><circle cx="12" cy="12" r="5"/><circle cx="18.4" cy="5.6" r=".7"/></svg>',
    facebook: '<svg viewBox="0 0 26 26"><path d="M26 13a13 13 0 1 0-16.1 12.6V17H7.2v-4h2.7v-1.7c0-4.4 2-6.5 6.3-6.5.8 0 2.2.2 2.8.3v3.6l-1.5-.1c-2.1 0-2.9.8-2.9 2.9V13h4.2l-.7 4h-3.5v8.9A13 13 0 0 0 26 13z"/></svg>',
    x: '<svg viewBox="0 0 26 26"><path d="M19.9 2.1h3.6l-8 9.1 9.4 12.4h-7.3l-5.8-7.5-6.6 7.5H1.6l8.5-9.8-9-11.7h7.5l5.2 6.9 6.1-6.9zm-1.3 19.3h2L7.5 4.1H5.4l13.2 17.3z"/></svg>'
  };
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function img(src, cls, alt) { var i = el("img", cls); i.src = src; i.alt = alt || ""; return i; }
  function link(cls, url, text) {
    var a = el("a", cls, text); a.href = url;
    if (url !== "#" && url.indexOf("mailto:") !== 0) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  var hero = el("header", "hero");
  function logo(label) { var l = el("span", "logo"); l.setAttribute("role", "img"); l.setAttribute("aria-label", label); return l; }
  var box = el("div", "photo-box");
  box.append(img(p.photo, "photo", p.name + " " + p.title));
  hero.append(box, logo(T.logo));
  if (hasEn) {
    var sw = el("nav", "lang");
    [["KR", "?lang=kr", !isEn], ["EN", "?lang=en", isEn]].forEach(function (o) {
      var a = el("a", o[2] ? "on" : "", o[0]); a.href = o[1];
      if (o[2]) a.setAttribute("aria-current", "true");
      a.onclick = function (e) { e.preventDefault(); if (!o[2]) location.replace(o[1]); };
      sw.append(a);
    });
    hero.append(sw);
  }
  var body = el("div", "body"), list = el("ul");
  p.bio.forEach(function (t) { list.append(el("li", "", t)); });
  body.append(el("h1", "", p.name), el("h2", "", p.title), list);
  var sns = el("nav", "sns");
  Object.keys(ICONS).forEach(function (k) {
    if (!p.sns[k]) return;
    var a = link("", p.sns[k]); a.innerHTML = ICONS[k]; a.setAttribute("aria-label", k); sns.append(a);
  });
  if (p.email) {
    var m = link("", "mailto:" + p.email);
    m.innerHTML = '<svg viewBox="0 0 26 26" style="fill:none;stroke:#002856;stroke-width:2"><path d="M2.73 5.98 9.75 13c.89.89 1.33 1.32 1.81 1.56.91.46 1.97.46 2.88 0 .48-.24.92-.67 1.81-1.56l7.02-7.02M9.75 13l-7.02 7.02M16.25 13l7.02 7.02M10.83 22.21h4.34c4.08 0 6.13 0 7.4-1.27 1.26-1.27 1.26-3.31 1.26-7.4v-1.08c0-4.09 0-6.13-1.26-7.4-1.27-1.27-3.32-1.27-7.4-1.27h-4.34c-4.08 0-6.13 0-7.4 1.27C2.17 6.33 2.17 8.37 2.17 12.46v1.08c0 4.09 0 6.13 1.26 7.4 1.27 1.27 3.32 1.27 7.4 1.27z"/></svg>';
    m.setAttribute("aria-label", "email " + p.email); m.title = p.email; sns.append(m);
  }
  body.append(sns, link("btn", p.homepage, T.home), link("btn", p.contact, T.contact));
  if (p.posts && p.posts.length) {
    body.append(el("p", "label", T.recent));
    p.posts.slice(0, 3).forEach(function (post) {
      var a = link("post", post.url);
      a.append(img("../common/img/icon-" + post.type + ".png"), el("span", "", (isEn && post.titleEn) || post.title), el("i"));
      body.append(a);
    });
  }
  var f = el("footer"); f.append(logo("MISSION")); body.append(f);
  root.append(hero, body);

  // 화면에 들어오는 순서대로 하나씩 떠오릅니다
  var items = body.querySelectorAll("h1, h2, ul, .sns, .btn, .label, .post, footer");
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.filter(function (e) { return e.isIntersecting; }).forEach(function (e, n) {
      var t = e.target;
      io.unobserve(t);
      setTimeout(function () {
        t.classList.add("in");
        // 끝난 뒤에는 클래스를 지워 누름/호버 효과가 바로 반응하게 합니다
        setTimeout(function () { t.classList.remove("reveal", "in"); }, 700);
      }, n * 70);
    });
  });
  items.forEach(function (t) { t.classList.add("reveal"); io.observe(t); });
})();
