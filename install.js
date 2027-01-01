/* Puts one app into the POOM's game slot over USB. By Jay Chugstein. SPDX-License-Identifier: MIT
   It only ever writes to the game slot, and to the note that says what to start next. (The Arduboy games can also go
   on the SD card: see the end.) The POOM's own firmware
   and saves aren't touched. It looks at the POOM's own map of its memory first, and stops if it isn't a POOM. */
/* time: how long it takes to install, shown while it does */
/* builtIn: newer POOM firmware already has it, so the "put them all on my SD card" button leaves it out */
/* save: the short name it gets on the POOM's SD card, 19 characters at most with the .bin, and no spaces */
const APPS=[
 {id:'NewsFlash',repo:'NEWS-FLASH',name:'NEWS FLASH',v:'1.0',time:'up to 60 seconds',line:'Live news headlines. Pick your sources and topics, from top stories to space, celebrities and newly found species. Joins your Wi-Fi. Free, for personal use. The stories and opinions belong to the newsrooms that wrote them, and aren’t endorsed by me or POOM. Has flashing lights.'},
 {id:'AdBouncer',repo:'AD-BOUNCER',name:'AD BOUNCER',v:'1.0',time:'around 60 seconds',line:'An ad blocker for your phone, run by a bouncer. Scan his code, tap Join, and he throws the ads out at the door. Works with iPhone and Android. On an iPhone, turn off Use Connectivity Assist for his Wi-Fi, or the ads come back. Has flashing lights.'},
 {id:'Nimbus',repo:'NIMBUS',name:'NIMBUS',v:'1.1',line:'The weather, in its lights. Joins your Wi-Fi, finds your town, and shows now, the next 12 hours, 3 days and 5 days. The lights play the sky, with lightning flashes and a light show. Has flashing lights.'},
 {id:'DivorcedDougsSlotCarRacing',repo:'DIVORCED-DOUGS-SLOT-CAR-RACING',name:'DIVORCED DOUG’S SLOT CAR RACING',v:'1.1',line:'Four-lane slot car racing. Karen got the real car, Doug got the slot cars. Tilt your POOM to accelerate, win 16 races, and unlock cars and parts. On your SD card it’s called DoubleDRacing.',file:'apps/DoubleDRacing.bin',save:'DoubleDRacing'},
 {id:'MortimerManor',repo:'MORTIMER-MANOR',name:'MORTIMER MANOR',v:'1.0.4',line:'A haunted house story. A letter comes in the mail: catch all my ghosts, and you keep the house. 48 rooms, 21 invisible ghosts, and your POOM’s lights lead the way. Has flashing lights.'},
 {id:'SuperHamsterBallJr',repo:'SUPER-HAMSTER-BALL-JR',name:'SUPER HAMSTER BALL JR',v:'1.1',line:'A hamster in a ball, in real 3D. Tilt your POOM to tip the whole world and roll him to the goal. Twenty levels, a stunt park, a bowling alley, and one very hungry Mr. Cheeks.'},
 {id:'Karen',repo:'KAREN',name:'KAREN',v:'1.2',line:'Your nosey neighbour. She listens to the Wi-Fi, Bluetooth and Zigbee on your street, opens a file of hard evidence on every house, and trashes everybody with it. Rude, and not for kids.'},
 {id:'OnTheProwl',repo:'On-The-Prowl',name:'ON THE PROWL',v:'1.2.4',line:'A big nature adventure. Walk all over Borea with Jerry the ferret, lift your POOM like a camera, and find 151 wild creatures. It saves on your SD card.'},
 {id:'PassportPixels',repo:'PASSPORT-PIXELS',name:'PASSPORT PIXELS',v:'1.0.1',line:'A novelty app: shows the photo in the passport in your hand as pixels. Read only, no Wi-Fi, nothing saved.'},
 {id:'LuckyLittleLottery',repo:'Lucky-Little-Lottery',name:'Lucky Little Lottery',v:'1.0.4',line:'A solo Bitcoin miner. Every guess is a real lottery ticket for a real block.'},
 {id:'Marbles',repo:'IM-LOSING-MY-MARBLES',name:'I’M LOSING MY MARBLES',v:'2.0.1',line:'Tilt the board, roll the marble home, and stay out of the holes.'},
 {id:'MagicPoom',repo:'MAGIC-POOM-BALL',name:'MAGIC POOM BALL',v:'0.7',img:'images/MAGIC-POOM.png',line:'Ask it a question, then shake it. It already knows.'},
 {id:'PoomBox',repo:'POOM-BOX',name:'POOM BOX',v:'0.9',line:'A party buddy who feels the bass and dances to it.'},
 {id:'BeaconBuddies',repo:'BEACON-Buddies',name:'BEACON Buddies',v:'0.9.9',line:'Creatures made from the wireless signals around you.'},
 {id:'PolterPoom',repo:'PolterPoom',name:'PolterPoom',v:'1.0.3',line:'Leave it in a dark room and let it hunt for ghosts.',builtIn:true}];
