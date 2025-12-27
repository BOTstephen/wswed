import React, { useState, useEffect } from 'react';
import './Main.css';

function Main({ navigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [form, setForm] = useState({
    name: '', pno: '', bikeNo: '', cno: '', date: '', time: '', paymentType: '', amount: ''
  });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/items');
      if (!res.ok) return;
      const data = await res.json();
      setItems((data.items || []).filter(item => item._id));
    } catch (e) {
      console.error(e);
    }
  };

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const handleChange = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  const handleSave = async () => {
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        closeModal();
        setForm({ name: '', pno: '', bikeNo: '', cno: '', date: '', time: '', paymentType: '', amount: '' });
        fetchItems();
      } else {
        alert(data.error || 'Save failed');
      }
    } catch (e) {
      console.error(e);
      alert('Network error');
    }
  };

  // Filter items by name or pno
  const filteredItems = items.filter(it => 
    (it.name && it.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (it.pno && it.pno.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="main-page">
      <header className="main-header">
        <div className="main-title">Niyam</div>
        <div className="main-actions">
          <input 
            type="text" 
            placeholder="Search by Name or P.No" 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
            className="search-input" 
          />
          <button className="btn btn-add" onClick={openModal}>Add +</button>
        </div>
      </header>

      <main className="main-content">
        <div className="items-list">
          {filteredItems.length === 0 ? (
            <div className="placeholder">{searchQuery ? 'No items found.' : 'No items yet. Click Add + to create one.'}</div>
          ) : (
            <table className="items-table">
              <thead>
                  <tr><th>Name</th><th>P.No</th><th>Bike No.</th><th>C.No</th><th>Date</th><th>Time</th><th>Cash/Online</th><th>Amount</th><th>Actions</th></tr>
                </thead>
              <tbody>
                  {filteredItems.map(it => (
                    <tr key={it._id}>
                      <td>{it.name}</td>
                      <td>{it.pno}</td>
                      <td>{it.bikeNo}</td>
                      <td>{it.cno}</td>
                      <td>{it.date}</td>
                      <td>{it.time}</td>
                      <td>{it.paymentType}</td>
                      <td>{it.amount}</td>
                      <td>
                        <button className="btn btn-delete" onClick={async () => {
                          if (!confirm('Delete this item?')) return;
                          if (!it._id) {
                            alert('Invalid item, cannot delete');
                            return;
                          }
                          try {
                            console.log('Deleting item with id:', it._id);
                            const res = await fetch('/api/items/' + it._id, { method: 'DELETE' });
                            console.log('Delete response status:', res.status);
                            if (!res.ok) { 
                              const d = await res.json(); 
                              console.log('Delete error:', d.error);
                              alert(d.error||'Delete failed'); 
                              return; 
                            }
                            console.log('Delete successful');
                            // remove locally
                            setItems(prev => prev.filter(x => x._id !== it._id));
                          } catch (e) { 
                            console.error('Network error:', e); 
                            alert('Network error'); 
                          }
                        }}>Delete</button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      <footer className="main-footer">
        <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </footer>

      {isOpen && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Add Item</h3>
            <div className="modal-grid">
              <input placeholder="Name" value={form.name} onChange={handleChange('name')} />
              <input placeholder="P.No" value={form.pno} onChange={handleChange('pno')} />
              <input placeholder="Bike No." value={form.bikeNo} onChange={handleChange('bikeNo')} />
              <input placeholder="C.No" value={form.cno} onChange={handleChange('cno')} />
              <input type="date" placeholder="Date" value={form.date} onChange={handleChange('date')} />
              <input type="time" placeholder="Time" value={form.time} onChange={handleChange('time')} />
              <select value={form.paymentType} onChange={handleChange('paymentType')} className="form-select">
                <option value="">Select Payment Type</option>
                <option value="Cash">Cash</option>
                <option value="Online">Online</option>
              </select>
              <input placeholder="Amount" value={form.amount} onChange={handleChange('amount')} />
            </div>
            <div className="modal-actions">
              <button className="btn btn-add" onClick={handleSave}>Save</button>
              <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Main;
