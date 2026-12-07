// さんすう：くりあがり・くりさがりのヒント（SPEC.md 18章）
// 10こ入りの たまごパック と ばらのたまごを、うごく絵で見せる。答えの数字は出さない
(function (root) {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var STEP_MS = 1100;          // 説明の文が変わる間
  var MOVE_MS = 450;           // たまご1こが動く間

  // パックのマス（5こ×2だん）と、ばらを置く場所（5こ×2だん）
  function cellPos(i) {
    return { x: 26 + (i % 5) * 26, y: 30 + Math.floor(i / 5) * 30 };
  }
  function loosePos(i) {
    return { x: 190 + (i % 5) * 24, y: 30 + Math.floor(i / 5) * 30 };
  }

  function el(name, attrs) {
    var e = document.createElementNS(NS, name);
    Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }

  // たまご1こ。g を動かすと、たまごが移動する
  function egg(pos) {
    var g = el('g', { class: 'hint-egg' });
    g.appendChild(el('ellipse', { cx: 0, cy: 0, rx: 9.5, ry: 11.5, fill: '#FFF7E6', stroke: '#E8A55A', 'stroke-width': 2 }));
    g.appendChild(el('ellipse', { cx: -3, cy: -4, rx: 2.5, ry: 3.5, fill: '#fff' }));
    place(g, pos);
    return g;
  }

  function place(g, pos) {
    g.style.transform = 'translate(' + pos.x + 'px, ' + pos.y + 'px)';
  }

  // text: 説明を出す要素 / svgBox: 絵を入れる要素 / p: 問題 { a, b, op }
  function play(svgBox, text, p, kind) {
    var timers = [];
    var later = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
    var say = function (s) { text.textContent = s; };

    var svg = el('svg', { viewBox: '0 0 310 82', class: 'hint-svg', 'aria-hidden': 'true' });
    var pack = el('rect', { x: 8, y: 10, width: 138, height: 62, rx: 12, class: 'hint-pack' });
    svg.appendChild(pack);
    for (var i = 0; i < 10; i++) {
      var c = cellPos(i);
      svg.appendChild(el('rect', { x: c.x - 11, y: c.y - 13, width: 22, height: 26, rx: 8, class: 'hint-cell', 'data-cell': i }));
    }
    svg.appendChild(el('path', { d: 'M160 14 L160 68', class: 'hint-divider' }));
    svgBox.innerHTML = '';
    svgBox.appendChild(svg);

    function cell(i) {
      return svg.querySelector('[data-cell="' + i + '"]');
    }

    if (kind === 'carry') {
      var need = 10 - p.a;                // あと何こで いっぱい
      var rest = p.b - need;              // パックに入らない ばら
      var loose = [];
      for (var j = 0; j < p.a; j++) svg.appendChild(egg(cellPos(j)));
      for (var k = 0; k < p.b; k++) {
        var e = egg(loosePos(k));
        e.classList.add('loose');
        loose.push(e);
        svg.appendChild(e);
      }
      say('パックに ' + p.a + 'こ。ばらが ' + p.b + 'こ');
      later(STEP_MS, function () {
        say('あと ' + need + 'こで パックが いっぱい！');
        for (var n = p.a; n < 10; n++) cell(n).classList.add('want');
      });
      for (var m = 0; m < need; m++) {
        (function (m) {
          later(STEP_MS * 2 + m * MOVE_MS, function () {
            place(loose[m], cellPos(p.a + m));
            cell(p.a + m).classList.remove('want');
          });
        })(m);
      }
      later(STEP_MS * 2 + need * MOVE_MS + 300, function () {
        pack.classList.add('full');
        svg.appendChild(badge());
        // のこった ばらを、左につめる
        for (var x = 0; x < rest; x++) place(loose[need + x], loosePos(x));
        say('いっぱいの パック（10）と、ばら ' + rest + 'こ。あわせて いくつ？');
      });
    } else {
      var ones = p.a - 10;                // ばら
      var inPack = [];
      for (var q = 0; q < 10; q++) {
        var pe = egg(cellPos(q));
        inPack.push(pe);
        svg.appendChild(pe);
      }
      var looseEggs = [];
      for (var r = 0; r < ones; r++) {
        var le = egg(loosePos(r));
        le.classList.add('loose');
        looseEggs.push(le);
        svg.appendChild(le);
      }
      pack.classList.add('full');
      say('パックに 10こ、ばらが ' + ones + 'こ。' + p.b + 'こ とりたい');
      later(STEP_MS, function () {
        say('ばらだけでは ' + p.b + 'こ とれない…');
        looseEggs.forEach(function (x) { x.classList.add('shake'); });
      });
      later(STEP_MS * 2, function () {
        say('パックから ' + p.b + 'こ とろう！');
        pack.classList.remove('full');
        looseEggs.forEach(function (x) { x.classList.remove('shake'); });
      });
      for (var t = 0; t < p.b; t++) {
        (function (t) {
          later(STEP_MS * 3 + t * MOVE_MS, function () {
            inPack[9 - t].classList.add('gone');
          });
        })(t);
      }
      later(STEP_MS * 3 + p.b * MOVE_MS + 300, function () {
        say('パックに ' + (10 - p.b) + 'こ のこった。ばらは ' + ones + 'こ。あわせて いくつ？');
      });
    }

    return {
      stop: function () {
        timers.forEach(clearTimeout);
        timers = [];
      }
    };
  }

  // 「10」のしるし
  function badge() {
    var g = el('g', { class: 'hint-badge' });
    g.appendChild(el('circle', { cx: 146, cy: 10, r: 11, fill: '#FFD43B', stroke: '#F59F00', 'stroke-width': 2 }));
    var t = el('text', { x: 146, y: 14.5, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 'bold', fill: '#5A3E4D' });
    t.textContent = '10';
    g.appendChild(t);
    return g;
  }

  // 問題ごとに1つだけ動かす。replay で最初から
  function create(svgBox, text) {
    var current = null;
    var problem = null;
    var kind = null;
    function stop() {
      if (current) current.stop();
      current = null;
    }
    return {
      show: function (p, k) {
        stop();
        problem = p;
        kind = k;
        current = play(svgBox, text, p, k);
      },
      replay: function () {
        if (problem) this.show(problem, kind);
      },
      stop: stop
    };
  }

  root.Hint = { create: create };
})(typeof window !== 'undefined' ? window : globalThis);
