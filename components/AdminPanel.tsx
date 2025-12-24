
import React, { useState, useEffect } from 'react';
import { Plus, Trash2, List, ShieldAlert, Check, Lock, ShieldCheck } from 'lucide-react';
import { Certificate } from '../types';
import { certificateService } from '../services/certificateService';

const AdminPanel: React.FC = () => {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [formData, setFormData] = useState<Partial<Certificate>>({
    id: Math.floor(100000 + Math.random() * 900000).toString(), // Simple numeric ID
    issueDate: new Date().toISOString().split('T')[0],
    issuer: 'CertiTrust Academy'
  });

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const loadData = () => {
    setCerts(certificateService.getAllCertificates());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock admin password for "only admin can register"
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid Administrator Access Key');
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this certificate?')) {
      certificateService.deleteCertificate(id);
      loadData();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.id && formData.fullName && formData.courseName) {
      certificateService.addCertificate(formData as Certificate);
      loadData();
      setShowAddForm(false);
      setFormData({
        id: Math.floor(100000 + Math.random() * 900000).toString(),
        issueDate: new Date().toISOString().split('T')[0],
        issuer: 'CertiTrust Academy'
      });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-3xl shadow-2xl border border-gray-100">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mx-auto mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Admin Authentication</h2>
          <p className="text-gray-500 text-sm mt-2">Only authorized administrators can register new certificates.</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Access Key</label>
            <input 
              type="password" 
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          {loginError && <p className="text-red-500 text-xs font-medium">{loginError}</p>}
          <button 
            type="submit"
            className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            Authenticate
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-gray-400">Hint: Use 'admin123' for prototype testing</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            Admin Dashboard
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-bold uppercase tracking-widest">Active</span>
          </h2>
          <p className="text-gray-500">Authorized: haaruun hassan nur (Director)</p>
        </div>
        <div className="flex gap-3">
           <button 
            onClick={() => setIsAuthenticated(false)}
            className="px-4 py-3 text-gray-500 hover:text-red-600 font-semibold transition-colors"
          >
            Logout
          </button>
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
          >
            {showAddForm ? <List className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            {showAddForm ? 'View Registry' : 'New Credential'}
          </button>
        </div>
      </div>

      {showAddForm ? (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-300 mx-auto">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Plus className="text-blue-600 w-5 h-5" />
            Issue Professional Credential
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1 uppercase text-[10px] tracking-widest">Certificate ID</label>
                <input 
                  type="text" 
                  value={formData.id} 
                  onChange={e => setFormData({...formData, id: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1 uppercase text-[10px] tracking-widest">Issue Date</label>
                <input 
                  type="date" 
                  value={formData.issueDate} 
                  onChange={e => setFormData({...formData, issueDate: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1 uppercase text-[10px] tracking-widest">Recipient Full Name</label>
              <input 
                type="text" 
                placeholder="Ex: Alexander Pierce"
                onChange={e => setFormData({...formData, fullName: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1 uppercase text-[10px] tracking-widest">Academic Program / Course</label>
              <input 
                type="text" 
                placeholder="Ex: Master of Science in Engineering"
                onChange={e => setFormData({...formData, courseName: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1 uppercase text-[10px] tracking-widest">Institution</label>
                <input 
                  type="text" 
                  value={formData.issuer} 
                  onChange={e => setFormData({...formData, issuer: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1 uppercase text-[10px] tracking-widest">Grade</label>
                <input 
                  type="text" 
                  placeholder="e.g. A+"
                  onChange={e => setFormData({...formData, grade: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              Register Credential in Database
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Full Name</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Course</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {certs.map((cert) => (
                  <tr key={cert.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm px-2 py-1 bg-blue-50 text-blue-700 rounded font-bold">{cert.id}</span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{cert.fullName}</td>
                    <td className="px-6 py-4 text-gray-600">{cert.courseName}</td>
                    <td className="px-6 py-4 text-gray-500">{cert.issueDate}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleDelete(cert.id)}
                        className="text-gray-300 hover:text-red-600 p-2 transition-colors opacity-0 group-hover:opacity-100"
                        title="Delete record"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
                {certs.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-2 text-gray-400">
                        <ShieldAlert className="w-12 h-12" />
                        <p>No active credentials found.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
