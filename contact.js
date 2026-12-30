window.channel={
 test:false,
 async submit(fields,signal){
  if(location.origin!=='https://www.gildngrove.com')throw Error('Unexpected origin');
  const body=new FormData();
  for(const [field,value] of Object.entries(fields))body.set(field,value);
  return fetch('https://formspree.io/f/mrpbgwan',{method:'POST',body,headers:{Accept:'application/json'},signal,referrerPolicy:'no-referrer',credentials:'omit',redirect:'error'});
 }
};
