import React, { useState } from 'react';
import axios from 'axios';
import { 
  Building2, 
  MapPin, 
  Calendar, 
  Search, 
  Globe, 
  CheckCircle, 
  FileText,
  Users,
  Briefcase,
  ExternalLink,
  AlertCircle,
  Shield,
  Phone,
  Mail,
  Link as LinkIcon
} from 'lucide-react';
import '../styles/search.css';

const Searchbar = () => {
  const [query, setQuery] = useState('');
  const [companyData, setCompanyData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!query.trim()) {
      setError('Please enter a GST number or company name');
      return;
    }

    setLoading(true);
    setError('');
    setCompanyData(null);

    try {
      const response = await axios.post('http://localhost:5000/api/company/search', {
        query: query.trim()
      });

      if (response.data.success) {
        const data = response.data.data;
        
        // Format the data for display
        const formattedData = {
          // Basic Info
          name: data.name || 'Not Available',
          legalName: data.legalName || data.name,
          gstNumber: data.gstNumber || 'Not Applicable',
          cinNumber: data.cinNumber || 'Not Available',
          
          // Location
          location: formatLocation(data.location),
          fullAddress: data.fullAddress || data.location,
          
          // Dates
          establishedDate: formatDate(data.establishedDate),
          registrationDate: formatDate(data.registrationDate),
          
          // Contact
          website: data.website || data.officialLink,
          phone: data.phone || 'Not Available',
          email: data.email || 'Not Available',
          
          // Business Info
          status: data.status || 'Active',
          businessType: data.businessType || 'Not Specified',
          industry: data.industry || 'Not Specified',
          
          // Additional
          source: data.source || 'Multiple Sources',
          additionalInfo: data.additionalInfo || {},
          note: data.note || '',
          
          // Job Openings (if any)
          jobOpenings: data.jobOpenings || []
        };

        setCompanyData(formattedData);
        
        // Add to search history
        setSearchHistory(prev => [
          { query, timestamp: new Date(), data: formattedData },
          ...prev.slice(0, 9)
        ]);
        
      } else {
        setError(response.data.message || 'Company not found');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Search failed. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatLocation = (location) => {
    if (!location) return 'Location not available';
    if (typeof location === 'string') return location;
    
    // Handle object location
    if (location.bnm || location.st || location.loc) {
      return `${location.bnm || ''} ${location.st || ''}, ${location.loc || ''}, ${location.city || ''}, ${location.state || ''} - ${location.pncd || ''}`.trim();
    }
    
    return JSON.stringify(location);
  };

  const formatDate = (date) => {
    if (!date) return 'Date not available';
    
    if (typeof date === 'string') {
      // Try to parse date string
      const parsed = new Date(date);
      if (!isNaN(parsed.getTime())) {
        return parsed.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'long',
          year: 'numeric'
        });
      }
      return date;
    }
    
    return date;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo-section">
            <Building2 className="logo-icon" size={32} />
            <div>
              <h1 className="app-title">Professional Company Search</h1>
              <p className="app-subtitle">
                Access verified company details from official registries worldwide
              </p>
            </div>
          </div>
          
          <div className="header-badges">
            <span className="badge badge-success">
              <CheckCircle size={14} /> Live Data
            </span>
            <span className="badge badge-info">
              <Shield size={14} /> Verified Sources
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Search Section */}
        <div className="search-section">
          <div className="search-card">
            <h2 className="search-title">
              <Search className="title-icon" size={24} />
              Search Company Database
            </h2>
            
            <form onSubmit={handleSearch} className="search-form">
              <div className="form-group">
                <label className="form-label">
                  Enter GST Number or Company Name
                </label>
                <div className="input-with-examples">
                  <div className="input-wrapper">
                    <Building2 className="input-icon" size={20} />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="e.g., 27AABCU9603R1ZX or 'Infosys Limited'"
                      className="search-input"
                      disabled={loading}
                    />
                    {loading && (
                      <div className="loading-spinner"></div>
                    )}
                  </div>
                  <div className="input-examples">
                    <span className="example-tag" onClick={() => setQuery('27AABCU9603R1ZX')}>
                      GST Example
                    </span>
                    <span className="example-tag" onClick={() => setQuery('Infosys Limited')}>
                      Company Example
                    </span>
                    <span className="example-tag" onClick={() => setQuery('TCS')}>
                      TCS Example
                    </span>
                  </div>
                </div>
                
                <div className="search-info">
                  <p className="info-text">
                    <CheckCircle size={14} /> Searches: GST Portal • MCA India • LinkedIn • Official Registries
                  </p>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="search-button"
                disabled={loading || !query.trim()}
              >
                <Search size={18} />
                {loading ? 'Searching Official Records...' : 'Search Company'}
              </button>
            </form>
            
            {error && (
              <div className="error-alert">
                <AlertCircle size={20} />
                <span>{error}</span>
              </div>
            )}
          </div>
        </div>

        {/* Results Section */}
        {companyData && (
          <div className="results-section">
            {/* Company Header Card */}
            <div className="company-header-card">
              <div className="company-basic-info">
                <div className="company-logo-placeholder">
                  <Building2 size={40} />
                </div>
                <div className="company-main-details">
                  <div className="company-name-row">
                    <h2 className="company-name">{companyData.name}</h2>
                    <span className={`status-badge status-${companyData.status.toLowerCase()}`}>
                      {companyData.status}
                    </span>
                  </div>
                  
                  {companyData.legalName !== companyData.name && (
                    <p className="company-legal-name">
                      <FileText size={14} /> Legal Name: {companyData.legalName}
                    </p>
                  )}
                  
                  <div className="company-quick-info">
                    <span className="quick-info-item">
                      <Building2 size={14} /> {companyData.businessType}
                    </span>
                    <span className="quick-info-item">
                      <Briefcase size={14} /> {companyData.industry}
                    </span>
                    <span className="quick-info-item">
                      <Users size={14} /> Verified Entity
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="company-source-info">
                <span className="source-tag">
                  Source: {companyData.source}
                </span>
                <span className="timestamp">
                  Retrieved: {new Date().toLocaleTimeString()}
                </span>
              </div>
            </div>

            {/* Main Details Grid */}
            <div className="details-grid">
              {/* Registration Details */}
              <div className="detail-card">
                <h3 className="detail-card-title">
                  <Shield size={20} /> Registration Details
                </h3>
                <div className="detail-list">
                  <div className="detail-item">
                    <span className="detail-label">GST Number:</span>
                    <span className="detail-value">
                      {companyData.gstNumber}
                      {companyData.gstNumber !== 'Not Applicable' && (
                        <button 
                          onClick={() => copyToClipboard(companyData.gstNumber)}
                          className="copy-button"
                        >
                          Copy
                        </button>
                      )}
                    </span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">CIN Number:</span>
                    <span className="detail-value">{companyData.cinNumber}</span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">Business Type:</span>
                    <span className="detail-value">{companyData.businessType}</span>
                  </div>
                </div>
              </div>

              {/* Location Details */}
              <div className="detail-card detail-card-wide">
                <h3 className="detail-card-title">
                  <MapPin size={20} /> Registered Location
                </h3>
                <div className="location-details">
                  <div className="location-text">
                    {companyData.fullAddress.split('\n').map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                  <div className="location-actions">
                    <a 
                      href={`https://www.google.com/maps/search/${encodeURIComponent(companyData.location)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="map-link"
                    >
                      <MapPin size={16} /> View on Map
                    </a>
                  </div>
                </div>
              </div>

              {/* Establishment Details */}
              <div className="detail-card">
                <h3 className="detail-card-title">
                  <Calendar size={20} /> Establishment Details
                </h3>
                <div className="detail-list">
                  <div className="detail-item">
                    <span className="detail-label">Established Date:</span>
                    <span className="detail-value highlight">
                      {companyData.establishedDate}
                    </span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">Registration Date:</span>
                    <span className="detail-value">{companyData.registrationDate}</span>
                  </div>
                  
                  {companyData.additionalInfo && companyData.additionalInfo.stateJurisdiction && (
                    <div className="detail-item">
                      <span className="detail-label">State Jurisdiction:</span>
                      <span className="detail-value">{companyData.additionalInfo.stateJurisdiction}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Contact & Website */}
              <div className="detail-card">
                <h3 className="detail-card-title">
                  <Globe size={20} /> Contact & Website
                </h3>
                <div className="detail-list">
                  <div className="detail-item">
                    <span className="detail-label">Official Website:</span>
                    <span className="detail-value">
                      {companyData.website && companyData.website !== 'Not Available' ? (
                        <a 
                          href={companyData.website.startsWith('http') ? companyData.website : `https://${companyData.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="website-link"
                        >
                          <LinkIcon size={14} /> {companyData.website}
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        'Not Available'
                      )}
                    </span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">Phone:</span>
                    <span className="detail-value">
                      {companyData.phone}
                      {companyData.phone !== 'Not Available' && (
                        <a href={`tel:${companyData.phone}`} className="contact-link">
                          <Phone size={14} />
                        </a>
                      )}
                    </span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">
                      {companyData.email}
                      {companyData.email !== 'Not Available' && (
                        <a href={`mailto:${companyData.email}`} className="contact-link">
                          <Mail size={14} />
                        </a>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              {companyData.additionalInfo && Object.keys(companyData.additionalInfo).length > 0 && (
                <div className="detail-card detail-card-wide">
                  <h3 className="detail-card-title">
                    <FileText size={20} /> Additional Information
                  </h3>
                  <div className="additional-info-grid">
                    {Object.entries(companyData.additionalInfo).map(([key, value]) => (
                      <div key={key} className="additional-info-item">
                        <span className="info-label">
                          {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                        </span>
                        <span className="info-value">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button className="action-button primary">
                <ExternalLink size={18} />
                Open in GST Portal
              </button>
              
              <button className="action-button secondary">
                <FileText size={18} />
                Download Certificate
              </button>
              
              <button className="action-button outline">
                <LinkIcon size={18} />
                Share Details
              </button>
            </div>
          </div>
        )}

        {/* Search History */}
        {searchHistory.length > 0 && (
          <div className="history-section">
            <h3 className="section-title">
              <Calendar size={20} /> Recent Searches
            </h3>
            <div className="history-grid">
              {searchHistory.map((search, index) => (
                <div key={index} className="history-card" onClick={() => setQuery(search.query)}>
                  <div className="history-company">
                    <Building2 size={16} />
                    <span className="history-query">{search.query}</span>
                  </div>
                  <div className="history-details">
                    <span className="history-name">{search.data.name}</span>
                    <span className="history-time">
                      {new Date(search.timestamp).toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <p className="footer-text">
            <Shield size={16} /> Data sourced from official government registries and verified sources
          </p>
          <p className="footer-disclaimer">
            This information is for reference purposes only. Please verify with official sources.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Searchbar;