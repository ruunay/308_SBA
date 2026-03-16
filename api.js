const DOG_API_BASE = 'https://dog.ceo/api';
const POST_ENDPOINT = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchBreeds(){
  const res = await fetch(`${DOG_API_BASE}/breeds/list/all`);
  if(!res.ok) throw new Error('Failed to load breeds');
  const data = await res.json();
  return Object.keys(data.message).sort();
}

export async function fetchBreedImages(breed){
  const res = await fetch(`${DOG_API_BASE}/breed/${encodeURIComponent(breed)}/images`);
  if(!res.ok) throw new Error('Failed to load images');
  const data = await res.json();
  return data.message || [];
}

export async function postFavorite(payload){
  const res = await fetch(POST_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  if(!res.ok) throw new Error('Failed to POST favorite');
  return res.json();
}
