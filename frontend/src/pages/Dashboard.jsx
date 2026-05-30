import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, Mail, Radio, Key, Plus, Trash2, ShieldCheck, 
  HelpCircle, Cpu, Layers, ExternalLink, Bot, Check, X,
  ChevronDown, ChevronUp
} from 'lucide-react';

const API_BASE = 'http://localhost:5000/api/v1';

export default function Dashboard() {
  const { user, token, logout, linkDiscord } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Discord Link Form
  const [discId, setDiscId] = useState('');
  const [discUser, setDiscUser] = useState('');
  const [linking, setLinking] = useState(false);
  const [linkError, setLinkError] = useState('');
  const [linkSuccess, setLinkSuccess] = useState('');

  // Service Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [serviceName, setServiceName] = useState('');
  const [serviceDesc, setServiceDesc] = useState('');
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState('');

  // Toast
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Guide Toggle State
  const [showGuide, setShowGuide] = useState(true);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const fetchServices = async () => {
    try {
      const res = await fetch(`${API_BASE}/services`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setServices(data.services);
      }
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [token]);

  const handleLinkDiscord = async (e) => {
    e.preventDefault();
    if (!discId.trim() || !discUser.trim()) {
      setLinkError('Please fill in both fields.');
      return;
    }

    setLinkError('');
    setLinkSuccess('');
    setLinking(true);

    const result = await linkDiscord(discId.trim(), discUser.trim());
    setLinking(false);

    if (result.success) {
      setLinkSuccess(result.message);
      setDiscId('');
      setDiscUser('');
      showToast('Discord integration linked successfully!');
    } else {
      setLinkError(result.message);
    }
  };

  const handleCreateService = async (e) => {
    e.preventDefault();
    if (!serviceName.trim()) {
      setModalError('Service name is required.');
      return;
    }

    setModalError('');
    setModalLoading(true);

    try {
      const res = await fetch(`${API_BASE}/services`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name: serviceName, description: serviceDesc })
      });
      const data = await res.json();

      if (data.success) {
        setServices(prev => [data.service, ...prev]);
        setServiceName('');
        setServiceDesc('');
        setModalOpen(false);
        showToast('Service created successfully!');
      } else {
        setModalError(data.message);
      }
    } catch (err) {
      setModalError('Could not connect to server.');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDeleteService = async (serviceId) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;

    try {
      const res = await fetch(`${API_BASE}/services/${serviceId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();

      if (data.success) {
        setServices(prev => prev.filter(s => s.id !== serviceId));
        showToast('Service deleted successfully.');
      } else {
        showToast(data.message, 'error');
      }
    } catch (err) {
      showToast('Server connection failed.', 'error');
    }
  };

  return (
    <div style={{ padding: '40px max(4%, 20px)', maxWidth: '1400px', margin: '0 auto' }}>
      
      {/* Toast Notification */}
      {toast.show && (
        <div className="toast" style={{ 
          background: toast.type === 'error' ? 'hsl(var(--error))' : 'hsl(var(--primary))',
          color: '#fff'
        }}>
          {toast.type === 'error' ? '⚠️' : '✓'} {toast.message}
        </div>
      )}

      {/* Header Widget */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
            Workspace <span className="text-gradient">Dashboard</span>
          </h1>
          <p style={{ color: 'hsl(var(--text-secondary))', marginTop: '4px' }}>Welcome back, {user.username}! Manage your services and integrations.</p>
        </div>
        <button onClick={logout} className="btn btn-secondary">
          Sign Out
        </button>
      </div>

      {/* Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px', alignItems: 'start' }}>
        
        {/* Profile Card & Discord Linker */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* User Profile Card */}
          <div className="glass-panel" style={{ padding: '30px' }}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <User size={20} className="text-gradient" /> Profile Information
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: 'hsl(var(--text-secondary))', display: 'flex' }}><User size={16} /></span>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'hsl(var(--text-muted))' }}>Username</div>
                  <div style={{ fontWeight: '600' }}>{user.username}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: 'hsl(var(--text-secondary))', display: 'flex' }}><Mail size={16} /></span>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'hsl(var(--text-muted))' }}>Email Address</div>
                  <div style={{ fontWeight: '600' }}>{user.email}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: 'hsl(var(--text-secondary))', display: 'flex' }}><Bot size={16} /></span>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'hsl(var(--text-muted))' }}>Discord Integration</div>
                  <div style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
                    {user.discordId ? (
                      <>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'hsl(var(--success))' }}></span>
                        <span>Linked (@{user.discordUsername})</span>
                      </>
                    ) : (
                      <>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'hsl(var(--error))' }}></span>
                        <span style={{ color: 'hsl(var(--text-muted))' }}>Unlinked</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Discord Manual Linker Form */}
          {!user.discordId && (
            <div className="glass-panel-accent" style={{ padding: '30px' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Bot size={20} /> Link Discord Profile
              </h3>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.88rem', marginBottom: '20px' }}>
                Link your account here to activate slash commands directly from Discord!
              </p>

              {linkError && (
                <div style={{ padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'hsl(var(--error) / 0.15)', border: '1px solid hsl(var(--error) / 0.3)', color: 'hsl(var(--error))', fontSize: '0.8rem', marginBottom: '16px' }}>
                  {linkError}
                </div>
              )}

              {linkSuccess && (
                <div style={{ padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'hsl(var(--success) / 0.15)', border: '1px solid hsl(var(--success) / 0.3)', color: 'hsl(var(--success))', fontSize: '0.8rem', marginBottom: '16px' }}>
                  {linkSuccess}
                </div>
              )}

              <form onSubmit={handleLinkDiscord}>
                <div className="input-group" style={{ marginBottom: '12px' }}>
                  <label className="input-label" htmlFor="discUser">Discord Username</label>
                  <input
                    id="discUser"
                    className="input-field"
                    type="text"
                    placeholder="e.g. janesmith"
                    value={discUser}
                    onChange={(e) => setDiscUser(e.target.value)}
                    disabled={linking}
                  />
                </div>

                <div className="input-group" style={{ marginBottom: '20px' }}>
                  <label className="input-label" htmlFor="discId">Discord User ID</label>
                  <input
                    id="discId"
                    className="input-field"
                    type="text"
                    placeholder="e.g. 184592035985039201"
                    value={discId}
                    onChange={(e) => setDiscId(e.target.value)}
                    disabled={linking}
                  />
                </div>

                <button className="btn btn-primary" type="submit" disabled={linking} style={{ width: '100%' }}>
                  {linking ? 'Linking...' : 'Connect Discord'}
                </button>
              </form>
            </div>
          )}

          {/* Discord Bot Guide */}
          <div className="glass-panel" style={{ padding: '30px' }}>
            <div 
              onClick={() => setShowGuide(!showGuide)} 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                cursor: 'pointer',
                marginBottom: showGuide ? '16px' : '0'
              }}
            >
              <h3 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Cpu size={20} className="text-gradient" /> Bot Command Guide
              </h3>
              <span style={{ color: 'hsl(var(--text-secondary))', display: 'flex' }}>
                {showGuide ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </span>
            </div>

            {showGuide && (
              <>
                <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.88rem', marginBottom: '20px' }}>
                  Your server bot features three custom interactive slash commands. Use them inside your server channels:
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ background: 'hsl(var(--bg-secondary))', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border-glass))' }}>
                    <div style={{ fontFamily: 'monospace', fontWeight: '700', fontSize: '0.85rem', color: 'hsl(var(--primary-hover))' }}>/ppcreateuser</div>
                    <div style={{ fontSize: '0.8rem', color: 'hsl(var(--text-secondary))', marginTop: '4px' }}>Register a database user and instantly link your Discord profile. *(Private Ephemeral Response)*</div>
                  </div>

                  <div style={{ background: 'hsl(var(--bg-secondary))', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border-glass))' }}>
                    <div style={{ fontFamily: 'monospace', fontWeight: '700', fontSize: '0.85rem', color: 'hsl(var(--primary-hover))' }}>/ppcreateservice</div>
                    <div style={{ fontSize: '0.8rem', color: 'hsl(var(--text-secondary))', marginTop: '4px' }}>Registers a service linked to your profile in the database.</div>
                  </div>

                  <div style={{ background: 'hsl(var(--bg-secondary))', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid hsl(var(--border-glass))' }}>
                    <div style={{ fontFamily: 'monospace', fontWeight: '700', fontSize: '0.85rem', color: 'hsl(var(--primary-hover))' }}>/ppgetuser</div>
                    <div style={{ fontSize: '0.8rem', color: 'hsl(var(--text-secondary))', marginTop: '4px' }}>Retrieves user profile and service listings (by username, or self Discord linkage).</div>
                  </div>
                </div>
              </>
            )}
          </div>

        </div>

        {/* Services Manager */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          <div className="glass-panel" style={{ padding: '30px', minHeight: '500px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h3 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Layers size={20} className="text-gradient" /> Managed Services
                </h3>
                <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))', fontWeight: '600' }}>
                  Total: {services.length} active
                </span>
              </div>
              
              <button onClick={() => setModalOpen(true)} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                <Plus size={16} /> Create
              </button>
            </div>

            {loading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px' }}>
                <div className="spinner" />
              </div>
            ) : services.length === 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'hsl(var(--text-muted))' }}>
                <Layers size={48} style={{ marginBottom: '16px', opacity: '0.5' }} />
                <p style={{ fontWeight: '500' }}>No active services found</p>
                <p style={{ fontSize: '0.8rem', textAlign: 'center', maxWidth: '280px', marginTop: '4px' }}>
                  Create one using the button above or invoke the bot command <code style={{ color: 'hsl(var(--primary))' }}>/ppcreateservice</code> in Discord!
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {services.map(service => (
                  <div key={service.id} className="glass-panel" style={{ 
                    padding: '20px', 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    background: 'hsl(var(--bg-secondary) / 0.4)',
                    borderColor: 'hsl(var(--border-glass))'
                  }}>
                    <div style={{ paddingRight: '16px' }}>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: '600', marginBottom: '4px' }}>{service.name}</h4>
                      <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem' }}>
                        {service.description || '*No description provided.*'}
                      </p>
                      <div style={{ fontSize: '0.7rem', color: 'hsl(var(--text-muted))', marginTop: '8px' }}>
                        ID: #{service.id} • Created: {new Date(service.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <button 
                      onClick={() => handleDeleteService(service.id)} 
                      style={{ 
                        background: 'transparent',
                        color: 'hsl(var(--error) / 0.8)',
                        cursor: 'pointer',
                        padding: '8px',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'hsl(var(--error) / 0.15)';
                        e.currentTarget.style.color = 'hsl(var(--error))';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'hsl(var(--error) / 0.8)';
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Modal for Service Creation */}
      {modalOpen && (
        <div style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div className="glass-panel" style={{ 
            width: '100%', 
            maxWidth: '500px', 
            padding: '30px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.8)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.25rem' }}>Create New Service</h3>
              <button 
                onClick={() => setModalOpen(false)} 
                style={{ background: 'transparent', color: 'hsl(var(--text-muted))', cursor: 'pointer', display: 'flex' }}
              >
                <X size={20} />
              </button>
            </div>

            {modalError && (
              <div style={{ padding: '10px 12px', borderRadius: 'var(--radius-sm)', background: 'hsl(var(--error) / 0.15)', border: '1px solid hsl(var(--error) / 0.3)', color: 'hsl(var(--error))', fontSize: '0.8rem', marginBottom: '16px' }}>
                {modalError}
              </div>
            )}

            <form onSubmit={handleCreateService}>
              <div className="input-group">
                <label className="input-label" htmlFor="sName">Service Name</label>
                <input
                  id="sName"
                  className="input-field"
                  type="text"
                  placeholder="e.g. AWS Cloud Deployment"
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  disabled={modalLoading}
                  required
                />
              </div>

              <div className="input-group" style={{ marginBottom: '24px' }}>
                <label className="input-label" htmlFor="sDesc">Description</label>
                <textarea
                  id="sDesc"
                  className="input-field"
                  placeholder="Provide a detailed description of this service..."
                  value={serviceDesc}
                  onChange={(e) => setServiceDesc(e.target.value)}
                  disabled={modalLoading}
                  style={{ minHeight: '100px', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  type="button" 
                  onClick={() => setModalOpen(false)} 
                  className="btn btn-secondary" 
                  style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                  disabled={modalLoading}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                  disabled={modalLoading}
                >
                  {modalLoading ? 'Creating...' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
