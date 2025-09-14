import React from "react";
import stockData from "../data/stockData";

const ProductTable = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
      <h2 className="text-lg font-semibold text-gray-800">Product Inventory</h2>
      <div className="relative mt-4 md:mt-0 w-full md:w-auto">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm whitespace-nowrap">
        <thead className="border-b-2 border-gray-200">
          <tr className="text-gray-500 font-semibold">
            <th className="py-3 px-2">Product</th>
            <th className="py-3 px-2">SKU</th>
            <th className="py-3 px-2">Category</th>
            <th className="py-3 px-2">Quantity</th>
            <th className="py-3 px-2">Price</th>
            <th className="py-3 px-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {stockData.products.map((p, index) => (
            <tr key={index} className="border-b border-gray-100 last:border-b-0">
              <td className="py-3 px-2 font-medium">{p.product}</td>
              <td className="py-3 px-2 text-gray-600">{p.sku}</td>
              <td className="py-3 px-2 text-gray-600">{p.category}</td>
              <td className="py-3 px-2 text-gray-600">
                <span className={p.status === "Low Stock" ? "text-red-500 font-semibold" : ""}>
                  {p.quantity}
                </span>
              </td>
              <td className="py-3 px-2 text-gray-600">{p.price}</td>
              <td className="py-3 px-2">
                <span className={`py-1 px-3 text-xs font-semibold rounded-full
                  ${p.status === "In Stock" && "bg-green-100 text-green-700"}
                  ${p.status === "Low Stock" && "bg-red-100 text-red-700"}
                  ${p.status === "Warning" && "bg-yellow-100 text-yellow-700"}`}>
                  {p.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default ProductTable;
