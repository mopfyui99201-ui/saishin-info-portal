(function (global) {
  "use strict";

  var EQUUS_KEYS = [
    "keiba_ai_weights",
    "keiba_autofetch",
    "keiba_bet_type",
    "keiba_ext_news",
    "keiba_last_autofetch",
    "keiba_learnings",
    "keiba_manual_horses",
    "keiba_pending_preds",
    "keiba_predictions",
    "keiba_reflections",
    "keiba_station_items",
    "keiba_venue_data",
    "keiba_venue_toggles",
    "keiba_weight_log"
  ];

  var STRIKER_KEYS = [
    "toto_my_ai_v1",
    "toto_auto_v1"
  ];

  var VIP_EQUUS_PREFIX = "vip_equus__";
  var VIP_STRIKER_PREFIX = "vip_striker__";
  var MIGRATION_META_KEY = "kairi_vip_migrated_v1";

  function isNonEmptyRaw(raw) {
    if (raw === null || raw === undefined) return false;
    var s = String(raw).trim();
    if (!s || s === "null" || s === "undefined" || s === "[]" || s === "{}") return false;
    return true;
  }

  function decodeForExport(raw) {
    if (raw === null || raw === undefined) return undefined;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return raw;
    }
  }

  function encodeForStorage(val) {
    if (typeof val === "string") return val;
    return JSON.stringify(val);
  }

  function runAutoMigration(opts) {
    var forceOverwriteEmptyOnly = !(opts && opts.overwrite);
    var equusCount = 0;
    var strikerCount = 0;
    var equusKeysMigrated = [];
    var strikerKeysMigrated = [];

    EQUUS_KEYS.forEach(function (k) {
      try {
        var legacyRaw = localStorage.getItem(k);
        if (!isNonEmptyRaw(legacyRaw)) return;
        var vipKey = VIP_EQUUS_PREFIX + k;
        var existingVip = localStorage.getItem(vipKey);
        if (forceOverwriteEmptyOnly && isNonEmptyRaw(existingVip)) return;
        localStorage.setItem(vipKey, legacyRaw);
        equusCount++;
        equusKeysMigrated.push(k);
      } catch (e) { /* noop */ }
    });

    STRIKER_KEYS.forEach(function (k) {
      try {
        var legacyRaw = localStorage.getItem(k);
        if (!isNonEmptyRaw(legacyRaw)) return;
        var vipKey = VIP_STRIKER_PREFIX + k;
        var existingVip = localStorage.getItem(vipKey);
        if (forceOverwriteEmptyOnly && isNonEmptyRaw(existingVip)) return;
        localStorage.setItem(vipKey, legacyRaw);
        strikerCount++;
        strikerKeysMigrated.push(k);
      } catch (e) { /* noop */ }
    });

    var total = equusCount + strikerCount;
    if (total > 0) {
      try {
        localStorage.setItem(MIGRATION_META_KEY, JSON.stringify({
          migratedAt: new Date().toISOString(),
          equusCount: equusCount,
          strikerCount: strikerCount,
          equusKeys: equusKeysMigrated,
          strikerKeys: strikerKeysMigrated
        }));
      } catch (e) { /* noop */ }
    }

    return {
      total: total,
      equusCount: equusCount,
      strikerCount: strikerCount
    };
  }

  function exportTransferPayload(mode) {
    var useVip = mode === "vip";
    var equus = {};
    var striker = {};
    var equusCount = 0;
    var strikerCount = 0;

    EQUUS_KEYS.forEach(function (k) {
      try {
        var storageKey = useVip ? (VIP_EQUUS_PREFIX + k) : k;
        var raw = localStorage.getItem(storageKey);
        if (!isNonEmptyRaw(raw)) return;
        equus[k] = decodeForExport(raw);
        equusCount++;
      } catch (e) { /* noop */ }
    });

    STRIKER_KEYS.forEach(function (k) {
      try {
        var storageKey = useVip ? (VIP_STRIKER_PREFIX + k) : k;
        var raw = localStorage.getItem(storageKey);
        if (!isNonEmptyRaw(raw)) return;
        striker[k] = decodeForExport(raw);
        strikerCount++;
      } catch (e) { /* noop */ }
    });

    return {
      payload: {
        format: "kairi_vip_transfer_v1",
        version: 1,
        exportedAt: new Date().toISOString(),
        source: useVip ? "vip" : "legacy",
        equus: equus,
        striker: striker
      },
      equusCount: equusCount,
      strikerCount: strikerCount,
      totalCount: equusCount + strikerCount
    };
  }

  function importTransferJson(jsonText, targetMode) {
    var parsed;
    try {
      parsed = typeof jsonText === "string" ? JSON.parse(jsonText.trim()) : jsonText;
    } catch (e) {
      return { ok: false, error: "JSONの形式が正しくありません。コピーしたコード全体が貼り付けられているか確認してください。" };
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, error: "引き継ぎデータの形式が不正です（オブジェクト形式ではありません）。" };
    }

    var useVip = targetMode === "vip";
    var equusImported = 0;
    var strikerImported = 0;

    function writeEquus(rawKey, val) {
      if (EQUUS_KEYS.indexOf(rawKey) === -1 || val === undefined || val === null) return;
      localStorage.setItem(useVip ? (VIP_EQUUS_PREFIX + rawKey) : rawKey, encodeForStorage(val));
      equusImported++;
    }

    function writeStriker(rawKey, val) {
      if (STRIKER_KEYS.indexOf(rawKey) === -1 || val === undefined || val === null) return;
      localStorage.setItem(useVip ? (VIP_STRIKER_PREFIX + rawKey) : rawKey, encodeForStorage(val));
      strikerImported++;
    }

    // 1. Unified format
    if (parsed.format === "kairi_vip_transfer_v1") {
      if (parsed.equus && typeof parsed.equus === "object" && !Array.isArray(parsed.equus)) {
        Object.keys(parsed.equus).forEach(function (k) {
          writeEquus(k, parsed.equus[k]);
        });
      }
      if (parsed.striker && typeof parsed.striker === "object" && !Array.isArray(parsed.striker)) {
        Object.keys(parsed.striker).forEach(function (k) {
          writeStriker(k, parsed.striker[k]);
        });
      }
    } else {
      // 2. Legacy keiba-ai-system backup JSON
      var matchedAny = false;
      EQUUS_KEYS.forEach(function (k) {
        if (parsed[k] !== undefined) {
          writeEquus(k, parsed[k]);
          matchedAny = true;
        }
      });

      // 3. Legacy toto-ai-system JSON (wrapped or raw profile)
      STRIKER_KEYS.forEach(function (k) {
        if (parsed[k] !== undefined) {
          writeStriker(k, parsed[k]);
          matchedAny = true;
        }
      });

      if (!matchedAny && (typeof parsed.level === "number" || Array.isArray(parsed.history))) {
        writeStriker("toto_my_ai_v1", parsed);
      }
    }

    var total = equusImported + strikerImported;
    if (total === 0) {
      return { ok: false, error: "取り込めるデータが見つかりませんでした。引き継ぎコードを確認してください。" };
    }

    return {
      ok: true,
      equusCount: equusImported,
      strikerCount: strikerImported,
      totalCount: total
    };
  }

  global.KAIRI_VIP_TRANSFER = {
    EQUUS_KEYS: EQUUS_KEYS,
    STRIKER_KEYS: STRIKER_KEYS,
    VIP_EQUUS_PREFIX: VIP_EQUUS_PREFIX,
    VIP_STRIKER_PREFIX: VIP_STRIKER_PREFIX,
    runAutoMigration: runAutoMigration,
    exportTransferPayload: exportTransferPayload,
    importTransferJson: importTransferJson
  };
})(window);