/* Jay Chugstein's Arduboy games, made to play on the POOM. They go on the SD card */
const GAMES=[
 {id:'BalloonBabe',repo:'Balloon-Babe',name:'Balloon Babe',v:'POOM 1.2.1',line:'Bounce on the pump in time to blow up her balloon, then watch it fly.',img:'images/arduboy/BalloonBabe.png',file:'arduboy/BalloonBabe.bin'},
 {id:'BibleBlaster',repo:'Billy-Grahams-Bible-Blaster',name:'Billy Graham’s Bible Blaster',v:'POOM 1.2',line:'Throw bibles at the heathens crossing the street.',img:'images/arduboy/BibleBlaster.png',file:'arduboy/BibleBlaster.bin'},
 {id:'BuckOff',repo:'Buck-Off',name:'Buck Off',v:'POOM 1.2',line:'Stay on Bucky the Bull: press the button that pops up, fast.',img:'images/arduboy/BuckOff.png',file:'arduboy/BuckOff.bin'},
 {id:'CannonFather',repo:'Cannon-Father',name:'Cannon Father',v:'POOM 1.2',line:'Fire Father out of a cannon and send him as far as he’ll go.',img:'images/arduboy/CannonFather.png',file:'arduboy/CannonFather.bin'},
 {id:'ComeOnDown',repo:'Come-On-Down',name:'Come On Down',v:'POOM 1.2',line:'A game-show chain of bonus games where you can’t lose.',img:'images/arduboy/ComeOnDown.png',file:'arduboy/ComeOnDown.bin'},
 {id:'CryptidCam',repo:'Cryptid-Cam',name:'Cryptid Cam',v:'POOM 1.2',line:'Photograph Bigfoot, Nessie and friends for Agent Sculder.',img:'images/arduboy/CryptidCam.png',file:'arduboy/CryptidCam.bin'},
 {id:'EscapeFromEarth',repo:'Escape-From-Earth',name:'Escape From Earth',v:'POOM 1.2',line:'Fly Glorb’s saucer through one long course and into the mothership.',img:'images/arduboy/EscapeFromEarth.png',file:'arduboy/EscapeFromEarth.bin'},
 {id:'MinecartMayhem',repo:'Minecart-Mayhem',name:'Minecart Mayhem',v:'POOM 1.2',line:'Race your cart down through the mine and jump the gaps.',img:'images/arduboy/MinecartMayhem.png',file:'arduboy/MinecartMayhem.bin'},
 {id:'PastFuture',repo:'Past-Future',name:'Past Future',v:'POOM 1.2',line:'Tell the Oracle your birthday and he reads your life back to you.',img:'images/arduboy/PastFuture.png',file:'arduboy/PastFuture.bin'},
 {id:'PocketPanfish',repo:'Pocket-Panfish',name:'Pocket Panfish',v:'POOM 1.2',line:'Derby night with Loony Larry: catch one of each kind of fish.',img:'images/arduboy/PocketPanfish.png',file:'arduboy/PocketPanfish.bin'},
 {id:'PocketRocket',repo:'Pocket-Rocket',name:'Pocket Rocket',v:'POOM 1.2',line:'Land a tiny rocket gently on its pad, 100 levels around the world.',img:'images/arduboy/PocketRocket.png',file:'arduboy/PocketRocket.bin'},
 {id:'PuckTheDuck',repo:'Puck-The-Duck',name:'Puck the Duck',v:'POOM 1.2',line:'Drop Puck down a tall game-show board into a prize slot.',img:'images/arduboy/PuckTheDuck.png',file:'arduboy/PuckTheDuck.bin'},
 {id:'SizeMatters',repo:'Size-Matters',name:'Size Matters',v:'POOM 1.2',line:'Which is bigger? Judge things by their pixels, and cut them in half.',img:'images/arduboy/SizeMatters.png',file:'arduboy/SizeMatters.bin'},
 {id:'TheGreatZandor',repo:'The-Great-Zandor',name:'The Great Zandor',v:'POOM 1.2',line:'Pick a thing you can see. Zandor guesses it in 21 questions.',img:'images/arduboy/TheGreatZandor.png',file:'arduboy/TheGreatZandor.bin'},
 {id:'TireTester',repo:'Tire-Tester',name:'Tire Tester',v:'POOM 1.2',line:'Rev a tire, hit the ramp and see how far it flies.',img:'images/arduboy/TireTester.png',file:'arduboy/TireTester.bin'}];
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
 bin=await getBin(app);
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
  /* a real restart. A POOM that was switched on holding A stays in its listening mode through an ordinary restart, so
     set the chip's own watchdog off instead: a fraction of a second later it restarts everything, as switching off and on does */
  let dog=false;
  try{await within(2500,'the watchdog',(async()=>{const W=0x600B1C00;await poom.writeReg(W+0x18,0x50D83AA1);await poom.writeReg(W+4,20000);await poom.writeReg(W,0xD0000102);await poom.writeReg(W+0x18,0)})());dog=true;log('Watchdog set')}catch(e){log('Watchdog: '+e.message)}
  if(dog)await wait(600);      /* and leave it alone now: a second restart would send it on to its menu */
  else try{await within(2500,'restarting',(async()=>{await port.setSignals({dataTerminalReady:false,requestToSend:true});await wait(200);await port.setSignals({dataTerminalReady:false,requestToSend:false});await wait(200)})())}catch(e){log(e.message)}
  show('done',1);
 }catch(e){log('Failed: '+e.message);throw e}
 finally{await shut()}
}

