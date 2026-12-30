importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyB59-GJtaU9_UsaPRUpviDyWKwHZ3sMTnM",
  authDomain: "mychat-be4da.firebaseapp.com",
  projectId: "mychat-be4da",
  storageBucket: "mychat-be4da.firebasestorage.app",
  messagingSenderId: "746446900219",
  appId: "1:746446900219:web:3223cea3ef979ecf5e995e"
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage(function(payload){
  const title = payload.data.title || "Talanky";
  self.registration.showNotification(title, {
    body: payload.data.body || "New message",
    icon: "1000749853.png",
    badge: "1000749853.png",
    data: { url: payload.data.url || "./index.html" }
  });
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(clients.openWindow(e.notification.data.url));
});
