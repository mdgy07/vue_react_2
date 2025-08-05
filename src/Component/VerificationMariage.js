 import {useState} from 'react'; 
 import api from '../api'; 

function VerificationMariage({formData,onEdit,onConfirm}) { 
    const [loading , setLoading] = useState(false); 
    const [message,setMessage] = useState(''); 
    async function handleConfirm() {
        setLoading(true); 
        setMessage('')
       try {
        // on va essaye de chercher les personne 
          const searchResponse = await api.post('http://localhost:8000/api/mariage/search', {
            nom_epoux: formData.nomEpoux,
            prenom_epoux: formData.prenomEpoux,
            nom_epouse: formData.nomEpouse,
            prenom_epouse: formData.prenomEpouse,
            date_mariage: formData.dateMariage,
            lieu_mariage: formData.lieuMariage,
});

         const mariageId = searchResponse.data.data.id;
         //si trouvé on creer la demande en faisant une requete vers l'api 
         await api.post('http://localhost:8000/api/demandes-mariage', {
            mariage_id: mariageId, 
            nom_epoux : formData.nomEpoux,
            prenom_epoux: formData.prenomEpoux,
            nom_epouse: formData.nomEpouse,
            prenom_epouse: formData.prenomEpouse,
            date_mariage: formData.dateMariage,
            lieu_mariage:formData.lieuMariage,
            email:formData.email,
            telephone:formData.telephone
         })
         console.log('demande enregistrée')
          setMessage('Votre demande a bien été enregistrée.');
         onConfirm()
     }
       catch (error) {
        if(error.response && error.response.status === 404){
          console.log("cette personne est inconnue dans nos registre");
          setMessage(<div className='alert alert-danger' role='alert'>Cette personne est inconnue dans nos registres.</div>);
        }

        else {
           console.error('une erreur est survenue',error)
       }
       } finally {
        setLoading(false);
       }


    }

  

    return <>

     <div className="p-4 max-w-md mx-auto shadow-md rounded-lg bg-white">
      <h2 className="text-xl font-bold mb-4">Vérifiez vos informations</h2>
      
      <div className="space-y-2">
        <p><strong>Nom epoux :</strong> {formData.nomEpoux}</p>
        <p><strong>Prénom epoux :</strong> {formData.prenomEpoux}</p>
        <p><strong> Nom Epouse :</strong> {formData.nomEpouse}</p>
        <p><strong> Prenom Epouse :</strong> {formData.prenomEpouse}</p>
        <p><strong>Date de mariage :</strong> {formData.dateMariage}</p>
        <p><strong>Lieu de mariage :</strong> {formData.lieuMariage}</p>
        <p><strong> Email demandeur:</strong> {formData.email}</p>
        <p><strong>Telephone :</strong> {formData.telephone}</p>
      </div>

      <div className="flex justify-between mt-6">
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          onClick={onEdit}
        > Modifier
        </button>
        <button
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-blue-600 bg-success"
          onClick={handleConfirm}
          disabled={loading}
        >
          {loading ? 'Envoie ...' : 'Confirmer la demande'}
        </button>
      </div>
        {message && <p className="mt-4">{message}</p>}
    </div>

    </>
} 
export default VerificationMariage; 