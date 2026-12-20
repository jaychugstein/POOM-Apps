/* Puts one app into the POOM's game slot over USB. By Jay Chugstein. SPDX-License-Identifier: MIT
   It only ever writes to the game slot, and to the note that says what to start next. The POOM's own firmware
   and saves aren't touched. It looks at the POOM's own map of its memory first, and stops if it isn't a POOM. */
const APPS=[
 {id:'Marbles',repo:'IM-LOSING-MY-MARBLES',name:'I’M LOSING MY MARBLES',v:'1.1',line:'Tilt the board, roll the marble home, and stay out of the holes.'},
 {id:'MagicPoom',repo:'MAGIC-POOM-BALL',name:'MAGIC POOM BALL',v:'0.7',img:'images/MAGIC-POOM.png',line:'Ask it a question, then shake it. It already knows.'},
 {id:'PoomBox',repo:'POOM-BOX',name:'POOM BOX',v:'0.9',line:'A party buddy who feels the bass and dances to it.'},
 {id:'BeaconBuddies',repo:'BEACON-Buddies',name:'BEACON Buddies',v:'0.9.7',line:'Creatures made from the wireless signals around you.'},
 {id:'PolterPoom',repo:'PolterPoom',name:'PolterPoom',v:'1.0.3',line:'Leave it in a dark room and let it hunt for ghosts.'}];
/* Jay Chugstein's Arduboy games, made to play on the POOM. They go in the same game slot */
const GAMES=[
 {id:'BalloonBabe',repo:'Balloon-Babe',name:'Balloon Babe',v:'POOM 1.0',line:'Bounce on the pump in time to blow up her balloon, then watch it fly.',img:'images/arduboy/BalloonBabe.png',file:'arduboy/BalloonBabe.bin'},
 {id:'BibleBlaster',repo:'Billy-Grahams-Bible-Blaster',name:'Billy Graham’s Bible Blaster',v:'POOM 1.0',line:'Throw bibles at the heathens crossing the street.',img:'images/arduboy/BibleBlaster.png',file:'arduboy/BibleBlaster.bin'},
 {id:'BuckOff',repo:'Buck-Off',name:'Buck Off',v:'POOM 1.0',line:'Stay on Bucky the Bull: press the button that pops up, fast.',img:'images/arduboy/BuckOff.png',file:'arduboy/BuckOff.bin'},
 {id:'CannonFather',repo:'Cannon-Father',name:'Cannon Father',v:'POOM 1.0',line:'Fire Father out of a cannon and send him as far as he’ll go.',img:'images/arduboy/CannonFather.png',file:'arduboy/CannonFather.bin'},
 {id:'ComeOnDown',repo:'Come-On-Down',name:'Come On Down',v:'POOM 1.0',line:'A game-show chain of bonus games where you can’t lose.',img:'images/arduboy/ComeOnDown.png',file:'arduboy/ComeOnDown.bin'},
 {id:'CryptidCam',repo:'Cryptid-Cam',name:'Cryptid Cam',v:'POOM 1.0',line:'Photograph Bigfoot, Nessie and friends for Agent Sculder.',img:'images/arduboy/CryptidCam.png',file:'arduboy/CryptidCam.bin'},
 {id:'EscapeFromEarth',repo:'Escape-From-Earth',name:'Escape From Earth',v:'POOM 1.0',line:'Fly Glorb’s saucer through one long course and into the mothership.',img:'images/arduboy/EscapeFromEarth.png',file:'arduboy/EscapeFromEarth.bin'},
 {id:'MinecartMayhem',repo:'Minecart-Mayhem',name:'Minecart Mayhem',v:'POOM 1.0',line:'Race your cart down through the mine and jump the gaps.',img:'images/arduboy/MinecartMayhem.png',file:'arduboy/MinecartMayhem.bin'},
 {id:'PastFuture',repo:'Past-Future',name:'Past Future',v:'POOM 1.0',line:'Tell the Oracle your birthday and he reads your life back to you.',img:'images/arduboy/PastFuture.png',file:'arduboy/PastFuture.bin'},
 {id:'PocketPanfish',repo:'Pocket-Panfish',name:'Pocket Panfish',v:'POOM 1.0',line:'Derby night with Loony Larry: catch one of each kind of fish.',img:'images/arduboy/PocketPanfish.png',file:'arduboy/PocketPanfish.bin'},
 {id:'PocketRocket',repo:'Pocket-Rocket',name:'Pocket Rocket',v:'POOM 1.0',line:'Land a tiny rocket gently on its pad, 100 levels around the world.',img:'images/arduboy/PocketRocket.png',file:'arduboy/PocketRocket.bin'},
 {id:'PuckTheDuck',repo:'Puck-The-Duck',name:'Puck the Duck',v:'POOM 1.0',line:'Drop Puck down a tall game-show board into a prize slot.',img:'images/arduboy/PuckTheDuck.png',file:'arduboy/PuckTheDuck.bin'},
 {id:'SizeMatters',repo:'Size-Matters',name:'Size Matters',v:'POOM 1.0',line:'Which is bigger? Judge things by their pixels, and cut them in half.',img:'images/arduboy/SizeMatters.png',file:'arduboy/SizeMatters.bin'},
 {id:'TheGreatZandor',repo:'The-Great-Zandor',name:'The Great Zandor',v:'POOM 1.0',line:'Pick a thing you can see. Zandor guesses it in 21 questions.',img:'images/arduboy/TheGreatZandor.png',file:'arduboy/TheGreatZandor.bin'},
 {id:'TireTester',repo:'Tire-Tester',name:'Tire Tester',v:'POOM 1.0',line:'Rev a tire, hit the ramp and see how far it flies.',img:'images/arduboy/TireTester.png',file:'arduboy/TireTester.bin'}];
