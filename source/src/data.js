// All sizes in millimetres. Containers: external length × width × height.
const end = (leaves=2,bars=2,hinges=4)=>({leaves,bars,hinges});
export const CONTAINERS = [
 {id:'gp20',name:'20 ft standard',group:'Dry',L:6058,W:2438,H:2591,iso:'22G1',kind:'box',doors:{rear:end()},vents:2,colour:'#1B5FD0',note:'2 doors, 2 lock bars and 4 hinges per door'},
 {id:'hc20',name:'20 ft high cube',group:'Dry',L:6058,W:2438,H:2896,iso:'25G1',kind:'box',doors:{rear:end()},vents:2,colour:'#0E9FB5'},
 {id:'gp40',name:'40 ft standard',group:'Dry',L:12192,W:2438,H:2591,iso:'42G1',kind:'box',doors:{rear:end()},vents:4,colour:'#EF4B36'},
 {id:'hc40',name:'40 ft high cube',group:'Dry',L:12192,W:2438,H:2896,iso:'45G1',kind:'box',doors:{rear:end()},vents:4,colour:'#1B5FD0'},
 {id:'hc45',name:'45 ft high cube',group:'Dry',L:13716,W:2438,H:2896,iso:'L5G1',kind:'box',doors:{rear:end()},vents:4,mid:true,colour:'#17A06B',note:'8 corner castings plus 8 intermediate castings at the 40 ft position'},
 {id:'gp10',name:'10 ft standard',group:'Dry',L:2991,W:2438,H:2591,iso:'12G1',kind:'box',doors:{rear:end()},vents:2,colour:'#F77F1E'},
 {id:'dd20',name:'20 ft double door',group:'Special',L:6058,W:2438,H:2591,iso:'22G1',kind:'box',doors:{rear:end(),front:end()},vents:2,colour:'#F77F1E',note:'Doors at both ends, so the locking set doubles'},
 {id:'os20',name:'20 ft open side',group:'Special',L:6058,W:2438,H:2591,iso:'22G1',kind:'box',doors:{rear:end(),right:end(4,2,4)},fold:true,vents:0,colour:'#17A06B',note:'Rear doors plus 4 folding side doors'},
 {id:'os40',name:'40 ft open side HC',group:'Special',L:12192,W:2438,H:2896,iso:'45G1',kind:'box',doors:{rear:end(),right:end(4,3,4)},fold:true,vents:0,colour:'#0E9FB5',note:'Side doors carry 3 lock bars each'},
 {id:'ot20',name:'20 ft open top',group:'Special',L:6058,W:2438,H:2591,iso:'22U1',kind:'box',top:'tarp',doors:{rear:end()},vents:0,colour:'#1B5FD0'},
 {id:'ot40',name:'40 ft open top',group:'Special',L:12192,W:2438,H:2591,iso:'42U1',kind:'box',top:'tarp',doors:{rear:end()},vents:0,colour:'#F7A51E'},
 {id:'hh20',name:'20 ft half height',group:'Special',L:6058,W:2438,H:1295,iso:'2EU1',kind:'box',top:'open',doors:{rear:end(2,1,2)},vents:0,colour:'#EF4B36'},
 {id:'fr40',name:'40 ft flat rack',group:'Special',L:12192,W:2438,H:2591,iso:'42P1',kind:'flat',doors:{},vents:0,colour:'#F77F1E',note:'No doors. Corner castings only'},
 {id:'rf20',name:'20 ft reefer',group:'Reefer',L:6058,W:2438,H:2591,iso:'22R1',kind:'box',smooth:true,reefer:true,doors:{rear:end()},vents:0,colour:'#F1F4F5'},
 {id:'rf40',name:'40 ft reefer HC',group:'Reefer',L:12192,W:2438,H:2896,iso:'45R1',kind:'box',smooth:true,reefer:true,doors:{rear:end()},vents:0,colour:'#F1F4F5'},
 {id:'be10',name:'BESS 10 ft',group:'BESS',L:2991,W:2438,H:2896,iso:'Custom',kind:'box',bess:true,doors:{right:end(2,2,4)},vents:0,colour:'#F1F4F5',note:'Battery access from one long side'},
 {id:'be20',name:'BESS 20 ft HC',group:'BESS',L:6058,W:2438,H:2896,iso:'Custom',kind:'box',bess:true,doors:{right:end(4,2,4)},vents:0,colour:'#F1F4F5',note:'4 side doors on one long side. Change the counts to match the client drawing'},
 {id:'be20d',name:'BESS 20 ft, both sides',group:'BESS',L:6058,W:2438,H:2896,iso:'Custom',kind:'box',bess:true,doors:{right:end(4,2,4),left:end(4,2,4)},vents:0,colour:'#F1F4F5',note:'Battery doors on both long sides'},
 {id:'be40',name:'BESS 40 ft HC',group:'BESS',L:12192,W:2438,H:2896,iso:'Custom',kind:'box',bess:true,doors:{right:end(8,2,4)},vents:0,colour:'#F1F4F5',note:'8 side doors on one long side'},
 {id:'ce20',name:'Bulk cement tank 20 ft',group:'Cement and tank',L:6058,W:2438,H:2591,iso:'22T-',kind:'tank',cement:true,doors:{},vents:0,colour:'#F1F4F5',note:'Pneumatic discharge. No doors, 8 corner castings'},
 {id:'cb20',name:'Bulk cement box 20 ft',group:'Cement and tank',L:6058,W:2438,H:2896,iso:'25B1',kind:'box',hatches:3,doors:{rear:end()},vents:0,colour:'#F7A51E',note:'Roof loading hatches with rear doors'},
 {id:'tk20',name:'ISO tank 20 ft',group:'Cement and tank',L:6058,W:2438,H:2591,iso:'22T6',kind:'tank',doors:{},vents:0,colour:'#F1F4F5',note:'No doors, 8 corner castings'},
 {id:'cust',name:'Custom size',group:'Custom',L:6058,W:2438,H:2591,iso:'Custom',kind:'box',doors:{rear:end()},vents:2,colour:'#1B5FD0',custom:true,note:'Type your own length, width, height and doors'}
];
export const GROUPS=['Dry','BESS','Cement and tank','Reefer','Special','Custom'];

