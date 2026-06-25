import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  BarChart3, 
  Package, 
  ClipboardList, 
  TrendingUp, 
  Plus, 
  Trash2, 
  Edit, 
  Play, 
  RotateCcw, 
  Save, 
  X,
  AlertTriangle
} from 'lucide-react';

export default function AdminDashboard() {
  const { 
    products, 
    orders, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    updateOrderStatus 
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('stats'); // stats, inventory, orders

  // Form states for Add/Edit product
  const [editingProduct, setEditingProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Fruits & Vegetables');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdOrigPrice, setNewProdOrigPrice] = useState('');
  const [newProdWeight, setNewProdWeight] = useState('');
  const [newProdStock, setNewProdStock] = useState('20');
  const [newProdImage, setNewProdImage] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdOrigin, setNewProdOrigin] = useState('California, USA');
  const [newProdAllergens, setNewProdAllergens] = useState('None');
  const [newProdOrganic, setNewProdOrganic] = useState(false);
  const [newProdGlutenFree, setNewProdGlutenFree] = useState(false);
  const [newProdVegan, setNewProdVegan] = useState(false);

  // Statistics Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + o.totals.total, 0);
  const lowStockCount = products.filter(p => p.stock <= 15).length;
  const pendingOrdersCount = orders.filter(o => o.status !== 'Delivered').length;

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const newProd = {
      name: newProdName,
      category: newProdCategory,
      price: newProdPrice,
      originalPrice: newProdOrigPrice || null,
      weight: newProdWeight,
      stock: newProdStock,
      image: newProdImage || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=60',
      description: newProdDesc,
      origin: newProdOrigin,
      allergens: newProdAllergens,
      organic: newProdOrganic,
      glutenFree: newProdGlutenFree,
      vegan: newProdVegan
    };
    addProduct(newProd);
    resetForm();
  };

  const handleUpdateProductSubmit = (e) => {
    e.preventDefault();
    updateProduct(editingProduct);
    setEditingProduct(null);
  };

  const resetForm = () => {
    setNewProdName('');
    setNewProdPrice('');
    setNewProdOrigPrice('');
    setNewProdWeight('');
    setNewProdStock('20');
    setNewProdImage('');
    setNewProdDesc('');
    setNewProdOrigin('California, USA');
    setNewProdAllergens('None');
    setNewProdOrganic(false);
    setNewProdGlutenFree(false);
    setNewProdVegan(false);
    setShowAddForm(false);
  };

  const startEditProduct = (p) => {
    setEditingProduct({ ...p });
    setShowAddForm(false);
  };

  const advanceOrderStatus = (order) => {
    const nextStatusMap = {
      'Placed': 'Preparing',
      'Preparing': 'Out for Delivery',
      'Out for Delivery': 'Delivered'
    };
    const next = nextStatusMap[order.status];
    if (next) {
      updateOrderStatus(order.id, next);
    }
  };

  return (
    <div className="admin-page-container container fade-in">
      <div className="admin-header-row">
        <div>
          <span className="admin-badge">BACKEND PORTAL</span>
          <h2>Epicure Store Administrator Dashboard</h2>
        </div>
        <div className="admin-tabs">
          <button 
            className={`admin-tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            <BarChart3 size={16} />
            <span>Overview & Stats</span>
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => { setActiveTab('inventory'); setEditingProduct(null); }}
          >
            <Package size={16} />
            <span>Product Inventory</span>
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <ClipboardList size={16} />
            <span>Customer Orders ({pendingOrdersCount})</span>
          </button>
        </div>
      </div>

      {/* OVERVIEW STATS TAB */}
      {activeTab === 'stats' && (
        <div className="admin-stats-tab fade-in">
          <div className="stats-dashboard-grid">
            <div className="stat-summary-card">
              <div className="card-top">
                <span className="stat-lbl">TOTAL SALES REVENUE</span>
                <TrendingUp size={20} color="#C5A059" />
              </div>
              <div className="stat-val">€{totalRevenue.toFixed(2)}</div>
              <div className="stat-footer-text">Calculated from {orders.length} simulated checkout orders</div>
            </div>

            <div className="stat-summary-card">
              <div className="card-top">
                <span className="stat-lbl">ACTIVE ORDERS</span>
                <ClipboardList size={20} color="#0F382B" />
              </div>
              <div className="stat-val">{pendingOrdersCount}</div>
              <div className="stat-footer-text">In packaging or delivery pipeline</div>
            </div>

            <div className="stat-summary-card">
              <div className="card-top">
                <span className="stat-lbl">STOCK ALERT WARNINGS</span>
                <AlertTriangle size={20} color={lowStockCount > 0 ? '#E05D5D' : '#C5A059'} />
              </div>
              <div className="stat-val" style={{ color: lowStockCount > 0 ? '#E05D5D' : '' }}>{lowStockCount}</div>
              <div className="stat-footer-text">Items with stock level below 15 units</div>
            </div>
          </div>

          <div className="sales-chart-section">
            <h3>Weekly Sales Revenue Performance</h3>
            <p>Mock breakdown of revenue generated by supermarket category segments:</p>
            
            <div className="bar-chart-visualization">
              <div className="chart-bar-col">
                <div className="bar-fill-wrapper">
                  <div className="bar-fill" style={{ height: '78%', backgroundColor: '#0F382B' }}>
                    <span className="bar-tooltip">€780 (Dairy)</span>
                  </div>
                </div>
                <span className="bar-label">Dairy & Cheese</span>
              </div>

              <div className="chart-bar-col">
                <div className="bar-fill-wrapper">
                  <div className="bar-fill" style={{ height: '94%', backgroundColor: '#0f382b99' }}>
                    <span className="bar-tooltip">€940 (Meat)</span>
                  </div>
                </div>
                <span className="bar-label">Meat & Seafood</span>
              </div>

              <div className="chart-bar-col">
                <div className="bar-fill-wrapper">
                  <div className="bar-fill" style={{ height: '52%', backgroundColor: '#C5A059' }}>
                    <span className="bar-tooltip">€520 (Veg)</span>
                  </div>
                </div>
                <span className="bar-label">Fruits & Veg</span>
              </div>

              <div className="chart-bar-col">
                <div className="bar-fill-wrapper">
                  <div className="bar-fill" style={{ height: '38%', backgroundColor: '#c5a059bb' }}>
                    <span className="bar-tooltip">€380 (Bakery)</span>
                  </div>
                </div>
                <span className="bar-label">Bakery & Pastry</span>
              </div>

              <div className="chart-bar-col">
                <div className="bar-fill-wrapper">
                  <div className="bar-fill" style={{ height: '62%', backgroundColor: '#1C1E1D' }}>
                    <span className="bar-tooltip">€620 (Organic)</span>
                  </div>
                </div>
                <span className="bar-label">Organic/Wellness</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCT INVENTORY TAB */}
      {activeTab === 'inventory' && (
        <div className="admin-inventory-tab fade-in">
          <div className="inventory-header">
            <h3>Supermarket Catalog Items ({products.length})</h3>
            {!showAddForm && !editingProduct && (
              <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
                <Plus size={16} style={{ marginRight: '6px' }} />
                Add New Product
              </button>
            )}
          </div>

          {/* ADD PRODUCT FORM */}
          {showAddForm && (
            <form onSubmit={handleCreateProduct} className="admin-product-form slide-in-down">
              <div className="form-header">
                <h4>✨ Create New Gourmet Catalog Item</h4>
                <button type="button" className="close-form-btn" onClick={resetForm}><X size={18} /></button>
              </div>

              <div className="form-fields-grid">
                <div className="form-group">
                  <label>Product Name</label>
                  <input type="text" value={newProdName} onChange={e=>setNewProdName(e.target.value)} required placeholder="Organic Gala Apples" />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={newProdCategory} onChange={e=>setNewProdCategory(e.target.value)}>
                    <option>Fruits & Vegetables</option>
                    <option>Dairy & Cheese</option>
                    <option>Meat & Seafood</option>
                    <option>Bakery & Pastry</option>
                    <option>Organic & Wellness</option>
                    <option>Pantry & Wine</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Price ($)</label>
                  <input type="number" step="0.01" value={newProdPrice} onChange={e=>setNewProdPrice(e.target.value)} required placeholder="4.99" />
                </div>
                <div className="form-group">
                  <label>Original Price (Optional)</label>
                  <input type="number" step="0.01" value={newProdOrigPrice} onChange={e=>setNewProdOrigPrice(e.target.value)} placeholder="6.50" />
                </div>
                <div className="form-group">
                  <label>Weight / Size</label>
                  <input type="text" value={newProdWeight} onChange={e=>setNewProdWeight(e.target.value)} required placeholder="500g or 4 Pack" />
                </div>
                <div className="form-group">
                  <label>Stock Count</label>
                  <input type="number" value={newProdStock} onChange={e=>setNewProdStock(e.target.value)} required placeholder="25" />
                </div>
                <div className="form-group full-width">
                  <label>Image URL</label>
                  <input type="text" value={newProdImage} onChange={e=>setNewProdImage(e.target.value)} placeholder="https://images.unsplash.com/..." />
                </div>
                <div className="form-group full-width">
                  <label>Item Description</label>
                  <textarea value={newProdDesc} onChange={e=>setNewProdDesc(e.target.value)} required placeholder="Detailed descriptions displayed inside the item modals..." />
                </div>
                <div className="form-group">
                  <label>Origin Country / Area</label>
                  <input type="text" value={newProdOrigin} onChange={e=>setNewProdOrigin(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Allergen Warnings</label>
                  <input type="text" value={newProdAllergens} onChange={e=>setNewProdAllergens(e.target.value)} />
                </div>
              </div>

              <div className="form-checkboxes-row">
                <label className="checkbox-lbl">
                  <input type="checkbox" checked={newProdOrganic} onChange={e=>setNewProdOrganic(e.target.checked)} />
                  🌱 Organic Certified
                </label>
                <label className="checkbox-lbl">
                  <input type="checkbox" checked={newProdGlutenFree} onChange={e=>setNewProdGlutenFree(e.target.checked)} />
                  🌾 Gluten Free
                </label>
                <label className="checkbox-lbl">
                  <input type="checkbox" checked={newProdVegan} onChange={e=>setNewProdVegan(e.target.checked)} />
                  🥑 Vegan Friendly
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Product</button>
              </div>
            </form>
          )}

          {/* EDIT PRODUCT FORM */}
          {editingProduct && (
            <form onSubmit={handleUpdateProductSubmit} className="admin-product-form slide-in-down">
              <div className="form-header">
                <h4>✏️ Editing: {editingProduct.name}</h4>
                <button type="button" className="close-form-btn" onClick={() => setEditingProduct(null)}><X size={18} /></button>
              </div>

              <div className="form-fields-grid">
                <div className="form-group">
                  <label>Product Name</label>
                  <input type="text" value={editingProduct.name} onChange={e=>setEditingProduct({...editingProduct, name: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={editingProduct.category} onChange={e=>setEditingProduct({...editingProduct, category: e.target.value})}>
                    <option>Fruits & Vegetables</option>
                    <option>Dairy & Cheese</option>
                    <option>Meat & Seafood</option>
                    <option>Bakery & Pastry</option>
                    <option>Organic & Wellness</option>
                    <option>Pantry & Wine</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Price ($)</label>
                  <input type="number" step="0.01" value={editingProduct.price} onChange={e=>setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})} required />
                </div>
                <div className="form-group">
                  <label>Original Price (Optional)</label>
                  <input type="number" step="0.01" value={editingProduct.originalPrice || ''} onChange={e=>setEditingProduct({...editingProduct, originalPrice: e.target.value ? parseFloat(e.target.value) : null})} />
                </div>
                <div className="form-group">
                  <label>Weight / Size</label>
                  <input type="text" value={editingProduct.weight} onChange={e=>setEditingProduct({...editingProduct, weight: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Stock Count</label>
                  <input type="number" value={editingProduct.stock} onChange={e=>setEditingProduct({...editingProduct, stock: parseInt(e.target.value)})} required />
                </div>
                <div className="form-group full-width">
                  <label>Image URL</label>
                  <input type="text" value={editingProduct.image} onChange={e=>setEditingProduct({...editingProduct, image: e.target.value})} />
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea value={editingProduct.description} onChange={e=>setEditingProduct({...editingProduct, description: e.target.value})} required />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setEditingProduct(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  <Save size={16} style={{ marginRight: '6px' }} />
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* CATALOG TABLE */}
          <div className="admin-table-container">
            <table className="admin-inventory-table">
              <thead>
                <tr>
                  <th>Thumbnail</th>
                  <th>Product Details</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>
                      <img src={p.image} alt={p.name} className="admin-table-thumb" />
                    </td>
                    <td>
                      <div className="tbl-prod-name">{p.name}</div>
                      <div className="tbl-prod-meta">Weight: {p.weight} | Origin: {p.origin}</div>
                    </td>
                    <td><span className="tbl-category-badge">{p.category}</span></td>
                    <td>
                      <strong>€{p.price.toFixed(2)}</strong>
                      {p.originalPrice && <span className="tbl-orig-price">€{p.originalPrice.toFixed(2)}</span>}
                    </td>
                    <td>
                      <span className={`tbl-stock-status ${p.stock <= 15 ? 'stock-low' : 'stock-good'}`}>
                        {p.stock} units
                      </span>
                    </td>
                    <td>
                      <div className="tbl-actions-row">
                        <button className="tbl-action-btn edit-btn" onClick={() => startEditProduct(p)} title="Edit">
                          <Edit size={14} />
                        </button>
                        <button className="tbl-action-btn delete-btn" onClick={() => deleteProduct(p.id)} title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CUSTOMER ORDERS PIPELINE */}
      {activeTab === 'orders' && (
        <div className="admin-orders-tab fade-in">
          <h3>Customer Orders Processing Pipeline ({orders.length})</h3>
          <p>Advance the statuses of live customer orders to simulate preparing items and delivery tracking.</p>

          {orders.length === 0 ? (
            <div className="empty-table-state">
              <ClipboardList size={30} color="#888" />
              <p>No checkout orders have been placed yet in this session.</p>
            </div>
          ) : (
            <div className="admin-orders-list-grid">
              {orders.map(order => (
                <div key={order.id} className="admin-order-process-card">
                  <div className="order-card-header">
                    <div>
                      <span className="order-id">{order.id}</span>
                      <span className="order-date">{order.date}</span>
                    </div>
                    <span className={`status-tag status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="order-card-body">
                    <div className="order-delivery-address">
                      <strong>Deliver to:</strong> {order.deliveryDetails.address}, {order.deliveryDetails.city} ({order.deliveryDetails.type})
                    </div>
                    
                    <div className="order-items-mini-list">
                      {order.items.map(item => (
                        <div key={item.id} className="mini-item-row">
                          <span>{item.quantity}x {item.name} ({item.weight})</span>
                          <span>€{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="order-card-price-summary">
                      <span>Total Paid: <strong>€{order.totals.total.toFixed(2)}</strong></span>
                      <span>Payment: {order.paymentDetails.type} ({order.paymentDetails.cardNumber})</span>
                    </div>
                  </div>

                  {order.status !== 'Delivered' ? (
                    <div className="order-card-footer">
                      <button 
                        className="btn btn-primary advance-status-btn"
                        onClick={() => advanceOrderStatus(order)}
                      >
                        <Play size={14} style={{ marginRight: '6px' }} />
                        {order.status === 'Placed' && 'Start Preparing Fresh Items'}
                        {order.status === 'Preparing' && 'Mark as Out for Delivery'}
                        {order.status === 'Out for Delivery' && 'Complete & Deliver'}
                      </button>
                    </div>
                  ) : (
                    <div className="order-card-footer completed-footer-label">
                      <span>Order successfully processed and delivered ✓</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
