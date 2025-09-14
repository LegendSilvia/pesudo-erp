import React from "react";
import stockData from "../data/stockData";

const StockPredictionCard = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-lg font-semibold text-gray-800 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
          fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          className="lucide lucide-area-chart text-sky-500 mr-2">
          <path d="M3 3v18h18"/><path d="M7 12v5h12V8l-5 5-4-4Z"/>
        </svg>
        Stock Prediction
      </h2>
      <span className="text-sm text-gray-500">
        AI-powered predictions for next 4 months
      </span>
    </div>
    <div className="space-y-4">
      {stockData.predictions.map((p, index) => (
        <div key={index} className="flex items-center justify-between">
          <div className="font-medium text-gray-700">{p.month}</div>
          <div className="flex items-center">
            <span className="text-sm font-semibold text-sky-500">{p.predictedUnits} units</span>
            <span className="text-xs text-gray-500 ml-2">
              {p.actualUnits ? `Actual: ${p.actualUnits}` : ""}
            </span>
          </div>
        </div>
      ))}
    </div>
    <div className="mt-6 p-4 bg-sky-50 rounded-lg text-sky-800">
      <h3 className="text-sm font-semibold">Recommendation</h3>
      <p className="text-xs mt-1">
        Consider increasing stock for Laptop Stand and Ergonomic Office Chair
        based on predicted demand.
      </p>
    </div>
  </div>
);

export default StockPredictionCard;
