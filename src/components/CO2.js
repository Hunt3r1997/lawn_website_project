// src/components/CO2.js
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const YEAR = 2026;
const co2Saved = 1152;        // lbs saved with electric mowers (total of all customers)
const co2Gas = co2Saved * 2;  // lbs a gas mower would have emitted

function CO2() {
  const data = {
    labels: [
      ['CO2 Saved', `${co2Saved.toLocaleString()} lbs`],
      ['Gas Mower Would Have Emitted', `${co2Gas.toLocaleString()} lbs`],
    ],
    datasets: [
      {
        data: [co2Saved, co2Gas],
        backgroundColor: ['#4CAF50', '#E53935'],
        borderColor: ['#388E3C', '#B71C1C'],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: `${YEAR} CO2 Impact`,
        color: '#333',
        font: { size: 18, family: 'Arial, sans-serif' },
      },
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (item) => `${item.raw.toLocaleString()} lbs`,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: '#333', font: { family: 'Arial, sans-serif', size: 12 } },
        grid: { display: false },
      },
      y: {
        beginAtZero: true,
        title: { display: true, text: 'CO2 (lbs)', color: '#333', font: { family: 'Arial, sans-serif' } },
        ticks: { color: '#333', font: { family: 'Arial, sans-serif', size: 12 } },
        grid: { color: 'rgba(0,0,0,0.1)' },
      },
    },
  };

  return (
    <div
      style={{
        backgroundColor: '#D3D3D3',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '80px 20px 20px 20px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          maxWidth: '1200px',
          width: '100%',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        {/* Left Side: Small Data Chart */}
        <div
          style={{
            flex: '1',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '400px',
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '8px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
            }}
          >
            <Bar data={data} options={options} />
          </div>
        </div>

        {/* Right Side: Explanation */}
        <div
          style={{
            flex: '1',
            color: '#333',
            textAlign: 'left',
          }}
        >
          <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>{YEAR} CO2 Impact</h1>
          <p style={{ fontSize: '18px', lineHeight: '1.6' }}>
            Data analytics is a big part of why I started Amped Up Lawn Care, so I track the numbers behind every mow. The chart shows my {YEAR} totals, added up across all of my customers. The green bar is the {co2Saved.toLocaleString()} lbs of CO2 I saved by using electric mowers. The red bar is the {co2Gas.toLocaleString()} lbs of CO2 that gas-powered mowers would have emitted mowing those same lawns. Every lawn I cut with an electric mower keeps that much more CO2 out of the air, and I’ll keep tracking it to see how far it can grow.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CO2;
