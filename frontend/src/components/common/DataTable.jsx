import { Search, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';
import { useState } from 'react';

const DataTable = ({ 
  columns, 
  data, 
  onEdit, 
  onDelete, 
  onSearch, 
  isLoading,
  pagination = true
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredData = data.filter(item => 
    Object.values(item).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="flex flex-col gap-4">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
          <input
            type="text"
            placeholder="Search..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table / Mobile Cards */}
      <div className="card !p-0 overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background border-b border-border">
                {columns.map((col, idx) => (
                  <th key={idx} className="px-6 py-4 text-sm font-semibold text-secondary uppercase tracking-wider">
                    {col.header}
                  </th>
                ))}
                <th className="px-6 py-4 text-sm font-semibold text-secondary uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={columns.length + 1} className="px-6 py-10 text-center text-secondary">
                    Loading data...
                  </td>
                </tr>
              ) : paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1} className="px-6 py-10 text-center text-secondary">
                    No data found
                  </td>
                </tr>
              ) : (
                paginatedData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-background/50 transition-colors">
                    {columns.map((col, colIdx) => (
                      <td key={colIdx} className="px-6 py-4 text-sm text-heading">
                        {col.render ? col.render(row) : row[col.accessor]}
                      </td>
                    ))}
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => onEdit(row)}
                          className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDelete(row)}
                          className="p-2 text-danger hover:bg-danger/10 rounded-lg transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-border">
          {isLoading ? (
            <div className="p-6 text-center text-secondary">Loading...</div>
          ) : paginatedData.length === 0 ? (
            <div className="p-6 text-center text-secondary">No data found</div>
          ) : (
            paginatedData.map((row, idx) => (
              <div key={idx} className="p-4 flex flex-col gap-3">
                {columns.map((col, colIdx) => (
                  <div key={colIdx} className="flex justify-between items-start">
                    <span className="text-xs font-bold text-secondary uppercase">{col.header}</span>
                    <span className="text-sm text-heading text-right max-w-[60%]">
                      {col.render ? col.render(row) : row[col.accessor]}
                    </span>
                  </div>
                ))}
                <div className="flex justify-end gap-2 pt-2 border-t border-border mt-1">
                  <button
                    onClick={() => onEdit(row)}
                    className="flex-1 py-2 text-primary bg-primary/5 rounded-lg font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(row)}
                    className="flex-1 py-2 text-danger bg-danger/5 rounded-lg font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Pagination */}
      {pagination && totalPages > 1 && (
        <div className="flex items-center justify-between px-2">
          <span className="text-sm text-secondary">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length} entries
          </span>
          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-2 rounded-lg border border-border disabled:opacity-50 hover:bg-background"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-2 rounded-lg border border-border disabled:opacity-50 hover:bg-background"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
