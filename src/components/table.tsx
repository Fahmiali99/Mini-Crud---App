import React from 'react';
import { Table } from 'antd';
import type { TableProps, ColumnsType } from 'antd/es/table';

interface DataItem {
  key: string | number;
  [key: string]: any;
}

interface ReusableTableProps<T extends DataItem> {
  columns: ColumnsType<T>;
  dataSource: T[];
  loading?: boolean;
  pagination?: TableProps<T>['pagination'];
  scroll?: TableProps<T>['scroll'];
  size?: TableProps<T>['size'];
  bordered?: boolean;
  showHeader?: boolean;
  tableLayout?: 'auto' | 'fixed';
  onChange?: TableProps<T>['onChange'];
  onRow?: TableProps<T>['onRow'];
  rowSelection?: TableProps<T>['rowSelection'];
  expandable?: TableProps<T>['expandable'];
  title?: TableProps<T>['title'];
  footer?: TableProps<T>['footer'];
  className?: string;
  style?: React.CSSProperties;
}

function TableComponent<T extends DataItem>({
  columns,
  dataSource,
  loading = false,
  pagination = { 
    showSizeChanger: true, 
    showQuickJumper: true,
    showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
    pageSizeOptions: ['10', '20', '50', '100']
  },
  scroll,
  size = 'middle',
  bordered = false,
  showHeader = true,
  tableLayout = 'auto',
  onChange,
  onRow,
  rowSelection,
  expandable,
  title,
  footer,
  className,
  style,
}: ReusableTableProps<T>) {
  return (
    <Table<T>
      columns={columns}
      dataSource={dataSource}
      loading={loading}
      pagination={pagination}
      scroll={scroll}
      size={size}
      bordered={bordered}
      showHeader={showHeader}
      tableLayout={tableLayout}
      onChange={onChange}
      onRow={onRow}
      rowSelection={rowSelection}
      expandable={expandable}
      title={title}
      footer={footer}
      className={className}
      style={style}
    />
  );
}

export default TableComponent;