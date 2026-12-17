// A design key describes an illustration, never a supplier SKU.
(() => {
  'use strict';
  const name = 'Colorful Bird Tabletop Decor';
  const page = document.querySelector('#bird-view');
  const fields = document.querySelector('#bird-inquiry');
  if (!page && !fields) return;
  const keys = ['single','pair','trio-a','trio-b','five'];
  const invalid = 'Enter a whole number above zero, or leave the quantity blank.';
  const badLink = 'Check your selections. Please choose the bird designs again.';
  const positive = value => /^[0-9]+$/.test(value) && +value > 0 && Number.isSafeInteger(+value);
  const quote = () => {
    const u = new URL('/', location.href);
    u.searchParams.set('product', name);
    u.hash = 'contact';
    return u;
  };
  if (page) {
    const picker = [...page.querySelectorAll('[data-design]')];
    const zoom = document.querySelector('#bird-zoom');
    const caption = document.querySelector('#bird-caption');
    const pages = document.querySelector('#bird-pages');
    const dialog = document.querySelector('#bird-dialog');
    const order = document.querySelector('#bird-order');
    const warning = document.querySelector('#bird-warning');
    const intro = document.querySelector('.bird-intro-text');
    const facts = document.querySelector('#bird-facts');
    const first = zoom.querySelector('picture').cloneNode(true);
    const front = document.querySelector('.bird-front picture');
    const source = zoom.querySelector('source');
    const image = zoom.querySelector('img');
    let active = 'five';
    let second = false;

    function showPhoto(picture, label) {
      const next = picture.querySelector('img');
      source.srcset = picture.querySelector('source').srcset;
      image.srcset = next.srcset;
      image.src = next.src;
      image.alt = next.alt;
      zoom.href = next.src;
      zoom.setAttribute('aria-label', 'Enlarge photo of ' + label);
      caption.textContent = label;
    }
    function choose(key) {
      const pick = picker.find(item => item.dataset.design === key);
      if (!pick) return;
      active = key;
      second = false;
      for (const item of picker) {
        if (item === pick) item.setAttribute('aria-current', 'true');
        else item.removeAttribute('aria-current');
      }
      showPhoto(key === 'five' ? first : pick.querySelector('picture'), pick.dataset.title);
      pages.hidden = key !== 'five';
      pages.querySelector('span').textContent = '1 / 2';
      intro.textContent = pick.dataset.copy;
      facts.textContent = pick.dataset.facts;
      const u = quote();
      u.searchParams.set('bird', key);
      document.getElementById('bird-quote').href = u.href;
    }
    function restoreDesign() {
      const fragment = location.hash.slice(1);
      const key = keys.find(k => fragment === 'design-' + k);
      choose(key || history.state?.birdView || 'five');
      if (key) page.scrollIntoView({behavior:'instant',block:'start'});
    }
    // Keep the no-script targets on the comparison list only until the picker is ready.
    for (const item of document.querySelectorAll('[data-pick]')) {
      item.removeAttribute('id');
      item.href = '#design-' + item.dataset.pick;
    }
    for (const item of [...picker,...document.querySelectorAll('[data-pick]')]) {
      item.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
        e.preventDefault();
        const key = item.dataset.design || item.dataset.pick;
        if (key !== active || location.hash !== '#design-' + key) {
          history.pushState({...history.state,birdView:key}, '', '#design-' + key);
        }
        choose(key);
        if (item.dataset.pick) {
          picker.find(el => el.dataset.design === key).focus({preventScroll:true});
          page.scrollIntoView({block:'start'});
        }
      });
    }
    // Preserve the chosen design across an in-page comparison link and history traversal.
    document.querySelector('.bird-buttons a[href="#compare"]').addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      history.pushState({...history.state,birdView:active}, '', '#compare');
      document.getElementById('compare').focus({preventScroll:true});
      document.getElementById('compare').scrollIntoView();
    });
    window.addEventListener('popstate',restoreDesign);
    window.addEventListener('pageshow',e=>{ if (e.persisted) restoreDesign(); });
    if (location.hash.startsWith('#design-')) restoreDesign();
    else if (history.state?.birdView) choose(history.state.birdView);
    else pages.hidden = false;
    pages.addEventListener('click', e => {
      if (!e.target.closest('button') || active !== 'five') return;
      second = !second;
      showPhoto(second ? front : first, second ? 'Five Birds · Front View' : 'Five Birds on a Branch');
      pages.querySelector('span').textContent = second ? '2 / 2' : '1 / 2';
    });
    if (dialog.showModal) {
      zoom.addEventListener('click',e=>{
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const large = dialog.querySelector('img');
        large.alt = image.alt;
        large.src = image.src;
        dialog.showModal();
      });
      dialog.querySelector('button').addEventListener('click',()=>dialog.close());
      dialog.addEventListener('click',e=>{if (e.target === dialog) dialog.close();});
      dialog.addEventListener('close',()=>zoom.focus({preventScroll:true}));
    }
    function quantities(submit) {
      let total = 0, error = '', bad;
      const u = quote();
      for (const el of order.querySelectorAll('input')) {
        el.removeAttribute('aria-invalid');
        if (el.value === '') continue;
        if (!positive(el.value) || !Number.isSafeInteger(total + Number(el.value))) {
          error = invalid; bad ||= el;
          el.setAttribute('aria-invalid', 'true');
        } else {
          total += Number(el.value);
          u.searchParams.set(el.name,String(Number(el.value)));
        }
      }
      if (submit && !total && !error) error = 'Enter at least one quantity or use the single-design quote button above.';
      warning.textContent = error;
      warning.hidden = !error;
      document.getElementById('bird-total').textContent = !error && total ? 'Total: ' + total : '';
      if (!submit) return;
      if (error) (bad || order.querySelector('input')).focus();
      else location.assign(u.href);
    }
    order.addEventListener('input',()=>quantities(false));
    order.addEventListener('submit',e=>{e.preventDefault();quantities(true);});
    window.addEventListener('pageshow',()=>quantities(false));
  }

  if (fields) {
    const rows = [...fields.querySelectorAll('[data-choice]')].map(box=>({
      box, key:box.value, label:box.parentElement.textContent.trim(),
      input:box.closest('.bird-edit-row').querySelector('[data-units]')
    }));
    const summary=fields.querySelector('[data-bird-summary]');
    const warning=fields.querySelector('[data-bird-alert]');
    const details=fields.querySelector('details');
    const set=(key,value)=>{ fields.querySelector('[name="'+key+'"]').value=value; };
    let rejected=false;
    function save() {
      const state = rows.map(({box,input})=>[box.checked,input.value]);
      try {history.replaceState({...history.state, birdQuote:{state,rejected}},'');} catch {}
    }
    function reset(){
      rejected=false;
      for (const {box,input} of rows) {box.checked=false;input.value='';}
      details.open=false;
    }
    function render() {
      let total=0, unknown=false, error=rejected?badLink:'';
      const labels=[], lines=[];
      for (const {box,input,label} of rows) {
        input.removeAttribute('aria-invalid');
        if (!box.checked) continue;
        labels.push(label);
        if (!input.value) {unknown=true;lines.push(label+' (quantity open)');}
        else if (!positive(input.value)||!Number.isSafeInteger(total+Number(input.value))) {
          error=invalid;input.setAttribute('aria-invalid','true');
        } else {total+=Number(input.value);lines.push(label+' × '+Number(input.value));}
      }
      const sum=total&&!unknown&&!error?String(total):'';
      set('bird_designs',error?'':labels.join(' | '));
      set('bird_quantities',error?'':lines.join(' | '));
      set('bird_total',sum);
      summary.textContent=error?'':lines.length?lines.join(' · ')+(sum?' · Total: '+sum:''):'No designs selected yet.';
      warning.hidden=!error;warning.textContent=error;
      if(error) details.open=true;
      return !error;
    }
    function restore(query, useSaved) {
      reset();
      const saved=history.state?.birdQuote;
      if (saved?.state) {
        rows.forEach(({box,input},i)=>{[box.checked,input.value]=saved.state[i];});
        rejected=!!saved.rejected;
      } else if (!useSaved) {
        const choices=query.getAll('bird');
        const entries=[...query].filter(([k])=>k.startsWith('bird_'));
        const clash=choices.length>1||query.getAll('product').length>1||query.has('variant')||
          (choices.length && (entries.length||!keys.includes(choices[0])));
        let total=0;
        rejected=!!clash;
        for (const [k,v] of entries) {
          const row=rows.find(r=>'bird_'+r.key===k);
          total+=Number(v);
          if(!row||query.getAll(k).length!==1||!positive(v)||!Number.isSafeInteger(total)){rejected=true;break;}
          row.box.checked=true;
          row.input.value=String(Number(v));
        }
        if (rejected) {reset();rejected=true;}
        else if (choices.length) rows.find(r=>r.key===choices[0]).box.checked=true;
      }
      render();
    }
    for(const {input,box} of rows) {
      box.addEventListener('change',()=>{rejected=false;if(!box.checked)input.value='';render();save();});
      input.addEventListener('input',()=>{rejected=false;if(input.value)box.checked=true;render();save();});
    }
    fields.querySelector('[data-clear-birds]').addEventListener('click',()=>{
      reset();render();save();fields.querySelector('summary').focus();
    });
    window.GildBirdInquiry={
      name,restore,
      sync(value){
        const active=value===name;
        if(!active&&!fields.disabled){reset();render();save();}
        fields.hidden=!active;fields.disabled=!active;
        if(active) render();
      },
      validate(){
        if (render()) return true;
        (fields.querySelector('[aria-invalid="true"]')||rows[0].box).focus();
        return false;
      }
    };
  }
})();
