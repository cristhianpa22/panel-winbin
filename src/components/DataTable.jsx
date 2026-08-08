import { faFloppyDisk, faPencil } from '@fortawesome/free-solid-svg-icons';
import React, { useState, useMemo} from 'react';

export const DataTable = ({
    columns,
    data,
    isLoading = false,
    editingId,
    editFormData,
    onFiledChange,
    onStartEdit,
    onSave,
    onCancel,
    rowsPerPage = 5,
}) => {
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const filteredData = useMemo(() => {
        if (!search.trim()) return data;

        return data.filter((row) => {
             columns.some((col) => {
                const value = row[col.accessor];
                if(value === null )return false;
                return String(value).toLowerCase().includes(search.toLowerCase());
            });
        });
    }, [data, search,columns]);


    const rastrearapagina = (e)=>{
        setSearch(e.target.value);
        setCurrentPage(1);
    };

    const totalPaginas = Math.ceil(filteredData.length / rowsPerPage);

    const PaginatedData = useMemo(()=>{
        const startIndex = (currentPage - 1) * rowsPerPage;
        return filteredData.slice(startIndex, startIndex + rowsPerPage);

    },[filteredData, currentPage ,rowsPerPage])

    if (isLoading){
        return <div className="loading">Cargando datos ...</div>
    }


    const allColumns = [
        ...columns,
        ...(onStartEdit
          ? [
              {
                header: 'Acciones',
                accessor: 'actions',
                renderCustom: (row) =>
                  editingId === row.id ? (
                    <div className="action-buttons">
                      <button onClick={() => onSave(row.id)}><FontAwesomeIcon icon='faFloppyDisk' className="w-5 h-5 flex-shrink-0" /></button>
                      <button onClick={onCancel}><FontAwesomeIcon icon='x' className="w-5 h-5 flex-shrink-0" /></button>
                    </div>
                  ) : (
                    <button onClick={() => onStartEdit(row)}><FontAwesomeIcon icon='faPencil' className="w-5 h-5 flex-shrink-0" /></button>
                  ),
              },
            ]
          : []),
      ];

  return (
    <div className="table-wrapper">
        <div className="table-header-controls">
            <input 
                type="text"
                placeholder='Buscar...'
                value={search}
                onChange={rastrearapagina}
                className='search-input' />
        </div>



        <div className="table-container">
      <table>
        <thead>
          <tr>
            {allColumns.map((col, index) => (
              <th key={index}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => {
            const isEditing = editingId === row.id;

            return (
              <tr key={row.id || rowIndex}>
                {allColumns.map((col, colIndex) => {
                  // Si estamos editando y la columna es editable
                  if (isEditing && col.editable) {
                    return (
                      <td key={colIndex}>
                        <input
                          type={col.type || 'text'}
                          value={editFormData[col.accessor] ?? ''}
                          onChange={(e) =>
                            onFieldChange(col.accessor, e.target.value)
                          }
                        />
                      </td>
                    );
                  }

                  // Si tiene un render personalizado o es vista normal
                  return (
                    <td key={colIndex}>
                      {col.renderCustom
                        ? col.renderCustom(row)
                        : row[col.accessor]}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>



        <div className="table-pagination">
            <span>
                Pagina {currentPage} de {totalPaginas || 1}({filteredData.length} registros)
            </span>
            <div className="pagination-buttons">
                <button onClick={()=> setCurrentPage((prev)=>Math.max(prev - 1, totalPaginas))}
                    disabled={currentPage === 1}>
                            Anterior
                </button>
                
                <button onClick={()=> setCurrentPage((prev)=>Math.max(prev + 1, totalPaginas))}
                    disabled={currentPage === totalPaginas || totalPaginas === 0}>
                    Siguiente
                </button>
            </div>
        </div>
    </div>
  );
};