import React from 'react';
import './ComparisonTable.css';

const ComparisonTable = ({ comparisonData }) => {
  if (!comparisonData || comparisonData.length === 0) {
    return null;
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatArea = (value) => {
    return value.toLocaleString() + ' sqft';
  };

  const comparisonFields = [
    { key: 'title', label: 'Property Name', format: (val) => val },
    { key: 'address', label: 'Address', format: (val) => val },
    { key: 'price', label: 'Price', format: formatCurrency },
    { key: 'bedrooms', label: 'Bedrooms', format: (val) => val },
    { key: 'bathrooms', label: 'Bathrooms', format: (val) => val },
    { key: 'area_sqft', label: 'Area', format: formatArea },
    { key: 'property_type', label: 'Type', format: (val) => val },
    { key: 'year_built', label: 'Year Built', format: (val) => val || 'N/A' },
    { key: 'parking_spots', label: 'Parking Spots', format: (val) => val || 0 },
    { key: 'amenities', label: 'Amenities', format: (val) => val ? val.join(', ') : 'None' }
  ];

  return (
    <div className="comparison-table-container">
      <h3>Detailed Comparison Table</h3>
      <div className="table-wrapper">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Feature</th>
              {comparisonData.map((property, index) => (
                <th key={property.id} className={`property-col col-${index}`}>
                  {property.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonFields.map((field, rowIndex) => (
              <tr key={field.key} className={rowIndex % 2 === 0 ? 'even' : 'odd'}>
                <td className="feature-label">{field.label}</td>
                {comparisonData.map((property, colIndex) => {
                  const value = property[field.key];
                  return (
                    <td key={`${property.id}-${field.key}`} className={`property-col col-${colIndex}`}>
                      {field.format(value)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComparisonTable;

