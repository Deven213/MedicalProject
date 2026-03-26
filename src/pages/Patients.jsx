import { useState } from 'react';
import { Search, Plus, Filter, MoreVertical, FileText, Phone, Activity } from 'lucide-react';

const mockPatients = [
  { id: '1001', name: 'Rajesh Sharma', age: 45, gender: 'M', phone: '+91 9876543210', lastVisit: '2023-11-10', visitReason: 'Acidity (Amlapitta)' },
  { id: '1002', name: 'Priya Joshi', age: 32, gender: 'F', phone: '+91 9988776655', lastVisit: '2023-11-09', visitReason: 'PCOS' },
  { id: '1003', name: 'Sanjay Verma', age: 55, gender: 'M', phone: '+91 9123456789', lastVisit: '2023-11-05', visitReason: 'Arthritis (Sandhigata Vata)' },
  { id: '1004', name: 'Kavita Patel', age: 28, gender: 'F', phone: '+91 9871234567', lastVisit: '2023-11-01', visitReason: 'Hair Fall' },
  { id: '1005', name: 'Anil Desai', age: 62, gender: 'M', phone: '+91 9000111222', lastVisit: '2023-10-25', visitReason: 'Diabetes (Madhumeha)' }
];

export default function Patients() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Patient Resources</h1>
          <p className="page-subtitle">Manage patient records and medical histories</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} /> Register New Patient
        </button>
      </div>

      <div className="glass-panel" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
          <div className="input-field" style={{ flex: 1, display: 'flex', alignItems: 'center', background: 'var(--bg-input)' }}>
            <Search size={20} color="var(--text-muted)" style={{ marginRight: '10px' }} />
            <input 
              type="text" 
              placeholder="Search patients by name, phone or ID..." 
              style={{ background: 'none', border: 'none', color: 'var(--text-main)', width: '100%', outline: 'none' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn btn-secondary"><Filter size={18} /> Filters</button>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Name & Demographics</th>
                <th>Contact Number</th>
                <th>Last Visit & Reason</th>
                <th>Quick Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockPatients.map((p) => (
                <tr key={p.id}>
                  <td>
                    <span className="badge badge-primary">#{p.id}</span>
                  </td>
                  <td>
                    <div style={{ fontWeight: '600' }}>{p.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.age} yrs • {p.gender}</div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Phone size={14} color="var(--text-muted)" /> {p.phone}
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: '500' }}>{p.lastVisit}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Activity size={12} /> {p.visitReason}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="btn btn-outline" style={{ padding: '6px 12px' }}><FileText size={16} /></button>
                      <button className="btn btn-secondary" style={{ padding: '6px 12px' }}><MoreVertical size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
