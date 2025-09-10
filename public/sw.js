const CACHE_NAME = 'taskflow-ai-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

// Push notification handling
self.addEventListener('push', (event) => {
  const data = event.data?.json();
  
  if (data.type === 'daily-review') {
    event.waitUntil(
      self.registration.showNotification('今日の振り返りタイム！', {
        body: '60秒で今日の進捗をレビューしましょう',
        icon: '/icons/review.png',
        badge: '/icons/badge.png',
        tag: 'daily-review',
        actions: [
          { action: 'review', title: 'レビューする' },
          { action: 'snooze', title: '30分後' }
        ]
      })
    );
  }
});