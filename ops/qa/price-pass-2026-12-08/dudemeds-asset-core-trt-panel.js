/* Provider-neutral lab details. Source audit remains private; ordering and eligibility stay unchanged. */
(function(g){
  'use strict';
  const D=g.DM_DATA,T=g.DM_TEMPLATES,V=g.DM_SELECTOR_VIEWS,H=g.DM_PICKER;
  if(!D||!T||!V)throw new Error('Load the storefront and views before Core TRT details.');
  const e=T.e;
  function corePanelDetails(p,compact=false){
    const panel=p?.coreTrtPanel;if(!panel)return '';
    let start=1;
    const groups=panel.groups.map(group=>{
      const first=start;start+=group.biomarkers.length;
      const markers=group.biomarkers.map(marker=>`<li data-lab-marker="${e(marker.id)}"><span>${e(marker.name)}</span>${marker.qualifier?`<small class="cp-calculated">${e(marker.qualifier)}</small>`:''}</li>`).join('');
      return `<details class="cp-group"${compact?'':' open'} data-lab-group="${e(group.id)}"><summary><span><strong>${e(group.name)}</strong><small>${group.biomarkers.length} ${group.biomarkers.length===1?'biomarker':'biomarkers'}</small></span><span class="cp-expand" aria-hidden="true">+</span></summary><ol class="cp-markers" start="${first}">${markers}</ol></details>`;
    }).join('');
    return `<section class="core-lab-panel${compact?' cp-compact':''}" aria-label="Core TRT panel biomarker breakdown"><div class="cp-heading"><div><span class="cp-eyebrow">WHAT IS INCLUDED</span><h3>${e(panel.name)}</h3></div><span class="cp-count"><strong>${panel.biomarkerCount}</strong> biomarkers</span></div><p class="cp-description">Four test groups. All 16 biomarkers, clearly listed.</p><div class="cp-groups">${groups}</div><p class="cp-note">${e(panel.countNote)}</p><p class="cp-note">${e(panel.scopeNote)}</p></section>`;
  }
  V.corePanelDetails=corePanelDetails;
  const previousDetails=V.details;
  V.details=function(state,tab='details'){
    let html=previousDetails(state,tab);
    const p=D.products.find(p=>p.id===state.productId);
    if(tab!=='details'||!p?.coreTrtPanel||!html)return html;
    if(p.id==='trt-panel'){
      const content=`<p class="ds-sheet-intro">${e(p.visit)}</p>${corePanelDetails(p,true)}<h3>What happens next?</h3><p>Continue to secure intake to review this lab order and payment details. Your care team confirms collection arrangements, provides instructions, and reviews the results. This is a lab service, not a medication prescription.</p>`;
      return html.replace(/<div class="ds-sheet-content">[\s\S]*?<\/div><button type="button" class="ds-sheet-done"/,`<div class="ds-sheet-content">${content}</div><button type="button" class="ds-sheet-done"`);
    }
    return html.replace('Core TRT panel included with this program.</p>',`Core TRT panel included with this program &middot; ${p.coreTrtPanel.biomarkerCount} biomarkers.</p>${corePanelDetails(p,true)}`);
  };
  if(H){
    const oldSummary=H.summary;
    H.summary=function(state){
      let html=oldSummary(state);const p=D.products.find(p=>p.id===state.productId);
      if(!p?.coreTrtPanel||!html.includes('class="dhp-facts"'))return html;
      return html.replace(/(<dl class="dhp-facts">[\s\S]*?)(<\/dl>)/,`$1<div><dt>Core TRT panel</dt><dd>${p.coreTrtPanel.biomarkerCount} biomarkers</dd></div>$2`);
    };
    // The picker panel composes its summary privately; keep the same metadata visible there.
    const oldPanel=H.panel;
    H.panel=function(state){
      let html=oldPanel(state);const p=D.products.find(p=>p.id===state.productId);
      if(!p?.coreTrtPanel||!html.includes('class="dhp-facts"'))return html;
      return html.replace(/(<dl class="dhp-facts">[\s\S]*?)(<\/dl>)/,`$1<div><dt>Core TRT panel</dt><dd>${p.coreTrtPanel.biomarkerCount} biomarkers</dd></div>$2`);
    };
  }
  const previousPage=T.getPage;
  T.getPage=function(input){
    const page=previousPage(input),path=input.split('?')[0].replace(/\/$/,'')||'/';
    let html=page.html;
    const p=D.products.find(p=>T.productUrl(p)===path);
    if(p?.coreTrtPanel){
      const marker='<section class="dm-soft" id="questions">';
      const block=`<section class="dm-wrap dm-section">${corePanelDetails(p)}</section>`;
      html=html.includes(marker)?html.replace(marker,block+marker):html+block;
      if(p.category==='testosterone'&&p.bundle)html=html.replace('Required. Confirm the specific tests, collection arrangements, and offer inclusions.','Included: Core TRT panel with 16 listed biomarkers/results.');
      if(p.id==='trt-panel')html=html.replace('Your clinician determines suitability and prescribed dosing. Follow the directions provided with your own prescription.','Your care team provides collection instructions and interprets your lab results.');
    }
    if(['/at-home-lab-work','/labs','/categories/lab-work'].includes(path)){
      const lab=D.products.find(p=>p.id==='trt-panel');
      const block=`<section id="core-trt-panel" class="mg-wrap dm-wrap dm-section">${corePanelDetails(lab)}</section>`;
      const marker='<section id="kit-help"';
      html=html.includes(marker)?html.replace(marker,block+marker):html+block;
      html=html.replace('<h3>Core TRT panel</h3>','<h3>Core TRT panel &middot; 16 biomarkers</h3>');
    }
    if(['/testosterone-trt','/forbes'].includes(path))html=html.replace('<dd>Included &middot; Core TRT panel</dd>','<dd>Included &middot; Core TRT panel &middot; 16 biomarkers. <a href="/at-home-lab-work#core-trt-panel">See every biomarker</a></dd>');
    return html===page.html?page:{...page,html};
  };
  // The guide owns its dialog lifecycle. Enrich only its displayed, identified lab/plan details.
  // No transcript, medical inputs, storage, network calls or buying controls are inspected.
  if(typeof document!=='undefined'){
    const body=document.getElementById('dg-sheet-body');
    if(body&&typeof MutationObserver!=='undefined'){
      const enhance=()=>{
        if(body.querySelector('.core-lab-panel'))return;
        const label=body.querySelector('.dg-panel-label');if(!label)return;
        const p=D.products.find(p=>g.DM_SELECTOR.productName(p)===label.textContent.trim());
        if(!p?.coreTrtPanel)return;
        const block=document.createElement('div');block.innerHTML=corePanelDetails(p,true);
        label.insertAdjacentElement('afterend',block);
        if(p.id==='trt-panel')for(const heading of body.querySelectorAll('h3'))if(heading.textContent==='Listed ingredients')heading.textContent='Included testing';
      };
      new MutationObserver(enhance).observe(body,{childList:true});
      enhance();
    }
  }
})(typeof window!=='undefined'?window:globalThis);