// per: bar = per lock bar, leaf = per door leaf, box = per container.  d = editable nominal sizes.
export const PARTS = {
 corner:{n:'Corner casting',no:'ISO 1161',per:'box',fin:'Shot blasted, machined',mat:'cast',kg:11.5,d:{length:178,width:162,height:118,wall:28,'top slot length':124.5,'top slot width':63.5,'side slot height':79.5,'side slot width':51},why:'Lifting, stacking and locking point at every corner'},
 camL:{n:'Cam LH',no:'SL-01/1L-G',per:'bar',q:1,fin:'Untreated, for welding',mat:'raw',d:{height:120,width:84,thickness:24,'shank diameter':27},why:'Top cam on the lock bar, grips the keeper'},
 camR:{n:'Cam RH',no:'SL-02/2R-G',per:'bar',q:1,fin:'Untreated, for welding',mat:'raw',d:{height:120,width:84,thickness:24,'shank diameter':27},why:'Bottom cam on the lock bar'},
 keepL:{n:'Keeper LH',no:'SL-03/1L-G',per:'bar',q:1,fin:'Electro-galvanised',mat:'eg',d:{height:62,width:104,thickness:34},why:'Welded to the header, receives the top cam'},
 keepR:{n:'Keeper RH',no:'SL-04/1R-G',per:'bar',q:1,fin:'Electro-galvanised',mat:'eg',d:{height:62,width:104,thickness:34},why:'Welded to the sill, receives the bottom cam'},
 handle:{n:'Handle',no:'SL-05/1',per:'bar',q:1,fin:'Hot-dip galvanised',mat:'hdg',d:{length:430,width:42,thickness:12},why:'Turns the lock bar and engages both cams'},
 hub:{n:'Handle hub',no:'SL-06/1',per:'bar',q:1,fin:'Untreated, for welding',mat:'raw',d:{height:56,width:56,thickness:6},why:'Welded to the bar, carries the handle'},
 catch:{n:'Retainer catch',no:'SL-07/1',per:'bar',q:1,fin:'Hot-dip galvanised',mat:'hdg',d:{height:92,width:58,thickness:6},why:'Holds the handle closed'},
 plate:{n:'Retainer plate',no:'SL-08/1',per:'bar',q:1,fin:'Hot-dip galvanised',mat:'hdg',d:{height:176,width:62,thickness:5},why:'Fixed to the door, carries the catch and seal hole'},
 bush:{n:'Bush',no:'SL-09/2',per:'bar',q:1,fin:'SUS304 stainless',mat:'ss',d:{'outer diameter':24,'inner diameter':12,height:9},why:'Pivot bush for the retainer catch'},
 brL:{n:'Bearing bracket, large',no:'SL-10/1',per:'bar',q:2,fin:'Hot-dip galvanised',mat:'hdg',d:{height:125,width:118,thickness:4},why:'Guides the lock bar near each end'},
 brS:{n:'Bearing bracket, small',no:'SL-11/1',per:'bar',q:2,fin:'Hot-dip galvanised',mat:'hdg',d:{height:42,width:118,thickness:4},why:'Guides the lock bar beside the handle'},
 spL:{n:'Split bush, large',no:'SL-12/1',per:'bar',q:2,fin:'Polymer',mat:'poly',d:{height:129,thickness:4},why:'Wear liner inside the large bracket'},
 spS:{n:'Split bush, small',no:'SL-13/2',per:'bar',q:2,fin:'Polymer',mat:'poly',d:{height:46,thickness:4},why:'Wear liner inside the small bracket'},
 rivet:{n:'Rivet',no:'SL-14/3',per:'bar',q:1,fin:'SUS304 stainless',mat:'ss',d:{'shank diameter':10,length:44},why:'Joins the handle to its hub'},
 ring:{n:'Anti-rack ring',no:'SL-15/1',per:'bar',q:4,fin:'Untreated, for welding',mat:'raw',d:{'outer diameter':52,height:9},why:'Welded to the bar each side of the large bracket'},
 hinge:{n:'Door hinge',no:'Per drawing',per:'leaf',fin:'Electro-galvanised',mat:'eg',extra:1,d:{length:158,height:76,thickness:14,'pin diameter':16},why:'Carries the door leaf on the corner post'},
 gasket:{n:'Door gasket',no:'Per drawing',per:'leaf',q:1,fin:'EPDM',mat:'epdm',extra:1,d:{width:44,thickness:16},why:'Weather seal around each door leaf'},
 vent:{n:'Ventilator',no:'Per drawing',per:'box',fin:'ABS',mat:'abs',extra:1,d:{length:250,height:96,thickness:38},why:'Air vent near the top of the side wall'}
};
export const ORDER=['corner','hinge','gasket','keepL','keepR','brL','brS','spL','spS','ring','camL','camR','hub','handle','rivet','plate','catch','bush','vent'];
export const LOCKSET=['camL','camR','keepL','keepR','handle','hub','catch','plate','bush','brL','brS','spL','spS','rivet','ring'];

