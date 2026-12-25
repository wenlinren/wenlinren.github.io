
function setLang(lang){
  document.querySelectorAll('[data-lang]').forEach(function(el){
    el.classList.toggle('hidden', el.getAttribute('data-lang')!==lang);
  });
  try{localStorage.setItem('news-lang',lang);}catch(e){}
  var b=document.getElementById('lang-btn');
  if(b) b.textContent = lang==='zh' ? 'EN' : '中文';
}
function toggleLang(){
  var cur='en';
  try{cur=localStorage.getItem('news-lang')||'en';}catch(e){}
  setLang(cur==='zh'?'en':'zh');
}
document.addEventListener('DOMContentLoaded',function(){
  if(document.querySelector('[data-lang]')){
    var saved='en';
    try{saved=localStorage.getItem('news-lang')||'en';}catch(e){}
    setLang(saved);
  }
});
