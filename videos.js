// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = "https://www.youtube.com/playlist?list=PLQAB3G5fC1L8";
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "V4tw_YqmamA", mp4: "", duration: "13:19", sections: [63, 153.4, 238.4, 328.9, 422.3, 505.8, 602.5, 676.9], noVoice: "", short: "" },
  u02: { youtube: "DI699hmYX8c", mp4: "", duration: "15:09", sections: [63.8, 131.5, 203.1, 270.2, 344.9, 416.5, 490.6, 572, 644.4], noVoice: "", short: "" },
  u03: { youtube: "Sfsgm3etOjY", mp4: "", duration: "14:39", sections: [65.5, 137.1, 233, 329.5, 397.6, 468.7, 574.6, 655.3, 744.1], noVoice: "", short: "" },
  u04: { youtube: "lOWO5tzSEKI", mp4: "", duration: "14:07", sections: [59.2, 161.4, 236.8, 322.2, 455.9, 532.9, 607.6, 689.3], noVoice: "", short: "" },
  u05: { youtube: "had_LickjNI", mp4: "", duration: "14:06", sections: [50, 114.9, 201.2, 273.7, 334.4, 426.9, 533.9, 609.1, 691.9, 748.6], noVoice: "", short: "" }
};
