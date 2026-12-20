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
