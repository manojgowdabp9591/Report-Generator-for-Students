import React from 'react';
import { useNavigate } from 'react-router-dom';

const AssignmentCard = ({ id, status, title, course, date, relativeTime }) => {
    const navigate = useNavigate();
    
    const handleCardClick = () => {
        navigate(`/assignment-detail/${id}`, { state: { title, course } });
    };

    return (
        <div className="assignment-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
            <div className="card-status">
                <span className={`status ${status.toLowerCase()}`}>{status}</span>
            </div>
            <div className="card-details">
                <h4 className="card-title">{title}</h4>
                <p className="card-course">{course}</p>
            </div>
            <div className="card-due-date">
                <p className="date">{date}</p>
                <p className={`relative-time ${status === 'Pending' ? 'upcoming' : status === 'Overdue' ? 'overdue' : ''}`}>{relativeTime}</p>
            </div>
            <div className="card-actions" onClick={(e) => e.stopPropagation()}>
                <button className="icon-btn" title="Edit"><i className="fas fa-pencil-alt"></i></button>
                <button className="icon-btn" title="Delete"><i className="fas fa-trash"></i></button>
            </div>
        </div>
    );
};

function AssignmentsListPage() {
  return (
    <main className="main-content">
      <div className="dashboard-header">
        <h2><i className="fas fa-tasks"></i> Manage Your Assignments</h2>
        <p>Keep track of all your upcoming and completed tasks</p>
      </div>
      <div className="assignments-list-cards">
         <AssignmentCard id="ch5-math" status="Pending" title="Chapter 5 Problem Set" course="Mathematics" date="Sep 20, 2025" relativeTime="in 1 day" />
         <AssignmentCard id="ww2-essay" status="Completed" title="World War II Essay" course="History" date="Sep 15, 2025" relativeTime="Completed" />
         <AssignmentCard id="lab-report" status="Overdue" title="Lab Report: Photosynthesis" course="Science" date="Sep 12, 2025" relativeTime="7 days ago" />
      </div>
    </main>
  );
}

export default AssignmentsListPage;