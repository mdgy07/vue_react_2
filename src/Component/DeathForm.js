import React, { useState } from 'react';

function DeathForm({ onSubmit, onBack }) {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    dateDeces: '',
    lieuDeces: '',
    lienParente: '',
    dateDeces:'',
    motifDemande: 'personnel',
    typeExtrait: 'copie'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      type: 'deces',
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
      <nav className="navbar navbar-expand-lg navbar-dark bg-secondary">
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
              <div className="card-header bg-secondary text-white">
                <h4 className="mb-0">
                  🕊️ Demande d'Extrait d'Acte de Décès
                </h4>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6">
                      <h6 className="text-secondary mb-3">Informations du défunt</h6>
                      
                      <div className="mb-3">
                        <label htmlFor="nom" className="form-label">
                          Nom *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="nom"
                          name="nom"
                          value={formData.nom}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      
                      <div className="mb-3">
                        <label htmlFor="prenom" className="form-label">
                          Prénom *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="prenom"
                          name="prenom"
                          value={formData.prenom}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      
                      <div className="mb-3">
                        <label htmlFor="dateDeces" className="form-label">
                          Date de décès *
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          id="dateDeces"
                          name="dateDeces"
                          value={formData.dateDeces}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <h6 className="text-secondary mb-3">Informations de la demande</h6>
                      
                      <div className="mb-3">
                        <label htmlFor="lieuDeces" className="form-label">
                          Lieu de décès *
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="lieuDeces"
                          name="lieuDeces"
                          value={formData.lieuDeces}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      
                      <div className="mb-3">
                        <label htmlFor="lienParente" className="form-label">
                          Lien de parenté *
                        </label>
                        <select
                          className="form-select"
                          id="lienParente"
                          name="lienParente"
                          value={formData.lienParente}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Sélectionnez...</option>
                          <option value="conjoint">Conjoint(e)</option>
                          <option value="enfant">Enfant</option>
                          <option value="parent">Parent</option>
                          <option value="frere_soeur">Frère/Sœur</option>
                          <option value="descendant">Descendant</option>
                          <option value="autre">Autre (justificatif requis)</option>
                        </select>
                      </div>
                      
                      <div className="mb-3">
                        <label htmlFor="motifDemande" className="form-label">
                            Motif de la demande
                        </label>
                        <select
                          className="form-select"
                          id="motifDemande"
                          name="motifDemande"
                          value={formData.motifDemande}
                          onChange={handleChange}
                        >
                          <option value="personnel">Usage personnel</option>
                          <option value="administratif">Démarche administrative</option>
                          <option value="succession">Succession</option>
                          <option value="juridique">Procédure juridique</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="typeExtrait" className="form-label">
                          Type d'extrait
                        </label>
                        <select
                          className="form-select"
                          id="typeExtrait"
                          name="typeExtrait"
                          value={formData.typeExtrait}
                          onChange={handleChange}
                        >
                          <option value="copie">Copie intégrale</option>
                          <option value="extrait">Extrait d'acte</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <div className="alert alert-warning">
                    <strong>Note importante :</strong> La demande d'extrait d'acte de décès nécessite 
                    de justifier votre lien de parenté avec le défunt. Vous devrez fournir les 
                    documents justificatifs lors du paiement.
                  </div>
                  
                  <div className="bg-light p-3 rounded mb-3">
                    <strong>Prix : 3000 FCFA</strong>
                  </div>
                  
                  <button type="submit" className="btn btn-secondary btn-lg w-100">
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

export default DeathForm;