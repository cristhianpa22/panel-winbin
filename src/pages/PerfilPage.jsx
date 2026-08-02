import React, { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import { usePreferencias } from '../context/PreferenciasContext';

export const PerfilPage = () => {
  const { notify } = usePreferencias();
  const [perfil, setPerfil] = useState(null);
  const [loadingPerfil, setLoadingPerfil] = useState(true);
  const [nombre, setNombre] = useState('');
  const [savingPerfil, setSavingPerfil] = useState(false);
  const [perfilError, setPerfilError] = useState(null);
  
  const [contrasennaActual, setContrasennaActual] = useState('');
  const [nuevaContrasenna, setNuevaContrasenna] = useState('');
  const [confirmarContrasenna, setConfirmarContrasenna] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState(null);

  useEffect(() => {
    cargarPerfil();
  }, []);

  const cargarPerfil = async () => {
    try {
      setLoadingPerfil(true);
      const data = await userService.getMiPerfil();
      setPerfil(data);
      setNombre(data.nombre || '');
    } catch (err) {
      console.error('Error al cargar perfil:', err);
      setPerfilError('No se pudo cargar la información del perfil.');
    } finally {
      setLoadingPerfil(false);
    }
  };

  const handleGuardarPerfil = async (e) => {
    e.preventDefault();
    setPerfilError(null);
    setSavingPerfil(true);

    try {
      await userService.actualizarPerfil(perfil.documento, {
        ...perfil,
        nombre: nombre,
      });
      notify('Perfil actualizado con éxito', 'success');
      await cargarPerfil();
    } catch (err) {
      console.error('Error actualizando perfil:', err);
      const msg = err.response?.data?.error || err.response?.data || 'Error al actualizar el perfil.';
      setPerfilError(typeof msg === 'string' ? msg : 'Error al guardar.');
      notify('Error al guardar el perfil', 'error');
    } finally {
      setSavingPerfil(false);
    }
  };

  const handleCambiarContrasenna = async (e) => {
    e.preventDefault();
    setPasswordError(null);

    if (nuevaContrasenna !== confirmarContrasenna) {
      setPasswordError('Las nuevas contraseñas no coinciden.');
      return;
    }

    if (nuevaContrasenna.length < 6) {
      setPasswordError('La nueva contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setChangingPassword(true);

    try {
      await userService.cambiarPassword({
        passwordActual: contrasennaActual,
        nuevaPassword: nuevaContrasenna,
      });
      notify('Contraseña cambiada correctamente', 'success');
      setContrasennaActual('');
      setNuevaContrasenna('');
      setConfirmarContrasenna('');
    } catch (err) {
      console.error('Error cambiando contraseña:', err);
      const msg = err.response?.data?.error || err.response?.data || 'Error al actualizar la contraseña.';
      setPasswordError(typeof msg === 'string' ? msg : 'Error al cambiar la contraseña.');
      notify('Error al cambiar la contraseña', 'error');
    } finally {
      setChangingPassword(false);
    }
  };

  const obtenerIniciales = (name) => {
    if (!name) return 'A';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  if (loadingPerfil) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6 animate-pulse">
        <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-2xl w-full"></div>
        <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-2xl w-full"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      <div className="bg-gradient-to-r from-emerald-700 to-teal-600 rounded-2xl p-6 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {perfil?.avatarUrl ? (
            <img
              src={perfil.avatarUrl}
              alt={perfil?.nombre}
              className="w-16 h-16 rounded-full object-cover border-2 border-white/80 shadow"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-xl font-bold backdrop-blur-sm">
              {obtenerIniciales(perfil?.nombre)}
            </div>
          )}

          <div>
            <h2 className="text-xl font-bold">{perfil?.nombre}</h2>
            <p className="text-xs text-emerald-100 font-medium">
              Documento: {perfil?.documento} • Rol: {perfil?.rol}
            </p>
            {perfil?.curso && (
              <p className="text-xs text-emerald-200 mt-0.5">
                Curso: {perfil.curso.nombre || perfil.curso.id}
              </p>
            )}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-center">
          <span className="text-[10px] uppercase font-bold text-emerald-100 block">
            Puntos Acumulados
          </span>
          <span className="text-lg font-extrabold text-amber-300">
            ⭐ {perfil?.puntos ?? 0}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">👤 Información Personal</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Actualiza tus datos de contacto.</p>
          </div>

          <Alert message={perfilError} type="error" />

          <form onSubmit={handleGuardarPerfil} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Número de Documento
              </label>
              <input
                type="text"
                value={perfil?.documento || ''}
                disabled
                className="w-full text-xs p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed font-medium"
              />
              <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                El número de documento no se puede cambiar.
              </span>
            </div>

            <Input
              label="Nombre Completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre completo"
              required
            />

            <Button type="submit" loading={savingPerfil}>
              Guardar Cambios
            </Button>
          </form>
        </Card>
        <Card>
          <div className="mb-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">🔑 Cambiar Contraseña</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Mantén tu cuenta segura.</p>
          </div>

          <Alert message={passwordError} type="error" />

          <form onSubmit={handleCambiarContrasenna} className="space-y-4">
            <Input
              label="Contraseña Actual"
              type="password"
              value={contrasennaActual}
              onChange={(e) => setContrasennaActual(e.target.value)}
              placeholder="••••••••"
              required
            />

            <Input
              label="Nueva Contraseña"
              type="password"
              value={nuevaContrasenna}
              onChange={(e) => setNuevaContrasenna(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              required
            />

            <Input
              label="Confirmar Nueva Contraseña"
              type="password"
              value={confirmarContrasenna}
              onChange={(e) => setConfirmarContrasenna(e.target.value)}
              placeholder="Repite la nueva contraseña"
              required
            />

            <Button type="submit" loading={changingPassword}>
              Actualizar Contraseña
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};