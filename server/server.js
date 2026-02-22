const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
connectDatabase = require("./config/connectDatabase");
const userRoute = require("./routes/userRoute");
const company=require('./routes/companyRoutes');
//  dotenv.config();
dotenv.config({ path: path.join(__dirname, "config/.env") });

connectDatabase();

const app = express();
 
app.use(cors());
app.use(express.json());


app.use("/api/user", userRoute);
app.use('/api/company',company)
 
const port = process.env.PORT;
const node= process.env.NODE_ENV

app.listen(port, () => {
  console.log( 
    `app is listening on port ${port} in ${node} mode`
  );
}); 

// const express = require('express');
// const cors = require('cors');
// const axios = require('axios');
// const cheerio = require('cheerio');
// require('dotenv').config();

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes

// // 1. Main Search Endpoint
// app.post('/api/company/search', async (req, res) => {
//     try {
//         const { query } = req.body;

//         if (!query || query.trim() === '') {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Please enter a GST number or company name'
//             });
//         }

//         console.log(`🔍 Searching for: ${query}`);

//         // Clean the query
//         const cleanQuery = query.trim().toUpperCase();
        
//         // Determine if it's GST number or company name
//         const isGST = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(cleanQuery);
        
//         let companyData;

//         if (isGST) {
//             // Search by GST number
//             companyData = await searchByGSTNumber(cleanQuery);
//         } else {
//             // Search by company name
//             companyData = await searchByCompanyName(cleanQuery);
//         }

//         // If primary search fails, try alternative methods
//         if (!companyData || !companyData.name) {
//             companyData = await searchAlternativeSources(cleanQuery, isGST);
//         }

//         if (!companyData || !companyData.name) {
//             return res.status(404).json({
//                 success: false,
//                 message: 'Company not found. Please verify the GST number or company name.'
//             });
//         }

//         res.json({
//             success: true,
//             data: companyData,
//             source: companyData.source || 'Multiple Sources'
//         });

//     } catch (error) {
//         console.error('Search error:', error);
//         res.status(500).json({
//             success: false,
//             message: 'Search failed. Please try again.',
//             error: error.message
//         });
//     }
// });

// // 2. Search by GST Number (Official Indian GST API)
// async function searchByGSTNumber(gstNumber) {
//     try {
//         console.log(`🇮🇳 Searching GST Database: ${gstNumber}`);
        
//         // Method 1: Official GST Portal (requires proper handling)
//         const gstData = await searchGSTPortal(gstNumber);
//         if (gstData) return gstData;

//         // Method 2: Razorpay GST API (reliable)
//         const razorpayData = await searchRazorpayGST(gstNumber);
//         if (razorpayData) return razorpayData;

//         // Method 3: ClearTax GST API
//         const clearTaxData = await searchClearTaxGST(gstNumber);
//         if (clearTaxData) return clearTaxData;

//         return null;
//     } catch (error) {
//         console.error('GST search error:', error);
//         return null;
//     }
// }

// // 3. Search GST Portal (Official)
// async function searchGSTPortal(gstNumber) {
//     try {
//         // Official GST API endpoint
//         // Note: This requires proper API access
//         const response = await axios.get(`https://commonapi.mastersindia.co/gstin/${gstNumber}`, {
//             headers: {
//                 'Authorization': `Bearer ${process.env.GST_API_KEY}`,
//                 'client_id': process.env.GST_CLIENT_ID
//             }
//         });

//         if (response.data && response.data.data) {
//             const data = response.data.data;
//             return {
//                 name: data.tradeName || data.legalName,
//                 legalName: data.legalName,
//                 gstNumber: gstNumber,
//                 location: formatAddress(data),
//                 establishedDate: formatDate(data.registrationDate),
//                 registrationDate: data.registrationDate,
//                 status: data.status || 'Active',
//                 businessType: data.businessType,
//                 officialLink: `https://www.gst.gov.in/search/search-taxpayer?gstin=${gstNumber}`,
//                 source: 'GST Portal (Official)',
//                 additionalInfo: {
//                     stateJurisdiction: data.stateJurisdiction,
//                     centerJurisdiction: data.centerJurisdiction,
//                     taxPayerType: data.taxPayerType
//                 }
//             };
//         }
//         return null;
//     } catch (error) {
//         console.error('GST Portal API error:', error.message);
//         return null;
//     }
// }

