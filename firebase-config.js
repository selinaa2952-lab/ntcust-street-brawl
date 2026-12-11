// 中科大街頭快打：線上排行榜設定（Firebase）
// 到 Firebase 主控台 → 專案設定 → 一般 → 你的應用程式 → 「SDK 設定和配置」，把對應的值貼進來。
// 這些值本來就是公開的，可以放在網站上；安全性由 Firestore 規則控制。
// 留空時排行榜只會存在玩家自己的瀏覽器。
window.FB_CONFIG = {
  apiKey: "AIzaSyBNPhfERVgNrDDEiYChMoSHF7H0RALGXUk",
  authDomain: "ntcust-street-brawl.firebaseapp.com",
  projectId: "ntcust-street-brawl",
  databaseURL: "https://ntcust-street-brawl-default-rtdb.asia-southeast1.firebasedatabase.app",
  storageBucket: "ntcust-street-brawl.firebasestorage.app",
  messagingSenderId: "393643879394",
  appId: "1:393643879394:web:49d1cdbc032c7480d4a7bb"
};
