import React, { useMemo, useState } from 'react';
import { Button } from '../primitives/Button';
import { Checkbox } from '../primitives/Checkbox';
import './DataDisplay.css';

/* ==========================================================================
   Pagination
   ========================================================================== */

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  variant?: 'default' | 'compact' | 'cursor';
  hasMore?: boolean;
  loading?: boolean;
  onLoadMore?: () => void;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  variant = 'default',
  hasMore = true,
  loading = false,
  onLoadMore,
  className = '',
}: PaginationProps) {
  if (variant === 'cursor') {
    if (!hasMore) return null;
    return (
      <nav aria-label="Pagination" className={`ui-pagination ${className}`.trim()}>
        <Button
          variant="ghost"
          size="sm"
          loading={loading}
          onClick={onLoadMore}
        >
          Load more
        </Button>
      </nav>
    );
  }

  if (variant === 'compact') {
    return (
      <nav aria-label="Pagination" className={`ui-pagination ${className}`.trim()}>
        <Button
          variant="ghost"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>
        <span
          aria-live="polite"
          style={{
            fontSize: 'var(--ui-font-size-13)',
            color: 'var(--ui-text-secondary)',
            padding: '0 var(--ui-space-8)',
          }}
        >
          Page {page} of {totalPages}
        </span>
        <Button
          variant="ghost"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </nav>
    );
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className={`ui-pagination ${className}`.trim()}>
      <span className="ui-sr-only" aria-live="polite">
        Page {page} of {totalPages}
      </span>
      <Button
        variant="ghost"
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </Button>
      {pages.map((p) => (
        <Button
          key={p}
          variant="ghost"
          size="sm"
          aria-current={p === page ? 'page' : undefined}
          className={p === page ? 'ui-pagination__page--active' : ''}
          onClick={() => onPageChange(p)}
        >
          {p}
        </Button>
      ))}
      <Button
        variant="ghost"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </Button>
    </nav>
  );
}

/* ==========================================================================
   Table
   ========================================================================== */

export interface TableColumn<T> {
  key: string;
  header: string;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  render: (row: T) => React.ReactNode;
}

export interface TableProps<T extends { id: string }> {
  columns: TableColumn<T>[];
  data: T[];
  selectable?: boolean;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  className?: string;
}

export function Table<T extends { id: string }>({
  columns,
  data,
  selectable = false,
  selectedIds = [],
  onSelectionChange,
  className = '',
}: TableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const sortedData = useMemo(() => {
    if (!sortKey) return data;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortValue) return data;
    const copy = [...data];
    copy.sort((a, b) => {
      const va = col.sortValue!(a);
      const vb = col.sortValue!(b);
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return copy;
  }, [data, columns, sortKey, sortDir]);

  const allSelected = data.length > 0 && selectedIds.length === data.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < data.length;

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div className={`ui-table-container ${className}`.trim()}>
      <table className="ui-table">
        <thead>
          <tr>
            {selectable && (
              <th style={{ width: '48px' }}>
                <Checkbox
                  label=""
                  aria-label="Select all rows"
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={(e) => {
                    onSelectionChange?.(e.target.checked ? data.map((r) => r.id) : []);
                  }}
                />
              </th>
            )}
            {columns.map((col) => {
              const isSorted = sortKey === col.key;
              return (
                <th
                  key={col.key}
                  aria-sort={
                    col.sortable
                      ? isSorted
                        ? sortDir === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : 'none'
                      : undefined
                  }
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      className="ui-table__sort-btn"
                      onClick={() => toggleSort(col.key)}
                    >
                      <span>{col.header}</span>
                      <span aria-hidden="true">
                        {isSorted ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row) => {
            const isSelected = selectedIds.includes(row.id);
            return (
              <tr key={row.id} data-selected={isSelected ? 'true' : undefined}>
                {selectable && (
                  <td>
                    <Checkbox
                      label=""
                      aria-label={`Select row ${row.id}`}
                      checked={isSelected}
                      onChange={(e) => {
                        if (!onSelectionChange) return;
                        onSelectionChange(
                          e.target.checked
                            ? [...selectedIds, row.id]
                            : selectedIds.filter((id) => id !== row.id)
                        );
                      }}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key}>{col.render(row)}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
