import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

// Ajouter un interceptor pour injecter le token dans chaque requête
api.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}); 

export const confirmerPaiement = (reference, montant) => {
  return api.post('/demandes/confirmer-paiement', {
    reference,
    montant,
  });
};
export const confirmerPaiementMariage = (reference , montant) => {
  return api.post('/demandes-mariage/confirmer-paiement', {
    reference, montant,
  })
}


export default api;
