import { useState } from 'react';
import { FileText, Save, Send, Pill, Plus, X, Search } from 'lucide-react';

export default function Prescription() {
  const [medicines, setMedicines] = useState([
    { id: 1, name: 'Triphala Churna', dosage: '1 tsp', timing: 'Bedtime', anupan: 'Warm Water', days: 15 },
    { id: 2, name: 'Avipattikar Churna', dosage: '1 tsp', timing: 'Before Meals', anupan: 'Ghee', days: 15 }
  ]);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', gap: '24px', height: '100%' }}>
      {/* Left panel - Prescription Builder */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div className="page-header" style={{ marginBottom: '20px' }}>
          <div>
            <h1 className="page-title">Digital Prescription</h1>
            <p className="page-subtitle">Generate smart Ayurvedic prescriptions</p>
          </div>
        </div>

        <div className="glass-panel" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="input-group">
              <label className="input-label">Patient Name</label>
              <input type="text" className="input-field" placeholder="Select or type patient name" defaultValue="Rajesh Sharma" />
            </div>
            <div className="input-group">
              <label className="input-label">Disease / Diagnosis (Auto-suggest)</label>
              <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-muted)', borderRadius: '8px', paddingRight: '12px' }}>
                 <input type="text" className="input-field" placeholder="e.g. Amlapitta" defaultValue="Amlapitta (Hyperacidity)" style={{ background: 'none', border: 'none', boxShadow: 'none' }} />
                 <Search size={18} color="var(--primary)" />
              </div>
            </div>
          </div>

          <div style={{ borderTop: 'var(--glass-border)', paddingTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Pill size={20} color="var(--primary)" /> Recommended Medicines</h3>
              <button className="btn btn-secondary" style={{ padding: '6px 12px' }}><Plus size={16} /> Add Custom</button>
            </div>
            
            <table className="data-table">
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Dosage</th>
                  <th>Timing</th>
                  <th>Anupan</th>
                  <th>Days</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {medicines.map((med) => (
                  <tr key={med.id}>
                    <td><input type="text" className="input-field" style={{ padding: '8px', background: 'var(--bg-input)' }} defaultValue={med.name} /></td>
                    <td><input type="text" className="input-field" style={{ padding: '8px', background: 'var(--bg-input)' }} defaultValue={med.dosage} /></td>
                    <td><input type="text" className="input-field" style={{ padding: '8px', background: 'var(--bg-input)' }} defaultValue={med.timing} /></td>
                    <td><input type="text" className="input-field" style={{ padding: '8px', background: 'var(--bg-input)' }} defaultValue={med.anupan} /></td>
                    <td><input type="number" className="input-field" style={{ padding: '8px', background: 'var(--bg-input)' }} defaultValue={med.days} /></td>
                    <td><button className="btn" style={{ padding: '4px', color: 'var(--danger)' }}><X size={18} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
            <div className="input-group">
              <label className="input-label">Pathya (Do\'s)</label>
              <textarea className="input-field" placeholder="Dietary instructions..." rows={3} defaultValue="Light digestible food, Moong dal, Old rice"></textarea>
            </div>
            <div className="input-group">
              <label className="input-label">Apathya (Don'ts)</label>
              <textarea className="input-field" placeholder="Foods to avoid..." rows={3} defaultValue="Spicy, sour, fermented foods. Avoid tea/coffee."></textarea>
            </div>
          </div>
          
          <div className="input-group">
             <label className="input-label">Doctor Notes</label>
             <textarea className="input-field" rows={2} placeholder="Additional instructions..."></textarea>
          </div>

        </div>
      </div>

      {/* Right panel - Live Preview & Actions */}
      <div style={{ width: '380px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="glass-panel" style={{ flex: 1, backgroundColor: 'var(--bg-card)', color: '#111', padding: '32px' }}>
          {/* A4 Paper Look */}
          <div style={{ borderBottom: '2px solid #10b981', paddingBottom: '16px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ color: '#10b981', margin: 0 }}>Vedic Wellness</h2>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>Dr. Ayurveda, BAMS</div>
            </div>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', fontWeight: 'bold' }}>
              Om
            </div>
          </div>
          
          <div style={{ fontSize: '0.8rem', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', color: '#333' }}>
            <div><strong>Patient:</strong> Rajesh Sharma<br/><strong>Age/Sex:</strong> 45/M</div>
            <div style={{ textAlign: 'right' }}><strong>Date:</strong> {new Date().toLocaleDateString()}<br/><strong>ID:</strong> #1001</div>
          </div>

          <h3 style={{ color: '#10b981', marginBottom: '12px', fontSize: '1.2rem' }}>Rx</h3>
          <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', color: '#333', lineHeight: '1.8' }}>
            {medicines.map((m) => (
              <li key={m.id}>
                <strong>{m.name}</strong> - {m.dosage}
                <div style={{ fontSize: '0.8rem', color: '#666' }}>{m.timing} with {m.anupan} &times; {m.days} days</div>
              </li>
            ))}
          </ul>
          
          <div style={{ marginTop: '30px', borderTop: '1px dashed #ccc', paddingTop: '16px', fontSize: '0.8rem', color: '#444' }}>
            <strong>Pathya:</strong> Light digestible food, Moong dal<br/>
            <strong>Apathya:</strong> Spicy, sour, fermented foods
          </div>
        </div>

        <div className="glass-panel" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <button className="btn btn-secondary" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}><Save size={18} /> Save Draft</button>
          <button className="btn btn-outline" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}><FileText size={18} /> Download PDF</button>
          <button className="btn btn-primary" style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'center', background: '#25D366' }}><Send size={18} /> Send via WhatsApp</button>
        </div>
      </div>
    </div>
  );
}
