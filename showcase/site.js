'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), A=window.WG_ATLAS;
const img=n=>'media/'+n+'.jpg', icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>';
const press=(b,on)=>b.setAttribute('aria-pressed',!!on);
const picture=(id,alt)=>'<button class="shot" data-picture="'+id+'" aria-label="放大'+alt+'"><img src="'+img(id)+'" alt="'+alt+'">'+icon('full')+'</button>';
const filmBtn=(file,text,sec=0)=>'<button class="link" data-film="'+file+'" data-sec="'+sec+'">'+icon('triangle')+text+'</button>';
const bay=$('#bay'),motion=$('#motion'),player=$('#player'),movie=$('#movie');
let moving=!matchMedia('(prefers-reduced-motion:reduce)').matches, sounds=false, track=0;
const ambience=new Audio('media/theme.mp3');ambience.preload='none';ambience.loop=true;ambience.volume=.22;
function safePlay(el){const p=el.play();if(p)p.catch(()=>{});}
function ambienceSync(){
 let clear=!document.hidden&&!$('dialog[open]');
 if(sounds&&clear)safePlay(ambience);else ambience.pause();
 if(moving&&clear&&scrollY<innerHeight+80){if(!bay.getAttribute('src'))bay.src='media/harbour.mp4';bay.muted=true;safePlay(bay)}else bay.pause();
 motion.innerHTML=icon(moving?'pause':'triangle');motion.setAttribute('aria-label',moving?'暂停运镜':'开始运镜')
}
motion.onclick=()=>{moving=!moving;ambienceSync()};
$('#sound').onclick=()=>{sounds=!sounds;press($('#sound'),sounds);$('#sound span').textContent=sounds?'声音开':'声音关';$('#sound').title=sounds?'关闭音乐和操作音效':'开启音乐和操作音效';ambienceSync()};
let lastSound=0;function cue(name='page'){if(!sounds||Date.now()-lastSound<100)return;lastSound=Date.now();const a=new Audio('media/'+name+'.mp3');a.volume=.33;safePlay(a)}
let wasHome=true;
addEventListener('scroll',()=>{$('header').classList.toggle('slim',scrollY>54);if(wasHome!==(scrollY<innerHeight+80)){wasHome=!wasHome;ambienceSync()}},{passive:true});document.addEventListener('visibilitychange',ambienceSync);ambienceSync();
const keys='overture dawn crop peace abbey sail steam grid metro future globe pact frost war battle wonder loss story'.split(' ');
const names='The Parting|Artifact|Thatched Villagers|As Seasons Change|Angevin|Windswept|Industrial Revolution|Silver Blue Light|Dreams Become Real|Floating Cities|Frozen Star|Shenyang|The Snow Queen|Only 300 Stood|Five Armies|Long Road Ahead|At Rest|Teller of the Tales'.split('|');
const themes='启程 原始 农耕 古典 中世纪 大航海 工业 电气 现代 未来 星球 外交 风雪 出征 交锋 奇观 悼念 纪事'.split(' ');
$('#tracks').innerHTML=names.map((n,i)=>'<button data-song="'+i+'"><span>'+themes[i]+'</span>'+n+'</button>').join('');
function song(i){
 track=(i+18)%18;$('#songName').textContent=names[track];$('#artist').textContent=[3,13].includes(track)?'Omri Lahav · 0 A.D.':'Kevin MacLeod';
 player.src='media/music/'+keys[track]+'.mp3';safePlay(player);$$('[data-song]').forEach((b,k)=>{press(b,k===track);if(k===track)b.scrollIntoView({block:'nearest'})});
}
$('#next').onclick=()=>song(track+1);$('#prev').onclick=()=>song(track-1);player.onended=()=>song(track+1);
const movies={film:['从海岸到星环',[0,'序'],[5,'造物'],[26,'城市'],[37,'科技'],[42.8,'外交'],[54,'现代交战'],[73.5,'神力'],[83,'奇观'],[96,'升空']],city:['城市生长 · 定点延时',[0,'拓城'],[11,'街区'],[22,'天际线'],[36,'入夜']],front:['海陆空交战 · 慢镜',[0,'陆战'],[17.3,'海战'],[25.3,'空中']],wonders:['六大奇观 · 巡游',[0,'恒昼天网'],[11,'共生林海'],[22,'地幔之城'],[33,'长青之城'],[44,'群星书库'],[55,'行星星环'],[76,'轨道']],atlas:['街区施工与科技图谱',[0,'建设回看'],[15,'城市视角'],[18.5,'工坊'],[24,'科技图谱']]};
function watch(file,t=0){
 const [title,...jump]=movies[file];$('#now').textContent=title;$('#jumps').innerHTML=jump.map(([n,v])=>'<button data-jump="'+n+'">'+v+'</button>').join('');
 $('#cinema').showModal();ambienceSync();movie.src='media/'+file+'.mp4';movie.currentTime=t;safePlay(movie)
}
$$('dialog').forEach(d=>{d.onclose=()=>{if(d.id==='cinema'){movie.pause();movie.removeAttribute('src');movie.load()}if(d.id==='album')player.pause();ambienceSync()};d.onclick=e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}});
const days=[1,39,137,249,382,539,678,822,963,1056];let runner=null;
const scene=$('#sceneContent'),powers=['island','wind','hole','wave'];
const choose=(a,num,tag)=>'<div class="switches">'+a.map((v,i)=>'<button data-'+tag+'="'+i+'" aria-pressed="'+(num===i)+'">'+v+'</button>').join('')+'</div>';
function scenes(key,i=0){
 clearInterval(runner);runner=null;$$('[data-scene]').forEach(b=>press(b,b.dataset.scene===key));
 let id,title,body,ctrl='',video='',extra='';
 if(key==='city'){
 id='day-1056';title='雁岭原的第 1,056 天';body='从第一天的河湾，到轨道电梯投下的影子。拖动时间轴，盯住南岸的一条路，看它何时长成街区。';
 ctrl='<div class="range"><button id="runCity" aria-label="播放时间轴">'+icon('triangle')+'</button><input id="history" aria-label="城市发展时间" type="range" min="0" max="9" value="9"><span id="day">1,056 天</span></div><div class="hint">同一地点 · 十次实机记录</div>';
 video=filmBtn('city','临海城延时　00:40')+filmBtn('atlas','施工与研究　00:32');
 }else if(key==='hand'){
 title=['海上造岛','穿城的风','引力留下的坑','水越过岸线'][i];
 body=['在海上拖出一座岛。松手之后，树林和淡水池一起出现。','拖动风眼，观察经过的街道和房屋。风散了，受损的街区还在。','按住鼠标让黑洞蓄力。它会牵引附近的生灵，松开后地面塌陷，水涌进低处。','从水边向陆地拖动，观察浪墙越过雪地。地势和堤坝会改变洪水的去向。'][i];
 id=powers[i]+'-'+['after','blast','held','blast'][i];ctrl=choose(['生息岛','龙卷风','黑洞','海啸'],i,'power')+'<div class="range"><input type="range" id="force" aria-label="施放过程" min="0" max="3" value="'+[3,2,1,2][i]+'"><span id="phase">'+['施放后','生效','蓄力','生效'][i]+'</span></div><div class="hint">拖动查看同一地点施放前后的实机画面</div>';video=filmBtn('film','查看实机',i===0?10:i===2?77.5:73.5);
 }else if(key==='war'){
 title=['公路旁的交锋','港口之外','掠过海岸'][i];id=['land','sea','air'][i];body=['镜头跟到一名士兵身边。街道上有军车，近处是炮火和烟尘。按 X 进入观战，按 F 跟随成员。','军舰与运输船各有航线。注意海面的白色尾迹和炮弹激起的水柱。','从海面切到空中，跟随战机越过城市。游戏里按 V 换场景，按 Z 切换慢镜。'][i];
 ctrl=choose(['地面','近海','空中'],i,'war');video=filmBtn('film','前线实录',[54,58.6,63.2][i])+filmBtn('front','海陆空慢镜　00:32',[0,17.3,25.3][i]);
 }else{
 title=['一艘迟到的船','两地各有一份回信'][i];id=['boat','message'][i];body=['风暴让船队避风。接待来使要留出泊位，送出物资前也要给本地居民留下口粮。','一份约定在两座城留下记录。按 F2 翻编年史，按 F3 查看来信。人物和地点可以沿着实事继续读下去。'][i];ctrl=choose(['港湾','编年史'],i,'story');video=filmBtn('film','归灯之约',42.8);
 }
 scene.innerHTML='<div class="show"><div id="screen">'+picture(id,title)+'</div><div class="info"><h3>'+title+'</h3><p>'+body+'</p>'+ctrl+'<div class="filmLinks">'+video+'</div></div></div>';
 if(key==='city'){
 const slider=$('#history'),run=$('#runCity');let tick=()=>{const d=days[+slider.value];$('#screen').innerHTML=picture('day-'+d,'第 '+d+' 天的雁岭原');$('.info h3').textContent='雁岭原的第 '+d.toLocaleString('en-US')+' 天';$('#day').textContent=d.toLocaleString('en-US')+' 天';cue('wood')};
 const stop=()=>{clearInterval(runner);runner=null;run.innerHTML=icon('triangle');run.setAttribute('aria-label','播放时间轴')};
 slider.oninput=()=>{stop();tick()};run.onclick=()=>{if(runner)return stop();run.innerHTML=icon('pause');run.setAttribute('aria-label','暂停时间轴');if(+slider.value===9){slider.value=0;tick()}runner=setInterval(()=>{slider.value=+slider.value+1;tick();if(+slider.value===9)stop()},820)}
 }
 if(key==='hand')$('#force').oninput=e=>{const n=+e.target.value;$('#screen').innerHTML=picture(powers[i]+'-'+['before','held','blast','after'][n],title);$('#phase').textContent=['施放前','蓄力','生效','施放后'][n];cue('water')}
}
scenes('city');
const sprite=(type,i)=>{let [k,c,r,j]=type==='tech'?['skills',12,10,i]:i>=66?['wonders',3,2,i-66]:['roots',11,6,i];return '<span class="orb"><i class="sprite" style="background-image:url(media/'+k+'.webp);background-size:'+c*100+'% '+r*100+'%;background-position:'+j%c/(c-1)*100+'% '+Math.floor(j/c)/(r-1)*100+'%"></i></span>'};
function wonder(i){
 let item=A.core[66+i];
 $('#wonder-stage').innerHTML=picture('wonder-'+i,item.name);
 $('#wonder-list').innerHTML=A.core.slice(66).map((n,k)=>'<button data-wonder="'+k+'" aria-pressed="'+(i===k)+'">'+sprite('core',n.id)+n.name+'</button>').join('')+
 '<div id="detail"><h3>'+item.name+'</h3><p>'+item.effect+'。'+(i===3?'行星星环还需要完成首航。':'')+'</p><div class="line"><button class="jump" data-route="'+item.id+'">查研究路线</button>'+filmBtn('wonders','绕行观看',[0,11,22,55,33,44][i])+'</div></div>'
}
wonder(3);
let mode='core',sel=69,planned=false,alternate={},focusLast=69;const net=$('#network'),graph=$('#graph');
const coords=[[74,235],[217,140],[217,338],[372,65],[372,235],[372,408],[530,140],[530,338],[688,235],[846,235]];
const parentIDs=n=>n.parents||n.needs;
const pairs=a=>a.length?a.flatMap((k,i)=>i%2?[]:[A.goods[k]+' × '+a[i+1]]).join('、'):'无';
function routeFor(id){
 let result=[];let x=A[mode][id];while(x&&!result.includes(x.id)){result.unshift(x.id);x=A[mode][alternate[x.id]??parentIDs(x)[0]]}return result
}
function select(type,id,center=true,project=false){
 if(mode!==type)alternate={};mode=type;sel=Number(id);planned=project;const c=mode==='core',data=A[mode],item=data[sel],group=c?item.stage:item.field,parents=parentIDs(item),path=routeFor(sel);
 if(c)focusLast=sel;press($('#lineage'),c);press($('#industry'),!c);
 const visible=c?data:data.filter(x=>x.field===group);
 $('#branch').innerHTML=(c?['远古','航海','现代','轨道','奇观']:A.fields).map((n,i)=>'<button data-branch="'+(c?[0,4,7,10,11][i]:i)+'" aria-pressed="'+(c?n===A.stages[group]:group===i)+'">'+n+'</button>').join('');
 const [wide,high]=c?[1810,603]:[930,482];const point=x=>c?[78+x.stage*150,84+x.lane*92]:coords[x.id%10];
 let wires=[],buttons=[],labels=[];
 for(const x of visible){
   let [a,b]=point(x);if(c&&!x.lane)labels.push('<span class="epoch" style="left:'+a+'px">'+A.stages[x.stage]+'</span>');
   for(const p of parentIDs(x)){let [u,v]=point(data[p]),k=(u+a)/2;wires.push('<path class="'+(path.includes(p)&&path.includes(x.id)?'lit':'')+'" d="M'+u+' '+(v-10)+' C'+k+' '+(v-10)+' '+k+' '+(b-10)+' '+a+' '+(b-10)+'"/>')}
   buttons.push('<button data-node="'+x.id+'" class="node '+(sel===x.id?'active':path.includes(x.id)?'known':'')+'" aria-pressed="'+(sel===x.id)+'" style="left:'+a+'px;top:'+b+'px">'+sprite(mode,x.id)+'<span>'+x.name+'</span></button>')
 }
 net.style.width=wide+'px';net.style.height=high+'px';net.innerHTML='<svg class="paths" aria-hidden="true">'+wires.join('')+'</svg>'+labels.join('')+buttons.join('');
 let description=c?item.effect+'。':'产出　'+pairs(item.outputs)+'<br>原料　'+pairs(item.inputs)+'<br>试制　'+pairs(item.feeItems);
 let top=c?A.stages[group]+' · '+A.lanes[item.lane]+' · '+item.cost+' 点':A.fields[group]+' · '+A.eras[item.era];
 let parentsHtml=parents.length?'<span class="hint">前置技术'+(parents.length>1?' · 满足其一':'')+'</span><div class="line">'+parents.map(p=>'<button data-parent="'+p+'" class="jump">'+data[p].name+'</button>').join('')+'</div>':'<span class="hint">起始节点，无前置要求</span>';
 let below=c?'<p class="hint">每阶从六项中掌握四项。最后一阶选择一座奇观，再完成十二段施工。</p>':'<p>'+item.note+'</p><div class="line"><button class="jump" data-core="'+item.foundation+'">传承加成 · '+A.core[item.foundation].name+'</button><button class="jump" data-tech="'+item.link+'">协作 · '+A.tech[item.link].name+'</button></div>';
 if(c&&sel>=66)below+='<button data-look="'+(sel-66)+'" class="jump">查看实景</button>';
 let plan='';
 if(planned){
 let choices=parents.length>1?'<p class="hint">切换最后一步的前置</p><div class="switches">'+parents.map(p=>'<button aria-pressed="'+(p===path.at(-2))+'" data-choice="'+p+'">'+data[p].name+'</button>').join('')+'</div>':'';
 plan='<div class="strip">'+path.map(n=>'<button data-node="'+n+'">'+data[n].name+'</button>').join('')+'</div>'+choices+'<p class="hint">'+(c?'这条传承线基础研究共 '+path.reduce((v,p)=>v+data[p].cost,0)+' 点，未计同阶其余研究与启发折扣。':'这是一条可选的工艺路线，实际研究还取决于时代、供电、材料和专院名额。')+'</p>'
 }
 $('#inspector').innerHTML=sprite(mode,sel)+'<div class="eyebrow">'+top+'</div><h3>'+item.name+'</h3><p>'+description+'</p>'+parentsHtml+'<button class="primary" id="plan">'+(planned?'收起路线':'推演研究路线')+'</button>'+plan+below;
 $('#plan').onclick=()=>select(mode,sel,false,!planned);
 if(center){const [x,y]=point(item);graph.scrollLeft=x-graph.clientWidth*.72;graph.scrollTop=y-graph.clientHeight*.5}
}
select('core',69);
let drag=null,moved=false;
graph.onpointerdown=e=>{moved=false;if(e.pointerType==='mouse'){drag=[e.clientX,graph.scrollLeft];graph.classList.add('drag')}};
window.addEventListener('pointermove',e=>{if(!drag)return;let dx=drag[0]-e.clientX;if(Math.abs(dx)>4){moved=true;graph.scrollLeft=drag[1]+dx}});
function release(){drag=null;graph.classList.remove('drag');setTimeout(()=>moved=false,30)}
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
const q=$('#query');q.oninput=()=>{let s=q.value.trim(),out=[];if(s)for(let type of ['core','tech'])for(let n of A[type])if(n.name.includes(s))out.push('<button data-'+type+'="'+n.id+'">'+n.name+' · '+(type==='core'?'传承':A.fields[n.field])+'</button>');$('#matches').innerHTML=out.slice(0,12).join('')||(s?'<span>未找到对应技术</span>':'')};
q.onkeydown=e=>{if(e.key==='Enter')$('#matches button')?.click();if(e.key==='Escape'){q.value='';q.oninput()}};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!e.target.closest('.search'))$('#matches').innerHTML='';if(!b)return;
 const d=b.dataset;
 if(b.closest('#matches')){q.value='';$('#matches').innerHTML=''}
 if('song'in d)return song(+d.song);
 if('music'in d){$('#album').showModal();ambienceSync();song(track);return}
 if(d.film)return watch(d.film,Number(d.sec||0));
 if('jump'in d){movie.currentTime=+d.jump;safePlay(movie);return}
 if(d.picture){$('#still img').src=img(d.picture);$('#still img').alt=b.querySelector('img').alt;$('#label').textContent=$('#still img').alt;$('#still').showModal();ambienceSync();return}
 if(!b.closest('dialog')&&!['sound','motion'].includes(b.id))cue(d.power?'water':'page');
 if(d.scene)scenes(d.scene);
 for(let [prop,key] of [['power','hand'],['war','war'],['story','story']])if(prop in d)scenes(key,+d[prop]);
 if('wonder'in d)wonder(+d.wonder);
 if('look'in d){wonder(+d.look);$('#marvels').scrollIntoView()}
 if('route'in d){select('core',+d.route,true,true);$('#research').scrollIntoView()}
 if('branch'in d)select(mode,mode==='core'?+d.branch*6+sel%6:+d.branch*10+9);
 if('node'in d&&!moved)select(mode,+d.node,false);
 if('choice'in d){alternate[sel]=+d.choice;select(mode,sel,false,true)}
 if('parent'in d)select(mode,+d.parent);
 if('core'in d)select('core',+d.core);if('tech'in d)select('tech',+d.tech);
 if(b.id==='lineage')select('core',focusLast);if(b.id==='industry')select('tech',119);
});