const MAP_AT=0x8000;
class Say extends Error{}

/* the POOM's own list of what's where */
function readMap(d){
 const v=new DataView(d.buffer,d.byteOffset,d.byteLength),m={};
 for(let i=0;i+32<=d.length;i+=32){
  if(v.getUint16(i,true)!==0x50AA)break;
  let n='';for(let k=12;k<28&&d[i+k];k++)n+=String.fromCharCode(d[i+k]);
  m[n]={type:d[i+2],sub:d[i+3],at:v.getUint32(i+4,true),size:v.getUint32(i+8,true)};
 }
 return m;
}
function crc32(bytes,start){
 let c=~start>>>0;
 for(const b of bytes){c^=b;for(let k=0;k<8;k++)c=c&1?(c>>>1)^0xEDB88320:c>>>1}
 return ~c>>>0;
}
/* the POOM starts whichever slot has the newest note. One fresh note says: the game slot, this once.
   If this is ever cut short, the notes are blank, and a POOM with no notes starts its normal menu */
function gameNote(){
 const note=new Uint8Array(0x2000).fill(0xFF),n=new DataView(note.buffer);
 n.setUint32(0,2,true);n.setUint32(24,2,true);n.setUint32(28,crc32(note.subarray(0,4),0xFFFFFFFF),true);
 return note;
}
function checkApp(d,slot){
 if(d[0]!==0xE9||d[12]!==23)throw new Say("That app file didn't download properly. Refresh this page and try again.");
 if(d.length>slot.size)throw new Say('That app is too big for the game slot.');
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* nothing is allowed to wait forever */
const within=(ms,what,job)=>Promise.race([job,wait(ms).then(()=>{throw new Error('No answer after '+ms/1000+' s: '+what)})]);
const LOG=[];
const log=t=>{t=String(t).trim();if(t){LOG.push(((performance.now()/1000).toFixed(1)+'s ').padStart(8)+t);if(LOG.length>400)LOG.shift()}};
/* the usual map, so it only has to be read out when it's different */
const USUAL={md5:'03abd1ffd789d76094072d45c2b6f4a0',map:{ota_1:{type:0,sub:0x11,at:0x440000,size:0x3A0000},otadata:{type:1,sub:0,at:0x1D000,size:0x2000},poom_nvs:{}}};

async function hello(port,F,show){
 let last;
 /* a POOM that was switched on holding A is already listening, so just talk to it. If that doesn't work, restart it into listening */
 for(const [how,tries,most] of [['no_reset',2,22000],['usb_reset',2,30000]]){
  const wire=new F.Transport(port,false);
  const poom=new F.ESPLoader({transport:wire,baudrate:115200,romBaudrate:115200,terminal:{clean(){},writeLine:log,write:log}});
  const shut=async()=>{try{await within(1500,'closing',poom.transport.disconnect())}catch(e){log(e.message)}try{await within(1000,'closing the port',port.close())}catch(e){}};
  try{
   log('Connecting: '+how);
   await within(most,'connecting ('+how+')',(async()=>{await poom.connect(how,tries);log('Chip: '+poom.chip.CHIP_NAME);show('Getting your POOM ready…',.04);if(String(poom.chip.CHIP_NAME).includes('C5'))await poom.runStub()})());
   return {poom,shut};
  }catch(e){log('Failed: '+e.message);last=e;await shut();await wait(400)}
 }
 const x=new Say('hello');x.hello=true;x.cause=last;throw x;
}
async function install(app,port,show,F=window.POOMFLASH){
 LOG.length=0;log(app.id+' '+app.v+' | '+navigator.userAgent);
 show('Getting '+app.name+'…',0);
 let bin;
 if(window.POOMAPPS&&window.POOMAPPS[app.id])bin=Uint8Array.from(atob(window.POOMAPPS[app.id]),c=>c.charCodeAt(0));
 else{const r=await fetch(app.file||'apps/'+app.id+'.bin',{cache:'no-cache'});if(!r.ok)throw new Say("Couldn't download the app. Check your internet and try again.");bin=new Uint8Array(await r.arrayBuffer())}
 show('Saying hello to your POOM…',.02);
 const {poom,shut}=await hello(port,F,show);
 try{
  if(!String(poom.chip.CHIP_NAME).includes('C5'))throw new Say("That's plugged in, but it isn't a POOM.");
  show('Checking your POOM…',.05);
  let map=USUAL.map;
  const sum=await within(8000,'checking the map',poom.flashMd5sum(MAP_AT,0xC00));log('Map: '+sum);
  if(sum!==USUAL.md5)map=readMap(await within(12000,'reading the map',poom.readFlash(MAP_AT,0xC00)));
  const slot=map.ota_1,notes=map.otadata;
  if(!slot||!notes||!map.poom_nvs||slot.type!==0||slot.sub!==0x11||slot.at<0x100000||notes.size<0x2000)throw new Say("This POOM's firmware is too old to have a game slot. Update it to 1.0.19 or newer first.");
  checkApp(bin,slot);
  const put=async(address,data,from,to,word)=>{
   let moved=Date.now();const job=poom.writeFlash({fileArray:[{data,address}],flashMode:'keep',flashFreq:'keep',flashSize:'keep',eraseAll:false,compress:true,
    reportProgress:(i,n,all)=>{moved=Date.now();show(word,from+(to-from)*n/all)},calculateMD5Hash:F.md5});
   let over=false;job.finally(()=>over=true).catch(()=>{});
   const stall=(async()=>{while(!over){await wait(500);if(Date.now()-moved>25000)throw new Error('It stopped partway')}})();
   await Promise.race([job,stall.then(()=>job)]);
  };
  await put(slot.at,bin,.06,.95,'Installing '+app.name+'…');
  await put(notes.at,gameNote(),.96,.98,'Nearly there…');
  log('Installed. Restarting it');
  /* a real restart: the library's own one doesn't do it over this kind of USB */
  try{await within(2500,'restarting',(async()=>{await port.setSignals({dataTerminalReady:false,requestToSend:true});await wait(200);await port.setSignals({dataTerminalReady:false,requestToSend:false});await wait(200)})())}catch(e){log(e.message)}
  show('done',1);
 }catch(e){log('Failed: '+e.message);throw e}
 finally{await shut()}
}

/* a zip of the picked games, laid out for the SD card: apps/Jay Chugstein/<game>.bin (stored, not squeezed: they barely shrink) */
async function zipGames(list,show){
 const enc=new TextEncoder(),parts=[],dir=[];let at=0;
 const le=(n,b)=>{const a=new Uint8Array(b);for(let i=0;i<b;i++)a[i]=n>>>(8*i)&255;return a};
 for(const[i,g]of list.entries()){
  show&&show(i,list.length);
  const r=await fetch(g.file,{cache:'no-cache'});if(!r.ok)throw new Say("Couldn't download "+g.name+". Check your internet and try again.");
  const data=new Uint8Array(await r.arrayBuffer()),name=enc.encode(SD_DIR+g.id+'.bin'),crc=crc32(data,0);
  const head=[le(0x04034b50,4),le(20,2),le(0x800,2),le(0,2),le(0,4),le(crc,4),le(data.length,4),le(data.length,4),le(name.length,2),le(0,2),name];
  dir.push([le(0x02014b50,4),le(20,2),le(20,2),le(0x800,2),le(0,2),le(0,4),le(crc,4),le(data.length,4),le(data.length,4),le(name.length,2),le(0,2),le(0,2),le(0,2),le(0,2),le(0,4),le(at,4),name]);
  for(const h of head){parts.push(h);at+=h.length}parts.push(data);at+=data.length;
 }
 const start=at;let size=0;for(const d of dir)for(const h of d){parts.push(h);size+=h.length}
 parts.push(le(0x06054b50,4),le(0,2),le(0,2),le(dir.length,2),le(dir.length,2),le(size,4),le(start,4),le(0,2));
 return new Blob(parts,{type:'application/zip'});
}
const SD_DIR='apps/Jay Chugstein/';
