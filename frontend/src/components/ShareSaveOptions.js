import React, { useState } from 'react';
import axios from 'axios';
import './ShareSaveOptions.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const ShareSaveOptions = ({ selectedProperties, comparisonData }) => {
  const [shareLink, setShareLink] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [showSaveInput, setShowSaveInput] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleShare = async () => {
    try {
      setSaving(true);
      setError(null);
      
      const propertyIds = selectedProperties.map(p => p.id);
      const response = await axios.post(`${API_BASE_URL}/comparisons/save`, {
        name: 'Shared Comparison',
        propertyIds
      });

      const shareId = response.data.share_id;
      const link = `${window.location.origin}/compare/${shareId}`;
      setShareLink(link);
      setSuccess('Comparison saved and share link generated!');
      
      // Copy to clipboard
      navigator.clipboard.writeText(link).then(() => {
        setSuccess('Share link copied to clipboard!');
      }).catch(() => {
        // Fallback if clipboard API fails
        setSuccess('Share link generated!');
      });
    } catch (err) {
      console.error('Error sharing comparison:', err);
      setError('Failed to generate share link. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async () => {
    if (!saveName.trim()) {
      setError('Please enter a name for this comparison');
      return;
    }

    try {
      setSaving(true);
      setError(null);
      
      const propertyIds = selectedProperties.map(p => p.id);
      const response = await axios.post(`${API_BASE_URL}/comparisons/save`, {
        name: saveName.trim(),
        propertyIds
      });

      setSaved(true);
      setSuccess('Comparison saved successfully!');
      setShowSaveInput(false);
      setSaveName('');
      
      setTimeout(() => {
        setSaved(false);
        setSuccess(null);
      }, 3000);
    } catch (err) {
      console.error('Error saving comparison:', err);
      setError('Failed to save comparison. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyLink = () => {
    if (shareLink) {
      navigator.clipboard.writeText(shareLink).then(() => {
        setSuccess('Link copied to clipboard!');
      }).catch(() => {
        setError('Failed to copy link. Please copy manually.');
      });
    }
  };

  return (
    <div className="share-save-options">
      <h3>Share & Save Options</h3>
      
      {error && <div className="message error">{error}</div>}
      {success && <div className="message success">{success}</div>}

      <div className="options-grid">
        <div className="option-card">
          <div className="option-icon">🔗</div>
          <h4>Share Comparison</h4>
          <p>Generate a shareable link for this comparison</p>
          <button
            className="action-btn share-btn"
            onClick={handleShare}
            disabled={saving || selectedProperties.length === 0}
          >
            {saving ? 'Generating...' : 'Generate Share Link'}
          </button>
          
          {shareLink && (
            <div className="share-link-container">
              <input
                type="text"
                value={shareLink}
                readOnly
                className="share-link-input"
              />
              <button
                className="copy-btn"
                onClick={handleCopyLink}
                title="Copy link"
              >
                📋 Copy
              </button>
            </div>
          )}
        </div>

        <div className="option-card">
          <div className="option-icon">💾</div>
          <h4>Save Comparison</h4>
          <p>Save this comparison for later viewing</p>
          
          {!showSaveInput ? (
            <button
              className="action-btn save-btn"
              onClick={() => setShowSaveInput(true)}
              disabled={selectedProperties.length === 0}
            >
              Save Comparison
            </button>
          ) : (
            <div className="save-input-container">
              <input
                type="text"
                placeholder="Enter comparison name..."
                value={saveName}
                onChange={(e) => setSaveName(e.target.value)}
                className="save-name-input"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSave();
                  }
                }}
              />
              <div className="save-actions">
                <button
                  className="action-btn save-btn"
                  onClick={handleSave}
                  disabled={saving || !saveName.trim()}
                >
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => {
                    setShowSaveInput(false);
                    setSaveName('');
                    setError(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
          
          {saved && (
            <div className="saved-indicator">✓ Saved successfully!</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShareSaveOptions;

