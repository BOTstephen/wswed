import React from 'react';

function Dashboard({ navigate }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#f6d365 0%,#fda085 100%)' }}>
      <div style={{ background: 'white', padding: 40, borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,0.15)', textAlign: 'center' }}>
        <h2 style={{ marginBottom: 16 }}>Welcome!</h2>
        <p style={{ marginBottom: 24 }}>You are logged in. Click the button below to open the dashboard.</p>
        <button onClick={() => navigate('/main') } style={{ padding: '12px 20px', borderRadius: 8, border: 'none', background: '#667eea', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Open Dashboard</button>
        <div style={{ marginTop: 18 }}>
          <button onClick={() => navigate('/')} style={{ marginTop: 8, padding: '8px 14px', borderRadius: 8, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>Sign out</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
