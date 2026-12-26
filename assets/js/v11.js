/* v11 —— 首页纵向幻灯 / 内页图带 / 表单校验 */
(function () {
  'use strict';

  /* ---------- 首页通栏幻灯 ---------- */
  var hero = document.querySelector('.hero');
  if (hero) {
    var track = hero.querySelector('.hero-track');
    var slides = [].slice.call(hero.querySelectorAll('.hs'));
    var segs = [].slice.call(hero.querySelectorAll('.h-segs button'));
    var axis = [].slice.call(hero.querySelectorAll('.h-idx button'));
    var cur = hero.querySelector('.h-count b');
    var i = 0, timer = null, DELAY = 7400;

    function markSegs() {
      segs.forEach(function (s, k) {
        s.classList.remove('on', 'done');
        if (k < i) { s.classList.add('done'); }
      });
    }
    function paint() {
      track.style.transform = 'translateY(' + (-i * 100) + '%)';
      slides.forEach(function (s, k) { s.classList.toggle('on', k === i); });
      axis.forEach(function (b, k) { b.classList.toggle('on', k === i); });
      if (cur) { cur.textContent = ('0' + (i + 1)).slice(-2); }
      markSegs();
      /* 强制回流，让进度条填充动画每屏重播 */
      void segs[0].offsetWidth;
      if (segs[i]) { segs[i].classList.add('on'); }
    }
    function go(n) {
      i = (n + slides.length) % slides.length;
      paint();
    }
    function play() {
      clearInterval(timer);
      timer = setInterval(function () { go(i + 1); }, DELAY);
    }
    paint();
    play();
    segs.forEach(function (b, k) { b.addEventListener('click', function () { go(k); play(); }); });
    axis.forEach(function (b, k) { b.addEventListener('click', function () { go(k); play(); }); });
    hero.addEventListener('mouseenter', function () { clearInterval(timer); });
    hero.addEventListener('mouseleave', play);
    var y0 = null;
    hero.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (y0 === null) { return; }
      var dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dy) > 42) { go(i + (dy < 0 ? 1 : -1)); play(); }
      y0 = null;
    }, { passive: true });
  }

  /* ---------- 内页图带（淡入） ---------- */
  var strip = document.querySelector('.strip');
  if (strip) {
    var trs = [].slice.call(strip.querySelectorAll('.tr'));
    var dots = [].slice.call(strip.querySelectorAll('.strip-dots button'));
    var caps = [].slice.call(strip.querySelectorAll('.strip-cap'));
    if (trs.length > 1) {
      var s = 0;
      var step = function () {
        s = (s + 1) % trs.length;
        trs.forEach(function (t, k) { t.classList.toggle('on', k === s); });
        dots.forEach(function (d, k) { d.classList.toggle('on', k === s); });
        caps.forEach(function (c) { c.hidden = Number(c.dataset.i) !== s; });
      };
      var st = setInterval(step, 5200);
      dots.forEach(function (d, k) {
        d.addEventListener('click', function () {
          clearInterval(st);
          s = k - 1; step();
          st = setInterval(step, 5200);
        });
      });
    }
  }

  /* ---------- 表单校验 ---------- */
  var form = document.querySelector('form.askf');
  if (form) {
    var msg = form.querySelector('.msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      [].slice.call(form.querySelectorAll('.fld')).forEach(function (f) {
        f.classList.remove('err');
        var el = f.querySelector('input,select,textarea');
        if (!el || !el.required) { return; }
        var v = (el.value || '').trim();
        var ok = v.length > 0;
        if (ok && el.name === 'tel') { ok = /^1[3-9]\d{9}$/.test(v); }
        if (ok && el.name === 'name') { ok = v.length >= 2; }
        if (!ok && !bad) { bad = el; }
        if (!ok) { f.classList.add('err'); }
      });
      if (bad) {
        msg.className = 'msg bad';
        msg.textContent = '请检查：' + (bad.dataset.label || '带 * 的必填项') + '（手机号请填 11 位）';
        bad.focus();
        return;
      }
      msg.className = 'msg ok';
      msg.textContent = '已记下，工作日 30 分钟内由受理台回电确认；急件请直接拨 400-999-0004。';
      form.reset();
    });
  }

  /* ---------- 问答同组互斥 ---------- */
  document.querySelectorAll('.qas').forEach(function (box) {
    box.addEventListener('toggle', function (e) {
      if (e.target.open) {
        [].slice.call(box.querySelectorAll('details')).forEach(function (d) {
          if (d !== e.target) { d.open = false; }
        });
      }
    }, true);
  });
})();
