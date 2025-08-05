
import React, { useState } from 'react';
import api from '../api';
function VerificationDemandeExtrait({ formData, onEdit , onConfirm}) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  async function handleConfirm() {
    setLoading(true);
    setMessage('');

    try {
      // 1️ On cherche la personne
      const searchResponse = await 
      api.post('http://localhost:8000/api/personnes/search', {
      nom: formData.nom,
      prenom: formData.prenom,
      date_naissance: formData.dateNaissance,
    });

      const personneId = searchResponse.data.data.id;

      // 2 Si trouvée, on crée la demande
      await api.post('http://localhost:8000/api/demandes', {
        personne_id: personneId,
        demandeur_nom: formData.nom,
        demandeur_prenom: formData.prenom,
        demandeur_email: formData.email,
        demandeur_telephone: formData.telephone,
     
      });

      setMessage('Votre demande a bien été enregistrée.');
      console.log('demande enregistrée')
       onConfirm()
    } catch (error) {
      if (error.response && error.response.status === 404) {
          console.log("cette personne est inconnu dans nos registre"); 
          setMessage(<div className='alert alert-danger' role='alert'>Cette personne est inconnue dans nos registres.</div>);
      } else {
         console.error(error);
         console.log('une erreur est survenu',error)
         setMessage('Une erreur est survenue.'); 
      
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 max-w-md mx-auto shadow-md rounded-lg bg-white">
      <h2 className="text-xl font-bold mb-4">Vérifiez vos informations</h2>

      <div className="space-y-2">
        <p><strong>Nom :</strong> {formData.nom}</p>
        <p><strong>Prénom :</strong> {formData.prenom}</p>
        <p><strong>Date de naissance :</strong> {formData.dateNaissance}</p>
        <p><strong>Lieu de naissance :</strong> {formData.lieuNaissance}</p>
        <p><strong>Email :</strong> {formData.email}</p>
        <p><strong>Téléphone :</strong> {formData.telephone}</p>
      </div>

      <div className="flex justify-between mt-6">
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          onClick={onEdit}
        >
          Modifier
        </button>
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 bg-primary"
          onClick={handleConfirm}
          disabled={loading}
        >
          {loading ? 'Envoi...' : 'Confirmer la demande'}
        </button>
      </div>

      {message && <p className="mt-4">{message}</p>}
    </div>
  );
}

export default VerificationDemandeExtrait;
