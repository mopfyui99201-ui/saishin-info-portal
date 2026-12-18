(function (global) {
  "use strict";

  var CROWN_KEYS = [
    "hanahana-v30-state-v1",
    "hanahana-v30-history",
    "hanahana-v30-muted",
    "hanahana-v30-gemini-key",
    "hanahana-v30-openai-key"
  ];

  var VIP_CROWN_PREFIX = "vip_crown__";
  var MIGRATION_META_KEY = "kairi_vip_crown_migrated_v1";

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
    var count = 0;
    var keysMigrated = [];

    CROWN_KEYS.forEach(function (k) {
      try {
        var legacyRaw = localStorage.getItem(k);
        if (!isNonEmptyRaw(legacyRaw)) return;
        var vipKey = VIP_CROWN_PREFIX + k;
        var existingVip = localStorage.getItem(vipKey);
        if (forceOverwriteEmptyOnly && isNonEmptyRaw(existingVip)) return;
        localStorage.setItem(vipKey, legacyRaw);
        count++;
        keysMigrated.push(k);
      } catch (e) { /* noop */ }
    });

    if (count > 0) {
      try {
        localStorage.setItem(MIGRATION_META_KEY, JSON.stringify({
          migratedAt: new Date().toISOString(),
          count: count,
          keys: keysMigrated
        }));
      } catch (e) { /* noop */ }
    }

    return {
      total: count,
      count: count,
      keys: keysMigrated
    };
  }

  function exportTransferPayload(mode) {
    var useVip = mode === "vip";
    var crown = {};
    var count = 0;

    CROWN_KEYS.forEach(function (k) {
      try {
        var storageKey = useVip ? (VIP_CROWN_PREFIX + k) : k;
        var raw = localStorage.getItem(storageKey);
        if (!isNonEmptyRaw(raw)) return;
        if (k === "hanahana-v30-muted" || k === "hanahana-v30-gemini-key" || k === "hanahana-v30-openai-key") {
          crown[k] = raw;
        } else {
          crown[k] = decodeForExport(raw);
        }
        count++;
      } catch (e) { /* noop */ }
    });

    return {
      payload: {
        format: "kairi_vip_crown_transfer_v1",
        version: 1,
        exportedAt: new Date().toISOString(),
        source: useVip ? "vip" : "legacy",
        crown: crown
      },
      count: count,
      totalCount: count
    };
  }

  function importTransferJson(jsonText, targetMode) {
    var parsed;
    try {
      parsed = typeof jsonText === "string" ? JSON.parse(jsonText.trim()) : jsonText;
    } catch (e) {
      return { ok: false, error: "JSONの形式が正しくありません。コピーしたコード全体が貼り付けられているか確認してください。" };
    }

    if (!parsed || typeof parsed !== "object") {
      return { ok: false, error: "引き継ぎデータの形式が不正です。" };
    }

    var useVip = targetMode === "vip";
    var imported = 0;

    function writeCrown(rawKey, val) {
      if (CROWN_KEYS.indexOf(rawKey) === -1 || val === undefined || val === null) return;
      localStorage.setItem(useVip ? (VIP_CROWN_PREFIX + rawKey) : rawKey, encodeForStorage(val));
      imported++;
    }

    if (Array.isArray(parsed)) {
      writeCrown("hanahana-v30-history", parsed);
    } else if (parsed.format === "kairi_vip_crown_transfer_v1") {
      if (parsed.crown && typeof parsed.crown === "object" && !Array.isArray(parsed.crown)) {
        Object.keys(parsed.crown).forEach(function (k) {
          writeCrown(k, parsed.crown[k]);
        });
      }
    } else {
      var matchedAny = false;
      CROWN_KEYS.forEach(function (k) {
        if (parsed[k] !== undefined) {
          writeCrown(k, parsed[k]);
          matchedAny = true;
        }
      });
      if (!matchedAny && (typeof parsed.activeTab === "string" || (parsed.tabs && typeof parsed.tabs === "object"))) {
        writeCrown("hanahana-v30-state-v1", parsed);
      }
    }

    if (imported === 0) {
      return { ok: false, error: "取り込めるデータが見つかりませんでした。引き継ぎコードを確認してください。" };
    }

    return {
      ok: true,
      count: imported,
      totalCount: imported
    };
  }

  global.KAIRI_VIP_CROWN_TRANSFER = {
    CROWN_KEYS: CROWN_KEYS,
    VIP_CROWN_PREFIX: VIP_CROWN_PREFIX,
    runAutoMigration: runAutoMigration,
    exportTransferPayload: exportTransferPayload,
    importTransferJson: importTransferJson
  };
})(window);
