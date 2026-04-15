import { badgeClass } from '../utils/helpers';

function DataTable({ columns, rows, statusKey }) {
  return (
    <div className="table-responsive">
      <table className="table align-middle table-hover mb-0">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="text-nowrap small text-uppercase text-secondary">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key} className="text-nowrap">
                  {column.render ? (
                    column.render(row)
                  ) : column.key === statusKey ? (
                    <span className={`badge ${badgeClass(row[column.key])}`}>{row[column.key]}</span>
                  ) : (
                    row[column.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
