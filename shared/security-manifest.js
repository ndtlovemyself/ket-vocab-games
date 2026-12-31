/*
 * LMS Của NDT — Daily Auto-Upgraded Academic Security Manifest
 * Rotated automatically every day by daily_security_upgrade.mjs (04:15 AM)
 * and supplemented client-side by Vietnam UTC+7 midnight token rotation.
 */
(function () {
  "use strict";

  var policy = Object.freeze({
    pureWhiteoutOnCapture: true,
    preemptiveMetaWhiteout: true,
    blockZaloCaptureShortcuts: true,
    blockPalmSwipeTouch: true,
    blockPrint: true,
    strictPrintDomPurge: true,
    blockScreenRecord: true,
    blockPrintScreen: true,
    blockMetaShift: true,
    blockThreeFingerTouch: true,
    blockMobileTouchCancel: true,
    blockIosImageCallout: true,
    blockMobileSplitScreen: true,
    blockHardwareSnapshotKey: true,
    blockDevToolsDock: true,
    antiTamperSelfHeal: true,
    lockAfterStrikes: 4
  });

  window.LMS_SECURITY_MANIFEST = Object.freeze({
    version: "2027.01.01-r1",
    updatedDate: "2027-01-01",
    shieldToken: "6ebc8029",
    autoUpgradeDaily: true,
    policy: policy,
    protectedPages: Object.freeze(["ielts-listening","listening-tests","personal-hub","quiz-co-so-van-hoa","quiz-ctdl-gt","quiz-dia-ly-du-lich","quiz-kiem-toan","quiz-kinh-te-du-lich","quiz-quan-tri-hoc","quiz-tam-ly-giao-tiep","quiz-tam-ly-hoc-dai-cuong","quiz-triet-hoc","speaking-ta-12","speaking-ta-34","study-planner","toeic-300"]),
    auditSummary: Object.freeze({
      htmlChecked: 23,
      protectedCount: 16,
      cspStrict: true,
      inlineScripts: 0
    })
  });
})();
