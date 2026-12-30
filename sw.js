self.addEventListener("install",e=>{self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(clients.claim());});
self.addEventListener("fetch",e=>{});

self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(
    clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
      if(list.length){list[0].focus();}
      else{clients.openWindow("./");}
    })
  );
});

self.addEventListener("push",e=>{
  let data={title:"Talanky",body:"New message"};
  try{data=e.data.json();}catch(err){}
  e.waitUntil(self.registration.showNotification(data.title||"MyChat",{
    body:data.body||"New message",
    vibrate:[200,100,200],
    tag:"mychat",
    renotify:true
  }));
});
