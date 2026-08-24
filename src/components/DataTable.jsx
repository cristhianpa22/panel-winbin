import { Pencil, X, Save } from 'lucide-react';
import React, { useState, useMemo } from 'react';

export const DataTable = ({
    columns,
    data,
    isLoading = false,
    editingId,
    editFormData,
    onFieldChange,
    onStartEdit,
    onSave,
    onCancel,
    rowsPerPage = 5,
}) => {
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const filteredData = useMemo(() => {
        if (!search.trim()) return data;

        return data.filter((row) =>
            columns.some((col) => {
                const value = row[col.accessor];
                if (value === null) return false;
                return String(value).toLowerCase().includes(search.toLowerCase());
            })
        );
    }, [data, search, columns]);

    const rastrearapagina = (e) => {
        setSearch(e.target.value);
        setCurrentPage(1);
    };

    const totalPaginas = Math.ceil(filteredData.length / rowsPerPage);

    const paginatedData = useMemo(() => {
        const startIndex = (currentPage - 1) * rowsPerPage;
        return filteredData.slice(startIndex, startIndex + rowsPerPage);
    }, [filteredData, currentPage, rowsPerPage]);

    if (isLoading) {
        return <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">Cargando datos...</div>;
    }

    const allColumns = [
        ...columns,
        ...(onStartEdit
            ? [
                {
                    header: 'Acciones',
                    accessor: 'actions',
                    renderCustom: (row) =>
                        editingId === row.documento? (
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => onSave(row.documento)}
                                    className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-emerald-600 transition hover:border-emerald-300 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400"
                                >
                                    <Save size={16} />
                                </button>
                                <button
                                    type="button"
                                    onClick={onCancel}
                                    className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => onStartEdit(row)}
                                className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                            >
                                <Pencil size={16} />
                            </button>
                        ),
                },
            ]
            : []),
    ];

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/50">
            <div className="border-b border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <input
                    type="text"
                    placeholder="Buscar..."
                    value={search}
                    onChange={rastrearapagina}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:border-sky-400 dark:focus:ring-sky-900/60"
                />
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                    <thead className="bg-slate-50/70 dark:bg-slate-950/60">
                        <tr>
                            {allColumns.map((col, index) => (
                                <th key={index} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {paginatedData.map((row, rowIndex) => {
                            const isEditing = editingId === row.documento;

                            return (
                                <tr
                                    key={row.documento || rowIndex}
                                    className={`transition-colors ${
                                        isEditing
                                            ? 'bg-sky-50/80 dark:bg-slate-800/70'
                                            : 'bg-white hover:bg-slate-50/70 dark:bg-slate-900 dark:hover:bg-slate-800/60'
                                    }`}
                                >
                                    {allColumns.map((col, colIndex) => {
                                        if (isEditing && col.editable) {
                                            return (
                                                <td key={colIndex} className="px-4 py-3">
                                                    <input
                                                        type={col.type || 'text'}
                                                        value={editFormData[col.accessor] ?? ''}
                                                        onChange={(e) => onFieldChange(col.accessor, e.target.value)}
                                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:border-sky-400 dark:focus:ring-sky-900/60"
                                                    />
                                                </td>
                                            );
                                        }

                                        return (
                                            <td key={colIndex} className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                                                {col.renderCustom ? col.renderCustom(row) : row[col.accessor]}
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-200/80 bg-slate-50/70 px-4 py-3 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                <span>
                    Página {currentPage} de {totalPaginas || 1} ({filteredData.length} registros)
                </span>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:border-sky-500 hover:text-sky-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-400"
                    >
                        Anterior
                    </button>

                    <button
                        type="button"
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPaginas || 1))}
                        disabled={currentPage === totalPaginas || totalPaginas === 0}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:border-sky-500 hover:text-sky-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-400"
                    >
                        Siguiente
                    </button>
                </div>
            </div>
        </div>
    );
};