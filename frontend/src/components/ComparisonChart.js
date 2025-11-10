import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar, Line, Radar } from 'react-chartjs-2';
import './ComparisonChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ComparisonChart = ({ comparisonData }) => {
  if (!comparisonData || comparisonData.length === 0) {
    return null;
  }

  const propertyNames = comparisonData.map(p => p.title);
  const prices = comparisonData.map(p => p.price);
  const bedrooms = comparisonData.map(p => p.bedrooms);
  const bathrooms = comparisonData.map(p => parseFloat(p.bathrooms));
  const areas = comparisonData.map(p => p.area_sqft);

  // Price comparison chart
  const priceChartData = {
    labels: propertyNames,
    datasets: [
      {
        label: 'Price ($)',
        data: prices,
        backgroundColor: 'rgba(102, 126, 234, 0.6)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 2
      }
    ]
  };

  // Features comparison chart - normalize values to 0-100 scale for visibility
  const maxBedrooms = Math.max(...bedrooms, 1);
  const maxBathrooms = Math.max(...bathrooms, 1);
  const maxArea = Math.max(...areas, 1);
  
  const normalizedBedrooms = bedrooms.map(b => (b / maxBedrooms) * 100);
  const normalizedBathrooms = bathrooms.map(b => (b / maxBathrooms) * 100);
  const normalizedAreas = areas.map(a => (a / maxArea) * 100);
  
  const featuresChartData = {
    labels: propertyNames,
    datasets: [
      {
        label: 'Bedrooms (normalized)',
        data: normalizedBedrooms,
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 2
      },
      {
        label: 'Bathrooms (normalized)',
        data: normalizedBathrooms,
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 2
      },
      {
        label: 'Area (normalized)',
        data: normalizedAreas,
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 2
      }
    ]
  };

  // Radar chart for overall comparison
  const radarChartData = {
    labels: ['Price Score', 'Bedrooms', 'Bathrooms', 'Area', 'Parking'],
    datasets: comparisonData.map((property, index) => {
      const maxPrice = Math.max(...prices);
      const maxArea = Math.max(...areas);
      const maxParking = Math.max(...comparisonData.map(p => p.parking_spots || 0));
      
      return {
        label: property.title,
        data: [
          (1 - property.price / maxPrice) * 100, // Inverted price (lower is better)
          (property.bedrooms / 5) * 100, // Assuming max 5 bedrooms
          (property.bathrooms / 4) * 100, // Assuming max 4 bathrooms
          (property.area_sqft / maxArea) * 100,
          ((property.parking_spots || 0) / Math.max(maxParking, 1)) * 100
        ],
        backgroundColor: `rgba(${102 + index * 50}, ${126 + index * 30}, ${234 - index * 40}, 0.2)`,
        borderColor: `rgba(${102 + index * 50}, ${126 + index * 30}, ${234 - index * 40}, 1)`,
        borderWidth: 2
      };
    })
  };

  // Price chart options - show actual prices
  const priceChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: 'Price Comparison'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const value = context.parsed.y;
            return `Price: $${value.toLocaleString()}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + value.toLocaleString();
          }
        },
        title: {
          display: true,
          text: 'Price ($)'
        }
      }
    }
  };
  
  const featuresChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: 'Features Comparison (Normalized)'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            // Show actual values in tooltip
            if (label.includes('Bedrooms')) {
              const actualValue = bedrooms[context.dataIndex];
              return `Bedrooms: ${actualValue} (${value.toFixed(1)}% of max)`;
            } else if (label.includes('Bathrooms')) {
              const actualValue = bathrooms[context.dataIndex];
              return `Bathrooms: ${actualValue} (${value.toFixed(1)}% of max)`;
            } else if (label.includes('Area')) {
              const actualValue = areas[context.dataIndex];
              return `Area: ${actualValue.toLocaleString()} sqft (${value.toFixed(1)}% of max)`;
            }
            return `${label}: ${value}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        },
        title: {
          display: true,
          text: 'Normalized Percentage (%)'
        }
      }
    }
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: 'Overall Comparison (Radar)'
      }
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100
      }
    }
  };

  return (
    <div className="comparison-charts">
      <h3>Visual Comparison</h3>
      <div className="charts-grid">
        <div className="chart-container">
          <h4>Price Comparison</h4>
          <div className="chart-wrapper">
            <Bar 
              data={priceChartData} 
              options={priceChartOptions}
              key={`price-${comparisonData.map(p => p.id).join('-')}`}
            />
          </div>
        </div>

        <div className="chart-container">
          <h4>Features Comparison</h4>
          <p className="chart-note">*Values normalized to 0-100% scale for comparison. Hover to see actual values.</p>
          <div className="chart-wrapper">
            <Bar 
              data={featuresChartData} 
              options={featuresChartOptions}
              key={`features-${comparisonData.map(p => p.id).join('-')}`}
            />
          </div>
        </div>

        <div className="chart-container full-width">
          <h4>Overall Comparison (Radar Chart)</h4>
          <div className="chart-wrapper">
            <Radar 
              data={radarChartData} 
              options={radarOptions}
              key={`radar-${comparisonData.map(p => p.id).join('-')}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonChart;

