import {useState ,useEffect} from "react"; 
import HomePage from "./Component/HomePage";
import BirthForm from "./Component/BirthForm";
import MarriageForm from "./Component/MarriageForm";
import DeathForm from "./Component/DeathForm";
import PaymentPage from "./Component/PaymentPage";
import WelcomePage from "./Component/WelcomePage";
import AdminPanel from "./Component/AdminPanel";
import VerificationDemandeExtrait from "./Component/VerificationDemandeExtrait";
import api from './api'; // instance axios avec token
import VerificationMariage from "./Component/VerificationMariage";
import PayementMariage from "./Component/PayementMariage";
import ForgotPassword from "./Component/ForgotPassword";
import ResetPassword from "./Component/ResetPassword";
import VerificationDècés from "./Component/VerificationDècés";


function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [currentRequest, setCurrentRequest] = useState(null);
  
   useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
 

    if (token) {
      setCurrentPage('resetPassword');
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      // Option : essayer de récupérer user depuis localStorage
      const userData = JSON.parse(localStorage.getItem('userData'));
      if (userData) {
        setUser(userData);
        setIsAuthenticated(true);
        setCurrentPage('home');
      } else {
        // Sinon faire un appel API pour récupérer user connecté
        api.get('/me')
          .then(res => {
            setUser(res.data);
            setIsAuthenticated(true);
            setCurrentPage('home');
            localStorage.setItem('userData', JSON.stringify(res.data));
          })
          .catch(() => {
            localStorage.removeItem('authToken');
            setIsAuthenticated(false);
            setUser(null);
            setCurrentPage('welcome');
          });
      }
    }
  }, []);
  

  const handleLogin = (userData, token) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('userData', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const handleRegister = (userData, token) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('userData', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setIsAuthenticated(false);
    setUser(null);
    setCurrentPage('welcome');
  };

  const handleRequestSubmit = (requestData) => {
    setCurrentRequest(requestData);
    setCurrentPage('verification');
  };  
  //Mon handleRequestSubmit pour mariage gerer pour lorsque je clique sur le bouton ou me redirige !! 
  const handleRequestSubmitMariage = (requestData)=>{
    setCurrentRequest(requestData); 
    setCurrentPage('verificationMariage')
  } 
   const handleRequestSubmitDeces = (requestData) => {
    setCurrentRequest(requestData);
    setCurrentPage('verificationDeces');
   }  

  const  handleConfirmation = () => {
    setCurrentPage('payment');
  }; 
  // Fonction pour gérer la confirmation de la demande de mariage
   const handleConfirmationMariage = () => {
     setCurrentPage('paymentMariage'); 
   } 
   const handleConfirmationDeces = () => {
     setCurrentPage('death');
   } 
 

  const handlePaymentComplete = () => {
    setCurrentPage('home');
    setCurrentRequest(null);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <WelcomePage onLogin={handleLogin} onRegister={handleRegister} setCurrentPage={setCurrentPage} />;
      case 'home':
        return <HomePage user={user} onNavigate={setCurrentPage} onLogout={handleLogout} />;
      case 'birth':
        return <BirthForm onSubmit={handleRequestSubmit} onBack={() => setCurrentPage('home')} />;
      case 'marriage':
        return <MarriageForm onSubmit={handleRequestSubmitMariage} onBack={() => setCurrentPage('home')} />;
      case 'death':
        return <DeathForm onSubmit={handleRequestSubmitDeces} onBack={() => setCurrentPage('home')} />;
      case 'payment':
        return <PaymentPage request={currentRequest} onComplete={handlePaymentComplete} onBack={() => setCurrentPage('home')} />;
      case 'paymentMariage':
        return <PayementMariage request={currentRequest} onComplete={handlePaymentComplete} onBack={() =>setCurrentPage('home') }/>;
      case 'admin':
        return <AdminPanel onBack={() => setCurrentPage('welcome')} />;
      case 'verification':
        return <VerificationDemandeExtrait
                 formData={currentRequest?.data}
                 onEdit={() => setCurrentPage('birth')} // À adapter si besoin
                 onConfirm={handleConfirmation}
               />; 
        case 'verificationMariage':
         return <VerificationMariage 
             formData={currentRequest?.data}
                 onEdit={() => setCurrentPage('marriage')} // À adapter si besoin
                 onConfirm={handleConfirmationMariage}
            />
       case 'verificationDeces':
         return <VerificationDècés 
           formData={currentRequest?.data}
           onEdit={()=>setCurrentPage('death')}
           onConfirm={handleConfirmationDeces}   
         />    
        case 'forgotPassword':
  return <ForgotPassword onBack={() => setCurrentPage('welcome')} />;
  case 'resetPassword':
  return <ResetPassword onBack={() => setCurrentPage('welcome')} />

      default:
        return <WelcomePage onLogin={handleLogin} onRegister={handleRegister} />;
    }
  };

  return <div className="App">{renderCurrentPage()}</div>;
}

export default App;
