import * as api from './api.js';
import state, { nextRequestToken, isLatest, setBreeds, setCurrentBreed, setImages, nextPage, prevPage } from './state.js';
import * as ui from './ui.js';

const qs = s => document.querySelector(s);

async function init(){
  ui.showLoading();
  ui.enableControls(false);
  try{
    const breeds = await api.fetchBreeds();
    setBreeds(breeds);
    ui.renderBreeds(breeds);
    ui.showStatus('Choose a breed');
  }catch(err){
    ui.showStatus('Failed to load breeds');
    console.error(err);
  } finally { ui.enableControls(true) }

  bindEvents();
}

function bindEvents(){
  const breedSelect = qs('#breedSelect');
  breedSelect.addEventListener('change', onBreedChange);
  qs('#nextBtn').addEventListener('click', async ()=>{ nextPage(); refreshGallery(); });
  qs('#prevBtn').addEventListener('click', async ()=>{ prevPage(); refreshGallery(); });
  qs('#gallery').addEventListener('click', (e)=>{
    const img = e.target.closest('img'); if(!img) return; ui.showModal(img.dataset.url);
  });
  qs('#closeModal').addEventListener('click', ()=> ui.hideModal());
  // close modal when clicking outside content
  qs('#modal').addEventListener('click', (e)=>{ if(e.target && e.target.id === 'modal') ui.hideModal(); });
  // Esc to close
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') ui.hideModal(); });
  qs('#favoriteBtn').addEventListener('click', onFavorite);
}

async function onBreedChange(e){
  const breed = e.target.value; if(!breed) return;
  setCurrentBreed(breed);
  const token = nextRequestToken();
  ui.showLoading();
  ui.enableControls(false);
  try{
    const images = await api.fetchBreedImages(breed);
    if(!isLatest(token)) return; // discard stale response
    setImages(images);
    refreshGallery();
    ui.showStatus(`Loaded ${images.length} images`);
  }catch(err){
    if(isLatest(token)) ui.showStatus('Failed to load images');
    console.error(err);
  }finally{ if(isLatest(token)) { ui.enableControls(true); ui.hideLoading(); } }
}

function refreshGallery(){
  const pageImages = state.images.length ? state.images.slice((state.page-1)*state.pageSize, state.page*state.pageSize) : [];
  ui.renderGallery(pageImages);
  ui.renderPagination();
}

async function onFavorite(){
  const img = qs('#modalImg'); if(!img || !img.src) return;
  ui.showFavStatus('Saving...'); ui.setFavoriteEnabled(false);
  try{
    const payload = { breed: state.currentBreed, image: img.src, timestamp: Date.now() };
    const res = await api.postFavorite(payload);
    // persist locally as well
    try{
      const existing = JSON.parse(localStorage.getItem('favorites') || '[]');
      existing.push(payload);
      localStorage.setItem('favorites', JSON.stringify(existing));
    }catch(e){ console.warn('localStorage save failed', e) }
    ui.showFavStatus('Saved (response id: ' + (res.id || 'n/a') + ')');
  }catch(err){
    ui.showFavStatus('Failed to save favorite');
    console.error(err);
  }finally{ ui.setFavoriteEnabled(true) }
}

init();
