const stockData = {
  products: [
    { product: 'Wireless Bluetooth Headphones', sku: 'MBH-001', category: 'Electronics', quantity: 45, price: '$89.99', status: 'In Stock' },
    { product: 'Ergonomic Office Chair', sku: 'EOC-002', category: 'Furniture', quantity: 12, price: '$399.99', status: 'Low Stock' },
    { product: 'Smartphone Case', sku: 'SPC-003', category: 'Accessories', quantity: 180, price: '$24.99', status: 'In Stock' },
    { product: 'Laptop Stand', sku: 'LS-004', category: 'Accessories', quantity: 8, price: '$59.99', status: 'Low Stock' },
    { product: 'LED Desk Lamp', sku: 'LDL-005', category: 'Lighting', quantity: 35, price: '$79.99', status: 'Warning' },
  ],
  stats: {
    totalProducts: 5,
    lowStockItems: 2,
    totalInventoryValue: '15,427.2',
  },
  predictions: [
    { month: 'Feb 2024', predictedUnits: '52', actualUnits: '45', trend: '+15.6%' },
    { month: 'Mar 2024', predictedUnits: '65', actualUnits: '58', trend: '+12.1%' },
    { month: 'Apr 2024', predictedUnits: '78', actualUnits: null, trend: null },
    { month: 'May 2024', predictedUnits: '82', actualUnits: null, trend: null },
    { month: 'Jun 2024', predictedUnits: '91', actualUnits: null, trend: null },
  ],
};

export default stockData;
