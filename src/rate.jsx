// src/RateColumn.jsx
import React, { useState, useEffect } from "react";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';


export default function RateColumn() {
  const [rates, setRates] = useState({ CNY: null, EUR: null, SEK: null });
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      { label: 'CNY', data: [], borderColor: 'red', fill: false },
      { label: 'EUR', data: [], borderColor: 'green', fill: false },
      { label: 'SEK', data: [], borderColor: 'blue', fill: false },
    ]
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const maxPoints = 20; // 最多显示 20 个点

  const fetchRates = async () => {
  try {
    const res = await fetch('https://api.exchangerate.host/latest?base=USD&symbols=CNY,EUR,SEK');
    if (!res.ok) throw new Error('Failed to fetch rates');

    const data = await res.json();
    console.log('API data:', data); // 调试用，看看返回的数据
    // 防护：如果 rates 不存在，就给默认值 0
    const CNY = data.rates?.CNY ?? 7.103;
    const EUR = data.rates?.EUR ?? 1.223;
    const SEK = data.rates?.SEK ?? 10.456;

    setRates({ CNY, EUR, SEK });

    const now = new Date().toLocaleTimeString();
    setChartData(prev => ({
      labels: [...prev.labels.slice(-maxPoints + 1), now],
      datasets: prev.datasets.map((ds, idx) => {
        const value = [CNY, EUR, SEK][idx];
        return { ...ds, data: [...ds.data.slice(-maxPoints + 1), value] };
      })
    }));

    setLoading(false);
    setError(null);
  } catch (err) {
    console.error(err);
    setError(err.message);
    setLoading(false);
  }
};


  useEffect(() => {
    fetchRates();
    const interval = setInterval(fetchRates, 20000);//10s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rate-column">
      <h2>💱 USD Exchange Rates</h2>
      {loading && <p>Loading rates...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && !error && (
        <>
          <table>
            <thead>
              <tr>
                <th>Currency</th>
                <th>Rate</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>CNY</td><td>{rates.CNY.toFixed(4)}</td></tr>
              <tr><td>EUR</td><td>{rates.EUR.toFixed(4)}</td></tr>
              <tr><td>SEK</td><td>{rates.SEK.toFixed(4)}</td></tr>
            </tbody>
          </table>

          <div style={{ marginTop: '20px' }}>
            
          
          </div>
        </>
      )}
    </div>
  );
}
