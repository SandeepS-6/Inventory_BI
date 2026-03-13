import React from 'react';
import styles from './Table.module.css';

export type TableColumn<T> = {
  key: keyof T;
  header: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
};

type TableProps<T extends { id?: string | number }> = {
  columns: TableColumn<T>[];
  data: T[];
  emptyMessage?: string;
};

export function Table<T extends { id?: string | number }>({
  columns,
  data,
  emptyMessage = 'No data available',
}: TableProps<T>) {
  if (!data.length) {
    return <div className={styles.emptyState}>{emptyMessage}</div>;
  }

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)} className={styles.headerCell}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={row.id ?? rowIndex} className={styles.row}>
              {columns.map((column) => {
                const value = row[column.key];
                return (
                  <td key={String(column.key)} className={styles.cell}>
                    {column.render ? column.render(value, row) : (value as React.ReactNode)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

