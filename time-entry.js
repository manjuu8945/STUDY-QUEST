// Keep previously earned rewards and any running timer when reverting the companion UI.
(()=>{
 let changed=false;
 if(state.timer?.method==='goghで勉強'){state.timer.method='問題演習';changed=true}
 for(const log of state.logs){
  if(typeof log.method==='string'&&log.method.startsWith('goghで勉強')){
   log.method=log.entry==='elapsed'?'勉強（計測）':'勉強（時間追加）';changed=true;
  }
 }
 if(changed){save();render()}
})();
