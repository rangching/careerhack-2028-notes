// 互動實驗室（由 site_add_lab.py 自動寫入，也可以手動改）
// unit：對應 content.js 的單元 id；file／poster：相對網站根目錄的路徑
window.LABS = [
  {
    "id": "u01_flow",
    "unit": "u01",
    "title": "狀態機逐步走",
    "desc": "選一句話和一個意外，看助理停在哪裡、留下什麼紀錄",
    "tips": [
      "按「下一步」慢慢走；卡在回問或核准時，試試不同的回答"
    ],
    "file": "labs/u01_flow.html",
    "poster": "labs/u01_flow.jpg",
    "tool": "machine"
  },
  {
    "id": "u02_harness",
    "unit": "u02",
    "title": "開關零件，看模型怎麼錯",
    "desc": "同一題在不同組合下的真實作答紀錄，再拉題數看誤差區間",
    "tips": [
      "先全部關掉，猜一猜會錯在哪，再一個一個打開"
    ],
    "file": "labs/u02_harness.html",
    "poster": "labs/u02_harness.jpg",
    "tool": "machine"
  },
  {
    "id": "u03_governance",
    "unit": "u03",
    "title": "誰擋下了這個請求",
    "desc": "換租戶、角色、動作，看卡在第幾關；改一筆紀錄，看雜湊鏈從哪裡斷",
    "tips": [
      "先試「自己核准自己」，再到「雜湊鏈」改一筆紀錄"
    ],
    "file": "labs/u03_governance.html",
    "poster": "labs/u03_governance.jpg",
    "tool": "machine"
  },
  {
    "id": "u04_semantic",
    "unit": "u04",
    "title": "先看總數，再切開看",
    "desc": "選指標、維度、篩選，比比看總良率和各產品的變化是不是同一個方向",
    "tips": [
      "先只看總數下判斷，再切到分產品與分腔體"
    ],
    "file": "labs/u04_semantic.html",
    "poster": "labs/u04_semantic.jpg",
    "tool": "machine"
  },
  {
    "id": "u05_assistant",
    "unit": "u05",
    "title": "意外來了，兩個版本怎麼做",
    "desc": "同一句話、同一個意外，比較天真版和完整版；也能找相似晶圓圖",
    "tips": [
      "先選「同名同事」，看信會寄給誰"
    ],
    "file": "labs/u05_assistant.html",
    "poster": "labs/u05_assistant.jpg",
    "tool": "machine"
  }
];
