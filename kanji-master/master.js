/* Ver.1.17.13 – approved PDF originals and page preview atlases. */
'use strict';
window.kanjiMaster=(()=>{
  const CATALOG=[{"grade":1,"title":"もりの たからさがし","kanji":80,"questions":73,"documents":{"a3":{"pages":2,"width":880,"height":1244,"size":82891,"sha256":"df64b25219f8bed1b344c0bdc1dade70f6b50bd37b2ba4a6b69685c1eb7c9fc9"},"a4":{"pages":4,"width":880,"height":622,"size":93457,"sha256":"4a498584948a8f26680edc788d0e97179d6f9d9206fe924bf93c5badb18a23d9"},"write":{"pages":1,"width":880,"height":622,"size":39600,"sha256":"b586c6dfdf3371c1aeb83dceea90a47172708d422493864af1f6eb8d9db3c9d8"},"key":{"pages":6,"width":880,"height":622,"size":131830,"sha256":"a7cde29fb09a7b8b2988a5a24eff95e0227324da97bd531d5b58f2f5f2c0be85"}}},{"grade":2,"title":"町にひびく かぜの音","kanji":160,"questions":146,"documents":{"a3":{"pages":2,"width":880,"height":1244,"size":109008,"sha256":"12334e2332abea650293ba959145bd20dc4d198ed51d501c362893d2f2b5f752"},"a4":{"pages":4,"width":880,"height":622,"size":125072,"sha256":"c89bbb03f4c3744eac0030df52ac91005843dc35b241d34545223baffd912c3d"},"write":{"pages":3,"width":880,"height":622,"size":47234,"sha256":"e8df89ca66b7af8f46be4381212f9d65ebea79af6a71a9148c35e0ffd68ce582"},"key":{"pages":9,"width":880,"height":622,"size":202419,"sha256":"8b43d9b030e142c3ff52f2d86db968e5e09bd8b7c24c13ac97a4d9cd1afe72ca"}}},{"grade":3,"title":"川の町のひみつの地図","kanji":200,"questions":196,"documents":{"a3":{"pages":2,"width":880,"height":1244,"size":149746,"sha256":"59822f96170fb55ea98979e51541efde99457c1a31e99ca116e392a55db74a71"},"a4":{"pages":4,"width":880,"height":622,"size":169149,"sha256":"f1e3b3ec0d9cee7c850b5d163a7caa3950b4aa1f7959de664fb0e204c055e573"},"write":{"pages":4,"width":880,"height":622,"size":57723,"sha256":"fbc18b858be0ea0c961983610d54ff08bbbb45230b2d2c22be18f56000fc2d2b"},"key":{"pages":11,"width":880,"height":622,"size":267879,"sha256":"25a63f63d4899ed9075ed77159676e46ef6650fc660c47f6b30221e24d885d23"}}},{"grade":4,"title":"日本をめぐる一まいの地図","kanji":202,"questions":194,"documents":{"a3":{"pages":2,"width":880,"height":1244,"size":176088,"sha256":"1b435c1bd8a141128ee6e47531d2149c5bd45fe2348cf00eb8dce8bd92b735e0"},"a4":{"pages":4,"width":880,"height":622,"size":194125,"sha256":"6c48e8f5d614c74ba2cccae54d95774c91409a8032ffac53367e2e22452bf34d"},"write":{"pages":3,"width":880,"height":622,"size":56859,"sha256":"9840b3413cc1829585466f45f0efa733c5038d07e5108a6c0dccdc758030c13c"},"key":{"pages":10,"width":880,"height":622,"size":302327,"sha256":"c68f6b27f1d2a0893cdd1ed3e88fda8f7a2555b8bcfac0d85681750387cdc8d4"}}},{"grade":5,"title":"未来の町をつくるプロジェクト","kanji":193,"questions":180,"documents":{"a3":{"pages":2,"width":880,"height":1244,"size":203919,"sha256":"0f8dc24c15a797efd351f18a17dc47b328e53b5e73a8e26843fa9cb8ee932bca"},"a4":{"pages":4,"width":880,"height":622,"size":224126,"sha256":"26fb80a411c07722c76fc91315413b60fef9a273f192defbbe09561a6351065b"},"write":{"pages":3,"width":880,"height":622,"size":55991,"sha256":"d68d38c9ac9b818b13f146a0469232dc6e27e1c83ce6a97d44f018e5f93da356"},"key":{"pages":10,"width":880,"height":622,"size":326315,"sha256":"4bdb0704df9fa8cd8bd659b4accfbffb2dc00ebd2d4c5ae7017fc6170fbe104c"}}},{"grade":6,"title":"時をこえる手紙","kanji":191,"questions":190,"documents":{"a3":{"pages":2,"width":880,"height":1244,"size":238739,"sha256":"25360f6261220ca4ae3126f05500e2e6b8525ca60eabbfb84ce1536f9ff52320"},"a4":{"pages":4,"width":880,"height":622,"size":260058,"sha256":"d78655b444867bd098014b2be72eb3ca60ce91439afdcf8fcb504f406690f7a0"},"write":{"pages":3,"width":880,"height":622,"size":56167,"sha256":"4c0475b1e1e15e883723ed48d20ac07acf09bf7c78698b937900bca0732b841a"},"key":{"pages":10,"width":880,"height":622,"size":361150,"sha256":"36c46bed7434d9aee628150d8e047fa7a1c040a756125878e172ec4d22a2a3f6"}}}];
  const TYPES={
    a3:{label:'問題文・A3両面',desc:'A3縦・全2ページ。両面・長辺とじで1枚に収めます。解答欄は別刷りです。',size:'A3 縦',filename:'A3両面印刷用'},
    a4:{label:'問題文・A4横',desc:'A4横・全4ページ。問題文だけを印刷します。解答欄は別刷りです。',size:'A4 横',filename:'問題文_A4横'},
    write:{label:'書き取り解答欄',desc:'A4横・別刷りの記入用です。問題番号に対応し、送り仮名も含めて書きます。',size:'A4 横',filename:'書き取り解答欄'},
    key:{label:'模範解答・確認表',desc:'A4横・保護者用です。解答入り本文、解答一覧、全新出漢字の確認表を収録しています。',size:'A4 横',filename:'模範解答と漢字確認表'}
  };
  const byId=id=>document.getElementById(id);
  let grade=1,kind='a3',page=0,initialized=false;
  let observer=null;
  const entry=()=>CATALOG[grade-1];
  const documentInfo=()=>entry().documents[kind];
  const path=extension=> './kanji-master/g'+grade+'/'+kind+'.'+extension;
  function fit(){
    const stage=byId('masterStage'),paper=byId('masterPaper');
    if(!stage||!paper||!byId('masterDialog').open)return;
    const d=documentInfo(),css=getComputedStyle(stage);
    const w=Math.max(1,stage.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight));
    const h=Math.max(1,stage.clientHeight-parseFloat(css.paddingTop)-parseFloat(css.paddingBottom));
    const width=Math.max(1,Math.min(w,h*d.width/d.height));
    paper.style.width=width+'px';paper.style.height=width*d.height/d.width+'px';
  }
  function showPage(){
    const d=documentInfo();
    page=Math.min(Math.max(0,page),d.pages-1);
    byId('masterImage').style.top=(-100*page)+'%';
    byId('masterImage').alt=grade+'年生 '+TYPES[kind].label+' '+(page+1)+'ページ目';
    byId('masterPage').textContent=(page+1)+' / '+d.pages;
    byId('masterPrev').disabled=page===0;
    byId('masterNext').disabled=page===d.pages-1;
    fit();
  }
  function render(){
    const e=entry(),d=documentInfo(),type=TYPES[kind];
    byId('masterTitle').textContent=e.title;
    byId('masterStats').textContent='新出漢字 '+e.kanji+'字すべて・書き取り '+e.questions+'問';
    byId('masterGrades').querySelectorAll('[data-master-grade]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.masterGrade===grade)));
    byId('masterDocs').querySelectorAll('[data-master-doc]').forEach(b=>{
      b.setAttribute('aria-pressed',String(b.dataset.masterDoc===kind));
      b.querySelector('small').textContent=e.documents[b.dataset.masterDoc].pages+'ページ';
    });
    byId('masterDescription').textContent=type.desc;
    byId('masterPreviewTitle').textContent=type.label;
    byId('masterOrientation').textContent=type.size+'・'+d.pages+'ページ';
    byId('masterOpenPdf').href=path('pdf');
    byId('masterDownload').href=path('pdf');
    byId('masterDownload').download=grade+'年生漢字マスタープリント_'+type.filename+'.pdf';
    const img=byId('masterImage'),src=path('webp');
    byId('masterPreviewError').hidden=true;
    if(img.getAttribute('src')!==src)img.src=src;
    showPage();
    requestAnimationFrame(fit);
  }
  function init(){
    if(initialized)return;
    initialized=true;
    byId('masterClose').addEventListener('click',()=>byId('masterDialog').close());
    byId('masterGrades').addEventListener('click',e=>{const b=e.target.closest('[data-master-grade]');if(!b)return;grade=+b.dataset.masterGrade;page=0;render();});
    byId('masterDocs').addEventListener('click',e=>{const b=e.target.closest('[data-master-doc]');if(!b)return;kind=b.dataset.masterDoc;page=0;render();});
    byId('masterPrev').addEventListener('click',()=>{page--;showPage();});
    byId('masterNext').addEventListener('click',()=>{page++;showPage();});
    byId('masterImage').addEventListener('load',()=>{byId('masterPreviewError').hidden=true;fit();});
    byId('masterImage').addEventListener('error',()=>{byId('masterPreviewError').hidden=false;});
    if('ResizeObserver' in window){observer=new ResizeObserver(()=>requestAnimationFrame(fit));observer.observe(byId('masterStage'));}
    window.addEventListener('resize',fit);
    // Native modal close via Escape; retains the original worksheet and focus.
  }
  function open(g){
    init();
    grade=CATALOG.some(x=>x.grade===Number(g))?Number(g):1;
    kind='a3';page=0;
    if(!byId('masterDialog').open)byId('masterDialog').showModal();
    render();
  }
  return Object.freeze({open});
})();
