import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js';
import { firebaseConfig } from './firebase-config.js';

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);

export const ROLES = [
  { id:'shen13', title:'人間俗物與高嶺之花', name:'沈十三' },
  { id:'shenchunxing', title:'心理諮詢師沈先生', name:'沈春興' },
  { id:'fangxiu', title:'快跑啊老方', name:'方休' },
  { id:'hebi', title:'猛男撿樹枝', name:'何必' },
  { id:'chengjinzhen', title:'道士下山', name:'程近真' },
  { id:'lizhenjue', title:'法界薰香', name:'李真覺' }
];

export function normalizeRoom(v){return v.trim().toUpperCase().replace(/[^A-Z0-9_-]/g,'').slice(0,20)}
export function fmtTime(ts){return ts?new Date(ts).toLocaleString('zh-TW',{hour12:false}):''}
