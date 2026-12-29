/*
 * LMS Của NDT — Daily Auto-Upgraded Academic Security Manifest
 * Rotated automatically every day by daily_security_upgrade.mjs (04:15 AM)
 * and supplemented client-side by Vietnam UTC+7 midnight token rotation.
 */
(function () {
  "use strict";

  var policy = Object.freeze({
    blockPrint: true,
    strictPrintDomPurge: true,
    blockScreenRecord: true,
    blockPrintScreen: true,
    blockMetaShift: true,
    blockThreeFingerTouch: true,
    blockDevToolsDock: true,
    antiTamperSelfHeal: true,
    lockAfterStrikes: 4
  });

  window.LMS_SECURITY_MANIFEST = Object.freeze({
    version: "2026.12.29-r1",
    updatedDate: "2026-12-29",
    shieldToken: "ag2912f4",
    autoUpgradeDaily: true,
    policy: policy,
    protectedPages: Object.freeze([
      "listening-tests",
      "toeic-300",
      "quiz-co-so-van-hoa",
      "quiz-kinh-te-du-lich",
      "quiz-dia-ly-du-lich",
      "speaking-ta-12",
      "speaking-ta-34"
    ]),
    auditSummary: Object.freeze({
      htmlChecked: 14,
      protectedCount: 7,
      cspStrict: true,
      inlineScripts: 0
    })
  });
})();
