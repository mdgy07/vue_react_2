import { useState } from 'react';
import api from '../api';

function ForgotPassword({ onBack }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('http://localhost:8000/api/forgot-password', { email });
      setMessage(res.data.message);
    } catch (error) {
      setMessage("Erreur : " + (error.response?.data?.message || "Essayez à nouveau"));
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow col-md-6 offset-md-3">
        <div className="card-header bg-primary text-white">
          <h4>Réinitialiser le mot de passe</h4>
        </div>
        <div className="card-body">
          {message && <div className="alert alert-info">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Envoyer le lien de réinitialisation
            </button>
            <button type="button" className="btn btn-link mt-2" onClick={onBack}>
              Retour
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
