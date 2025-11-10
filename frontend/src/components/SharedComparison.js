import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ComparisonChart from './ComparisonChart';
import ComparisonTable from './ComparisonTable';
import './SharedComparison.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const SharedComparison = ({ shareId }) => {
  const [comparisonData, setComparisonData] = useState([]);
  const [comparisonName, setComparisonName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSharedComparison();
  }, [shareId]);

  const fetchSharedComparison = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/comparisons/share/${shareId}`);
      setComparisonData(response.data.properties || []);
      setComparisonName(response.data.name || 'Shared Comparison');
      setError(null);
    } catch (err) {
      console.error('Error fetching shared comparison:', err);
      setError('Failed to load shared comparison. The link may be invalid or expired.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading shared comparison...</div>;
  }

  if (error) {
    return (
      <div className="shared-comparison">
        <div className="error-message">{error}</div>
        <a href="/" className="back-link">← Back to Home</a>
      </div>
    );
  }

  if (comparisonData.length === 0) {
    return (
      <div className="shared-comparison">
        <div className="error-message">No properties found in this comparison.</div>
        <a href="/" className="back-link">← Back to Home</a>
      </div>
    );
  }

  return (
    <div className="shared-comparison">
      <div className="shared-header">
        <h2>{comparisonName}</h2>
        <p className="shared-subtitle">Shared Comparison ({comparisonData.length} properties)</p>
        <a href="/" className="back-link">← Create Your Own Comparison</a>
      </div>

      {comparisonData.length > 0 && (
        <>
          <ComparisonChart comparisonData={comparisonData} />
          <ComparisonTable comparisonData={comparisonData} />
        </>
      )}
    </div>
  );
};

export default SharedComparison;

