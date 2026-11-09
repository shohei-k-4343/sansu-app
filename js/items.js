// アイテムの一覧（SPEC.md 4-1「ごほうび」・14-6「こくご のアイテム」・15-6「えいご のアイテム」・17-3「レベル11〜20」）
(function (root) {
  'use strict';

  // きせかえ画面のタブの順番
  var SLOTS = [
    { id: 'head', name: 'あたま', allowNone: true },
    { id: 'hair', name: 'かみがた', allowNone: false },
    { id: 'eyewear', name: 'めがね・おめん', allowNone: true },
    { id: 'clothes', name: 'ふく', allowNone: false },
    { id: 'shoes', name: 'くつ', allowNone: false },
    { id: 'accessory', name: 'アクセサリー', allowNone: true },
    { id: 'handheld', name: 'もちもの', allowNone: true },
    { id: 'pet', name: 'ペット', allowNone: true },
    { id: 'vehicle', name: 'のりもの', allowNone: true },
    { id: 'background', name: 'はいけい', allowNone: true }
  ];

  var SUBJECT_NAMES = { sansu: 'さんすう', kokugo: 'こくご', eigo: 'えいご' };

  // subject: どの教科でもらえるか / level: その教科の何レベルでもらえるか（1 は最初から持っている）
  var ITEMS = [
    { id: 'head_ribbon', name: 'リボン', slot: 'head', subject: 'sansu', level: 1 },
    { id: 'clothes_basic', name: 'きほんの ワンピース', slot: 'clothes', subject: 'sansu', level: 1 },
    { id: 'shoes_pink', name: 'ピンクの くつ', slot: 'shoes', subject: 'sansu', level: 1 },
    { id: 'head_starpin', name: 'ほしの ヘアピン', slot: 'head', subject: 'sansu', level: 2 },
    { id: 'clothes_dots', name: 'みずたま ワンピース', slot: 'clothes', subject: 'sansu', level: 3 },
    { id: 'acc_heart', name: 'ハートの ネックレス', slot: 'accessory', subject: 'sansu', level: 4 },
    { id: 'shoes_sparkle', name: 'キラキラ くつ', slot: 'shoes', subject: 'sansu', level: 5 },
    { id: 'head_catears', name: 'ねこみみ カチューシャ', slot: 'head', subject: 'sansu', level: 6 },
    { id: 'clothes_rainbow', name: 'にじいろ ドレス', slot: 'clothes', subject: 'sansu', level: 7 },
    { id: 'acc_bag', name: 'ちいさな バッグ', slot: 'accessory', subject: 'sansu', level: 8 },
    { id: 'shoes_glass', name: 'ガラスの くつ', slot: 'shoes', subject: 'sansu', level: 9 },
    { id: 'head_tiara', name: 'プリンセスの ティアラ', slot: 'head', subject: 'sansu', level: 10 },
    // レベル11〜20（SPEC.md 17-3）
    { id: 'head_flower', name: 'はなかんむり', slot: 'head', subject: 'sansu', level: 11 },
    { id: 'clothes_sailor', name: 'セーラーふく', slot: 'clothes', subject: 'sansu', level: 12 },
    { id: 'shoes_rain', name: 'ながぐつ', slot: 'shoes', subject: 'sansu', level: 13 },
    { id: 'acc_pearl', name: 'パールの ネックレス', slot: 'accessory', subject: 'sansu', level: 14 },
    { id: 'head_beret', name: 'ベレーぼう', slot: 'head', subject: 'sansu', level: 15 },
    { id: 'acc_pochette', name: 'ほしの ポシェット', slot: 'accessory', subject: 'sansu', level: 15 },
    { id: 'clothes_yukata', name: 'ゆかた', slot: 'clothes', subject: 'sansu', level: 16 },
    { id: 'shoes_sandal', name: 'リボンの サンダル', slot: 'shoes', subject: 'sansu', level: 17 },
    { id: 'acc_scarf', name: 'ふわふわ マフラー', slot: 'accessory', subject: 'sansu', level: 18 },
    { id: 'head_bunny', name: 'うさみみ カチューシャ', slot: 'head', subject: 'sansu', level: 19 },
    { id: 'clothes_princess', name: 'おひめさま ドレス', slot: 'clothes', subject: 'sansu', level: 20 },
    { id: 'shoes_ballet', name: 'バレエ シューズ', slot: 'shoes', subject: 'sansu', level: 20 },

    { id: 'hair_long', name: 'ロング', slot: 'hair', subject: 'kokugo', level: 1 },
    { id: 'hair_twin', name: 'ツインテール', slot: 'hair', subject: 'kokugo', level: 2 },
    { id: 'pet_cat', name: 'ネコ', slot: 'pet', subject: 'kokugo', level: 3 },
    { id: 'bg_flower', name: 'おはなばたけ', slot: 'background', subject: 'kokugo', level: 4 },
    { id: 'hair_pony', name: 'ポニーテール', slot: 'hair', subject: 'kokugo', level: 5 },
    { id: 'pet_rabbit', name: 'ウサギ', slot: 'pet', subject: 'kokugo', level: 6 },
    { id: 'bg_sea', name: 'うみ', slot: 'background', subject: 'kokugo', level: 7 },
    { id: 'hair_bun', name: 'おだんご', slot: 'hair', subject: 'kokugo', level: 8 },
    { id: 'pet_dog', name: 'イヌ', slot: 'pet', subject: 'kokugo', level: 9 },
    { id: 'bg_castle', name: 'おしろ', slot: 'background', subject: 'kokugo', level: 10 },
    { id: 'hair_short', name: 'ショート', slot: 'hair', subject: 'kokugo', level: 11 },
    { id: 'pet_hamster', name: 'ハムスター', slot: 'pet', subject: 'kokugo', level: 12 },
    { id: 'bg_night', name: 'よぞら', slot: 'background', subject: 'kokugo', level: 13 },
    { id: 'hair_braid', name: 'みつあみ', slot: 'hair', subject: 'kokugo', level: 14 },
    { id: 'pet_penguin', name: 'ペンギン', slot: 'pet', subject: 'kokugo', level: 15 },
    { id: 'bg_snow', name: 'ゆきげしき', slot: 'background', subject: 'kokugo', level: 16 },
    { id: 'hair_curl', name: 'ふわふわ カール', slot: 'hair', subject: 'kokugo', level: 17 },
    { id: 'pet_unicorn', name: 'ユニコーン', slot: 'pet', subject: 'kokugo', level: 18 },
    { id: 'bg_rainbow', name: 'にじの そら', slot: 'background', subject: 'kokugo', level: 20 },

    { id: 'hand_balloon', name: 'ふうせん', slot: 'handheld', subject: 'eigo', level: 2 },
    { id: 'eye_heart', name: 'ハートの めがね', slot: 'eyewear', subject: 'eigo', level: 3 },
    { id: 'ride_skate', name: 'スケートボード', slot: 'vehicle', subject: 'eigo', level: 4 },
    { id: 'hand_wand', name: 'まほうの ステッキ', slot: 'handheld', subject: 'eigo', level: 5 },
    { id: 'eye_star', name: 'ほしの サングラス', slot: 'eyewear', subject: 'eigo', level: 6 },
    { id: 'ride_bike', name: 'じてんしゃ', slot: 'vehicle', subject: 'eigo', level: 7 },
    { id: 'hand_umbrella', name: 'かさ', slot: 'handheld', subject: 'eigo', level: 8 },
    { id: 'eye_mask', name: 'キラキラ マスク', slot: 'eyewear', subject: 'eigo', level: 9 },
    { id: 'ride_balloon', name: 'ききゅう', slot: 'vehicle', subject: 'eigo', level: 10 },
    { id: 'hand_icecream', name: 'アイスクリーム', slot: 'handheld', subject: 'eigo', level: 11 },
    { id: 'eye_round', name: 'まるい めがね', slot: 'eyewear', subject: 'eigo', level: 12 },
    { id: 'ride_kickboard', name: 'キックボード', slot: 'vehicle', subject: 'eigo', level: 13 },
    { id: 'hand_bear', name: 'くまの ぬいぐるみ', slot: 'handheld', subject: 'eigo', level: 14 },
    { id: 'eye_party', name: 'パーティー めがね', slot: 'eyewear', subject: 'eigo', level: 15 },
    { id: 'ride_cloud', name: 'ふわふわ くも', slot: 'vehicle', subject: 'eigo', level: 16 },
    { id: 'hand_bouquet', name: 'おはなの ブーケ', slot: 'handheld', subject: 'eigo', level: 17 },
    { id: 'eye_fox', name: 'キツネの おめん', slot: 'eyewear', subject: 'eigo', level: 18 },
    { id: 'ride_carpet', name: 'まほうの じゅうたん', slot: 'vehicle', subject: 'eigo', level: 20 }
  ];

  var DEFAULT_EQUIPPED = {
    head: 'head_ribbon',
    hair: 'hair_long',
    eyewear: null,
    clothes: 'clothes_basic',
    shoes: 'shoes_pink',
    accessory: null,
    handheld: null,
    pet: null,
    vehicle: null,
    background: null
  };

  function getItem(id) {
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i].id === id) return ITEMS[i];
    }
    return null;
  }

  function itemsInSlot(slotId) {
    return ITEMS.filter(function (item) { return item.slot === slotId; });
  }

  // 各教科のレベルから、持っているアイテムのIDを決める
  function ownedIds(levels) {
    return ITEMS.filter(function (item) { return item.level <= (levels[item.subject] || 1); })
      .map(function (item) { return item.id; });
  }

  // その教科で fromLevel より上、toLevel 以下で新しくもらえるアイテム
  function unlockedBetween(subject, fromLevel, toLevel) {
    return ITEMS.filter(function (item) {
      return item.subject === subject && item.level > fromLevel && item.level <= toLevel;
    });
  }

  var api = {
    SLOTS: SLOTS,
    SUBJECT_NAMES: SUBJECT_NAMES,
    ITEMS: ITEMS,
    DEFAULT_EQUIPPED: DEFAULT_EQUIPPED,
    getItem: getItem,
    itemsInSlot: itemsInSlot,
    ownedIds: ownedIds,
    unlockedBetween: unlockedBetween
  };

  root.Items = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