export function doorTotals(doors){let leaves=0,bars=0,hinges=0;for(const f in doors){const d=doors[f];if(!d||!d.leaves)continue;leaves+=d.leaves;bars+=d.leaves*d.bars;hinges+=d.leaves*d.hinges}return{leaves,bars,hinges}}
export function countParts(c){const t=doorTotals(c.doors),o={};for(const k in PARTS){const p=PARTS[k];
  o[k]=k==='corner'?(c.mid?16:8):k==='hinge'?t.hinges:k==='vent'?(c.vents||0):p.per==='bar'?t.bars*p.q:p.per==='leaf'?t.leaves*p.q:0}return o}

export const COLOURS=['#1B5FD0','#0E9FB5','#17A06B','#F7A51E','#F77F1E','#EF4B36','#D42F5F','#17386B','#8C9BA8','#F1F4F5'];

// Reads a pasted customer requirement and turns it into settings. Never guesses: what is not stated is reported back.
export function readRequirement(txt){
 const s=' '+txt.toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ')+' ',r={},got=[],miss=[];
 const ft=(s.match(/\b(10|20|40|45)\s*(?:ft|feet|foot|'|’|")/)||s.match(/\b(10|20|40|45)\s*(?:hc|hq|gp|dv|std)\b/)||[])[1];
 const hc=/high ?cube|\bhc\b|\bhq\b|9'6|9\.5 ?(ft|feet)/.test(s);let id=null;
 if(/bess|battery|energy storage/.test(s))id=ft==='10'?'be10':ft==='40'?'be40':/both sides|two sides|double side/.test(s)?'be20d':'be20';
 else if(/cement|fly ?ash|bulker/.test(s))id=/\bbox\b|hatch/.test(s)?'cb20':'ce20';
 else if(/reefer|refrigerat/.test(s))id=ft==='40'?'rf40':'rf20';
 else if(/flat ?rack/.test(s))id='fr40';
 else if(/open ?top/.test(s))id=ft==='40'?'ot40':'ot20';
 else if(/open ?side|side ?open|side door/.test(s))id=ft==='40'?'os40':'os20';
 else if(/half ?height/.test(s))id='hh20';
 else if(/double ?door|both ends|tunnel/.test(s))id='dd20';
 else if(/\btank\b/.test(s))id='tk20';
 else if(ft)id=ft==='10'?'gp10':ft==='45'?'hc45':ft==='40'?(hc?'hc40':'gp40'):(hc?'hc20':'gp20');
 if(id){r.container=id;got.push(['Container',CONTAINERS.find(c=>c.id===id).name])}else miss.push('Container type and size');
 const num=v=>+v.replace(/,/g,'');const unit=s.match(/(\d[\d,]*)\s*(?:nos?\b\.?|numbers?\b|units?\b|pcs\b|pieces\b|qty\b)/)||s.match(/(?:qty|quantity|total)\D{0,6}(\d[\d,]*)/);
 let n=unit?num(unit[1]):0;if(!n)for(const m of s.matchAll(/(\d[\d,]*)\s*(ft|feet|foot|'|’|\")?\s*(?:x\s+)?(?:[a-z0-9'-]+\s+){0,5}?(?:containers?|boxes|bess|tanks?|sets?)\b/g))if(!m[2]&&num(m[1])>0){n=num(m[1]);break}
 if(n){r.qty=n;got.push(['Containers',n.toLocaleString('en-IN')])}else miss.push('Number of containers');
 const bars=s.match(/(\d)\s*(?:lock(?:ing)? ?(?:bars?|rods?))\s*(?:per|each|\/|a)\s*(?:door|leaf)/);if(bars){r.bars=+bars[1];got.push(['Lock bars per door',bars[1]])}
 const hin=s.match(/(\d)\s*hinges?\s*(?:per|each|\/|a)\s*(?:door|leaf)/);if(hin){r.hinges=+hin[1];got.push(['Hinges per door',hin[1]])}
 const dr=s.match(/(\d{1,2})\s*(?:side\s*)?doors?\b/);if(dr&&+dr[1]<=12){r.leaves=+dr[1];got.push(['Doors',dr[1]])}
 const want=[];if(/corner/.test(s))want.push('corner');if(/lock|cam|keeper|handle|door (?:hardware|accessor|gear)/.test(s))want.push(...LOCKSET);if(/hinge/.test(s))want.push('hinge');if(/gasket|seal/.test(s))want.push('gasket');if(/ventilator|vent\b|vents\b/.test(s))want.push('vent');
 if(/complete|full set|all (?:parts|accessor)/.test(s)){r.scope=Object.keys(PARTS);got.push(['Parts','Complete set'])}
 else if(want.length){r.scope=want;got.push(['Parts',[want.includes('corner')&&'corner castings',want.includes('camL')&&'door locking set',want.includes('hinge')&&'hinges',want.includes('gasket')&&'gaskets',want.includes('vent')&&'ventilators'].filter(Boolean).join(', ').replace(/^./,q=>q.toUpperCase())])}else miss.push('Which parts Castora supplies');
 const col={blue:'#1B5FD0',navy:'#17386B',green:'#17A06B',orange:'#F77F1E',brown:'#9C4A2F',red:'#EF4B36',yellow:'#F7A51E',teal:'#0E9FB5',grey:'#8C9BA8',gray:'#8C9BA8',white:'#F1F4F5'};for(const k in col)if(new RegExp('\\b'+k+'\\b').test(s)){r.colour=col[k];got.push(['Colour',k[0].toUpperCase()+k.slice(1)]);break}
 if(!r.colour)miss.push('Paint colour or RAL');
 if(!/scw ?4[89]0|q3[45]5|grade|material/.test(s))miss.push('Steel grade for castings');
 if(!/deliver|dispatch|by \d|week|month|urgent/.test(s))miss.push('Delivery date and place');
 return{set:r,got,miss}}
