// Resolve public/ assets against the deploy base ('/' in dev, '/Portfolio/' on Pages)
export default function asset(p){
  return import.meta.env.BASE_URL.replace(/\/+$/, '') + '/' + String(p).replace(/^\/+/, '');
}
