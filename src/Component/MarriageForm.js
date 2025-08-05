import React, { useState } from 'react';

function MarriageForm({ onSubmit, onBack }) {
  const [formData, setFormData] = useState({
    nomEpoux: '',
    prenomEpoux: '',
    nomEpouse: '',
    prenomEpouse: '',
    dateMariage: '',
    lieuMariage: '',
    email: '',
    telephone: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      type: 'mariage',
      data: formData,
      prix: 10
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            🏛️ État Civil
          </a>
          <button className="btn btn-outline-light" onClick={onBack}>
            Retour à l'accueil
          </button>
        </div>
      </nav>

      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-header bg-success text-white">
                <h4 className="mb-0">
                  💒 Demande d'Extrait d'Acte de Mariage
                </h4>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6">
                      <h6 className="text-success mb-3">Informations de l'époux</h6>
                      
                      <div className="mb-3">
                        <label htmlFor="nomEpoux" className="form-label">
                          Nom de l'époux *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="nomEpoux"
                          name="nomEpoux"
                          value={formData.nomEpoux}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      
                      <div className="mb-3">
                        <label htmlFor="prenomEpoux" className="form-label">
                          Prénom de l'époux *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="prenomEpoux"
                          name="prenomEpoux"
                          value={formData.prenomEpoux}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <h6 className="text-success mb-3">Informations de l'épouse</h6>
                      
                      <div className="mb-3">
                        <label htmlFor="nomEpouse" className="form-label">
                          Nom de l'épouse *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="nomEpouse"
                          name="nomEpouse"
                          value={formData.nomEpouse}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      
                      <div className="mb-3">
                        <label htmlFor="prenomEpouse" className="form-label">
                          Prénom de l'épouse *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="prenomEpouse"
                          name="prenomEpouse"
                          value={formData.prenomEpouse}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  
                  <hr />
                  
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="dateMariage" className="form-label">
                          Date du mariage *
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          id="dateMariage"
                          name="dateMariage"
                          value={formData.dateMariage}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="lieuMariage" className="form-label">
                          Lieu du mariage *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="lieuMariage"
                          name="lieuMariage"
                          value={formData.lieuMariage}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                   <h6 className="text-center text-success mb-3">
                        Coordonnées du demandeur
                      </h6>
                  <div className="row">
                      
                    <div className='col-md-6'>
                    <div className="mb-3">
                        <label className="form-label">Email *</label>
                        <input
                          type="email"
                          className="form-control"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                     </div>                    
                    <div className="col-md-6">
                        <div className="mb-3">
                        <label className="form-label">Téléphone</label>
                        <input
                          type="text"
                          className="form-control"
                          name="telephone"
                          value={formData.telephone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-light p-3 rounded mb-3">
                    <strong>Prix : 3000 CFA</strong>
                  </div>
                  
                  <button type="submit" className="btn btn-success btn-lg w-100">
                    Envoyer la demande
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarriageForm;