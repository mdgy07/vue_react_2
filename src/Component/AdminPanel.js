import React, { useState } from 'react';

function AdminPanel({ onBack }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({
    login: '',
    password: ''
  });
  const [users, setUsers] = useState([
    {
      id: 1,
      nom: 'Dupont',
      prenom: 'Jean',
      email: 'jean.dupont@email.com',
      dateInscription: '2024-01-15',
      statut: 'actif'
    },
    {
      id: 2,
      nom: 'Martin',
      prenom: 'Marie',
      email: 'marie.martin@email.com',
      dateInscription: '2024-01-20',
      statut: 'actif'
    },
    {
      id: 3,
      nom: 'Bernard',
      prenom: 'Pierre',
      email: 'pierre.bernard@email.com',
      dateInscription: '2024-01-25',
      statut: 'suspendu'
    }
  ]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulation d'authentification admin (login: admin, password: admin123)
    if (loginData.login === 'admin' && loginData.password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Identifiants incorrects');
    }
  };

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleUserStatusChange = (userId, newStatus) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, statut: newStatus } : user
    ));
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  const openUserModal = (user) => {
    setSelectedUser(user);
    setShowUserModal(true);
  };

  const closeUserModal = () => {
    setSelectedUser(null);
    setShowUserModal(false);
  };

  // Page de connexion admin
  if (!isAuthenticated) {
    return (
      <div className="min-vh-100 bg-light">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
            <a className="navbar-brand fw-bold" href="#">
              🏛️ État Civil - Administration
            </a>
            <button className="btn btn-outline-light" onClick={onBack}>
              Retour à l'accueil
            </button>
          </div>
        </nav>

        <div className="container mt-5">
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="card shadow">
                <div className="card-header bg-dark text-white">
                  <h4 className="mb-0">
                    🔐 Connexion Administrateur
                  </h4>
                </div>
                <div className="card-body">
                  <form onSubmit={handleLogin}>
                    <div className="mb-3">
                      <label htmlFor="login" className="form-label">
                        Login *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="login"
                        name="login"
                        value={loginData.login}
                        onChange={handleLoginChange}
                        required
                      />
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="password" className="form-label">
                        Mot de passe *
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        required
                      />
                    </div>
                    
                    <button type="submit" className="btn btn-dark w-100">
                      Se connecter
                    </button>
                  </form>
                  
                  <div className="mt-3">
                    <small className="text-muted">
                      <strong>Identifiants de test :</strong><br />
                      Login: admin<br />
                      Mot de passe: admin123
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Interface d'administration
  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            🏛️ État Civil - Administration
          </a>
          <div className="navbar-nav ms-auto">
            <span className="navbar-text me-3">
              Administrateur connecté
            </span>
            <button 
              className="btn btn-outline-light me-2" 
              onClick={() => setIsAuthenticated(false)}
            >
              Déconnexion
            </button>
            <button className="btn btn-outline-light" onClick={onBack}>
              Retour à l'accueil
            </button>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <div className="row">
          <div className="col-12">
            <h1 className="display-6 text-dark mb-4">
              👥 Gestion des Utilisateurs
            </h1>
          </div>
        </div>

        {/* Statistiques */}
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body">
                <h5 className="card-title">Total Utilisateurs</h5>
                <h2 className="mb-0">{users.length}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body">
                <h5 className="card-title">Utilisateurs Actifs</h5>
                <h2 className="mb-0">{users.filter(u => u.statut === 'actif').length}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-warning text-white">
              <div className="card-body">
                <h5 className="card-title">Utilisateurs Suspendus</h5>
                <h2 className="mb-0">{users.filter(u => u.statut === 'suspendu').length}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-info text-white">
              <div className="card-body">
                <h5 className="card-title">Nouveaux ce mois</h5>
                <h2 className="mb-0">3</h2>
              </div>
            </div>
          </div>
        </div>

        {/* Tableau des utilisateurs */}
        <div className="row">
          <div className="col-12">
            <div className="card shadow">
              <div className="card-header bg-dark text-white">
                <h5 className="mb-0">Liste des Utilisateurs</h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-striped table-hover">
                    <thead className="table-dark">
                      <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Prénom</th>
                        <th>Email</th>
                        <th>Date d'inscription</th>
                        <th>Statut</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td>{user.id}</td>
                          <td>{user.nom}</td>
                          <td>{user.prenom}</td>
                          <td>{user.email}</td>
                          <td>{new Date(user.dateInscription).toLocaleDateString('fr-FR')}</td>
                          <td>
                            <span className={`badge ${user.statut === 'actif' ? 'bg-success' : 'bg-warning'}`}>
                              {user.statut}
                            </span>
                          </td>
                          <td>
                            <div className="btn-group" role="group">
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => openUserModal(user)}
                              >
                                Voir
                              </button>
                              <button
                                className={`btn btn-sm ${user.statut === 'actif' ? 'btn-outline-warning' : 'btn-outline-success'}`}
                                onClick={() => handleUserStatusChange(user.id, user.statut === 'actif' ? 'suspendu' : 'actif')}
                              >
                                {user.statut === 'actif' ? 'Suspendre' : 'Activer'}
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDeleteUser(user.id)}
                              >
                                Supprimer
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de détails utilisateur */}
      {showUserModal && selectedUser && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Détails de l'utilisateur</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={closeUserModal}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <strong>ID:</strong> {selectedUser.id}
                  </div>
                  <div className="col-md-6">
                    <strong>Statut:</strong> 
                    <span className={`badge ms-2 ${selectedUser.statut === 'actif' ? 'bg-success' : 'bg-warning'}`}>
                      {selectedUser.statut}
                    </span>
                  </div>
                </div>
                <hr />
                <div className="row">
                  <div className="col-md-6">
                    <strong>Nom:</strong> {selectedUser.nom}
                  </div>
                  <div className="col-md-6">
                    <strong>Prénom:</strong> {selectedUser.prenom}
                  </div>
                </div>
                <hr />
                <div className="row">
                  <div className="col-12">
                    <strong>Email:</strong> {selectedUser.email}
                  </div>
                </div>
                <hr />
                <div className="row">
                  <div className="col-12">
                    <strong>Date d'inscription:</strong> {new Date(selectedUser.dateInscription).toLocaleDateString('fr-FR')}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeUserModal}
                >
                  Fermer
                </button>
                <button
                  type="button"
                  className={`btn ${selectedUser.statut === 'actif' ? 'btn-warning' : 'btn-success'}`}
                  onClick={() => {
                    handleUserStatusChange(selectedUser.id, selectedUser.statut === 'actif' ? 'suspendu' : 'actif');
                    closeUserModal();
                  }}
                >
                  {selectedUser.statut === 'actif' ? 'Suspendre' : 'Activer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;