// // 4. Razorpay GST API
// async function searchRazorpayGST(gstNumber) {
//     try {
//         const response = await axios.get(`https://api.razorpay.com/v1/gst/${gstNumber}`, {
//             auth: {
//                 username: process.env.RAZORPAY_KEY_ID,
//                 password: process.env.RAZORPAY_KEY_SECRET
//             }
//         });

//         if (response.data) {
//             const data = response.data;
//             return {
//                 name: data.trade_name || data.legal_name,
//                 legalName: data.legal_name,
//                 gstNumber: gstNumber,
//                 location: data.address || `${data.location}, ${data.state_code}`,
//                 establishedDate: data.registration_date,
//                 status: data.status,
//                 businessType: data.business_type,
//                 officialLink: data.business_website,
//                 source: 'Razorpay GST API'
//             };
//         }
//         return null;
//     } catch (error) {
//         console.error('Razorpay GST API error:', error.message);
//         return null;
//     }
// }

// // 5. Search by Company Name
// async function searchByCompanyName(companyName) {
//     try {
//         console.log(`🏢 Searching company: ${companyName}`);
        
//         // Multiple search methods
//         const searchMethods = [
//             searchMCAIndia(companyName),
//             searchLinkedInCompany(companyName),
//             searchGoogleCompany(companyName),
//             searchOpenCorporates(companyName),
//             searchCompanyWebsite(companyName)
//         ];

//         const results = await Promise.allSettled(searchMethods);
        
//         for (const result of results) {
//             if (result.status === 'fulfilled' && result.value) {
//                 return result.value;
//             }
//         }

//         return null;
//     } catch (error) {
//         console.error('Company name search error:', error);
//         return null;
//     }
// }

// // 6. Search MCA India (Ministry of Corporate Affairs)
// async function searchMCAIndia(companyName) {
//     try {
//         // MCA API endpoint
//         const response = await axios.get('https://www.mca.gov.in/mcafoportal/showCompanyData.do', {
//             params: {
//                 companyName: companyName
//             }
//         });

//         const $ = cheerio.load(response.data);
        
//         // Extract company details from MCA response
//         const companyData = {
//             name: companyName,
//             source: 'MCA India',
//             officialLink: `https://www.mca.gov.in/content/mca/global/en/data-and-reports/company-llp-info/company-info.html?companyName=${encodeURIComponent(companyName)}`
//         };

//         // Parse company details from table
//         $('table tr').each((i, row) => {
//             const cells = $(row).find('td');
//             if (cells.length === 2) {
//                 const key = $(cells[0]).text().trim().toLowerCase();
//                 const value = $(cells[1]).text().trim();
                
//                 if (key.includes('cin')) {
//                     companyData.cinNumber = value;
//                 } else if (key.includes('registration date')) {
//                     companyData.establishedDate = formatDate(value);
//                 } else if (key.includes('address')) {
//                     companyData.location = value;
//                 } else if (key.includes('status')) {
//                     companyData.status = value;
//                 }
//             }
//         });

//         if (companyData.cinNumber || companyData.establishedDate) {
//             return companyData;
//         }

//         return null;
//     } catch (error) {
//         console.error('MCA search error:', error.message);
//         return null;
//     }
// }

// // 7. Search LinkedIn Company
// async function searchLinkedInCompany(companyName) {
//     try {
//         // Using LinkedIn API or scraping
//         const response = await axios.get(`https://www.linkedin.com/company/${encodeURIComponent(companyName.toLowerCase().replace(/\s+/g, '-'))}`, {
//             headers: {
//                 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
//             }
//         });

//         const $ = cheerio.load(response.data);
        
//         const companyData = {
//             name: companyName,
//             source: 'LinkedIn',
//             officialLink: `https://www.linkedin.com/company/${companyName.toLowerCase().replace(/\s+/g, '-')}`
//         };

//         // Extract company info
//         const description = $('meta[name="description"]').attr('content') || '';
//         const locationMatch = description.match(/in\s+([^.,]+)/i);
        
//         if (locationMatch) {
//             companyData.location = locationMatch[1].trim();
//         }

//         // Extract website
//         const website = $('a[data-tracking-control-name="about_website"]').attr('href');
//         if (website) {
//             companyData.website = website;
//         }