/* ---- putting the Arduboy games on the POOM's SD card, over the cable ----
   The POOM only lets a computer write to its game slot. So this puts a small helper app there first. The POOM starts
   it, the page sends it the games, and it saves them to the SD card, where they stay. (build/arduboy-games-source.zip
   has the helper's code, and jcsd.h in there explains how the two talk) */
const HELPER={id:'SdLoader',name:'the SD card helper',v:'1.2',file:'arduboy/SdLoader.bin'};
const SD_FOLDER='JC Collection',PIECE=16384;
async function getBin(app){
 if(window.POOMAPPS&&window.POOMAPPS[app.id])return Uint8Array.from(atob(window.POOMAPPS[app.id]),c=>c.charCodeAt(0));
 const r=await fetch(app.file||'apps/'+app.id+'.bin',{cache:'no-cache'});if(!r.ok)throw new Say("Couldn't download "+app.name+". Check your internet and try again.");
 return new Uint8Array(await r.arrayBuffer());
}
const le=(n,b)=>Uint8Array.from({length:b},(_,i)=>Math.floor(n/2**(8*i))&255);
const join=(...p)=>{const a=new Uint8Array(p.reduce((n,x)=>n+x.length,0));let at=0;for(const x of p){a.set(x,at);at+=x.length}return a};
/* one message: J C, what it is, how long, the bytes, and a check number */
const frame=(type,data=new Uint8Array(0))=>join(new Uint8Array([74,67,type.charCodeAt(0)]),le(data.length,4),data,le(crc32(data,0),4));

/* an open line to the helper: ask() sends one message and waits for the one line it answers with */
class Talk{
 constructor(port){this.port=port;this.text='';this.lines=[];this.wake=()=>{}}
 async open(){
  await within(5000,'opening the port',this.port.open({baudRate:115200,bufferSize:65536}));
  this.reader=this.port.readable.getReader();this.writer=this.port.writable.getWriter();this.dead=null;
  (async()=>{const d=new TextDecoder();try{for(;;){const{value,done}=await this.reader.read();if(done)break;
    this.text+=d.decode(value,{stream:true});let i;while((i=this.text.indexOf('\n'))>=0){const l=this.text.slice(0,i).trim();this.text=this.text.slice(i+1);if(/^(OK|ERR|JCSD)/.test(l)&&this.lines.length<50)this.lines.push(l);this.wake()}
    if(this.text.length>4096)this.text=''}
   this.dead=new Error('The line closed')}catch(e){this.dead=e}this.wake()})();
 }
 /* the next answer. "READY" lines are the helper talking to itself while it waits */
 async line(ms,ok=l=>!l.startsWith('JCSD READY')){
  const end=Date.now()+ms;
  for(;;){
   while(this.lines.length){const l=this.lines.shift();if(ok(l))return l}
   if(this.dead)throw this.dead;
   const left=end-Date.now();if(left<=0)throw new Error('No answer after '+ms/1000+' s');
   await Promise.race([new Promise(r=>this.wake=r),wait(left)]);
  }
 }
 async ask(type,data,ms=8000){
  this.lines.length=0;await within(ms,'sending '+type,this.writer.write(frame(type,data)));return this.line(ms);
 }
 async close(){
  try{await within(1000,'closing',this.reader.cancel())}catch(e){}try{this.reader.releaseLock()}catch(e){}
  try{this.writer.releaseLock()}catch(e){}
  if(!this.dead)try{await within(800,'letting go',(async()=>{await this.port.setSignals({requestToSend:false});await this.port.setSignals({dataTerminalReady:false})})())}catch(e){}      /* in this order, letting go of the line doesn't restart the POOM */
  try{await within(1500,'closing the port',this.port.close())}catch(e){log(e.message)}
 }
}
/* waits for the POOM to start the helper. It drops off the computer for a moment when it restarts, and can come back as
   a new device, so keep looking. Found by hand (the page's Find my POOM button) goes in EXTRA */
