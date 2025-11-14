import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import AssignmentsListPage from './pages/AssignmentsListPage';
import AssignmentDetailPage from './pages/AssignmentDetailPage';

function App() {
  return (
    <Router>
      <div className="container">
        <Header />
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/assignments" element={<AssignmentsListPage />} />
          <Route path="/assignment-detail/:id" element={<AssignmentDetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;