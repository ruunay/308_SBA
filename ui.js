import state from './state.js';

const q = sel => document.querySelector(sel);

export function showStatus(msg){ const s = q('#status'); s.textContent = msg }

export function showLoading(){ const s = q('#status'); s.classList.add('loading'); s.innerHTML = '<span class="spinner" aria-hidden="true"></span>Loading...'; }
export function hideLoading(){ const s = q('#status'); s.classList.remove('loading'); s.textContent = ''; }

export function renderBreeds(breeds){
  const sel = q('#breedSelect');
  sel.innerHTML = '';
  const opt = document.createElement('option'); opt.value = ''; opt.textContent = '-- choose breed --'; sel.appendChild(opt);
  breeds.forEach(b => { const o = document.createElement('option'); o.value=b; o.textContent=b; sel.appendChild(o) });
}

export function renderGallery(images){
  const g = q('#gallery'); g.innerHTML = '';
  if(images.length === 0) { g.textContent = 'No images.'; return }
  images.forEach(url => {
    const img = document.createElement('img');
    img.src = url; img.alt = 'dog'; img.loading = 'lazy';
    img.dataset.url = url;
    g.appendChild(img);
  });
}

export function renderPagination(){
  const pageInfo = q('#pageInfo');
  const totalPages = Math.max(1, Math.ceil(state.images.length / state.pageSize));
  pageInfo.textContent = `Page ${state.page} / ${totalPages}`;
}

export function enableControls(enabled){
  q('#breedSelect').disabled = !enabled;
  q('#prevBtn').disabled = !enabled;
  q('#nextBtn').disabled = !enabled;
}

export function setFavoriteEnabled(enabled){ const b = q('#favoriteBtn'); if(b) b.disabled = !enabled }

export function showModal(url){
  const modal = q('#modal'); const img = q('#modalImg'); img.src = url; modal.classList.remove('hidden');
  setFavoriteEnabled(true);
}
export function hideModal(){ q('#modal').classList.add('hidden'); q('#modalImg').src = '' }

export function showFavStatus(msg){ q('#favStatus').textContent = msg }