const EXTRA=[];
async function findHelper(port,ms){
 const end=Date.now()+ms;
 while(Date.now()<end){
  const list=[...EXTRA];try{for(const p of await navigator.serial.getPorts())if(!list.includes(p)&&p.getInfo().usbVendorId===0x303A)list.push(p)}catch(e){log(e.message)}
  if(!list.includes(port))list.push(port);
  for(const p of list){
   const t=new Talk(p);
   try{await t.open();const until=Math.min(end,Date.now()+5000);
    while(Date.now()<until){try{const l=await t.ask('H',undefined,1200);if(l.startsWith('JCSD ')){log('The helper answered: '+l);return t}}catch(e){if(t.dead)throw e}}
   }catch(e){log('Looking for the helper: '+e.message)}
   await t.close();
  }
  await wait(500);
 }
 const x=new Say('helper');x.helper=true;throw x;
}
const WHY={'no card':"The POOM can't open its SD card. Check there's one in it, pushed in all the way, then try again.",'no SD card':"The POOM can't find an SD card. Check there's one in it, pushed in all the way, then try again.",'card full':'The SD card is full. Make some room on it and try again.'};
async function sendFile(t,game,data,i,n,moved){
 const name=new TextEncoder().encode(SD_FOLDER+'/'+(game.save||game.id)+'.bin'),good=async job=>{const l=await job;if(l!=='OK')throw new Error(l)};
 await good(t.ask('B',join(le(i+1,2),le(n,2),le(data.length,4),le(crc32(data,0),4),name),15000));
 for(let at=0;at<data.length;at+=PIECE){await good(t.ask('D',data.subarray(at,at+PIECE),15000));moved(Math.min(data.length,at+PIECE))}
 await good(t.ask('E',undefined,20000));
}
/* helperIn: the helper's already in the game slot from last time, so just look for it */
async function sendGames(list,port,show,helperIn,F=window.POOMFLASH){
 const bins=[];let all=0,sent=0;
 for(const[i,g]of list.entries()){show('Downloading: '+(i+1)+' of '+list.length+'…',.08*i/list.length);const b=await getBin(g);if(b[0]!==0xE9||b[12]!==23)throw new Say(g.name+" didn't download properly. Refresh this page and try again.");bins.push(b);all+=b.length}
 let t=null;
 EXTRA.length=0;
 if(helperIn){LOG.length=0;show('Looking for your POOM…',.1);try{t=await findHelper(port,9000)}catch(e){log('Not there, so start again')}}
 if(!t){await install(HELPER,port,(w,k)=>{if(w!=='done')show(w,.08+k*.1)},F);sendGames.helperIn=true;show('Starting the helper on your POOM…',.18);sendGames.waiting&&sendGames.waiting(true);await wait(2500);try{t=await findHelper(port,240000)}finally{sendGames.waiting&&sendGames.waiting(false)}}
 try{
  for(const[i,g]of list.entries()){
   let tries=0;
   for(;;){
    try{await sendFile(t,g,bins[i],i,list.length,n=>show('Copying '+g.name+' ('+(i+1)+' of '+list.length+')…',.2+.79*(sent+n)/all));break}
    catch(e){
     const why=WHY[e.message.replace(/^ERR /,'')];log(g.id+': '+e.message);if(why)throw new Say(why);
     if(++tries>3)throw e;
     if(t.dead||/No answer/.test(e.message)){await t.close();t=await findHelper(port,30000)}else await wait(300);
    }
   }
   sent+=bins[i].length;log('Copied '+g.id);
  }
  show('Finishing up…',.995);
  try{await t.ask('F');await wait(3000)}catch(e){log(e.message)}      /* the helper needs a moment to hand back to the menu */
  sendGames.helperIn=false;show('done',1);
 }finally{await t.close()}
}
