(() => {
  'use strict';
  const variant=document.body.dataset.variant;
  const params=new URLSearchParams(location.search);
  const test=params.get('test')==='1';
  const form=document.getElementById('estimate-form');
  const load=(src)=>{const s=document.createElement('script');s.async=true;s.src=src;document.head.append(s);};
  if(!test){
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments);};
    gtag('js',new Date());
    gtag('config','G-M0DFY2Y7XE',{page_title:document.title});
    gtag('config','AW-17990603569');
    load('https://www.googletagmanager.com/gtag/js?id=G-M0DFY2Y7XE');
    if(!window.fbq){const f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments)};f.push=f;f.loaded=true;f.version='2.0';f.queue=[];load('https://connect.facebook.net/en_US/fbevents.js');}
    fbq('init','1683182676732446');fbq('track','PageView');
    window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments);};
    load('https://www.clarity.ms/tag/vp5j1zbe4c');
  }
  // Confirmation pages share page tracking without running form or lead logic.
  if(!form)return;
  const status=form.querySelector('.status');
  const submit=form.querySelector('[type="submit"]');
  const configPromise=fetch('/estimate/config.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Configuration unavailable');return r.json();});
  // A failed configuration request is handled on submission; do not generate an unhandled rejection.
  configPromise.catch(()=>{});
  if(test)document.querySelector('.test-banner').hidden=false;
  const allowed=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','fbclid','gclid','f'];
  const attribution={};allowed.forEach(k=>{if(params.has(k))attribution[k]=params.get(k).slice(0,600);});
  // Only campaign identifiers are retained, not arbitrary query values or browser location data.
  attribution.landing_url=location.origin+location.pathname;
  try{attribution.referrer=document.referrer?new URL(document.referrer).origin:'';}catch(_){attribution.referrer='';}
  form.setAttribute('data-clarity-mask','true');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    status.textContent='';status.className='status';
    const v=Object.fromEntries(new FormData(form));
    const contact=(v.contact||'').trim();
    const email=contact.includes('@')?contact:'';
    const phone=email?'':contact;
    if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      status.classList.add('error');status.textContent='Please enter a valid email address or phone number.';form.elements.contact.focus();return;
    }
    if(phone && phone.replace(/\D/g,'').length<10){status.classList.add('error');status.textContent='Please include your full phone number with area code.';form.elements.contact.focus();return;}
    const name=v.name.trim();
    if(!name || !v.city.trim()){status.classList.add('error');status.textContent='Please include your name and city or ZIP code.';return;}
    const source=(attribution.utm_source||'').toLowerCase();
    const medium=(attribution.utm_medium||'').toLowerCase();
    const channel=['fb','facebook','ig','instagram'].includes(source)&&['paid','paid_social','cpc'].includes(medium)?'Facebook ad':source==='google'&&medium==='cpc'?'Google Ads':'Other';
    const details=[(v.notes||'').trim()];
    for(const key of ['fbclid','gclid','utm_id'])if(attribution[key])details.push(key+': '+attribution[key]);
    const payload={name:test?'[TEST] '+name:name,email:email||'',phone:phone||'',city:v.city.trim(),collection_type:v.collection_type||'',collection_size:v.collection_size||'',timeframe:v.timeframe||'',notes:details.filter(Boolean).join('\n'),page:'estimate-'+variant,variant,channel,website:v.website||'',f:(attribution.f||'').slice(0,40),utm_source:(attribution.utm_source||'').slice(0,120),utm_medium:(attribution.utm_medium||'').slice(0,120),utm_campaign:(attribution.utm_campaign||'').slice(0,160),utm_term:(attribution.utm_term||'').slice(0,120),utm_content:(attribution.utm_content||'').slice(0,160),referrer:attribution.referrer||''};
    submit.disabled=true;submit.textContent='Sending your request…';
    try{
      const config=await configPromise;
      const endpoint=test?config.test_endpoint:config.endpoint;
      if(!endpoint)throw Error('The estimate form is temporarily unavailable. Please call or text (213) 290-2327.');
      const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),25000);let response;
      try{response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:ctrl.signal});}finally{clearTimeout(timer);}
      let result={};try{result=await response.json();}catch(_){}
      if(!response.ok){if(response.status===429)throw Error('A few requests have arrived at once. Please wait a minute, or call/text (213) 290-2327.');throw Error('Your request could not be confirmed. Please try again, or call/text (213) 290-2327.');}
      if(!result.id && !result.inquiry_id && !result.lead_id)throw Error('Your request could not be confirmed. Please call or text (213) 290-2327.');
      const id=String(result.inquiry_id||result.lead_id||result.id);
      // Record an accepted inquiry, never a button tap or entered personal information.
      let redirectTimer;
      const goToThankYou=()=>{clearTimeout(redirectTimer);window.location.replace('/free-estimate/thank-you/');};
      redirectTimer=setTimeout(goToThankYou,1200);
      if(!test && !result.duplicate){
        if(typeof window.fbq==='function')fbq('track','Lead',{content_name:'Photo scanning estimate',content_category:'Local service'},{eventID:'estimate_'+id});
        if(typeof window.gtag==='function')gtag('event','generate_lead',{send_to:'G-M0DFY2Y7XE',form_variant:variant,form_name:'scanning_estimate',event_callback:goToThankYou,event_timeout:1100});
      }
      [...form.querySelectorAll('input,select,textarea')].forEach(x=>x.disabled=true);
      submit.textContent='Request received';submit.hidden=true;
      status.classList.add('success');status.textContent=(test?'Test request received. ':'Thanks—your request is received. ')+"I’ll review your collection details and get back to you about the next step. Your reference: "+id+'.';
      status.tabIndex=-1;status.focus();
    }catch(err){
      status.classList.add('error');status.textContent=err.name==='AbortError'?'The connection timed out, so I cannot confirm receipt. Your request may have arrived. Please call or text (213) 290-2327 if you need to check.':err.message;
      submit.disabled=false;submit.textContent='Get a Free Estimate';
    }
  });
})();