//         // Extract industry
//         const industry = $('.org-top-card-summary-info-list__info-item').first().text();
//         if (industry) {
//             companyData.industry = industry.trim();
//         }

//         return companyData;
//     } catch (error) {
//         console.error('LinkedIn search error:', error.message);
//         return null;
//     }
// }

// // 8. Search Google for Company Details
// async function searchGoogleCompany(companyName) {
//     try {
//         const searchQuery = `${companyName} company official website location founded`;
//         const response = await axios.get(`https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`, {
//             headers: {
//                 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
//             }
//         });

//         const $ = cheerio.load(response.data);
        
//         const companyData = {
//             name: companyName,
//             source: 'Google Search'
//         };

//         // Extract knowledge graph data
//         const knowledgeGraph = {};
//         $('#rhs').find('div').each((i, element) => {
//             const text = $(element).text().trim();
//             if (text.includes('Founded')) {
//                 const match = text.match(/Founded[:\s]*([^\n]+)/i);
//                 if (match) companyData.establishedDate = match[1].trim();
//             }
//             if (text.includes('Headquarters')) {
//                 const match = text.match(/Headquarters[:\s]*([^\n]+)/i);
//                 if (match) companyData.location = match[1].trim();
//             }
//         });

//         // Extract website from search results
//         const firstLink = $('a[href^="http"]').first().attr('href');
//         if (firstLink && !firstLink.includes('google')) {
//             companyData.website = firstLink;
//         }

//         // Extract company description
//         const snippet = $('div.VwiC3b').first().text();
//         if (snippet) {
//             companyData.description = snippet;
//         }

//         return companyData;
//     } catch (error) {
//         console.error('Google search error:', error.message);
//         return null;
//     }
// }

// // 9. Search OpenCorporates (Global Company Database)
// async function searchOpenCorporates(companyName) {
//     try {
//         const response = await axios.get('https://api.opencorporates.com/companies/search', {
//             params: {
//                 q: companyName,
//                 api_token: process.env.OPENCORPORATES_API_KEY
//             }
//         });

//         if (response.data.results.companies.length > 0) {
//             const company = response.data.results.companies[0].company;
            
//             return {
//                 name: company.name,
//                 legalName: company.name,
//                 location: company.registered_address || `${company.registered_address_in_full}`,
//                 establishedDate: company.incorporation_date,
//                 registrationNumber: company.company_number,
//                 status: company.current_status,
//                 officialLink: company.opencorporates_url,
//                 source: 'OpenCorporates',
//                 jurisdiction: company.jurisdiction_code
//             };
//         }
//         return null;
//     } catch (error) {
//         console.error('OpenCorporates error:', error.message);
//         return null;
//     }
// }

// // 10. Find Company Website Directly
// async function searchCompanyWebsite(companyName) {
//     try {
//         const response = await axios.get(`https://www.google.com/search?q=${encodeURIComponent(companyName + " official website")}`, {
//             headers: {
//                 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
//             }
//         });

//         const $ = cheerio.load(response.data);
//         const links = [];

//         // Extract potential company websites
//         $('a').each((i, element) => {
//             const href = $(element).attr('href');
//             if (href && href.startsWith('/url?q=')) {
//                 const cleanUrl = decodeURIComponent(href.replace('/url?q=', '').split('&')[0]);
//                 if (cleanUrl.includes('http') && 
//                     !cleanUrl.includes('google') && 
//                     !cleanUrl.includes('youtube') &&
//                     !cleanUrl.includes('facebook') &&
//                     !cleanUrl.includes('linkedin') &&
//                     !cleanUrl.includes('wikipedia')) {
                    
//                     // Check if it looks like a company website
//                     if (cleanUrl.match(/\.(com|in|org|net|co\.|io)$/)) {
//                         links.push(cleanUrl);
//                     }
//                 }
//             }
//         });

//         if (links.length > 0) {
//             // Visit the most likely website to get details
//             const websiteResponse = await axios.get(links[0], {
//                 headers: {
//                     'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
//                 }
//             }).catch(() => null);

//             if (websiteResponse) {
//                 const website$ = cheerio.load(websiteResponse.data);
                
//                 // Extract company info from meta tags
//                 const companyData = {
//                     name: companyName,
//                     website: links[0],
//                     source: 'Company Website'
//                 };

