// src/components/LoginForm.jsx
import React, { useState } from 'react';
import { authService } from '../services/authService';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Alert } from './ui/Alert';

export const LoginForm = ({ onLoginSuccess }) => {
  const [documento, setDocumento] = useState('');
  const [contrasenna, setContrasenna] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await authService.login(documento, contrasenna);
      if (onLoginSuccess) onLoginSuccess();
    } catch (err) {
      if (err.message && err.message.includes('permisos')) {
        setError(err.message);
      } else if (err.response && err.response.data) {
        setError(typeof err.response.data === 'string' ? err.response.data : 'Error al iniciar sesión.');
      } else {
        setError('No se pudo conectar con el servidor backend.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-100 px-4">
      <Card>
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl text-2xl mb-2">
            🌱
          </div>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">
            Panel WinBin
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Ingresa con tu documento de identidad
          </p>
        </div>
        <Alert message={error} type="error" />

        <form onSubmit={handleSubmit}>
          <Input
            label="Número de Documento"
            value={documento}
            onChange={(e) => setDocumento(e.target.value)}
            placeholder="Ej: 1012345678"
            required
          />

          <Input
            label="Contraseña"
            type="password"
            value={contrasenna}
            onChange={(e) => setContrasenna(e.target.value)}
            placeholder="••••••••"
            required
          />

          <Button type="submit" loading={loading}>
            Ingresar al Panel
          </Button>
        </form>
      </Card>
    </div>
  );
};