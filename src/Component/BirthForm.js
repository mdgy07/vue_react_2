import React, { useState } from "react";

function BirthForm({ onSubmit, onBack }) {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    dateNaissance: "",
    lieuNaissance: "",
    email: "",
    telephone: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const prixFixe = 1000;

    onSubmit({
      type: "naissance",
      data: formData,
      prix: prixFixe,
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const prixFixe = 1000;

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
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
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0">
                  👶 Demande d'Extrait d'Acte de Naissance
                </h4>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6">
                      <h6 className="text-primary mb-3">
                        Informations personnelles
                      </h6>

                      <div className="mb-3">
                        <label className="form-label">Nom *</label>
                        <input
                          type="text"
                          className="form-control"
                          name="nom"
                          value={formData.nom}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Prénom *</label>
                        <input
                          type="text"
                          className="form-control"
                          name="prenom"
                          value={formData.prenom}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Date de naissance *</label>
                        <input
                          type="date"
                          className="form-control"
                          name="dateNaissance"
                          value={formData.dateNaissance}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Lieu de naissance *</label>
                        <input
                          type="text"
                          className="form-control"
                          name="lieuNaissance"
                          value={formData.lieuNaissance}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <h6 className="text-primary mb-3">
                        Coordonnées du demandeur
                      </h6>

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
                    <strong>Prix : {prixFixe} FCFA</strong>
                  </div>

                  <div className="d-flex justify-content-between gap-2">
                    <button type="submit" className="btn btn-primary btn-lg w-50">
                      Envoyer la demande
                    </button>

                    <button
                      type="button"
                      className="btn btn-danger btn-lg w-50"
                      onClick={onBack}
                    >
                      Annuler la demande
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BirthForm;
