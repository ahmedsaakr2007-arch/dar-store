'use strict';
(function(){
  const campaign=document.querySelector('.campaign');
  const tabs=[...campaign.querySelectorAll('.campaign-tab')];
  const slides={
    perfumes:{kicker:'تشكيلة العطور',title:['عطر يبقى','في الذاكرة.'],desc:'من مسك خفيف للصباح لعود دافئ بالليل. اختار عطرك على مزاجك.',action:'تسوّق العطور',index:'01 / 03'},
    skincare:{kicker:'العناية بالبشرة',title:['وقت لنفسك.','كل يوم.'],desc:'تنظيف وترطيب وأدوات عناية لروتين بسيط في البيت.',action:'تسوّق العناية',index:'02 / 03'},
    gifts:{kicker:'الهدايا والباقات',title:['هدية بسيطة.','أثرها يدوم.'],desc:'عطور للبيت وباقات عناية للي تحبهم.',action:'تسوّق الهدايا',index:'03 / 03'}
  };
  function setSlide(key){
    if(campaign.dataset.active===key||!slides[key])return;
    const slide=slides[key];campaign.dataset.active=key;
    campaign.classList.remove('shift');void campaign.offsetWidth;campaign.classList.add('shift');
    document.querySelector('#campaignKicker').textContent=slide.kicker;
    document.querySelectorAll('#campaignTitle span').forEach((el,i)=>{el.textContent=slide.title[i];});
    document.querySelector('#campaignDesc').textContent=slide.desc;
    document.querySelector('#campaignIndex').textContent=slide.index;
    const cta=document.querySelector('#campaignLink');cta.dataset.catLink=key;cta.firstElementChild.textContent=slide.action;
    tabs.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.campaign===key)));
    campaign.querySelectorAll('.campaign-photo').forEach(img=>{const active=img.dataset.campaignPhoto===key;img.classList.toggle('is-active',active);img.setAttribute('aria-hidden',String(!active));});
  }
  campaign.dataset.active='perfumes';
  campaign.classList.add('shift');
  tabs.forEach((btn,i)=>{
    btn.addEventListener('click',()=>setSlide(btn.dataset.campaign));
    btn.addEventListener('keydown',event=>{
      const d={ArrowLeft:1,ArrowRight:-1,Home:-i,End:tabs.length-1-i}[event.key];
      if(d===undefined)return;
      event.preventDefault();const next=tabs[(tabs.length+i+d)%tabs.length];next.focus();setSlide(next.dataset.campaign);
    });
  });
})();

/* ---- scroll-driven composition motion ---- */
(function(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* headings arrive line by line */
  var lineEls = [].slice.call(document.querySelectorAll('[data-lines]'));
  function split(el){
    var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!txt) return;
    el.textContent = '';
    txt.split(' ').forEach(function(word){
      var s = document.createElement('span');
      s.className = 'w';
      s.textContent = word;
      el.appendChild(s);
      el.appendChild(document.createTextNode(' '));
    });
  }
  function measure(el){
    var spans = [].slice.call(el.querySelectorAll('.w')), prev = null, line = 0, k = 0;
    spans.forEach(function(s){
      var top = s.offsetTop;
      if (prev !== null && Math.abs(top - prev) > 4) { line++; k = 0; }
      s.style.setProperty('--wd', (line * 140 + k * 26) + 'ms');
      prev = top; k++;
    });
  }
  lineEls.forEach(split);
  function relayout(){ lineEls.forEach(measure); }
  relayout();
  var rt;
  window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(relayout, 180); }, {passive:true});
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  setTimeout(relayout, 900);

  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, {rootMargin:'0px 0px -10% 0px', threshold:0.12});
    lineEls.forEach(function(el){ io.observe(el); });
  } else {
    lineEls.forEach(function(el){ el.classList.add('in'); });
  }

  /* images scale and drift as the page moves */
  var motion = [].slice.call(document.querySelectorAll('[data-motion]'));
  if (!motion.length) return;
  var ticking = false, vh = window.innerHeight;
  function frame(){
    ticking = false;
    vh = window.innerHeight || 1;
    for (var i = 0; i < motion.length; i++){
      var el = motion[i], r = el.getBoundingClientRect();
      if (r.bottom < -140 || r.top > vh + 140) continue;
      var p = ((r.top + r.height / 2) - vh / 2) / (vh + r.height);
      if (p > 0.5) p = 0.5;
      if (p < -0.5) p = -0.5;
      if (el.getAttribute('data-motion') === 'hero'){
        el.style.transform = 'translate3d(0,' + (p * 46).toFixed(1) + 'px,0) scale(' + (1.04 + Math.abs(p) * 0.07).toFixed(3) + ')';
      } else {
        var img = el.querySelector('img');
        if (!img) continue;
        img.style.transform = 'translate3d(0,' + (p * -84).toFixed(1) + 'px,0) scale(1.14)';
      }
    }
  }
  function onScroll(){ if (!ticking){ ticking = true; window.requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll, {passive:true});
  frame();
})();
