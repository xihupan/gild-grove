/* Private build. There is no network path or native form action. */
window.channel={
 test:true,
 submit(fields,signal){
  return new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>resolve({ok:!fields._gotcha,status:fields._gotcha?422:200}),480);
   signal.addEventListener('abort',()=>{clearTimeout(timer);reject(new DOMException('Cancelled','AbortError'))},{once:true});
  });
 }
};
