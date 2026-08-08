// src/hooks/useDataTable.js
import { useState, useEffect, useCallback } from 'react';
import apiClient from '../services/apiClient';

export const useDataTable = (endpoint) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  // 1. Cargar datos
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(endpoint);
      setData(response.data);
    } catch (error) {
      console.error(`Error cargando ${endpoint}:`, error);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 2. Iniciar edición
  const startEditing = (row) => {
    setEditingId(row.id);
    setEditFormData({ ...row });
  };

  // 3. Cancelar edición
  const cancelEditing = () => {
    setEditingId(null);
    setEditFormData({});
  };

  // 4. Actualizar valor de un campo
  const handleFieldChange = (field, value) => {
    setEditFormData((prev) => ({ ...prev, [field]: value }));
  };

  // 5. Guardar cambios en la API (PUT / PATCH)
  const saveRow = async (documento) => {
    try {
      const response = await apiClient.put(`${endpoint}/${documento}`, editFormData);
      // Actualizar estado local sin recargar
      setData((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...response.data } : item))
      );
      setEditingId(null);
    } catch (error) {
      console.error('Error al guardar:', error);
      alert('Ocurrió un error al guardar los cambios.');
    }
  };

  return {
    data,
    loading,
    editingId,
    editFormData,
    startEditing,
    cancelEditing,
    handleFieldChange,
    saveRow,
    refetch: fetchData,
  };
};