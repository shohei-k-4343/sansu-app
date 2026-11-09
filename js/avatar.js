// アバターとアイテムの絵（SVG）
// 絵はすべて 200×300 の同じ座標で描き、アイテムは重ねるだけで着せ替えられるようにする
(function (root) {
  'use strict';

  var SKIN = '#FFE0C8';
  var HAIR = '#7A4B2A';
  var DRESS_PATH = 'M80 140 Q100 132 120 140 L128 180 L148 222 Q100 234 52 222 L72 180 Z';

  // 同じ画面に何度も描くので、模様（グラデーションなど）の名前が重ならないよう番号をつける
  var uidCounter = 0;
  function uid() {
    uidCounter += 1;
    return 'av' + uidCounter;
  }

  function starPath(cx, cy, outer, inner) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var r = i % 2 === 0 ? outer : inner;
      var angle = -Math.PI / 2 + i * Math.PI / 5;
      d += (i === 0 ? 'M' : 'L') + (cx + r * Math.cos(angle)).toFixed(1) + ' ' + (cy + r * Math.sin(angle)).toFixed(1);
    }
    return d + 'Z';
  }

  function heartPath(cx, cy, s) {
    return 'M' + cx + ' ' + (cy + s) +
      ' C' + (cx - s * 1.6) + ' ' + (cy - s * 0.2) + ' ' + (cx - s * 0.8) + ' ' + (cy - s * 1.3) + ' ' + cx + ' ' + (cy - s * 0.5) +
      ' C' + (cx + s * 0.8) + ' ' + (cy - s * 1.3) + ' ' + (cx + s * 1.6) + ' ' + (cy - s * 0.2) + ' ' + cx + ' ' + (cy + s) + 'Z';
  }

  // ---------- かみがた ----------

  var HAIR_LONG = '<path d="M50 84 C48 20 152 20 150 84 L154 150 Q100 166 46 150 Z" fill="' + HAIR + '"/>';
  var HAIR_SHORT = '<path d="M50 86 C48 20 152 20 150 86 Q150 112 140 120 L60 120 Q50 112 50 86 Z" fill="' + HAIR + '"/>';

  function hairTie(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#FF6FA8"/><circle cx="' + (cx - 2) + '" cy="' + (cy - 2) + '" r="1.8" fill="#fff"/>';
  }

  // back: 頭のうしろに描く部分 / front: 顔の前に描く部分（ヘアゴムなど）
  var HAIRS = {
    hair_long: { back: HAIR_LONG, front: '' },
    hair_twin: {
      back: HAIR_SHORT +
        '<path d="M58 56 C24 60 18 112 32 156 C44 132 52 100 62 72 Z" fill="' + HAIR + '"/>' +
        '<path d="M142 56 C176 60 182 112 168 156 C156 132 148 100 138 72 Z" fill="' + HAIR + '"/>',
      front: hairTie(56, 60) + hairTie(144, 60)
    },
    hair_pony: {
      back: HAIR_SHORT + '<path d="M136 46 C182 44 188 116 166 160 C160 124 150 94 128 68 Z" fill="' + HAIR + '"/>',
      front: hairTie(141, 52)
    },
    hair_bun: {
      back: HAIR_SHORT + '<circle cx="100" cy="30" r="19" fill="' + HAIR + '"/>' +
        '<path d="M90 22 Q98 16 106 20" stroke="#9A6A45" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
      front: '<path d="M84 44 Q100 36 116 44" stroke="#FF6FA8" stroke-width="5" fill="none" stroke-linecap="round"/>'
    }
  };

  function hair(id, part) {
    return (HAIRS[id] || HAIRS.hair_long)[part];
  }

  // ---------- からだ ----------

  function body() {
    return '' +
      '<rect x="84" y="210" width="12" height="54" rx="6" fill="' + SKIN + '"/>' +
      '<rect x="104" y="210" width="12" height="54" rx="6" fill="' + SKIN + '"/>' +
      '<path d="M77 150 L60 202" stroke="' + SKIN + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M123 150 L140 202" stroke="' + SKIN + '" stroke-width="12" stroke-linecap="round"/>' +
      '<rect x="93" y="118" width="14" height="22" fill="' + SKIN + '"/>';
  }

  function head() {
    return face() +
      // まえがみ
      '<path d="M53 84 C48 18 152 18 147 84 C140 66 126 56 112 58 C106 70 94 72 86 62 C74 66 62 72 53 84 Z" fill="' + HAIR + '"/>';
  }

  function face() {
    return '' +
      '<circle cx="100" cy="82" r="46" fill="' + SKIN + '"/>' +
      '<ellipse cx="83" cy="88" rx="5" ry="6.5" fill="#3B2A20"/>' +
      '<ellipse cx="117" cy="88" rx="5" ry="6.5" fill="#3B2A20"/>' +
      '<circle cx="85" cy="85.5" r="1.8" fill="#fff"/>' +
      '<circle cx="119" cy="85.5" r="1.8" fill="#fff"/>' +
      '<ellipse cx="73" cy="102" rx="7.5" ry="4.5" fill="#FFB3C1" opacity="0.75"/>' +
      '<ellipse cx="127" cy="102" rx="7.5" ry="4.5" fill="#FFB3C1" opacity="0.75"/>' +
      '<path d="M92 104 Q100 112 108 104" stroke="#D9536F" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }

  // ---------- ペット（アバターの左下） ----------

  function petFace(eyeColor) {
    return '<circle cx="21" cy="255" r="2.2" fill="' + eyeColor + '"/><circle cx="31" cy="255" r="2.2" fill="' + eyeColor + '"/>' +
      '<ellipse cx="17" cy="261" rx="3" ry="1.8" fill="#FFB3C1" opacity="0.8"/><ellipse cx="35" cy="261" rx="3" ry="1.8" fill="#FFB3C1" opacity="0.8"/>';
  }

  var PETS = {
    pet_cat: function () {
      return '<path d="M48 284 Q64 266 54 248" stroke="#F0A050" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="34" cy="279" rx="17" ry="12" fill="#F6B26B"/>' +
        '<path d="M15 250 L14 233 L26 243 Z" fill="#F6B26B"/><path d="M37 250 L38 233 L26 243 Z" fill="#F6B26B"/>' +
        '<path d="M17 246 L17 238 L23 243 Z" fill="#FFC9DE"/><path d="M35 246 L35 238 L29 243 Z" fill="#FFC9DE"/>' +
        '<circle cx="26" cy="255" r="13" fill="#F6B26B"/>' +
        petFace('#3B2A20') +
        '<path d="M24 259 L28 259 L26 261.5 Z" fill="#E64980"/>' +
        '<path d="M10 258 L19 259 M10 262 L19 261 M42 258 L33 259 M42 262 L33 261" stroke="#C97A3A" stroke-width="1"/>';
    },
    pet_rabbit: function () {
      return '<ellipse cx="20" cy="232" rx="5.5" ry="15" fill="#fff" stroke="#EAD7E0" stroke-width="1.5"/>' +
        '<ellipse cx="32" cy="232" rx="5.5" ry="15" fill="#fff" stroke="#EAD7E0" stroke-width="1.5"/>' +
        '<ellipse cx="20" cy="233" rx="2.5" ry="10" fill="#FFC9DE"/><ellipse cx="32" cy="233" rx="2.5" ry="10" fill="#FFC9DE"/>' +
        '<ellipse cx="34" cy="279" rx="17" ry="12" fill="#fff" stroke="#EAD7E0" stroke-width="1.5"/>' +
        '<circle cx="51" cy="279" r="5" fill="#fff" stroke="#EAD7E0" stroke-width="1.5"/>' +
        '<circle cx="26" cy="256" r="13" fill="#fff" stroke="#EAD7E0" stroke-width="1.5"/>' +
        petFace('#E64980') +
        '<path d="M24 260 L28 260 L26 262 Z" fill="#FF8FAB"/>';
    },
    pet_dog: function () {
      return '<path d="M49 276 Q60 268 58 256" stroke="#B57A4A" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="34" cy="279" rx="17" ry="12" fill="#D9A06B"/>' +
        '<circle cx="26" cy="255" r="13" fill="#D9A06B"/>' +
        '<ellipse cx="13" cy="255" rx="5" ry="10" fill="#8B5A3C" transform="rotate(15 13 255)"/>' +
        '<ellipse cx="39" cy="255" rx="5" ry="10" fill="#8B5A3C" transform="rotate(-15 39 255)"/>' +
        '<ellipse cx="26" cy="262" rx="7" ry="5" fill="#F3D2B3"/>' +
        petFace('#3B2A20') +
        '<ellipse cx="26" cy="260" rx="2.6" ry="2" fill="#3B2A20"/>' +
        '<path d="M26 263 Q26 268 29 267" stroke="#FF6B8A" stroke-width="2" fill="none" stroke-linecap="round"/>';
    }
  };

  // ---------- はいけい ----------

  var BACKGROUNDS = {
    bg_flower: function () {
      var flowers = '';
      [[22, 236, '#FF8FAB'], [62, 256, '#FFD43B'], [150, 248, '#B197FC'], [182, 232, '#FF8FAB'], [120, 282, '#FFD43B'], [38, 286, '#B197FC'], [176, 280, '#FF6B6B']].forEach(function (f) {
        for (var i = 0; i < 5; i++) {
          var a = i * Math.PI * 2 / 5;
          flowers += '<circle cx="' + (f[0] + 5 * Math.cos(a)).toFixed(1) + '" cy="' + (f[1] + 5 * Math.sin(a)).toFixed(1) + '" r="4" fill="' + f[2] + '"/>';
        }
        flowers += '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="2.8" fill="#FFF3BF"/>';
      });
      return '<rect width="200" height="300" rx="18" fill="#DDF3FF"/>' +
        '<circle cx="168" cy="40" r="18" fill="#FFE066"/>' +
        '<ellipse cx="40" cy="48" rx="22" ry="9" fill="#fff"/><ellipse cx="52" cy="42" rx="12" ry="9" fill="#fff"/>' +
        '<path d="M0 212 Q100 190 200 212 L200 282 Q200 300 182 300 L18 300 Q0 300 0 282 Z" fill="#B7E4A1"/>' +
        flowers;
    },
    bg_sea: function () {
      return '<rect width="200" height="300" rx="18" fill="#CDEBFF"/>' +
        '<circle cx="36" cy="44" r="16" fill="#FFE066"/>' +
        '<ellipse cx="150" cy="56" rx="24" ry="9" fill="#fff"/>' +
        '<rect x="0" y="160" width="200" height="80" fill="#6EC6F0"/>' +
        '<path d="M0 172 Q12 164 25 172 T50 172 T75 172 T100 172 T125 172 T150 172 T175 172 T200 172" stroke="#fff" stroke-width="3" fill="none"/>' +
        '<path d="M0 232 Q100 218 200 232 L200 282 Q200 300 182 300 L18 300 Q0 300 0 282 Z" fill="#F7E3B0"/>' +
        '<path d="M160 270 q6 -10 12 0 z" fill="#FF8FAB"/><circle cx="66" cy="284" r="4" fill="#fff"/>' +
        '<path d="' + starPath(180, 286, 7, 3) + '" fill="#FF922B"/>';
    },
    bg_castle: function () {
      var id = uid();
      var tower = function (x, w, top) {
        return '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + (230 - top) + '" fill="#E5D4FA"/>' +
          '<path d="M' + (x - 4) + ' ' + top + ' L' + (x + w / 2) + ' ' + (top - 30) + ' L' + (x + w + 4) + ' ' + top + ' Z" fill="#FF9EC7"/>' +
          '<rect x="' + (x + w / 2 - 4) + '" y="' + (top + 16) + '" width="8" height="12" rx="4" fill="#B197FC"/>';
      };
      return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#C9B6FF"/><stop offset="1" stop-color="#FFE0F0"/></linearGradient></defs>' +
        '<rect width="200" height="300" rx="18" fill="url(#' + id + ')"/>' +
        '<path d="' + starPath(30, 30, 5, 2) + '" fill="#fff"/><path d="' + starPath(172, 22, 4, 1.8) + '" fill="#fff"/>' +
        '<path d="' + starPath(100, 16, 3.5, 1.5) + '" fill="#fff"/>' +
        tower(8, 30, 110) + tower(162, 30, 110) + tower(40, 34, 80) + tower(126, 34, 80) +
        '<path d="M0 226 L200 226 L200 282 Q200 300 182 300 L18 300 Q0 300 0 282 Z" fill="#BFE6A8"/>';
    }
  };

  // ---------- ふく ----------

  function dress(fill, extra, stroke) {
    return '' +
      '<ellipse cx="76" cy="148" rx="11" ry="10" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>' +
      '<ellipse cx="124" cy="148" rx="11" ry="10" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>' +
      '<path d="' + DRESS_PATH + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>' +
      (extra || '');
  }

  var draw = {
    clothes_basic: function () {
      return dress('#F9A8C9',
        '<path d="M88 138 Q100 150 112 138" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M58 216 Q100 228 142 216" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="6 5"/>');
    },
    clothes_dots: function () {
      var id = uid();
      var dots = '';
      for (var y = 146; y <= 230; y += 16) {
        for (var x = 50 + ((y / 16) % 2) * 8; x <= 150; x += 16) {
          dots += '<circle cx="' + x + '" cy="' + y + '" r="3.6" fill="#fff"/>';
        }
      }
      return '<defs><clipPath id="' + id + '"><path d="' + DRESS_PATH + '"/></clipPath></defs>' +
        dress('#8FD0F5',
          '<g clip-path="url(#' + id + ')">' + dots + '</g>' +
          '<path d="M72 180 Q100 188 128 180" stroke="#FF8FB8" stroke-width="5" fill="none"/>' +
          '<circle cx="100" cy="186" r="5" fill="#FF8FB8"/>');
    },
    clothes_rainbow: function () {
      var id = uid();
      return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#FF9AA2"/><stop offset="0.25" stop-color="#FFC8A2"/>' +
        '<stop offset="0.5" stop-color="#FFF1A6"/><stop offset="0.75" stop-color="#B5EAD7"/>' +
        '<stop offset="1" stop-color="#C7CEEA"/></linearGradient></defs>' +
        dress('url(#' + id + ')',
          '<path d="' + starPath(78, 206, 5, 2.2) + '" fill="#fff"/>' +
          '<path d="' + starPath(118, 214, 4, 1.8) + '" fill="#fff"/>' +
          '<path d="' + starPath(100, 160, 4, 1.8) + '" fill="#fff"/>' +
          '<path d="M72 180 Q100 188 128 180" stroke="#B197FC" stroke-width="5" fill="none"/>', '#fff');
    },

    // ---------- くつ ----------
    shoes_pink: function () {
      return '<ellipse cx="88" cy="265" rx="13" ry="7" fill="#F472B6"/>' +
        '<ellipse cx="112" cy="265" rx="13" ry="7" fill="#F472B6"/>' +
        '<circle cx="90" cy="261" r="2.5" fill="#fff"/><circle cx="110" cy="261" r="2.5" fill="#fff"/>';
    },
    shoes_sparkle: function () {
      return '<ellipse cx="88" cy="265" rx="13" ry="7" fill="#FCC419"/>' +
        '<ellipse cx="112" cy="265" rx="13" ry="7" fill="#FCC419"/>' +
        '<path d="' + starPath(88, 263, 4.5, 2) + '" fill="#fff"/>' +
        '<path d="' + starPath(112, 263, 4.5, 2) + '" fill="#fff"/>' +
        '<path d="' + starPath(74, 254, 3, 1.2) + '" fill="#FFD43B"/>' +
        '<path d="' + starPath(127, 254, 3, 1.2) + '" fill="#FFD43B"/>';
    },
    shoes_glass: function () {
      return '<ellipse cx="88" cy="265" rx="13" ry="7" fill="#D3F4FF" fill-opacity="0.9" stroke="#74C0FC" stroke-width="2"/>' +
        '<ellipse cx="112" cy="265" rx="13" ry="7" fill="#D3F4FF" fill-opacity="0.9" stroke="#74C0FC" stroke-width="2"/>' +
        '<path d="M80 263 Q86 259 92 261" stroke="#fff" stroke-width="2" fill="none"/>' +
        '<path d="M104 263 Q110 259 116 261" stroke="#fff" stroke-width="2" fill="none"/>';
    },

    // ---------- あたま ----------
    head_ribbon: function () {
      return '<path d="M126 44 L104 32 L106 58 Z" fill="#FF5C93"/>' +
        '<path d="M126 44 L148 32 L146 58 Z" fill="#FF5C93"/>' +
        '<circle cx="126" cy="44" r="6.5" fill="#E64980"/>';
    },
    head_starpin: function () {
      return '<path d="' + starPath(124, 50, 13, 6) + '" fill="#FFD43B" stroke="#F59F00" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="120" cy="47" r="2" fill="#fff"/>';
    },
    head_catears: function () {
      return '<path d="M60 64 Q100 20 140 64" stroke="#B197FC" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<path d="M66 52 L60 18 L92 38 Z" fill="#B197FC"/>' +
        '<path d="M134 52 L140 18 L108 38 Z" fill="#B197FC"/>' +
        '<path d="M70 46 L67 28 L84 39 Z" fill="#FFC9DE"/>' +
        '<path d="M130 46 L133 28 L116 39 Z" fill="#FFC9DE"/>';
    },
    head_tiara: function () {
      return '<path d="M70 46 L78 22 L90 38 L100 12 L110 38 L122 22 L130 46 Q100 38 70 46 Z" fill="#FFD43B" stroke="#F08C00" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="100" cy="32" r="5" fill="#FF6B9A"/>' +
        '<circle cx="80" cy="36" r="3.5" fill="#74C0FC"/>' +
        '<circle cx="120" cy="36" r="3.5" fill="#74C0FC"/>' +
        '<circle cx="100" cy="12" r="3" fill="#fff" stroke="#F08C00" stroke-width="1.5"/>';
    },

    // ---------- アクセサリー ----------
    acc_heart: function () {
      return '<path d="M88 137 Q100 152 112 137" stroke="#F59F00" stroke-width="2" fill="none"/>' +
        '<path d="' + heartPath(100, 153, 6) + '" fill="#FF4D6D" stroke="#fff" stroke-width="1.5"/>';
    },
    acc_bag: function () {
      return '<path d="M116 140 L146 194" stroke="#C2703D" stroke-width="3.5" stroke-linecap="round"/>' +
        '<rect x="134" y="190" width="28" height="24" rx="7" fill="#FF8FAB" stroke="#E64980" stroke-width="2"/>' +
        '<path d="M134 198 Q148 208 162 198" fill="#FFB3C6" stroke="#E64980" stroke-width="2"/>' +
        '<path d="' + heartPath(148, 206, 3) + '" fill="#fff"/>';
    }
  };

  // アイテム1個だけを見せるときの表示範囲（viewBox）
  var THUMB_BOX = {
    head_ribbon: '98 24 56 44',
    head_starpin: '106 32 36 36',
    head_catears: '50 10 100 64',
    head_tiara: '62 4 76 50',
    clothes_basic: '44 128 112 112',
    clothes_dots: '44 128 112 112',
    clothes_rainbow: '44 128 112 112',
    shoes_pink: '66 236 68 52',
    shoes_sparkle: '66 236 68 52',
    shoes_glass: '66 236 68 52',
    acc_heart: '80 128 40 40',
    acc_bag: '110 134 58 86',
    pet_cat: '4 226 62 72',
    pet_rabbit: '4 214 62 84',
    pet_dog: '4 226 62 72',
    hair_long: '28 6 144 168',
    hair_twin: '12 6 176 168',
    hair_pony: '28 6 166 168',
    hair_bun: '28 2 144 168'
  };

  // ---------- えいご のアイテム（もちもの・めがね/おめん・のりもの） ----------

  var EIGO_ITEMS = {
    // もちもの（右手 140,204 で持つ）
    hand_balloon: function () {
      return '<path d="M140 204 Q150 150 160 96" stroke="#ADB5BD" stroke-width="1.5" fill="none"/>' +
        '<ellipse cx="160" cy="74" rx="17" ry="21" fill="#FF6B8A"/>' +
        '<path d="M156 96 L164 96 L160 91 Z" fill="#E64980"/>' +
        '<ellipse cx="153" cy="66" rx="4" ry="7" fill="#fff" opacity="0.5"/>';
    },
    hand_wand: function () {
      return '<path d="M138 206 L162 152" stroke="#B197FC" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="' + starPath(165, 143, 13, 6) + '" fill="#FFD43B" stroke="#F59F00" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="' + starPath(184, 132, 4, 1.8) + '" fill="#FFD43B"/><path d="' + starPath(150, 126, 3.5, 1.5) + '" fill="#FFD43B"/>' +
        '<path d="' + starPath(182, 160, 3, 1.3) + '" fill="#B197FC"/>';
    },
    hand_umbrella: function () {
      return '<path d="M140 206 L140 42" stroke="#868E96" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M140 206 Q140 215 133 212" stroke="#868E96" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M92 48 Q140 -2 188 48 Q180 40 172 48 Q164 40 156 48 Q148 40 140 48 Q132 40 124 48 Q116 40 108 48 Q100 40 92 48 Z" fill="#74C0FC" stroke="#4DABF7" stroke-width="1.5"/>' +
        '<path d="M140 22 Q126 30 124 48 M140 22 Q154 30 156 48" stroke="#fff" stroke-width="2" fill="none"/>';
    },
    // めがね・おめん（目は 83,88 と 117,88）
    eye_heart: function () {
      return '<path d="M74 85 L58 80 M126 85 L142 80" stroke="#FF4D8D" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M92 86 Q100 81 108 86" stroke="#FF4D8D" stroke-width="2.5" fill="none"/>' +
        '<path d="' + heartPath(83, 91, 9) + '" fill="#FF8FAB" fill-opacity="0.35" stroke="#FF4D8D" stroke-width="2.5"/>' +
        '<path d="' + heartPath(117, 91, 9) + '" fill="#FF8FAB" fill-opacity="0.35" stroke="#FF4D8D" stroke-width="2.5"/>';
    },
    eye_star: function () {
      return '<path d="M72 85 L58 80 M128 85 L142 80" stroke="#343A40" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M94 86 Q100 82 106 86" stroke="#343A40" stroke-width="2.5" fill="none"/>' +
        '<path d="' + starPath(83, 89, 13, 6.5) + '" fill="#343A40" stroke="#FFD43B" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="' + starPath(117, 89, 13, 6.5) + '" fill="#343A40" stroke="#FFD43B" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="79" cy="85" r="2" fill="#fff" opacity="0.7"/><circle cx="113" cy="85" r="2" fill="#fff" opacity="0.7"/>';
    },
    eye_mask: function () {
      return '<path d="M60 82 Q72 68 92 79 Q100 84 108 79 Q128 68 140 82 Q138 101 118 101 Q106 101 100 93 Q94 101 82 101 Q62 101 60 82 Z" fill="#9775FA" stroke="#7048E8" stroke-width="1.5"/>' +
        '<ellipse cx="83" cy="89" rx="8" ry="6" fill="#FFE0C8"/><ellipse cx="117" cy="89" rx="8" ry="6" fill="#FFE0C8"/>' +
        '<ellipse cx="83" cy="89" rx="4" ry="5" fill="#3B2A20"/><ellipse cx="117" cy="89" rx="4" ry="5" fill="#3B2A20"/>' +
        '<g fill="#FFF3BF"><circle cx="70" cy="80" r="1.6"/><circle cx="100" cy="88" r="1.6"/><circle cx="130" cy="80" r="1.6"/><circle cx="92" cy="96" r="1.3"/><circle cx="110" cy="96" r="1.3"/></g>' +
        '<path d="M140 80 Q156 62 150 48 Q144 64 138 76 Z" fill="#FF8FAB"/>';
    },
    // のりもの
    ride_skate: function () {
      return '<rect x="54" y="271" width="92" height="9" rx="4.5" fill="#FF922B" stroke="#E8590C" stroke-width="1.5"/>' +
        '<path d="M64 275 L136 275" stroke="#FFD43B" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<circle cx="70" cy="285" r="5.5" fill="#343A40"/><circle cx="130" cy="285" r="5.5" fill="#343A40"/>' +
        '<circle cx="70" cy="285" r="2" fill="#ADB5BD"/><circle cx="130" cy="285" r="2" fill="#ADB5BD"/>';
    },
    ride_bike: function () {
      return '<circle cx="152" cy="276" r="13" fill="none" stroke="#343A40" stroke-width="3"/>' +
        '<circle cx="188" cy="276" r="13" fill="none" stroke="#343A40" stroke-width="3"/>' +
        '<path d="M152 276 L164 258 L180 258 L188 276 M164 258 L170 276 L180 258 M170 276 L152 276" stroke="#FF6B8A" stroke-width="3" fill="none" stroke-linejoin="round"/>' +
        '<path d="M161 254 L168 254 M180 258 L177 248 L184 246" stroke="#343A40" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M180 248 L186 244" stroke="#FF6B8A" stroke-width="2.5" stroke-linecap="round"/>';
    },
    ride_balloon: function () {
      return '<path d="M24 74 L30 92 M48 74 L42 92" stroke="#A9783C" stroke-width="1.5"/>' +
        '<path d="M36 22 C14 22 10 48 20 64 C26 74 32 78 36 80 C40 78 46 74 52 64 C62 48 58 22 36 22 Z" fill="#FF8FAB"/>' +
        '<path d="M36 22 C28 30 26 58 36 80 C46 58 44 30 36 22 Z" fill="#FFE066"/>' +
        '<path d="M14 46 Q36 52 58 46" stroke="#74C0FC" stroke-width="4" fill="none"/>' +
        '<rect x="28" y="90" width="16" height="12" rx="2" fill="#C2884D" stroke="#8B5A3C" stroke-width="1.5"/>';
    }
  };

  THUMB_BOX.hand_balloon = '128 48 52 170';
  THUMB_BOX.hand_wand = '128 122 64 92';
  THUMB_BOX.hand_umbrella = '86 14 108 204';
  THUMB_BOX.eye_heart = '52 70 96 34';
  THUMB_BOX.eye_star = '52 70 96 36';
  THUMB_BOX.eye_mask = '56 44 100 64';
  THUMB_BOX.ride_skate = '50 262 100 32';
  THUMB_BOX.ride_bike = '134 238 70 56';
  THUMB_BOX.ride_balloon = '6 18 60 88';

  // ---------- レベル11〜20 のアイテム（SPEC.md 17-3） ----------

  // 花びら5まいの小さな花
  function flower(cx, cy, r, color, center) {
    var s = '';
    for (var i = 0; i < 5; i++) {
      var a = -Math.PI / 2 + i * Math.PI * 2 / 5;
      s += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * Math.sin(a)).toFixed(1) +
        '" r="' + (r * 0.8).toFixed(1) + '" fill="' + color + '"/>';
    }
    return s + '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (r * 0.6).toFixed(1) + '" fill="' + (center || '#FFF3BF') + '"/>';
  }

  // 2次ベジェ曲線の上の点（t は 0〜1）
  function onCurve(p0, p1, p2, t) {
    var u = 1 - t;
    return { x: u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], y: u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1] };
  }

  // かみがた（こくご）
  function braid(x) {
    var s = '';
    for (var y = 104; y <= 164; y += 12) {
      s += '<ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="7.5" fill="' + HAIR + '" stroke="#5E3820" stroke-width="1"/>';
    }
    return s + '<path d="M' + (x - 5) + ' 176 L' + (x + 5) + ' 176 L' + (x + 3) + ' 186 L' + (x - 3) + ' 186 Z" fill="' + HAIR + '"/>' + hairTie(x, 173);
  }

  HAIRS.hair_short = {
    back: HAIR_SHORT,
    front: '<rect x="122" y="48" width="18" height="6" rx="3" fill="#FFD43B" transform="rotate(-28 131 51)"/>'
  };
  HAIRS.hair_braid = {
    back: HAIR_SHORT + braid(50) + braid(150),
    front: ''
  };
  HAIRS.hair_curl = {
    back: '<path d="M50 84 C48 20 152 20 150 84 L150 140 Q100 156 50 140 Z" fill="' + HAIR + '"/>' +
      [[46, 96], [42, 116], [46, 136], [58, 150], [154, 96], [158, 116], [154, 136], [142, 150]].map(function (c) {
        return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="13" fill="' + HAIR + '"/>';
      }).join(''),
    front: flower(62, 56, 4.5, '#FF8FAB')
  };

  // ペット（こくご）
  PETS.pet_hamster = function () {
    return '<ellipse cx="34" cy="279" rx="18" ry="13" fill="#F4C27A"/>' +
      '<ellipse cx="34" cy="284" rx="10" ry="7" fill="#FFF4E0"/>' +
      '<circle cx="16" cy="244" r="5.5" fill="#F4C27A"/><circle cx="36" cy="244" r="5.5" fill="#F4C27A"/>' +
      '<circle cx="16" cy="244" r="3" fill="#FFC9DE"/><circle cx="36" cy="244" r="3" fill="#FFC9DE"/>' +
      '<circle cx="26" cy="256" r="13" fill="#F4C27A"/>' +
      '<ellipse cx="26" cy="262" rx="8" ry="5.5" fill="#FFF4E0"/>' +
      petFace('#3B2A20') +
      '<ellipse cx="26" cy="259.5" rx="1.8" ry="1.3" fill="#E64980"/>' +
      // ひまわりのたね
      '<ellipse cx="26" cy="273" rx="3.2" ry="5" fill="#495057"/><path d="M26 269 L26 277" stroke="#E9ECEF" stroke-width="1"/>';
  };
  PETS.pet_penguin = function () {
    return '<ellipse cx="28" cy="292" rx="5" ry="2.5" fill="#FF922B"/><ellipse cx="40" cy="292" rx="5" ry="2.5" fill="#FF922B"/>' +
      '<ellipse cx="18" cy="278" rx="4" ry="9" fill="#3D4B63" transform="rotate(20 18 278)"/>' +
      '<ellipse cx="50" cy="278" rx="4" ry="9" fill="#3D4B63" transform="rotate(-20 50 278)"/>' +
      '<ellipse cx="34" cy="278" rx="16" ry="14" fill="#3D4B63"/>' +
      '<ellipse cx="34" cy="281" rx="10" ry="10" fill="#fff"/>' +
      '<circle cx="26" cy="255" r="13" fill="#3D4B63"/>' +
      '<ellipse cx="26" cy="258" rx="9.5" ry="8" fill="#fff"/>' +
      petFace('#3B2A20') +
      '<path d="M23 259.5 L29 259.5 L26 263.5 Z" fill="#FF922B"/>';
  };
  PETS.pet_unicorn = function () {
    return '<path d="M49 274 Q62 272 60 288" stroke="#FFA8D5" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M50 279 Q59 281 55 292" stroke="#B197FC" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="34" cy="279" rx="17" ry="12" fill="#fff" stroke="#EAD7E0" stroke-width="1.5"/>' +
      // たてがみ
      '<circle cx="36" cy="246" r="6" fill="#FFA8D5"/><circle cx="40" cy="256" r="6" fill="#B197FC"/><circle cx="38" cy="266" r="5.5" fill="#74C0FC"/>' +
      '<path d="M15 250 L13 236 L23 245 Z" fill="#fff" stroke="#EAD7E0" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="26" cy="256" r="13" fill="#fff" stroke="#EAD7E0" stroke-width="1.5"/>' +
      // つの
      '<path d="M22 245 L26 224 L30 245 Z" fill="#FFD43B" stroke="#F59F00" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M23.5 239 L28.5 237 M24.5 232.5 L27.5 231" stroke="#F59F00" stroke-width="1"/>' +
      petFace('#7048E8') +
      '<path d="M24 261 L28 261 L26 263 Z" fill="#FF8FAB"/>';
  };

  // はいけい（こくご）
  BACKGROUNDS.bg_night = function () {
    var id = uid();
    var stars = '';
    [[24, 30, 4], [64, 60, 3], [110, 24, 3.5], [36, 110, 3], [182, 104, 3.5], [140, 82, 2.5], [86, 96, 2.5], [176, 160, 3], [16, 176, 3]].forEach(function (s) {
      stars += '<path d="' + starPath(s[0], s[1], s[2], s[2] * 0.45) + '" fill="#FFF3BF"/>';
    });
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#22306A"/><stop offset="1" stop-color="#6A5BB0"/></linearGradient></defs>' +
      '<rect width="200" height="300" rx="18" fill="url(#' + id + ')"/>' +
      '<path d="M166 22 A24 24 0 1 0 182 64 A19 19 0 0 1 166 22 Z" fill="#FFE066"/>' +
      stars +
      '<path d="M0 226 Q60 204 120 222 Q170 236 200 220 L200 282 Q200 300 182 300 L18 300 Q0 300 0 282 Z" fill="#33407E"/>';
  };
  BACKGROUNDS.bg_snow = function () {
    var flakes = '';
    [[20, 40], [60, 24], [110, 50], [160, 30], [186, 70], [36, 90], [150, 110], [20, 150], [180, 150], [70, 140], [128, 160], [46, 196]].forEach(function (f, i) {
      flakes += '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="' + (i % 3 === 0 ? 3.5 : 2.5) + '" fill="#fff"/>';
    });
    return '<rect width="200" height="300" rx="18" fill="#D6EBFF"/>' +
      '<path d="M8 222 L24 180 L40 222 Z M28 222 L44 190 L60 222 Z" fill="#A5C9EA"/>' +
      flakes +
      '<path d="M0 220 Q100 202 200 220 L200 282 Q200 300 182 300 L18 300 Q0 300 0 282 Z" fill="#fff"/>' +
      '<path d="M10 244 Q60 236 110 246" stroke="#D0E6F8" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      // ゆきだるま
      '<circle cx="172" cy="232" r="14" fill="#fff" stroke="#C5DDF2" stroke-width="1.5"/>' +
      '<circle cx="172" cy="210" r="10" fill="#fff" stroke="#C5DDF2" stroke-width="1.5"/>' +
      '<circle cx="168.5" cy="208" r="1.4" fill="#343A40"/><circle cx="175.5" cy="208" r="1.4" fill="#343A40"/>' +
      '<path d="M172 211 L180 213 L172 214 Z" fill="#FF922B"/>' +
      '<path d="M163 217 Q172 222 181 217" stroke="#FF6B6B" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  };
  BACKGROUNDS.bg_rainbow = function () {
    var arcs = '';
    ['#FF8787', '#FFC078', '#FFE066', '#8CE99A', '#74C0FC', '#B197FC'].forEach(function (c, i) {
      var r = 92 - i * 9;
      arcs += '<path d="M' + (100 - r) + ' 204 A' + r + ' ' + r + ' 0 0 1 ' + (100 + r) + ' 204" stroke="' + c + '" stroke-width="9" fill="none"/>';
    });
    var cloud = function (x) {
      return '<ellipse cx="' + x + '" cy="206" rx="20" ry="11" fill="#fff"/><circle cx="' + (x - 7) + '" cy="198" r="9" fill="#fff"/><circle cx="' + (x + 7) + '" cy="196" r="10" fill="#fff"/>';
    };
    return '<rect width="200" height="300" rx="18" fill="#DDF3FF"/>' + arcs + cloud(14) + cloud(186) +
      '<path d="M0 216 Q100 202 200 216 L200 282 Q200 300 182 300 L18 300 Q0 300 0 282 Z" fill="#B7E4A1"/>' +
      flower(40, 252, 4, '#FF8FAB') + flower(160, 262, 4, '#FFD43B') + flower(176, 240, 3.5, '#B197FC');
  };

  // あたま（さんすう）
  draw.head_flower = function () {
    var s = '<path d="M56 62 Q100 22 144 62" stroke="#69DB7C" stroke-width="4" fill="none" stroke-linecap="round"/>';
    var colors = ['#FF8FAB', '#FFD43B', '#B197FC', '#FF8FAB', '#74C0FC', '#FFD43B', '#FF8FAB'];
    for (var i = 0; i < 7; i++) {
      if (i > 0) {
        var leaf = onCurve([56, 62], [100, 22], [144, 62], (i - 0.5) / 6);
        s += '<ellipse cx="' + leaf.x.toFixed(1) + '" cy="' + (leaf.y - 4).toFixed(1) + '" rx="3" ry="5" fill="#51CF66"/>';
      }
      var p = onCurve([56, 62], [100, 22], [144, 62], i / 6);
      s += flower(p.x, p.y, 5.5, colors[i]);
    }
    return s;
  };
  draw.head_beret = function () {
    return '<rect x="91" y="15" width="5" height="9" rx="2" fill="#C2255C"/>' +
      '<ellipse cx="94" cy="36" rx="45" ry="15" transform="rotate(-8 94 36)" fill="#F06595"/>' +
      '<path d="M58 48 Q100 36 136 42" stroke="#C2255C" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="80" cy="30" rx="10" ry="4" transform="rotate(-8 80 30)" fill="#fff" opacity="0.35"/>';
  };
  draw.head_bunny = function () {
    var ear = function (x, angle) {
      return '<ellipse cx="' + x + '" cy="24" rx="9" ry="22" transform="rotate(' + angle + ' ' + x + ' 24)" fill="#fff" stroke="#EAD7E0" stroke-width="1.5"/>' +
        '<ellipse cx="' + x + '" cy="26" rx="4.5" ry="15" transform="rotate(' + angle + ' ' + x + ' 24)" fill="#FFC9DE"/>';
    };
    return ear(80, -10) + ear(120, 10) +
      '<path d="M60 64 Q100 20 140 64" stroke="#FFA8C5" stroke-width="7" fill="none" stroke-linecap="round"/>';
  };

  // ふく（さんすう）
  draw.clothes_sailor = function () {
    return dress('#FFFFFF',
      '<path d="M82 190 L74 224 M100 192 L100 230 M118 190 L126 224" stroke="#D0EBFF" stroke-width="2"/>' +
      '<path d="M56 214 Q100 226 144 214" stroke="#1C7ED6" stroke-width="5" fill="none"/>' +
      '<path d="M80 140 Q70 150 74 160 L100 176 L126 160 Q130 150 120 140 L100 162 Z" fill="#1C7ED6"/>' +
      '<path d="M77 153 L100 168 L123 153" stroke="#fff" stroke-width="2" fill="none"/>' +
      '<path d="M100 170 L89 184 L100 179 L111 184 Z" fill="#FA5252"/>' +
      '<circle cx="100" cy="171" r="4" fill="#FA5252"/>', '#A5D8FF');
  };
  draw.clothes_yukata = function () {
    var id = uid();
    var flowers = '';
    [[64, 156, '#FF8FAB'], [120, 152, '#B197FC'], [92, 204, '#FF8FAB'], [134, 206, '#74C0FC'], [62, 214, '#B197FC'], [114, 226, '#FF8FAB'], [78, 230, '#74C0FC']].forEach(function (f) {
      flowers += flower(f[0], f[1], 4.5, f[2]);
    });
    return '<defs><clipPath id="' + id + '"><path d="' + DRESS_PATH + '"/></clipPath></defs>' +
      dress('#E7F5FF',
        '<g clip-path="url(#' + id + ')">' + flowers + '</g>' +
        '<path d="M88 138 L100 156" stroke="#E64980" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M112 138 L92 172" stroke="#E64980" stroke-width="4" stroke-linecap="round"/>' +
        // おび
        '<path d="M72 170 Q100 176 128 170 L130 186 Q100 192 70 186 Z" fill="#FCC419"/>' +
        '<path d="M73 178 Q100 184 127 178" stroke="#F59F00" stroke-width="1.5" fill="none"/>' +
        '<path d="M126 176 L144 166 L142 192 Z" fill="#FCC419" stroke="#F59F00" stroke-width="1.5" stroke-linejoin="round"/>',
        '#A5D8FF');
  };
  draw.clothes_princess = function () {
    var id = uid();
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#FFDEEB"/><stop offset="1" stop-color="#F783AC"/></linearGradient></defs>' +
      dress('url(#' + id + ')',
        '<path d="M62 198 Q70 206 78 200 Q86 208 94 202 Q100 208 106 202 Q114 208 122 200 Q130 206 138 198" fill="none" stroke="#FFF0F6" stroke-width="2.5"/>' +
        '<path d="M52 222 Q58 232 66 224 Q74 234 82 226 Q90 236 100 228 Q110 236 118 226 Q126 234 134 224 Q142 232 148 222" fill="none" stroke="#fff" stroke-width="3"/>' +
        '<path d="M72 178 Q100 186 128 178" stroke="#FFD43B" stroke-width="4" fill="none"/>' +
        '<path d="M100 182 L90 176 L90 190 Z M100 182 L110 176 L110 190 Z" fill="#FFD43B"/><circle cx="100" cy="182" r="3" fill="#F59F00"/>' +
        '<path d="' + heartPath(100, 157, 5) + '" fill="#FF4D8D" stroke="#fff" stroke-width="1.2"/>' +
        '<path d="' + starPath(72, 212, 4, 1.8) + '" fill="#fff"/><path d="' + starPath(128, 210, 4, 1.8) + '" fill="#fff"/>',
        '#fff');
  };

  // くつ（さんすう）
  draw.shoes_rain = function () {
    return [88, 112].map(function (x) {
      return '<rect x="' + (x - 9) + '" y="236" width="18" height="31" rx="4" fill="#FCC419" stroke="#F59F00" stroke-width="1.5"/>' +
        '<ellipse cx="' + x + '" cy="266" rx="13" ry="6.5" fill="#FCC419"/>' +
        '<path d="M' + (x - 13) + ' 267 Q' + x + ' 275 ' + (x + 13) + ' 267" stroke="#F59F00" stroke-width="2" fill="none"/>' +
        '<rect x="' + (x - 10) + '" y="233" width="20" height="6" rx="3" fill="#F59F00"/>' +
        '<ellipse cx="' + (x - 4) + '" cy="250" rx="2" ry="5" fill="#fff" opacity="0.6"/>';
    }).join('');
  };
  draw.shoes_sandal = function () {
    return [88, 112].map(function (x) {
      return '<ellipse cx="' + x + '" cy="268" rx="13" ry="4.5" fill="#E8B07A" stroke="#C2884D" stroke-width="1"/>' +
        '<path d="M' + (x - 9) + ' 265 Q' + x + ' 256 ' + (x + 9) + ' 265" stroke="#FF8FAB" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M' + x + ' 259 l-5 -3 l0 6 z M' + x + ' 259 l5 -3 l0 6 z" fill="#FF6B9A"/>' +
        '<circle cx="' + x + '" cy="259" r="1.8" fill="#E64980"/>';
    }).join('');
  };
  draw.shoes_ballet = function () {
    return [88, 112].map(function (x) {
      return '<path d="M' + (x - 6) + ' 262 L' + (x + 5) + ' 244 M' + (x + 6) + ' 262 L' + (x - 5) + ' 244" stroke="#FFA8C5" stroke-width="2"/>' +
        '<ellipse cx="' + x + '" cy="265" rx="12" ry="6.5" fill="#FFD6E7" stroke="#F783AC" stroke-width="1.5"/>' +
        '<path d="M' + (x - 4) + ' 261 Q' + x + ' 263.5 ' + (x + 4) + ' 261" stroke="#F783AC" stroke-width="1.5" fill="none"/>';
    }).join('');
  };

  // アクセサリー（さんすう）
  draw.acc_pearl = function () {
    var s = '';
    for (var i = 0; i <= 8; i++) {
      var p = onCurve([86, 136], [100, 158], [114, 136], i / 8);
      s += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="2.8" fill="#FFFDF5" stroke="#CED4DA" stroke-width="0.8"/>';
    }
    return s + '<circle cx="100" cy="151" r="4" fill="#FFFDF5" stroke="#CED4DA" stroke-width="0.8"/><circle cx="99" cy="150" r="1.2" fill="#fff"/>';
  };
  draw.acc_pochette = function () {
    return '<path d="M84 140 L56 192" stroke="#F59F00" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="38" y="188" width="30" height="24" rx="8" fill="#FFE066" stroke="#F59F00" stroke-width="2"/>' +
      '<path d="M38 197 Q53 207 68 197" fill="#FFD43B" stroke="#F59F00" stroke-width="2"/>' +
      '<path d="' + starPath(53, 204, 5, 2.2) + '" fill="#FF8FAB"/>';
  };
  draw.acc_scarf = function () {
    return '<path d="M106 146 L114 184 Q109 188 102 186 L98 150 Z" fill="#FF8787"/>' +
      '<path d="M101 162 L110 160 M102 172 L112 170" stroke="#fff" stroke-width="3"/>' +
      '<path d="M103 186 L102 192 M107 187 L107 193 M111 186 L112 192" stroke="#FF8787" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M76 132 Q100 148 124 132 Q129 140 124 148 Q100 162 76 148 Q71 140 76 132 Z" fill="#FF8787"/>' +
      '<path d="M78 140 Q100 154 122 140" stroke="#fff" stroke-width="3" fill="none"/>';
  };

  // もちもの（えいご）
  EIGO_ITEMS.hand_icecream = function () {
    return '<path d="M131 192 L149 192 L140 220 Z" fill="#E8B07A" stroke="#C2884D" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M134 199 L146 199 M137 207 L143 207" stroke="#C2884D" stroke-width="1"/>' +
      '<circle cx="140" cy="184" r="11" fill="#FFC9DE"/>' +
      '<circle cx="140" cy="167" r="10" fill="#B2F2BB"/>' +
      '<g fill="#fff"><circle cx="136" cy="182" r="1.2"/><circle cx="144" cy="186" r="1.2"/><circle cx="137" cy="165" r="1.2"/><circle cx="144" cy="170" r="1.2"/></g>' +
      '<circle cx="140" cy="154" r="4" fill="#FA5252"/>' +
      '<path d="M140 150 Q142 144 147 143" stroke="#2F9E44" stroke-width="1.5" fill="none"/>';
  };
  EIGO_ITEMS.hand_bear = function () {
    return '<ellipse cx="152" cy="216" rx="13" ry="14" fill="#C08552"/>' +
      '<ellipse cx="152" cy="219" rx="7" ry="8" fill="#E6BE8A"/>' +
      '<circle cx="141" cy="182" r="5" fill="#C08552"/><circle cx="163" cy="182" r="5" fill="#C08552"/>' +
      '<circle cx="141" cy="182" r="2.5" fill="#E6BE8A"/><circle cx="163" cy="182" r="2.5" fill="#E6BE8A"/>' +
      '<circle cx="152" cy="193" r="12" fill="#C08552"/>' +
      '<ellipse cx="152" cy="197" rx="5.5" ry="4" fill="#E6BE8A"/>' +
      '<circle cx="147.5" cy="190" r="1.6" fill="#3B2A20"/><circle cx="156.5" cy="190" r="1.6" fill="#3B2A20"/>' +
      '<ellipse cx="152" cy="195.5" rx="1.8" ry="1.3" fill="#3B2A20"/>' +
      '<path d="M146 205 L152 208 L158 205 L158 211 L152 208 L146 211 Z" fill="#FF6B8A"/>' +
      '<ellipse cx="141" cy="210" rx="5" ry="7" fill="#C08552"/>';
  };
  EIGO_ITEMS.hand_bouquet = function () {
    return '<path d="M140 206 L128 174 M140 206 L140 166 M140 206 L153 175" stroke="#40C057" stroke-width="2"/>' +
      flower(128, 172, 5.5, '#FF8FAB') + flower(153, 173, 5.5, '#B197FC') + flower(140, 162, 6, '#FFD43B', '#FF922B') +
      '<path d="M125 182 L155 182 L142 214 L138 214 Z" fill="#FFF3BF" stroke="#FCC419" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M140 198 L132 193 L132 203 Z M140 198 L148 193 L148 203 Z" fill="#FF6B9A"/><circle cx="140" cy="198" r="2.2" fill="#E64980"/>';
  };

  // めがね・おめん（えいご）
  EIGO_ITEMS.eye_round = function () {
    return '<path d="M71 86 L58 81 M129 86 L142 81" stroke="#8B5A3C" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M95 87 Q100 83 105 87" stroke="#8B5A3C" stroke-width="2.5" fill="none"/>' +
      '<circle cx="83" cy="88" r="12" fill="#D0EBFF" fill-opacity="0.3" stroke="#8B5A3C" stroke-width="3"/>' +
      '<circle cx="117" cy="88" r="12" fill="#D0EBFF" fill-opacity="0.3" stroke="#8B5A3C" stroke-width="3"/>' +
      '<path d="M76 82 Q79 79 83 79 M110 82 Q113 79 117 79" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  };
  EIGO_ITEMS.eye_party = function () {
    var id = uid();
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#FF6B6B"/><stop offset="0.25" stop-color="#FFD43B"/><stop offset="0.5" stop-color="#69DB7C"/>' +
      '<stop offset="0.75" stop-color="#4DABF7"/><stop offset="1" stop-color="#B197FC"/></linearGradient></defs>' +
      '<path d="M67 84 L56 79 M133 84 L144 79" stroke="#FF6B9A" stroke-width="2.5" stroke-linecap="round"/>' +
      '<rect x="67" y="77" width="31" height="22" rx="9" fill="#FFF3BF" fill-opacity="0.3" stroke="url(#' + id + ')" stroke-width="4"/>' +
      '<rect x="102" y="77" width="31" height="22" rx="9" fill="#FFF3BF" fill-opacity="0.3" stroke="url(#' + id + ')" stroke-width="4"/>' +
      '<path d="M98 86 L102 86" stroke="#69DB7C" stroke-width="3"/>' +
      '<path d="' + starPath(65, 74, 6, 2.6) + '" fill="#FFD43B" stroke="#F59F00" stroke-width="1"/>' +
      '<path d="' + starPath(135, 74, 6, 2.6) + '" fill="#FF8FAB" stroke="#E64980" stroke-width="1"/>';
  };
  EIGO_ITEMS.eye_fox = function () {
    return '<path d="M64 70 L60 44 L84 62 Z M136 70 L140 44 L116 62 Z" fill="#fff" stroke="#DEE2E6" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M66 64 L63.5 50 L77 60 Z M134 64 L136.5 50 L123 60 Z" fill="#FF8787"/>' +
      '<path d="M58 84 Q58 62 82 62 Q100 58 118 62 Q142 62 142 84 Q140 104 118 104 Q106 104 100 98 Q94 104 82 104 Q60 104 58 84 Z" fill="#fff" stroke="#DEE2E6" stroke-width="1.5"/>' +
      '<ellipse cx="83" cy="89" rx="8" ry="6" fill="' + SKIN + '"/><ellipse cx="117" cy="89" rx="8" ry="6" fill="' + SKIN + '"/>' +
      '<ellipse cx="83" cy="89" rx="4" ry="5" fill="#3B2A20"/><ellipse cx="117" cy="89" rx="4" ry="5" fill="#3B2A20"/>' +
      '<path d="M70 80 Q83 72 96 80 M104 80 Q117 72 130 80" stroke="#E03131" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M100 66 L96 73 L100 77 L104 73 Z" fill="#E03131"/>' +
      '<path d="M66 96 L74 94 M134 96 L126 94" stroke="#E03131" stroke-width="2" stroke-linecap="round"/>';
  };

  // のりもの（えいご）
  EIGO_ITEMS.ride_kickboard = function () {
    return '<path d="M140 276 L152 186" stroke="#868E96" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M142 186 L162 186" stroke="#343A40" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M142 186 L146 186 M158 186 L162 186" stroke="#FF6B9A" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="58" y="272" width="88" height="7" rx="3.5" fill="#4DABF7" stroke="#1C7ED6" stroke-width="1.5"/>' +
      '<circle cx="68" cy="285" r="5.5" fill="#343A40"/><circle cx="140" cy="285" r="5.5" fill="#343A40"/>' +
      '<circle cx="68" cy="285" r="2" fill="#ADB5BD"/><circle cx="140" cy="285" r="2" fill="#ADB5BD"/>';
  };
  EIGO_ITEMS.ride_cloud = function () {
    var puffs = [[70, 278, 14], [91, 270, 16], [113, 270, 15], [133, 278, 13]];
    var outline = '<ellipse cx="100" cy="283" rx="48" ry="12" fill="#fff" stroke="#BDE0FE" stroke-width="2.5"/>';
    var fill = '<ellipse cx="100" cy="283" rx="47" ry="11" fill="#fff"/>';
    puffs.forEach(function (p) {
      outline += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#fff" stroke="#BDE0FE" stroke-width="2.5"/>';
      fill += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] - 1.2) + '" fill="#fff"/>';
    });
    return outline + fill +
      '<path d="M90 284 Q93 281 96 284 M104 284 Q107 281 110 284" stroke="#5A3E4D" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      '<path d="M96 289 Q100 292 104 289" stroke="#E64980" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="85" cy="288" rx="3.5" ry="2" fill="#FFB3C1"/><ellipse cx="115" cy="288" rx="3.5" ry="2" fill="#FFB3C1"/>';
  };
  EIGO_ITEMS.ride_carpet = function () {
    return '<path d="M42 276 L33 271 M41 282 L32 280 M40 288 L31 289 M158 276 L167 271 M159 282 L168 280 M160 288 L169 289" stroke="#FFD43B" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M44 274 Q72 268 100 274 Q128 280 156 274 L160 288 Q132 294 100 288 Q68 282 40 288 Z" fill="#9775FA" stroke="#7048E8" stroke-width="1.5"/>' +
      '<path d="M49 279 Q74 274 100 279 Q126 284 152 279" stroke="#FFD43B" stroke-width="2" fill="none" stroke-dasharray="4 3"/>' +
      '<path d="M100 279 L104 283 L100 287 L96 283 Z M72 277 L75 280 L72 283 L69 280 Z M128 281 L131 284 L128 287 L125 284 Z" fill="#FFD43B"/>' +
      '<path d="' + starPath(30, 262, 4, 1.8) + '" fill="#FFD43B"/><path d="' + starPath(172, 260, 3.5, 1.5) + '" fill="#FFD43B"/>';
  };

  THUMB_BOX.head_flower = '44 28 112 44';
  THUMB_BOX.head_beret = '46 10 104 48';
  THUMB_BOX.head_bunny = '52 0 96 70';
  THUMB_BOX.clothes_sailor = '44 128 112 112';
  THUMB_BOX.clothes_yukata = '44 128 112 112';
  THUMB_BOX.clothes_princess = '44 128 112 112';
  THUMB_BOX.shoes_rain = '66 228 68 52';
  THUMB_BOX.shoes_sandal = '66 236 68 52';
  THUMB_BOX.shoes_ballet = '66 236 68 52';
  THUMB_BOX.acc_pearl = '80 128 40 34';
  THUMB_BOX.acc_pochette = '32 134 58 84';
  THUMB_BOX.acc_scarf = '66 124 66 72';
  THUMB_BOX.pet_hamster = '4 232 62 66';
  THUMB_BOX.pet_penguin = '4 226 62 72';
  THUMB_BOX.pet_unicorn = '4 218 62 80';
  THUMB_BOX.hair_short = '28 6 144 168';
  THUMB_BOX.hair_braid = '28 6 144 184';
  THUMB_BOX.hair_curl = '26 6 148 168';
  THUMB_BOX.hand_icecream = '120 140 40 84';
  THUMB_BOX.hand_bear = '130 172 38 60';
  THUMB_BOX.hand_bouquet = '114 148 52 70';
  THUMB_BOX.eye_round = '52 70 96 34';
  THUMB_BOX.eye_party = '52 62 96 42';
  THUMB_BOX.eye_fox = '54 40 92 68';
  THUMB_BOX.ride_kickboard = '52 178 116 116';
  THUMB_BOX.ride_cloud = '48 250 104 48';
  THUMB_BOX.ride_carpet = '26 254 148 42';

  function drawItem(id) {
    if (draw[id]) return draw[id]();
    if (PETS[id]) return PETS[id]();
    if (BACKGROUNDS[id]) return BACKGROUNDS[id]();
    if (EIGO_ITEMS[id]) return EIGO_ITEMS[id]();
    return '';
  }

  // 着ているアイテムを重ねてアバターを描く
  function renderAvatar(equipped) {
    var eq = equipped || {};
    return '<svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="アバター">' +
      drawItem(eq.background) +
      drawItem(eq.vehicle) +
      hair(eq.hair, 'back') +
      body() +
      drawItem(eq.shoes) +
      drawItem(eq.clothes) +
      drawItem(eq.accessory) +
      head() +
      hair(eq.hair, 'front') +
      drawItem(eq.eyewear) +
      drawItem(eq.head) +
      drawItem(eq.handheld) +
      drawItem(eq.pet) +
      '</svg>';
  }

  function renderItem(id) {
    // かみがたは、顔といっしょに見せる
    var content = HAIRS[id] ? hair(id, 'back') + head() + hair(id, 'front') : drawItem(id);
    return '<svg viewBox="' + (THUMB_BOX[id] || '0 0 200 300') + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      content + '</svg>';
  }

  function renderStar(filled) {
    return '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="' + starPath(20, 21, 18, 8) + '" fill="' +
      (filled ? '#FFD43B' : '#fff') + '" stroke="' + (filled ? '#F59F00' : '#F3D3E3') +
      '" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  }

  // せいかいのときの はなまる
  function renderHanamaru() {
    var petals = '';
    for (var i = 0; i < 8; i++) {
      var angle = i * Math.PI / 4;
      var cx = (60 + 44 * Math.cos(angle)).toFixed(1);
      var cy = (60 + 44 * Math.sin(angle)).toFixed(1);
      petals += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="13" ry="9" transform="rotate(' + (i * 45) + ' ' + cx + ' ' + cy + ')" fill="none" stroke="#FF4D6D" stroke-width="4"/>';
    }
    return '<svg viewBox="0 0 120 120" aria-hidden="true">' + petals +
      '<path d="M60 26 A34 34 0 1 1 59.9 26 M60 40 A20 20 0 1 1 59.9 40 M60 52 A8 8 0 1 1 59.9 52" fill="none" stroke="#FF4D6D" stroke-width="5" stroke-linecap="round"/></svg>';
  }

  // おしい・じかんぎれのときの やさしい顔
  function renderSoftFace() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle cx="60" cy="60" r="46" fill="#FFF3BF" stroke="#FCC419" stroke-width="4"/>' +
      '<circle cx="44" cy="54" r="5" fill="#5A3E4D"/><circle cx="76" cy="54" r="5" fill="#5A3E4D"/>' +
      '<path d="M44 76 Q60 88 76 76" stroke="#5A3E4D" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="34" cy="70" rx="7" ry="4" fill="#FFB3C1"/><ellipse cx="86" cy="70" rx="7" ry="4" fill="#FFB3C1"/>' +
      '</svg>';
  }

  root.Avatar = {
    renderAvatar: renderAvatar,
    renderItem: renderItem,
    renderStar: renderStar,
    renderHanamaru: renderHanamaru,
    renderSoftFace: renderSoftFace
  };
})(typeof window !== 'undefined' ? window : globalThis);
