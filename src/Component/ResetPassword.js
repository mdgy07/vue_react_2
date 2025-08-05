import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';

function ResetPassword({ onBack }) {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const emailParam = searchParams.get('email');
    const tokenParam = searchParams.get('token');

    if (emailParam && tokenParam) {
      setEmail(emailParam);
      setToken(tokenParam);
    } else {
      setMessage("Lien invalide ou expiré.");
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setErrors({});

    try {
      const response = await axios.post('http://localhost:8000/api/reset-password', {
        email,
        token,
        password,
        password_confirmation: passwordConfirmation,
      });

      setMessage(response.data.message || 'Mot de passe réinitialisé avec succès.');
    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else if (error.response?.data?.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage("Une erreur s'est produite.");
      }
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
  <div className="card shadow p-4" style={{ width: '70%' }}>
    <h2 className="mb-4 text-center">Réinitialisation du mot de passe</h2>
    {message && <div className="alert alert-info">{message}</div>}
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Nouveau mot de passe</label>
        <input
          type="password"
          className="form-control"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {errors.password && (
          <div className="text-danger mt-1">{errors.password[0]}</div>
        )}
      </div>
      <div className="mb-3">
        <label className="form-label">Confirmer le mot de passe</label>
        <input
          type="password"
          className="form-control"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          required
        />
        {errors.password_confirmation && (
          <div className="text-danger mt-1">{errors.password_confirmation[0]}</div>
        )}
      </div>
      <div className="d-flex justify-content-between">
        <button type="submit" className="btn btn-primary">Réinitialiser</button>
        <button type="button" className="btn btn-secondary" onClick={onBack}>Retour</button>
      </div>
    </form>
  </div>
</div>

  );
}

export default ResetPassword;
