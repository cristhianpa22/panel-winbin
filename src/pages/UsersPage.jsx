// src/pages/UsersPage.jsx
import { DataTable } from '../components/DataTable';
import { useDataTable } from '../hooks/useDataTable';

export const UsersPage = () => {
  // Solo pasas el endpoint correspondiente
  const tableProps = useDataTable('/usuarios');

  // Definición sencilla de columnas
  const columns = [
    { header: 'Documento', accessor: 'documento', editable: false },
    { header: 'Nombre', accessor: 'nombre', editable: true },
    { header: 'Rol', accessor: 'rol', editable: true },
    { header: 'id_curso', accessor: 'id_curso', editable: true},
    { header: 'Contraseña', accessor: 'contrasenna', editable: false},
    { header: 'puntos', accessor: 'puntos', editable: false},
    { header: 'activo', accessor: 'activo', editable: true}
  ];

  return (
    <div>
      <h2>Gestión de Usuarios</h2>
      <DataTable
        columns={columns}
        data={tableProps.data}
        isLoading={tableProps.loading}
        editingId={tableProps.editingId}
        editFormData={tableProps.editFormData}
        onFieldChange={tableProps.handleFieldChange}
        onStartEdit={tableProps.startEditing}
        onSave={tableProps.saveRow}
        onCancel={tableProps.cancelEditing}
      />
    </div>
  );
};