 import {useState} from 'react'; 
 import {confirmerPaiementMariage} from '../api';
 
 function PayementMariage({ request, onComplete, onBack }) {
     const [paymentData, setPaymentData] = useState({
        referencePaiement: '',
        montant: ''
      });
      const [isProcessing, setIsProcessing] = useState(false);
      
        const handleChange = (e) => {
          setPaymentData({
            ...paymentData,
            [e.target.name]: e.target.value
          });
        };
       const handleSubmit = async (e) => {
         e.preventDefault();
         setIsProcessing(true);
       
         try {
             await confirmerPaiementMariage(paymentData.referencePaiement, parseFloat(paymentData.montant));
                alert('✅ Paiement validé. Vous recevrez votre extrait par email.');
                onComplete(); // Retourne à home
          
         } catch (error) {
           console.error(error);
           alert(error.response?.data?.message || 'Erreur lors du paiement.');
         } finally {
           setIsProcessing(false);
         }
         
       };
       

    return (
        <>
         <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-warning">
        <div className="container">
          <a className="navbar-brand fw-bold text-dark" href="#">
            🏛️ État Civil - Paiement
          </a>
          <button className="btn btn-outline-dark" onClick={onBack}>
            Retour
          </button>
        </div>
      </nav>

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card shadow">
              <div className="card-header bg-warning text-dark">
                <h4 className="mb-0">💳 Paiement de votre extrait</h4>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Référence de paiement *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="referencePaiement"
                      placeholder="EXN-2025-000123"
                      value={paymentData.referencePaiement}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Montant *</label>
                    <input
                      type="number"
                      className="form-control"
                      name="montant"
                      placeholder="Exemple: 1000"
                      value={paymentData.montant}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-warning w-100"
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Traitement en cours...' : 'Confirmer le Paiement'}
                  </button>
                </form>
              </div>
            </div>

            <div className="text-center text-muted small mt-3">
              <i className="bi bi-shield-lock"></i> Paiement sécurisé via référence et montant.
            </div>
          </div>
        </div>
      </div>
    </div>
        
        </>


    )
 }  
 export default PayementMariage;