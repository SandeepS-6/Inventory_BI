import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { DashboardLayout } from '../../layout/DashboardLayout';
import { Card } from '../../design-system/components/Card/Card';
import { Table } from '../../design-system/components/Table/Table';
import type { TableColumn } from '../../design-system/components/Table/Table';

type ProductRow = {
  id: number;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  status: 'In Stock' | 'Low' | 'Out';
};

const sampleProducts: ProductRow[] = [
  {
    id: 1,
    name: 'Steel Beams 12m',
    sku: 'STB-12',
    warehouse: 'Central',
    stock: 128,
    status: 'In Stock',
  },
  {
    id: 2,
    name: 'Concrete Bags 50kg',
    sku: 'CON-50',
    warehouse: 'East Yard',
    stock: 24,
    status: 'Low',
  },
  {
    id: 3,
    name: 'Copper Cables 100m',
    sku: 'COP-100',
    warehouse: 'Central',
    stock: 0,
    status: 'Out',
  },
];

const columns: TableColumn<ProductRow>[] = [
  { key: 'name', header: 'Product' },
  { key: 'sku', header: 'SKU' },
  { key: 'warehouse', header: 'Warehouse' },
  {
    key: 'stock',
    header: 'On Hand',
  },
  {
    key: 'status',
    header: 'Status',
  },
];

const DashboardHome: React.FC = () => (
  <>
    <Card
      title="Inventory Overview"
      subtitle="Snapshot of key products across your warehouses"
    >
      <Table columns={columns} data={sampleProducts} />
    </Card>
  </>
);

const PlaceholderPage: React.FC<{ label: string }> = ({ label }) => (
  <Card title={label} subtitle="Module scaffolded and ready to connect to data">
    <p>This section will soon show detailed information for {label.toLowerCase()}.</p>
  </Card>
);

export const DashboardPage: React.FC = () => {
  return (
    <Routes>
      <Route path="" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="products" element={<PlaceholderPage label="Products" />} />
        <Route path="categories" element={<PlaceholderPage label="Categories" />} />
        <Route path="warehouses" element={<PlaceholderPage label="Warehouses" />} />
        <Route path="stock" element={<PlaceholderPage label="Stock" />} />
        <Route path="suppliers" element={<PlaceholderPage label="Suppliers" />} />
        <Route path="reports" element={<PlaceholderPage label="Reports" />} />
        <Route path="settings" element={<PlaceholderPage label="Settings" />} />
      </Route>
    </Routes>
  );
};

