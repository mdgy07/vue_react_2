import React from 'react';

function HomePage({ user, onNavigate, onLogout }) {
  const extractTypes = [
    {
      id: 'birth',
      title: 'Extrait de Naissance',
      description: 'Demandez votre extrait d\'acte de naissance',
      icon: '👶',
      color: 'primary'
    },
    {
      id: 'marriage',
      title: 'Extrait de Mariage',
      description: 'Demandez votre extrait d\'acte de mariage',
      icon: '💒',
      color: 'success'
    },
    {
      id: 'death',
      title: 'Extrait de Décès',
      description: 'Demandez votre extrait d\'acte de décès',
      icon: '🕊️',
      color: 'secondary'
    }
  ];

  return (
    <div className="min-vh-100 bg-light">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            🏛️ État Civil
          </a>
          <div className="navbar-nav ms-auto">
            <span className="navbar-text me-3">
              Bienvenue, {user?.email || user?.nom}
            </span>
            <button className="btn btn-outline-light" onClick={onLogout}>
              Déconnexion
            </button>
          </div>
        </div>
      </nav>

      {/* Page d'accueil */}
      <div className="container mt-5">
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h1 className="display-5 text-primary">
              Tableau de Bord
            </h1>
            <p className="lead text-muted">
              Sélectionnez le type d'extrait que vous souhaitez demander
            </p>
          </div>
        </div>

        <div className="row justify-content-center">
          {extractTypes.map((extract) => (
            <div key={extract.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <div className="display-1 mb-3">{extract.icon}</div>
                  <h5 className="card-title">{extract.title}</h5>
                  <p className="card-text text-muted">
                    {extract.description}
                  </p>
                  <button
                    className={`btn btn-${extract.color} w-100`}
                    onClick={() => onNavigate(extract.id)}
                  >
                    Faire une demande
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Informations supplémentaires */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="card bg-info text-white">
              <div className="card-body">
                <h5 className="card-title">
                  <i className="bi bi-info-circle me-2"></i>
                  Informations importantes
                </h5>
                <ul className="mb-0">
                  <li>Les extraits sont généralement disponibles de facon instannée apres que la validation passe </li>
                  <li>Vous recevrez une notification par email</li>
                  <li>Le paiement est sécurisé et traité immédiatement</li>
                  <li>A noter que les extraits de naissance expire au dela de 3 mois </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;