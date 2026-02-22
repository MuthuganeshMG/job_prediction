// routes/companyRoutes.js
const express = require('express');
const router = express.Router();
const { getJson } = require("serpapi");

// Alternative: Use regular Google search instead of google_jobs
// router.post('/search', async (req, res) => {
//     const { query } = req.body;

//     try {
//         // Check if query looks like a GST number (Indian GST format)
//         const isGstNumber = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}\d{1}[Z]{1}[A-Z\d]{1}$/.test(query.toUpperCase());

//         let searchQuery;
//         if (isGstNumber) {
//             // For GST numbers, search in Indian GST database
//             searchQuery = `${query} GST company registration details India`;
//         } else { 
//             // For company names
//             searchQuery = `${query} company India registration details GST`;
//         }

//         // Fetch from Google Search (not Google Jobs)
//         const json = await new Promise((resolve, reject) => {
//             getJson({
//                 engine: "google",  // Changed from "google_jobs" to "google"
//                 api_key: process.env.SERPAPI_KEY,
//                 q: searchQuery,
//                 num: 5,  // Get more results
//                 gl: "in",  // India region
//                 hl: "en"   // English language
//             }, (json) => {
//                 if (json.error) {
//                     reject(json.error);
//                 } else {
//                     resolve(json);
//                 }
//             });
//         });

//         // Extract company information
//         const knowledgeGraph = json.knowledge_graph;
//         const organicResults = json.organic_results || [];
        
//         if (!knowledgeGraph && organicResults.length === 0) {
//             return res.status(404).json({ 
//                 success: false, 
//                 message: "Company not found. Please check the GST number or company name." 
//             });
//         }

//         // Try to extract GST from query or search
//         let extractedGst = isGstNumber ? query.toUpperCase() : null;
        
//         // If not GST number, try to extract from search results
//         if (!extractedGst && organicResults.length > 0) {
//             const firstResult = organicResults[0];
//             const gstMatch = firstResult.snippet?.match(/GST[: ]*([A-Z0-9]{15})/i) || 
//                            firstResult.title?.match(/GST[: ]*([A-Z0-9]{15})/i);
//             if (gstMatch) {
//                 extractedGst = gstMatch[1].toUpperCase();
//             }
//         }

//         // Format response data
//         const responseData = {
//             name: knowledgeGraph?.title || organicResults[0]?.title || query,
//             gstNumber: extractedGst || "Not Available",
//             cinNumber: "Searching...", // You'll need MCA API for this
//             location: knowledgeGraph?.address || 
//                      organicResults.find(r => r.snippet?.includes("Location"))?.snippet?.split("Location:")[1]?.trim() || 
//                      "Location information not available",
//             website: knowledgeGraph?.website || organicResults[0]?.link || "",
//             industry: knowledgeGraph?.category || 
//                      organicResults.find(r => r.snippet?.includes("Industry"))?.snippet?.split("Industry:")[1]?.trim() || 
//                      "Industry not specified",
//             status: "Active", // Default status
//             businessType: knowledgeGraph?.type || "Private Limited",
//             establishedDate: knowledgeGraph?.founded || "Not available",
//             registrationDate: "Date not available",
//             phone: knowledgeGraph?.phone || "Not available",
//             email: "Not available", // Email usually not in search results
//             source: "Google Search & Public Records",
//             additionalInfo: {
//                 description: knowledgeGraph?.description || "",
//                 rating: knowledgeGraph?.rating,
//                 reviews: knowledgeGraph?.reviews
//             }
//         };

//         res.json({
//             success: true,
//             data: responseData
//         });

//     } catch (error) {
//         console.error("Search error:", error);
        
//         // Fallback: Return mock data for testing
//         if (process.env.NODE_ENV === 'development') {
//             console.log("Using mock data for development");
//             res.json({
//                 success: true,
//                 data: {
//                     name: query || "Demo Company Pvt Ltd",
//                     gstNumber: query.match(/^\d{2}[A-Z]{5}\d{4}/) ? query : "27AABCU9603R1ZX",
//                     cinNumber: "U72900MH1993PTC071688",
//                     location: "Mumbai, Maharashtra, India",
//                     website: "https://www.example.com",
//                     industry: "Information Technology",
//                     status: "Active",
//                     businessType: "Private Limited",
//                     establishedDate: "1993-08-15",
//                     registrationDate: "1993-08-15",
//                     phone: "+91-22-12345678",
//                     email: "info@example.com",
//                     fullAddress: "123, Business Street, Mumbai, Maharashtra - 400001",
//                     source: "Mock Data for Testing",
//                     additionalInfo: {
//                         stateJurisdiction: "Maharashtra",
//                         authorizedSignatory: "John Doe",
//                         turnover: "₹50 Crores"
//                     }
//                 }
//             });
//         } else {
//             res.status(500).json({ 
//                 success: false, 
//                 message: "Search failed. Please try again or check your SerpAPI key." 
//             });
//         }
//     }
// });
router.post('/search', async (req, res) => {
  const { query, region = 'global' } = req.body;

  try {
    // Step 1: Search via Google Knowledge Graph
    const kgResult = await getJson({
      engine: "google",
      api_key: process.env.SERPAPI_KEY,
      q: query,
      gl: region === 'in' ? 'in' : 'us', // region
      hl: 'en'
    });

    const knowledgeGraph = kgResult.knowledge_graph || {};
    const organicResults = kgResult.organic_results || [];

    // Step 2: Extract basic info
    const companyInfo = {
      name: knowledgeGraph.title || organicResults[0]?.title || query,
      legalName: knowledgeGraph.title || query,
      website: knowledgeGraph.website || organicResults[0]?.link || '',
      industry: knowledgeGraph.category || 'Not specified',
      location: knowledgeGraph.address || 'Not available',
      founder: knowledgeGraph.founders || 'Not available',
      establishedDate: knowledgeGraph.founded || 'Not available',
      phone: knowledgeGraph.phone || 'Not available',
      email: knowledgeGraph.email || 'Not available',
    };

    // Step 3: If region India, try to extract GST / CIN via MCA or GST portal
    if (region === 'in') {
      // For free, you can do web scraping from MCA's search page
      const gstCIN = await fetchGSTCIN(query); // custom scraper function
      companyInfo.gstNumber = gstCIN.gst || 'Not Available';
      companyInfo.cinNumber = gstCIN.cin || 'Not Available';
    }

    // Step 4: Job openings via Google Jobs
    const jobsResult = await getJson({
      engine: "google_jobs",
      api_key: process.env.SERPAPI_KEY,
      q: `${query} job openings`,
      gl: region === 'in' ? 'in' : 'us',
      hl: 'en'
    });

    companyInfo.jobOpenings = jobsResult.jobs_results || [];

    return res.json({ success: true, data: companyInfo });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Failed to fetch company data' });
  }
});


module.exports = router;