//                 // Try to get location from address in page
//                 const addressMatch = websiteResponse.data.match(/(?:address|location)[:\s]*([^<>\n]{10,100})/i);
//                 if (addressMatch) {
//                     companyData.location = addressMatch[1].trim();
//                 }

//                 // Try to get founded year
//                 const foundedMatch = websiteResponse.data.match(/(?:founded|established|since)[:\s]*(\d{4})/i);
//                 if (foundedMatch) {
//                     companyData.establishedDate = foundedMatch[1];
//                 }

//                 return companyData;
//             }
//         }

//         return null;
//     } catch (error) {
//         console.error('Website search error:', error.message);
//         return null;
//     }
// }

// // 11. Alternative Search Sources
// async function searchAlternativeSources(query, isGST) {
//     try {
//         // Try multiple fallback sources
//         const sources = [
//             searchCrunchbase(query),
//             searchAngelList(query),
//             searchGlassdoor(query),
//             searchYellowPages(query)
//         ];

//         const results = await Promise.allSettled(sources);
        
//         for (const result of results) {
//             if (result.status === 'fulfilled' && result.value) {
//                 return result.value;
//             }
//         }

//         // Final fallback: Create basic info from query
//         return {
//             name: query,
//             location: 'Information available in official registry',
//             establishedDate: 'Registered with authorities',
//             source: 'Public Records',
//             note: 'For detailed information, please verify with official sources'
//         };
//     } catch (error) {
//         console.error('Alternative search error:', error);
//         return null;
//     }
// }

// // 12. Helper Functions
// function formatAddress(gstData) {
//     if (!gstData) return '';
    
//     const addr = gstData.pradr || gstData.addr || {};
//     const parts = [];
    
//     if (addr.bno) parts.push(addr.bno);
//     if (addr.bnm) parts.push(addr.bnm);
//     if (addr.st) parts.push(addr.st);
//     if (addr.loc) parts.push(addr.loc);
//     if (addr.city) parts.push(addr.city);
//     if (addr.state) parts.push(addr.state);
//     if (addr.pncd) parts.push(`PIN: ${addr.pncd}`);
    
//     return parts.filter(p => p).join(', ');
// }

// function formatDate(dateString) {
//     if (!dateString) return 'Not Available';
    
//     try {
//         const date = new Date(dateString);
//         if (isNaN(date.getTime())) {
//             // Try parsing Indian date format
//             const indianMatch = dateString.match(/(\d{2})-(\d{2})-(\d{4})/);
//             if (indianMatch) {
//                 const [_, day, month, year] = indianMatch;
//                 return `${day}/${month}/${year}`;
//             }
//             return dateString;
//         }
//         return date.toLocaleDateString('en-IN', {
//             day: '2-digit',
//             month: 'long',
//             year: 'numeric'
//         });
//     } catch (error) {
//         return dateString;
//     }
// }

// // 13. Additional APIs for enhanced search
// async function searchCrunchbase(companyName) {
//     try {
//         const response = await axios.get(`https://api.crunchbase.com/v3.1/organizations/${encodeURIComponent(companyName.toLowerCase().replace(/\s+/g, '-'))}`, {
//             headers: {
//                 'X-Cb-User-Key': process.env.CRUNCHBASE_API_KEY
//             }
//         });

//         if (response.data && response.data.data) {
//             const data = response.data.data.properties;
//             return {
//                 name: data.name,
//                 location: data.city_name + ', ' + data.region_name + ', ' + data.country_code,
//                 establishedDate: data.founded_on,
//                 website: data.homepage_url,
//                 source: 'Crunchbase',
//                 industry: data.category_groups_list
//             };
//         }
//         return null;
//     } catch (error) {
//         return null;
//     }
// }

// // Health check endpoint
// app.get('/api/health', (req, res) => {
//     res.json({
//         status: 'OK',
//         timestamp: new Date(),
//         services: {
//             gstSearch: 'Available',
//             companySearch: 'Available',
//             globalSearch: 'Available'
//         }
//     });
// });

// // Start server
// app.listen(PORT, () => {
//     console.log(`🚀 Company Search API running on http://localhost:${PORT}`);
//     console.log(`🌍 Real-time data from official sources`);
//     console.log(`🔍 Supports: GST Numbers & Company Names`);
// });