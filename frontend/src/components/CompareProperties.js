import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PropertySelector from './PropertySelector';
import ComparisonChart from './ComparisonChart';
import ComparisonTable from './ComparisonTable';
import ShareSaveOptions from './ShareSaveOptions';
import './CompareProperties.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const CompareProperties = () => {
  const [properties, setProperties] = useState([]);
  const [selectedProperties, setSelectedProperties] = useState([]);
  const [comparisonData, setComparisonData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    if (selectedProperties.length > 0) {
      fetchComparisonData();
    } else {
      setComparisonData([]);
    }
  }, [selectedProperties]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/properties`);
      setProperties(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching properties:', err);
      setError('Failed to load properties. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const fetchComparisonData = async () => {
    try {
      const propertyIds = selectedProperties.map(p => p.id);
      const response = await axios.post(`${API_BASE_URL}/properties/compare`, {
        propertyIds
      });
      setComparisonData(response.data);
    } catch (err) {
      console.error('Error fetching comparison data:', err);
      setError('Failed to load comparison data.');
    }
  };

  const handlePropertySelect = (property) => {
    setSelectedProperties(prev => {
      const exists = prev.find(p => p.id === property.id);
      if (exists) {
        return prev.filter(p => p.id !== property.id);
      }
      if (prev.length >= 5) {
        alert('You can compare up to 5 properties at a time.');
        return prev;
      }
      return [...prev, property];
    });
  };

  const handleRemoveProperty = (propertyId) => {
    setSelectedProperties(prev => prev.filter(p => p.id !== propertyId));
  };

  const handleClearAll = () => {
    setSelectedProperties([]);
  };

  if (loading) {
    return <div className="loading">Loading properties...</div>;
  }

  return (
    <div className="compare-properties">
      <div className="compare-header">
        <h2>Compare Properties</h2>
        <p>Select up to 5 properties to compare side by side</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <PropertySelector
        properties={properties}
        selectedProperties={selectedProperties}
        onPropertySelect={handlePropertySelect}
        onRemoveProperty={handleRemoveProperty}
        onClearAll={handleClearAll}
      />

      {selectedProperties.length > 0 && (
        <>
          <ShareSaveOptions
            selectedProperties={selectedProperties}
            comparisonData={comparisonData}
          />

          {comparisonData.length > 0 && (
            <>
              <ComparisonChart comparisonData={comparisonData} />
              <ComparisonTable comparisonData={comparisonData} />
            </>
          )}
        </>
      )}

      {selectedProperties.length === 0 && (
        <div className="empty-state">
          <p>Select properties from above to start comparing</p>
        </div>
      )}
    </div>
  );
};

export default CompareProperties;

