// スマイルボックス 通知登録ページ用 Service Worker
// ↓ index.html と同じ値に置き換える（公開してよい値）
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyAh6OsNu4DrPeRVj114m4pWUKwSfvegWZg',
  authDomain: 'smile-box-f8248.firebaseapp.com',
  projectId: 'smile-box-f8248',
  messagingSenderId: '175414357623',
  appId: '1:175414357623:web:e8c5bd6358a68f6b7f6072'
});

const messaging = firebase.messaging();

// バックグラウンド受信時は FCM が notification を自動表示する。
// ここでは追加処理なし（タップ時の遷移は fcm_options.link で指定済み）。
messaging.onBackgroundMessage(function () {});
