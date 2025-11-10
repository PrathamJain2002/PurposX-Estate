import React from 'react';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import './App.css';
import CompareProperties from './components/CompareProperties';
import SharedComparison from './components/SharedComparison';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>PurposX Estate</h1>
          <p>Property Comparison Tool</p>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<CompareProperties />} />
            <Route path="/compare/:shareId" element={<SharedComparisonWrapper />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function SharedComparisonWrapper() {
  const { shareId } = useParams();
  return <SharedComparison shareId={shareId} />;
}

export default App;

