import  { useState } from 'react';
import axios from 'axios'; 
import api from '../api';

function WelcomePage({ onLogin, onRegister , setCurrentPage }) {
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    password: '',
    password_confirmation: ''
  });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginData.email && loginData.password) {
      api.post('/login', {
        email: loginData.email,
        password: loginData.password,
      })
      .then(response => {
        const { user, token } = response.data;
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(user));
        onLogin(user, token);
        setShowLoginForm(false);
      })
      .catch(() => {
        alert('Erreur lors de la connexion, vérifiez vos identifiants');
      });
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (registerData.password === registerData.password_confirmation) {
      api.post('/register', registerData)
      .then(response => {
        const { user, token } = response.data;
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(user));
        onRegister(user, token);
        setShowRegisterForm(false);
      })
      .catch((error) => {
        alert('Erreur lors de l\'inscription',error.response.data);
        console.log(error) 
      });
    } else {
      alert('Les mots de passe ne correspondent pas');
    }
  };


  return (
    <div className="min-vh-100 bg-light">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            🏛️ État Civil
          </a>
          <div className="navbar-nav ms-auto">
            <button
              className="btn btn-outline-light me-2"
              onClick={() => {
                setShowLoginForm(true);
                setShowRegisterForm(false);
              }}
            >
              Connexion
            </button>
            <button
              className="btn btn-light"
              onClick={() => {
                setShowRegisterForm(true);
                setShowLoginForm(false);
              }}
            >
              Inscription
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <h1 className="display-4 text-primary mb-4">
              Service d'État Civil en Ligne
            </h1>
            <p className="lead text-muted mb-5">
              Demandez vos extraits d'actes d'état civil en quelques clics.
              Service rapide, sécurisé et disponible 24h/24.
            </p>
          </div>
        </div>

        {/* Formulaires */}
        <div className="row justify-content-center">
          <div className="col-md-6">
            {/* Formulaire de Connexion */}
            {showLoginForm && (
              <div className="card shadow">
                <div className="card-header bg-primary text-white">
                  <h4 className="mb-0">Connexion</h4>
                </div>
                <div className="card-body">
                  <form onSubmit={handleLoginSubmit}>
                    <div className="mb-3">
                      <label htmlFor="loginEmail" className="form-label">
                        Email
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="loginEmail"
                        value={loginData.email}
                        onChange={(e) =>
                          setLoginData({ ...loginData, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="loginPassword" className="form-label">
                        Mot de passe
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        id="loginPassword"
                        value={loginData.password}
                        onChange={(e) =>
                          setLoginData({ ...loginData, password: e.target.value })
                        }
                        required
                      /> 
                      <p className="mt-2">
                        <button
                          type="button"
                          className="btn btn-link p-0"
                          onClick={() => setCurrentPage('forgotPassword')}
                        >
                          Mot de passe oublié ?
                        </button>
                      </p>


                    </div> 
                    <button type="submit" className="btn btn-primary w-100">
                      Se connecter
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* Formulaire d'Inscription */}
            {showRegisterForm && (
              <div className="card shadow">
                <div className="card-header bg-success text-white">
                  <h4 className="mb-0">Inscription</h4>
                </div>
                <div className="card-body">
                  <form onSubmit={handleRegisterSubmit}>
                    <div className="mb-3">
                      <label htmlFor="nom" className="form-label">
                        Nom
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="nom"
                        value={registerData.nom}
                        onChange={(e) =>
                          setRegisterData({ ...registerData, nom: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="prenom" className="form-label">
                        Prénom
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="prenom"
                        value={registerData.prenom}
                        onChange={(e) =>
                          setRegisterData({ ...registerData, prenom: e.target.value })
                        }
                        required
                      />
                    </div> 
                     <div className="mb-3">
                      <label className="form-label">Téléphone</label>
                      <input type="text" className="form-control" 
                      value={registerData.telephone}
                        onChange={(e) => setRegisterData({ ...registerData, telephone: e.target.value })
                        } required />
                    </div> 
                     <div className="mb-3">
                      <label className="form-label">Adresse
                      </label>
                      <input type="text"
                       className="form-control"
                        value={registerData.adresse}
                        onChange={(e) => setRegisterData({ ...registerData, adresse: e.target.value })
                        } required />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="registerEmail" className="form-label">
                        Email
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="registerEmail"
                        value={registerData.email}
                        onChange={(e) =>
                          setRegisterData({ ...registerData, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="registerPassword" className="form-label">
                        Mot de passe
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        id="registerPassword"
                        value={registerData.password}
                        onChange={(e) =>
                          setRegisterData({ ...registerData, password: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="mb-3"> 
                      <label htmlFor="password_confirmation" className="form-label">
                        Confirmer le mot de passe
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        id="password_confirmation"
                        value={registerData.password_confirmation}
                        onChange={(e) =>
                          setRegisterData({ ...registerData, password_confirmation: e.target.value })
                        }
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-success w-100">
                      S'inscrire
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomePage;