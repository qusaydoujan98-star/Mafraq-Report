// ═══════════════════════════════════════════════════════════════
// نظام التقارير الأسبوعية — محافظة المفرق
// ═══════════════════════════════════════════════════════════════

const DB_KEY    = 'mafraq_reports_v1';
const CFG_KEY   = 'mafraq_config_v1';
const USERS_KEY = 'mafraq_users_v1';

const DEFAULT_USERS = [
  { username:'admin',      password:'admin123',   name:'المحافظ / نائب المحافظ',             role:'admin', liwa:'',                                                        active:true },
  { username:'qasaba',     password:'qasaba2025', name:'متصرف لواء القصبة',                  role:'hakem', liwa:'لواء قصبة المفرق',                                         active:true },
  { username:'rahab',      password:'rahab2025',  name:'مدير قضاء رحاب',                     role:'hakem', liwa:'لواء قصبة المفرق — قضاء رحاب',                            active:true },
  { username:'manshia',    password:'manshia25',  name:'مدير قضاء المنشية',                  role:'hakem', liwa:'لواء قصبة المفرق — قضاء المنشية',                         active:true },
  { username:'badiyag',    password:'badiya2025', name:'متصرف لواء البادية الغربية',         role:'hakem', liwa:'لواء البادية الشمالية الغربية',                            active:true },
  { username:'khalidiya',  password:'khalid25',   name:'مدير قضاء الخالدية',                 role:'hakem', liwa:'لواء البادية الشمالية الغربية — قضاء الخالدية',           active:true },
  { username:'hawsha',     password:'hawsha25',   name:'مدير قضاء حوشا',                     role:'hakem', liwa:'لواء البادية الشمالية الغربية — قضاء حوشا',               active:true },
  { username:'samasarhan', password:'sama2025',   name:'مدير قضاء سما السرحان',              role:'hakem', liwa:'لواء البادية الشمالية الغربية — قضاء سما السرحان',        active:true },
  { username:'ruwaished',  password:'ruwa2025',   name:'متصرف لواء الرويشد',                 role:'hakem', liwa:'لواء الرويشد',                                             active:true },
  { username:'balama',     password:'balam25',    name:'متصرف لواء بلعما',                   role:'hakem', liwa:'لواء بلعما',                                               active:true },
  { username:'umaljamaal', password:'umaj2025',   name:'مدير قضاء أم الجمال',                role:'hakem', liwa:'لواء البادية الشمالية — قضاء أم الجمال',                  active:true },
  { username:'deirkahf',   password:'deir2025',   name:'مدير قضاء دير الكهف',                role:'hakem', liwa:'لواء البادية الشمالية — قضاء دير الكهف',                  active:true },
  { username:'umqatein',   password:'umq2025',    name:'مدير قضاء أم القطين',                role:'hakem', liwa:'لواء البادية الشمالية — قضاء أم القطين',                  active:true },
  { username:'subha',      password:'subha25',    name:'مدير قضاء صبحا',                     role:'hakem', liwa:'لواء البادية الشمالية — قضاء صبحا',                       active:true },
];

function loadUsers()    { try { return JSON.parse(localStorage.getItem(USERS_KEY)||'null') || DEFAULT_USERS; } catch(e){ return DEFAULT_USERS; } }
function saveUsers(u)   { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function initUsers()    { if(!localStorage.getItem(USERS_KEY)) saveUsers(DEFAULT_USERS); }

function requireLogin(role) {
  const raw = sessionStorage.getItem('mafraq_user');
  if(!raw){ window.location.href='login.html'; return null; }
  try {
    const u = JSON.parse(raw);
    if(Date.now()-u.loginAt > 8*3600*1000){ sessionStorage.removeItem('mafraq_user'); window.location.href='login.html'; return null; }
    if(role && u.role!==role){ window.location.href = u.role==='admin'?'admin.html':'form.html'; return null; }
    return u;
  } catch(e){ window.location.href='login.html'; return null; }
}
function getCurrentUser(){ try{ return JSON.parse(sessionStorage.getItem('mafraq_user')||'null'); }catch(e){return null;} }
function logout(){ sessionStorage.removeItem('mafraq_user'); window.location.href='login.html'; }

const DEFAULT_CONFIG = {
  liwaList:[
    "لواء قصبة المفرق","لواء قصبة المفرق — قضاء رحاب","لواء قصبة المفرق — قضاء المنشية",
    "لواء البادية الشمالية الغربية","لواء البادية الشمالية الغربية — قضاء الخالدية",
    "لواء البادية الشمالية الغربية — قضاء حوشا","لواء البادية الشمالية الغربية — قضاء سما السرحان",
    "لواء الرويشد","لواء بلعما","لواء البادية الشمالية",
    "لواء البادية الشمالية — قضاء أم الجمال","لواء البادية الشمالية — قضاء دير الكهف",
    "لواء البادية الشمالية — قضاء أم القطين","لواء البادية الشمالية — قضاء صبحا",
  ],
  topicList:[
    "الأمن والنظام العام","القضايا العشائرية","حملات النظافة","الخدمات والبنية التحتية",
    "شكاوى المياه","الصحة والسلامة العامة","التعليم والتربية","الشكاوى العامة",
    "الاجتماعات الرسمية","حماية الأسرة","القضايا الأمنية","الزيارات والمقابلات",
    "المبادرات والبرامج","أخرى",
  ],
};

function loadDB()   { try{ return JSON.parse(localStorage.getItem(DB_KEY)||'[]'); }catch(e){return[];} }
function saveDB(d)  { localStorage.setItem(DB_KEY,JSON.stringify(d)); }
function loadCFG()  { try{ return JSON.parse(localStorage.getItem(CFG_KEY)||'null')||DEFAULT_CONFIG; }catch(e){return DEFAULT_CONFIG;} }
function saveCFG(c) { localStorage.setItem(CFG_KEY,JSON.stringify(c)); }

function addReport(r){ const db=loadDB(); r.id=Date.now()+Math.random(); r.submittedAt=new Date().toISOString(); db.push(r); saveDB(db); return r; }
function deleteReport(id){ saveDB(loadDB().filter(r=>r.id!==id)); }
function getWeeks(){ return [...new Set(loadDB().map(r=>r.weekLabel))].filter(Boolean).sort(); }

initUsers();
