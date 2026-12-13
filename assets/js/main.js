(function(){
  var EMAIL='abdulwahaboffical9@gmail.com';
  var d=document.getElementById('top-date');
  if(d){try{d.textContent=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});}catch(e){}}
  document.querySelectorAll('form.search-form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var input=f.querySelector('input[name="q"]');
      var q=(input?input.value:'').trim();
      window.location.href='articles.html'+(q?('?q='+encodeURIComponent(q)):'');
    });
  });
  var cards=document.querySelectorAll('[data-category]');
  var buttons=document.querySelectorAll('.filter-bar button');
  var count=document.getElementById('results-count');
  var empty=document.getElementById('no-results');
  function applyFilter(cat,q){
    var visible=0;
    cards.forEach(function(c){
      var okCat=(!cat||cat==='All'||c.getAttribute('data-category')===cat);
      var okQ=(!q||c.textContent.toLowerCase().indexOf(q.toLowerCase())>-1);
      var show=okCat&&okQ;
      c.style.display=show?'':'none';
      if(show)visible++;
    });
    buttons.forEach(function(b){
      var active=b.getAttribute('data-filter')===(cat||'All');
      b.classList.toggle('active',active);
      b.setAttribute('aria-pressed',active?'true':'false');
    });
    if(count){count.textContent=visible+(visible===1?' article':' articles')+(q?(' matching “'+q+'”'):'');}
    if(empty){empty.hidden=visible!==0;}
    return visible;
  }
  if(cards.length&&buttons.length){
    buttons.forEach(function(b){b.addEventListener('click',function(){applyFilter(b.getAttribute('data-filter'),'');});});
    var params=new URLSearchParams(window.location.search);
    var q=params.get('q')||'';
    var hash=(window.location.hash||'').replace('#','');
    var map={technology:'Technology',business:'Business',lifestyle:'Health & Lifestyle'};
    if(q){applyFilter('All',q);}
    else if(map[hash]){applyFilter(map[hash],'');}
    else{applyFilter('All','');}
  }
  function field(form,name){var el=form.querySelector('[name="'+name+'"]');return el?el.value.trim():'';}
  document.querySelectorAll('form.mailto-form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      var kind=f.getAttribute('data-kind')||'contact';
      var subject,lines=[];
      if(kind==='guest-post'){
        subject='Guest Post Pitch — InkBridge';
        lines=['Hello InkBridge team,','','I would like to pitch a guest post.','',
          'Name: '+field(f,'name'),'Email: '+field(f,'email'),'Category: '+field(f,'category'),
          'Proposed title: '+field(f,'title'),'Estimated word count: '+field(f,'word_count'),
          'Link I would include: '+(field(f,'article_link')||'None'),'','Pitch:',field(f,'pitch'),'',
          'I confirm this will be original writing and I will disclose any sponsored link.'];
      }else if(kind==='newsletter'){
        subject='Subscribe — InkBridge Newsletter';
        lines=['Hello InkBridge team,','','Please subscribe this email address to the InkBridge article round-up:','',field(f,'email'),'','Thank you.'];
      }else{
        subject=field(f,'subject')||'Message — InkBridge';
        lines=['Hello InkBridge team,','','Name: '+field(f,'name'),'Email: '+field(f,'email'),'','Message:',field(f,'message')];
      }
      var note=f.querySelector('.form-note');
      if(note){note.textContent='Opening your email app — please check the message and press send there to complete it.';}
      window.location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\n'));
    });
  });
})();
