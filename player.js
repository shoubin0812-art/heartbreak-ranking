import { auth, db, ROLES, normalizeRoom } from './shared.js';
import { signInAnonymously } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { ref, get, set, push, runTransaction, onValue, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js';

const $=s=>document.querySelector(s); let room='', player=''; let locked=true;
const qs=new URLSearchParams(location.search); if(qs.get('room')) $('#roomCode').value=normalizeRoom(qs.get('room'));

function status(el,msg,type=''){el.innerHTML=`<div class="status ${type}">${msg}</div>`}
function render(){
  $('#voteGrid').innerHTML=ROLES.map(r=>`<article class="vote-card"><div class="role-title">${r.title}</div><div class="role-name">${r.name}</div><div class="vote-actions"><button class="vote-btn minus" data-role="${r.id}" data-value="-1">−1</button><button class="vote-btn plus" data-role="${r.id}" data-value="1">＋1</button></div></article>`).join('');
  $('#voteGrid').addEventListener('click',async e=>{const b=e.target.closest('.vote-btn'); if(!b||locked)return; b.disabled=true; try{const role=b.dataset.role,value=Number(b.dataset.value); await runTransaction(ref(db,`rooms/${room}/scores/${role}`),v=>(Number(v)||0)+value); await push(ref(db,`rooms/${room}/records`),{player,role,value,createdAt:serverTimestamp()}); status($('#voteStatus'),`已送出 ${value>0?'+1':'-1'}！`,'ok');}catch(err){status($('#voteStatus'),`投票失敗：${err.message}`,'err')}finally{setTimeout(()=>b.disabled=false,300)}})
}
render();

$('#joinBtn').addEventListener('click',async()=>{
  player=$('#playerName').value.trim(); room=normalizeRoom($('#roomCode').value);
  if(!player||!room){status($('#joinStatus'),'請填寫名字與房間碼。','warn');return}
  try{await signInAnonymously(auth); const snap=await get(ref(db,`rooms/${room}/info`)); if(!snap.exists()){status($('#joinStatus'),'找不到這個房間，請確認房間碼。','err');return}
    await set(ref(db,`rooms/${room}/players/${auth.currentUser.uid}`),{name:player,joinedAt:serverTimestamp()});
    $('#joinPanel').classList.add('hidden'); $('#votePanel').classList.remove('hidden'); $('#roomLabel').textContent=room; $('#playerLabel').textContent=player;
    onValue(ref(db,`rooms/${room}/info/locked`),s=>{locked=s.val()===true; status($('#roomState'),locked?'主持人目前已關閉投票。':'投票進行中，可以開始投票。',locked?'warn':'ok'); document.querySelectorAll('.vote-btn').forEach(b=>b.disabled=locked)})
  }catch(err){status($('#joinStatus'),`加入失敗：${err.message}`,'err')}
});
