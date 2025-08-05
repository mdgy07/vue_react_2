 import {useState} from 'react'; 
 
function VerificationDècés({formData,onEdit,onConfirm}) {
  const [message,setmessage] = useState(''); 
  const [loading,setloading] = useState('') 
  
    return (
      <>
         <div className="p-4 max-w-md mx-auto shadow-md rounded-lg bg-white">
      <h2 className="text-xl font-bold mb-4">Vérifiez vos informations</h2>
      
      <div className="space-y-2">
        <p><strong>Nom  :</strong> {formData.nom}</p>
        <p><strong>Prénom :</strong> {formData.prenom}</p>
        <p><strong>Date de Décès :</strong> {formData.dateDeces}</p>
        <p><strong>Lien de parenté :</strong> {formData.lienParente}</p>
        <p><strong>Motif de demande :</strong> {formData.typeExtrait}</p>
      </div>

      <div className="flex justify-between mt-6">
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          onClick={onEdit}
        > Modifier
        </button>
        <button
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-blue-600 bg-success"
          onClick={onConfirm}
          disabled={loading}
        >
         Confirmer la demande 
        </button>
      </div>
        {message && <p className="mt-4">{message}</p>}
    </div>
      </>

    )
} 
export default VerificationDècés; 