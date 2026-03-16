const state = {
  breeds: [],
  currentBreed: null,
  images: [],
  page: 1,
  pageSize: 12,
  _requestToken: 0
};

export function nextRequestToken(){
  state._requestToken += 1;
  return state._requestToken;
}

export function isLatest(token){
  return token === state._requestToken;
}

export function setBreeds(b){ state.breeds = b }
export function setCurrentBreed(b){ state.currentBreed = b; state.page = 1 }
export function setImages(imgs){ state.images = imgs; state.page = 1 }
export function getPageImages(){
  const start = (state.page - 1) * state.pageSize;
  return state.images.slice(start, start + state.pageSize);
}

export function nextPage(){
  if((state.page * state.pageSize) < state.images.length) state.page += 1;
}
export function prevPage(){ if(state.page > 1) state.page -= 1 }

export default state;
