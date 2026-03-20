const CACHE_NAME = 'semiconductor-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/learn.html',
  '/flashcard.html',
  '/roots.html',
  '/progress.html',
  '/root-detail.html',
  '/css/minimal.css',
  '/js/siteConfig.js',
  '/js/wordData.js',
  '/js/storage.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

// 安装事件
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache).catch(err => {
          console.log('Cache addAll error:', err);
          // 继续，即使某些资源缓存失败
          return Promise.resolve();
        });
      })
      .catch(err => console.log('Cache open error:', err))
  );
  self.skipWaiting();
});

// 激活事件 - 清理旧缓存
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// 获取事件 - 网络优先，回退到缓存
self.addEventListener('fetch', event => {
  // 只处理 GET 请求
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        // 检查是否收到有效的响应
        if (!response || response.status !== 200 || response.type === 'error') {
          return response;
        }

        // 克隆响应
        const responseToCache = response.clone();

        // 异步缓存新响应
        caches.open(CACHE_NAME)
          .then(cache => {
            cache.put(event.request, responseToCache);
          })
          .catch(err => console.log('Cache put error:', err));

        return response;
      })
      .catch(err => {
        // 网络请求失败，尝试从缓存返回
        return caches.match(event.request)
          .then(response => {
            return response || new Response(
              '离线：无法访问此资源',
              { status: 503, statusText: '服务不可用' }
            );
          })
          .catch(err => console.log('Cache match error:', err));
      })
  );
});

// 后台同步 API （可选，用于离线任务队列）
self.addEventListener('sync', event => {
  if (event.tag === 'sync-progress') {
    event.waitUntil(syncProgress());
  }
});

async function syncProgress() {
  try {
    // 同步学习进度到服务器（如果需要）
    console.log('Syncing progress...');
  } catch (err) {
    console.log('Sync error:', err);
  }
}

// 推送通知 API （可选）
self.addEventListener('push', event => {
  const options = {
    body: '你有新的学习提醒',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    tag: 'notification',
    requireInteraction: false
  };

  event.waitUntil(
    self.registration.showNotification('半导体封测工艺工坊', options)
  );
});

// 通知点击事件
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(clientList => {
      // 如果已有窗口打开，切换到该窗口
      for (let i = 0; i < clientList.length; i++) {
        const client = clientList[i];
        if (client.url === '/' && 'focus' in client) {
          return client.focus();
        }
      }
      // 否则打开新窗口
      if (clients.openWindow) {
        return clients.openWindow('/');
      }
    })
  );
});
