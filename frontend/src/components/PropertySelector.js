import React from 'react';
import './PropertySelector.css';

const PropertySelector = ({
  properties,
  selectedProperties,
  onPropertySelect,
  onRemoveProperty,
  onClearAll
}) => {
  const selectedIds = selectedProperties.map(p => p.id);

  return (
    <div className="property-selector">
      <div className="selector-header">
        <h3>Available Properties</h3>
        {selectedProperties.length > 0 && (
          <button className="clear-btn" onClick={onClearAll}>
            Clear All ({selectedProperties.length})
          </button>
        )}
      </div>

      <div className="properties-grid">
        {properties.map(property => {
          const isSelected = selectedIds.includes(property.id);
          return (
            <div
              key={property.id}
              className={`property-card ${isSelected ? 'selected' : ''}`}
              onClick={() => onPropertySelect(property)}
            >
              <div className="property-image">
                <div className="image-placeholder">
                  {property.title.charAt(0)}
                </div>
                {isSelected && (
                  <div className="selected-badge">✓ Selected</div>
                )}
              </div>
              <div className="property-info">
                <h4>{property.title}</h4>
                <p className="property-address">{property.address}</p>
                <div className="property-details">
                  <span className="price">${property.price.toLocaleString()}</span>
                  <div className="specs">
                    <span>🛏️ {property.bedrooms} bed</span>
                    <span>🚿 {property.bathrooms} bath</span>
                    <span>📐 {property.area_sqft} sqft</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedProperties.length > 0 && (
        <div className="selected-properties">
          <h3>Selected for Comparison ({selectedProperties.length}/5)</h3>
          <div className="selected-list">
            {selectedProperties.map(property => (
              <div key={property.id} className="selected-item">
                <span>{property.title}</span>
                <button
                  className="remove-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveProperty(property.id);
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertySelector;

