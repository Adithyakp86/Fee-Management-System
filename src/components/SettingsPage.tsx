import React, { useState } from 'react';
import '../App.css';

const SettingsPage: React.FC = () => {
  const [profile, setProfile] = useState({
    fullName: 'Admin User',
    email: 'admin@feemanagement.com',
    phone: '+1 (555) 123-4567',
    position: 'System Administrator'
  });

  const [feeSettings, setFeeSettings] = useState({
    feeCycle: 'quarterly',
    dueDays: 30,
    lateFee: 5,
    emailReminder: true,
    smsReminder: false
  });

  const [systemSettings, setSystemSettings] = useState({
    institutionName: 'University of Excellence',
    institutionCode: 'UOE',
    currency: 'USD',
    dateFormat: 'DD/MM/YYYY',
    autoBackup: true,
    auditLog: true
  });

  const [securitySettings, setSecuritySettings] = useState({
    passwordMinLength: 8,
    passwordComplexity: 'medium',
    sessionTimeout: 30,
    twoFactorAuth: false,
    ipRestriction: false
  });

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleFeeSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFeeSettings({ ...feeSettings, [name]: val });
  };

  const handleSystemSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setSystemSettings({ ...systemSettings, [name]: val });
  };

  const handleSecuritySettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setSecuritySettings({ ...securitySettings, [name]: val });
  };

  return (
    <div className="settings-content">
      <div className="container">
        <div className="page-header">
          <h1><i className="fas fa-cog"></i> System Settings</h1>
        </div>

        <div className="settings-grid">
          {/* Profile Settings */}
          <div className="settings-card">
            <h3><i className="fas fa-user"></i> Profile Settings</h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Profile settings updated successfully!'); }}>
              <div className="form-group">
                <label htmlFor="fullName"><i className="fas fa-user"></i> Full Name</label>
                <input 
                  type="text" 
                  id="fullName" 
                  name="fullName" 
                  value={profile.fullName} 
                  onChange={handleProfileChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email"><i className="fas fa-envelope"></i> Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={profile.email} 
                  onChange={handleProfileChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone"><i className="fas fa-phone"></i> Phone</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  value={profile.phone} 
                  onChange={handleProfileChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="position"><i className="fas fa-briefcase"></i> Position</label>
                <input 
                  type="text" 
                  id="position" 
                  name="position" 
                  value={profile.position} 
                  onChange={handleProfileChange}
                />
              </div>
              <button type="submit" className="btn btn-primary">Update Profile</button>
            </form>
          </div>

          {/* Fee Settings */}
          <div className="settings-card">
            <h3><i className="fas fa-dollar-sign"></i> Fee Settings</h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Fee settings updated successfully!'); }}>
              <div className="form-group">
                <label htmlFor="feeCycle"><i className="fas fa-calendar-alt"></i> Fee Cycle</label>
                <select 
                  id="feeCycle" 
                  name="feeCycle" 
                  value={feeSettings.feeCycle} 
                  onChange={handleFeeSettingsChange}
                >
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="semesterly">Semesterly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="dueDays"><i className="fas fa-clock"></i> Due Days</label>
                <input 
                  type="number" 
                  id="dueDays" 
                  name="dueDays" 
                  value={feeSettings.dueDays} 
                  min="1"
                  onChange={handleFeeSettingsChange}
                />
                <small>Number of days after which fees are considered overdue</small>
              </div>
              <div className="form-group">
                <label htmlFor="lateFee"><i className="fas fa-percentage"></i> Late Fee Percentage</label>
                <input 
                  type="number" 
                  id="lateFee" 
                  name="lateFee" 
                  value={feeSettings.lateFee} 
                  min="0" 
                  max="100" 
                  step="0.1"
                  onChange={handleFeeSettingsChange}
                />
                <small>Percentage of late fee charged after due date</small>
              </div>
              <div className="form-group checkbox-group">
                <input 
                  type="checkbox" 
                  id="emailReminder" 
                  name="emailReminder" 
                  checked={feeSettings.emailReminder} 
                  onChange={handleFeeSettingsChange}
                />
                <label htmlFor="emailReminder">Send email reminders for pending fees</label>
              </div>
              <div className="form-group checkbox-group">
                <input 
                  type="checkbox" 
                  id="smsReminder" 
                  name="smsReminder" 
                  checked={feeSettings.smsReminder} 
                  onChange={handleFeeSettingsChange}
                />
                <label htmlFor="smsReminder">Send SMS reminders for pending fees</label>
              </div>
              <button type="submit" className="btn btn-primary">Save Fee Settings</button>
            </form>
          </div>

          {/* System Settings */}
          <div className="settings-card">
            <h3><i className="fas fa-sliders-h"></i> System Settings</h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('System settings updated successfully!'); }}>
              <div className="form-group">
                <label htmlFor="institutionName"><i className="fas fa-school"></i> Institution Name</label>
                <input 
                  type="text" 
                  id="institutionName" 
                  name="institutionName" 
                  value={systemSettings.institutionName} 
                  onChange={handleSystemSettingsChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="institutionCode"><i className="fas fa-hashtag"></i> Institution Code</label>
                <input 
                  type="text" 
                  id="institutionCode" 
                  name="institutionCode" 
                  value={systemSettings.institutionCode} 
                  onChange={handleSystemSettingsChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="currency"><i className="fas fa-coins"></i> Currency</label>
                <select 
                  id="currency" 
                  name="currency" 
                  value={systemSettings.currency} 
                  onChange={handleSystemSettingsChange}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="INR">INR (₹)</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="dateFormat"><i className="fas fa-calendar"></i> Date Format</label>
                <select 
                  id="dateFormat" 
                  name="dateFormat" 
                  value={systemSettings.dateFormat} 
                  onChange={handleSystemSettingsChange}
                >
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
              <div className="form-group checkbox-group">
                <input 
                  type="checkbox" 
                  id="autoBackup" 
                  name="autoBackup" 
                  checked={systemSettings.autoBackup} 
                  onChange={handleSystemSettingsChange}
                />
                <label htmlFor="autoBackup">Enable automatic daily backups</label>
              </div>
              <div className="form-group checkbox-group">
                <input 
                  type="checkbox" 
                  id="auditLog" 
                  name="auditLog" 
                  checked={systemSettings.auditLog} 
                  onChange={handleSystemSettingsChange}
                />
                <label htmlFor="auditLog">Enable audit logging</label>
              </div>
              <button type="submit" className="btn btn-primary">Save System Settings</button>
            </form>
          </div>

          {/* Security Settings */}
          <div className="settings-card">
            <h3><i className="fas fa-shield-alt"></i> Security Settings</h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Security settings updated successfully!'); }}>
              <div className="form-group">
                <label htmlFor="passwordMinLength"><i className="fas fa-key"></i> Minimum Password Length</label>
                <input 
                  type="number" 
                  id="passwordMinLength" 
                  name="passwordMinLength" 
                  value={securitySettings.passwordMinLength} 
                  min="6"
                  onChange={handleSecuritySettingsChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="passwordComplexity"><i className="fas fa-lock"></i> Password Complexity</label>
                <select 
                  id="passwordComplexity" 
                  name="passwordComplexity" 
                  value={securitySettings.passwordComplexity} 
                  onChange={handleSecuritySettingsChange}
                >
                  <option value="low">Low (letters and numbers)</option>
                  <option value="medium">Medium (letters, numbers, special chars)</option>
                  <option value="high">High (uppercase, lowercase, numbers, special chars)</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="sessionTimeout"><i className="fas fa-hourglass-half"></i> Session Timeout (minutes)</label>
                <input 
                  type="number" 
                  id="sessionTimeout" 
                  name="sessionTimeout" 
                  value={securitySettings.sessionTimeout} 
                  min="5"
                  onChange={handleSecuritySettingsChange}
                />
              </div>
              <div className="form-group checkbox-group">
                <input 
                  type="checkbox" 
                  id="twoFactorAuth" 
                  name="twoFactorAuth" 
                  checked={securitySettings.twoFactorAuth} 
                  onChange={handleSecuritySettingsChange}
                />
                <label htmlFor="twoFactorAuth">Enable two-factor authentication</label>
              </div>
              <div className="form-group checkbox-group">
                <input 
                  type="checkbox" 
                  id="ipRestriction" 
                  name="ipRestriction" 
                  checked={securitySettings.ipRestriction} 
                  onChange={handleSecuritySettingsChange}
                />
                <label htmlFor="ipRestriction">Restrict access by IP address</label>
              </div>
              <button type="submit" className="btn btn-primary">Save Security Settings</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;