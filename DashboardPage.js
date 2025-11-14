import React from 'react';
import { Link } from 'react-router-dom';

const ToolCard = ({ tool, icon, title, description, stats }) => {
  const cardContent = (
    <>
      <div className="tool-icon"><i className={`fas ${icon}`}></i></div>
      <h4>{title}</h4>
      <p>{description}</p>
      <div className="tool-stats"><span className="stat">{stats}</span></div>
    </>
  );

  if (tool === 'assignments') {
    return (
      <Link to="/assignments" className="tool-card" data-tool={tool}>
        {cardContent}
      </Link>
    );
  }
  
  return (
    <div className="tool-card" data-tool={tool} onClick={() => alert(`${title} tool clicked!`)}>
      {cardContent}
    </div>
  );
};

function DashboardPage() {
  return (
    <>
      <main className="main-content">
        <div className="dashboard-header">
          <h2>Your Academic Dashboard</h2>
          <p>Access all your essential study tools in one place</p>
        </div>
        <section className="category-section">
          <h3 className="category-title"><i className="fas fa-star"></i> Essential Tools</h3>
          <div className="tools-grid">
            <ToolCard tool="reports" icon="fa-chart-line" title="Reports" description="Generate and manage academic reports" stats="5 Active" />
            <ToolCard tool="assignments" icon="fa-tasks" title="Assignments" description="Track and organize your assignments" stats="2 Pending" />
            <ToolCard tool="research" icon="fa-search" title="Research Analysis" description="Analyze and organize research data" stats="3 Projects" />
            <ToolCard tool="notes" icon="fa-sticky-note" title="Note Taking" description="Digital note-taking and organization" stats="47 Notes" />
          </div>
        </section>
      </main>
      <aside className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-btn"><i className="fas fa-play"></i> Start Timer</button>
          <button className="action-btn"><i className="fas fa-plus"></i> Add Note</button>
          <button className="action-btn"><i className="fas fa-calendar"></i> View Calendar</button>
        </div>
      </aside>
    </>
  );
}

export default DashboardPage;