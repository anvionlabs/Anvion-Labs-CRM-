const INDUSTRY_PROFILES = {
  zepaste_ev: {
    id: 'zepaste_ev',
    name: 'Anvion Labs EV & Fleet',
    subtitle: 'Luxury Weddings • Executive Travel • VIP Events',
    assetTabName: 'Fleet Garage',
    stages: ['New Inquiry', 'Proposal Sent', 'Follow-up 1', 'Follow-up 2', 'Negotiation', 'Booked / Won'],
    categories: ['Wedding', 'Corporate Travel', 'Corporate Event', 'Other Event'],
    waTemplate: "Warm greetings {{first_name}} from Anvion Labs Concierge. We have curated a bespoke {{vehicle}} convoy proposal for {{company}}'s upcoming {{event_type}} on {{event_date}} in {{city}} (Est. {{value}}). Shall we reserve your fleet allocation?",
    emailSubject: 'Bespoke Fleet Proposal — {{vehicle}} | Anvion Labs x {{company}}'
  },
  loan_dsa: {
    id: 'loan_dsa',
    name: 'Loan & Financial Consultancy (DSA)',
    subtitle: 'Personal • Business • Home • LAP • Car Loans',
    assetTabName: 'Bank & NBFCs',
    stages: ['New Lead', 'Docs Pending', 'Bank Login', 'Under Processing', 'Sanctioned', 'Disbursed'],
    categories: ['Personal Loan', 'Business Loan', 'Home Loan', 'Loan Against Property', 'Car Loan'],
    waTemplate: "Hello {{first_name}}, this is from Financial Advisory Desk. Your {{event_type}} requirement of {{value}} for {{company}} is eligible for fast-track approval. Please share your PAN, Aadhaar & 6-month bank statement to initiate Bank Login.",
    emailSubject: 'Loan Eligibility & Bank Offer — {{event_type}} ({{value}}) | {{company}}'
  },
  logistics: {
    id: 'logistics',
    name: 'Logistics & Transportation',
    subtitle: 'Bulk Haulage • Last-Mile • Regional Freight',
    assetTabName: 'Fleet & Routes',
    stages: ['Freight Inquiry', 'Route Quote', 'Rate Negotiation', 'Truck Assigned', 'In Transit', 'Delivered'],
    categories: ['Bulk Haulage', 'Last-Mile Delivery', 'Cold Chain', 'Container Freight'],
    waTemplate: "Hello {{first_name}}, our Logistics Dispatch Desk has prepared the freight quote for {{company}} ({{event_type}} — {{vehicle}}) in {{city}} at {{value}}. Ready to lock in the truck/fleet allocation?",
    emailSubject: 'Freight & Route Quotation — {{vehicle}} | {{company}}'
  },
  solar: {
    id: 'solar',
    name: 'Solar Installation & EPC',
    subtitle: 'Rooftop Solar • Commercial EPC • Net Metering',
    assetTabName: 'Solar Kits & Panels',
    stages: ['New Inquiry', 'Site Survey', 'kW Quote Sent', 'Subsidy / Loan', 'Installation', 'Net Metered'],
    categories: ['Residential Rooftop', 'Commercial Solar', 'Industrial EPC', 'Solar Water Pump'],
    waTemplate: "Hello {{first_name}}, thank you for your {{event_type}} inquiry for {{company}} in {{city}}. Based on your {{vehicle}} requirement (Est. {{value}}), we can schedule a free rooftop site survey this week. Which day works best?",
    emailSubject: 'Solar EPC Proposal & ROI Savings — {{vehicle}} | {{company}}'
  },
  manufacturing: {
    id: 'manufacturing',
    name: 'Small & Medium Manufacturers',
    subtitle: 'B2B RFQs • Samples • MOQ & Production',
    assetTabName: 'Product Catalog',
    stages: ['RFQ Received', 'Sample Sent', 'Costing / MOQ', 'PO Confirmed', 'In Production', 'Dispatched'],
    categories: ['Bulk OEM Order', 'Custom Fabrication', 'Packaging Supply', 'Machinery Parts'],
    waTemplate: "Hello {{first_name}}, we have reviewed {{company}}'s RFQ for {{vehicle}} ({{event_type}}). Estimated order value is {{value}}. Shall we dispatch product samples and our MOQ price sheet today?",
    emailSubject: 'B2B Manufacturing Quotation & MOQ — {{company}}'
  },
  real_estate: {
    id: 'real_estate',
    name: 'Real Estate & Builders',
    subtitle: 'Residential • Commercial • Plots • Site Visits',
    assetTabName: 'Properties & Units',
    stages: ['New Enquiry', 'Site Visit Booked', 'Visit Done', 'Negotiation', 'Token Paid', 'Registered'],
    categories: ['Residential Flat', 'Commercial Office', 'Villa / Plot', 'Retail Shop'],
    waTemplate: "Hello {{first_name}}, thank you for inquiring about {{vehicle}} ({{event_type}}) in {{city}} (Budget: {{value}}). Would you like us to schedule a VIP site visit this weekend and share the floor plan brochure?",
    emailSubject: 'Project Brochure & Site Visit Invite — {{vehicle}} | {{city}}'
  },
  coaching: {
    id: 'coaching',
    name: 'Coaching Institutes',
    subtitle: 'JEE • NEET • UPSC • IELTS • Study Abroad',
    assetTabName: 'Courses & Batches',
    stages: ['Enquiry', 'Demo Class', 'Counselling', 'Fee Pending', 'Enrolled', 'Batch Active'],
    categories: ['JEE / NEET', 'UPSC / State PSC', 'IELTS / Study Abroad', 'Foundation Batch'],
    waTemplate: "Hello {{first_name}}, greetings from Admissions Desk! Your demo class for {{event_type}} ({{vehicle}}) in {{city}} is ready. Batch fee is {{value}} with scholarship options. Shall we book your free counselling slot?",
    emailSubject: 'Admission Brochure & Demo Class Schedule — {{event_type}}'
  },
  travel: {
    id: 'travel',
    name: 'Travel & Tour Agencies',
    subtitle: 'Domestic • International • Visa • Packages',
    assetTabName: 'Tour Packages',
    stages: ['Trip Enquiry', 'Itinerary Sent', 'Hotel / Visa', 'Token Paid', 'Confirmed', 'Completed'],
    categories: ['International Tour', 'Domestic Holiday', 'Corporate Offsite', 'Visa & Flights'],
    waTemplate: "Hello {{first_name}}, your custom {{event_type}} itinerary for {{company}} ({{vehicle}}) is ready at {{value}}! Includes curated stays, transfers & sightseeing. Ready to review the day-by-day plan?",
    emailSubject: 'Custom Travel Itinerary & Quote — {{event_type}} | {{company}}'
  },
  recruitment: {
    id: 'recruitment',
    name: 'Recruitment & Staffing',
    subtitle: 'IT Hiring • Bulk Staffing • Overseas',
    assetTabName: 'Open Job Roles',
    stages: ['Sourced', 'Screened', 'Shortlisted', 'Interview', 'Offered', 'Joined'],
    categories: ['IT & Tech Hiring', 'Bulk / Non-IT', 'Executive Search', 'Overseas Placement'],
    waTemplate: "Hello {{first_name}}, regarding the {{event_type}} mandate for {{company}} ({{vehicle}}). We have shortlisted top candidates ready for interviews this week. Shall we share the profiles?",
    emailSubject: 'Shortlisted Candidate Profiles — {{event_type}} | {{company}}'
  },
  automobile: {
    id: 'automobile',
    name: 'Automobile Dealerships',
    subtitle: 'Showrooms • Used Cars • 2W / EV Dealers',
    assetTabName: 'Showroom Inventory',
    stages: ['Walk-in / Lead', 'Test Drive', 'Finance / EMI', 'Booking Paid', 'PDI / RTO', 'Delivered'],
    categories: ['New Car / SUV', 'Pre-Owned Car', 'EV Two-Wheeler', 'Commercial Vehicle'],
    waTemplate: "Hello {{first_name}}, thank you for your interest in {{vehicle}} ({{event_type}}) in {{city}} (On-road est. {{value}}). Would you like to book a doorstep test drive tomorrow?",
    emailSubject: 'Test Drive & On-Road Price Quote — {{vehicle}}'
  },
  insurance: {
    id: 'insurance',
    name: 'Insurance Agencies & POSP',
    subtitle: 'Health • Motor • Term • Policy Renewals',
    assetTabName: 'Policy Plans',
    stages: ['Lead', 'Quote Shared', 'KYC / Medical', 'Policy Issued', 'Renewal Due', 'Renewed'],
    categories: ['Health Insurance', 'Motor Insurance', 'Term Life', 'Commercial / Fire'],
    waTemplate: "Hello {{first_name}}, here is your {{event_type}} policy comparison for {{company}} ({{vehicle}}) at {{value}}. Instant cashless coverage & zero-paperwork KYC. Shall we issue the policy today?",
    emailSubject: 'Insurance Policy Quote & Renewal — {{event_type}}'
  },
  distributor: {
    id: 'distributor',
    name: 'Distributors & Wholesalers',
    subtitle: 'FMCG • Pharma • Electrical • Hardware',
    assetTabName: 'SKU & Stock Catalog',
    stages: ['Retailer Lead', 'Catalog Shared', 'Order Placed', 'Credit Check', 'Dispatched', 'Payment Due'],
    categories: ['FMCG Wholesale', 'Pharma Supply', 'Electrical & Cables', 'Hardware & Tools'],
    waTemplate: "Hello {{first_name}}, greetings from Wholesale Distribution Desk! Our updated {{event_type}} rate list for {{company}} ({{vehicle}}) is ready. Minimum order {{value}} with same-day dispatch. Shall we book your stock?",
    emailSubject: 'Wholesale Rate List & Dispatch Offer — {{company}}'
  }
};

function generateIndustrySeed(key) {
  const p = INDUSTRY_PROFILES[key];
  if (!p || key === 'zepaste_ev') return null;

  const sampleSeeds = {
    loan_dsa: {
      leads: [
        { name: 'Amitabh Verma', company: 'Verma Textiles Pvt Ltd', eventType: 'Business Loan', vehicleInterest: 'HDFC Unsecured BL', estimatedValue: 2500000, city: 'Mumbai', crmStatus: 'Bank Login', phone: '+919820112233', email: 'amitabh@vermatextiles.in' },
        { name: 'Sneha Kulkarni', company: 'Private Client', eventType: 'Home Loan', vehicleInterest: 'SBI MaxGain HL', estimatedValue: 6500000, city: 'Pune', crmStatus: 'Sanctioned', phone: '+919822334455', email: 'sneha.k@gmail.com' },
        { name: 'Rajeev Malhotra', company: 'Malhotra Logistics', eventType: 'Loan Against Property', vehicleInterest: 'ICICI LAP 8.9%', estimatedValue: 12000000, city: 'Delhi NCR', crmStatus: 'Docs Pending', phone: '+919811445566', email: 'rajeev@malhotralogistics.com' },
        { name: 'Karan Patel', company: 'Patel Traders', eventType: 'Personal Loan', vehicleInterest: 'Bajaj Finserv PL', estimatedValue: 800000, city: 'Ahmedabad', crmStatus: 'Disbursed', phone: '+919825001122', email: 'karan@pateltraders.in' },
        { name: 'Neha Joshi', company: 'Joshi Dental Clinic', eventType: 'Car Loan', vehicleInterest: 'Axis Auto Loan', estimatedValue: 1800000, city: 'Bengaluru', crmStatus: 'New Lead', phone: '+919845667788', email: 'drneha@joshidental.com' }
      ],
      assets: [
        { name: 'HDFC Bank — Business & Personal', category: 'Private Bank', regNo: 'ROI 10.75%', seats: 48, ratePerDay: 18000, city: 'Pan India', driverName: 'RM: Vikram Nair', status: 'Available' },
        { name: 'SBI — Home & LAP Desk', category: 'PSU Bank', regNo: 'ROI 8.50%', seats: 72, ratePerDay: 12000, city: 'Pan India', driverName: 'RM: Anjali Rao', status: 'Available' },
        { name: 'ICICI Bank — LAP & Auto', category: 'Private Bank', regNo: 'ROI 9.10%', seats: 48, ratePerDay: 15000, city: 'Metro Cities', driverName: 'RM: Siddharth Jain', status: 'Available' },
        { name: 'Bajaj Finserv — Instant BL', category: 'NBFC', regNo: 'ROI 13.5%', seats: 24, ratePerDay: 22000, city: 'Tier 1-3', driverName: 'RM: Pooja Shah', status: 'Available' }
      ]
    },
    solar: {
      leads: [
        { name: 'Suresh Agarwal', company: 'Agarwal Cold Storage', eventType: 'Industrial EPC', vehicleInterest: '50 kW On-Grid Plant', estimatedValue: 2250000, city: 'Jaipur', crmStatus: 'kW Quote Sent', phone: '+919829001122', email: 'suresh@agarwalcold.com' },
        { name: 'Meera Deshmukh', company: 'Greenview Bungalow', eventType: 'Residential Rooftop', vehicleInterest: '5 kW + PM Surya Ghar', estimatedValue: 290000, city: 'Nagpur', crmStatus: 'Site Survey', phone: '+919823445566', email: 'meera.d@gmail.com' },
        { name: 'Harish Patel', company: 'Sunrise Spinning Mills', eventType: 'Commercial Solar', vehicleInterest: '100 kW Mono-PERC', estimatedValue: 4400000, city: 'Surat', crmStatus: 'Net Metered', phone: '+919825112299', email: 'harish@sunrisemills.in' },
        { name: 'Deepak Nair', company: 'Lakeside School', eventType: 'Commercial Solar', vehicleInterest: '25 kW Hybrid System', estimatedValue: 1350000, city: 'Kochi', crmStatus: 'Installation', phone: '+919847009988', email: 'admin@lakesideschool.org' }
      ],
      assets: [
        { name: '5 kW Residential Mono-PERC Kit', category: 'On-Grid', regNo: '545Wp Panels', seats: 25, ratePerDay: 290000, city: 'All India', driverName: 'Eng: Rahul Verma', status: 'Available' },
        { name: '10 kW Commercial Rooftop Kit', category: 'On-Grid', regNo: '550Wp Bifacial', seats: 25, ratePerDay: 520000, city: 'All India', driverName: 'Eng: Kunal Joshi', status: 'Available' },
        { name: '50 kW Industrial EPC Package', category: 'Industrial', regNo: 'Sungrow Inv.', seats: 25, ratePerDay: 2250000, city: 'West & North', driverName: 'Eng: Amit Shah', status: 'Booked' }
      ]
    },
    real_estate: {
      leads: [
        { name: 'Rohan Singhania', company: 'Singhania Exports', eventType: 'Commercial Office', vehicleInterest: '2,400 sq.ft Cyber Hub', estimatedValue: 28000000, city: 'Gurugram', crmStatus: 'Site Visit Booked', phone: '+919810223344', email: 'rohan@singhaniaexports.com' },
        { name: 'Ananya Sharma', company: 'Private Buyer', eventType: 'Residential Flat', vehicleInterest: '3 BHK Skydeck Tower B', estimatedValue: 14500000, city: 'Noida', crmStatus: 'Negotiation', phone: '+919811998877', email: 'ananya.sharma@gmail.com' },
        { name: 'Vikramaditya Rao', company: 'Rao Infra', eventType: 'Villa / Plot', vehicleInterest: '400 sq.yd Corner Plot', estimatedValue: 19000000, city: 'Hyderabad', crmStatus: 'Token Paid', phone: '+919849001122', email: 'vikram@raoinfra.in' },
        { name: 'Pooja Bhatia', company: 'Bhatia Bakery', eventType: 'Retail Shop', vehicleInterest: 'Ground Floor High-Street', estimatedValue: 8500000, city: 'Pune', crmStatus: 'Registered', phone: '+919822110099', email: 'pooja@bhatiabakery.in' }
      ],
      assets: [
        { name: 'Emerald Heights — 3 BHK Luxury', category: 'Residential', regNo: '1,850 sq.ft', seats: 3, ratePerDay: 14500000, city: 'Noida Ext.', driverName: 'Mgr: Kabir Malhotra', status: 'Available' },
        { name: 'Cybercrest Tower — Grade A Office', category: 'Commercial', regNo: '2,400 sq.ft', seats: 24, ratePerDay: 28000000, city: 'Gurugram', driverName: 'Mgr: Riya Kapoor', status: 'Available' },
        { name: 'Palm Greens — Villa Plots', category: 'Plotted Dev', regNo: '400 sq.yd', seats: 1, ratePerDay: 19000000, city: 'Hyderabad', driverName: 'Mgr: Arjun Reddy', status: 'Booked' }
      ]
    }
  };

  // Generic rich generator for any of the remaining 8 industries
  const chosen = sampleSeeds[key];
  const leadsList = chosen ? chosen.leads : [
    { name: 'Aarav Mehta', company: `${p.name.split(' ')[0]} Partner Corp`, eventType: p.categories[0], vehicleInterest: `${p.categories[0]} Package`, estimatedValue: 450000, city: 'Mumbai', crmStatus: p.stages[1], phone: '+919820123456', email: 'aarav@partnercorp.in' },
    { name: 'Divya Nair', company: 'Apex Enterprises', eventType: p.categories[1] || p.categories[0], vehicleInterest: `${p.categories[1] || p.categories[0]} Plan`, estimatedValue: 780000, city: 'Bengaluru', crmStatus: p.stages[3], phone: '+919845123456', email: 'divya@apexent.com' },
    { name: 'Sanjay Gupta', company: 'Gupta & Sons', eventType: p.categories[2] || p.categories[0], vehicleInterest: `Standard ${p.categories[0]}`, estimatedValue: 320000, city: 'Delhi NCR', crmStatus: p.stages[5], phone: '+919811123456', email: 'sanjay@guptasons.in' },
    { name: 'Nisha Kapoor', company: 'Private Client', eventType: p.categories[0], vehicleInterest: `Premium ${p.categories[0]}`, estimatedValue: 610000, city: 'Pune', crmStatus: p.stages[0], phone: '+919822123456', email: 'nisha.kapoor@gmail.com' }
  ];

  const assetsList = chosen ? chosen.assets : [
    { name: `${p.categories[0]} — Standard`, category: p.categories[0], regNo: 'SKU-101', seats: 10, ratePerDay: 45000, city: 'Mumbai', driverName: 'Lead: Rahul Verma', status: 'Available' },
    { name: `${p.categories[1] || p.categories[0]} — Pro`, category: p.categories[1] || p.categories[0], regNo: 'SKU-102', seats: 25, ratePerDay: 85000, city: 'Delhi NCR', driverName: 'Lead: Priya Shah', status: 'Available' },
    { name: `${p.categories[2] || p.categories[0]} — Enterprise`, category: p.categories[2] || p.categories[0], regNo: 'SKU-103', seats: 50, ratePerDay: 150000, city: 'Bengaluru', driverName: 'Lead: Amit Nair', status: 'Booked' }
  ];

  const nowIso = new Date().toISOString();
  const leads = leadsList.map((item, idx) => ({
    id: `${key}_lead_${idx + 1}`,
    name: item.name,
    firstName: item.name.split(' ')[0],
    lastName: item.name.split(' ').slice(1).join(' '),
    email: item.email,
    phone: item.phone,
    company: item.company,
    eventType: item.eventType,
    vehicleInterest: item.vehicleInterest,
    eventDate: new Date(Date.now() + (idx + 3) * 86400000).toISOString().split('T')[0],
    estimatedValue: item.estimatedValue,
    advancePaid: item.crmStatus === p.stages[p.stages.length - 1] ? Math.round(item.estimatedValue * 0.3) : 0,
    paymentStatus: item.crmStatus === p.stages[p.stages.length - 1] ? 'Deposit Paid' : 'Unpaid',
    city: item.city,
    source: idx % 2 === 0 ? 'Website Form' : 'Meta Ads (CSV)',
    crmStatus: item.crmStatus,
    proposalsSent: idx === 0 ? 0 : 1,
    followUpsSent: idx > 1 ? 1 : 0,
    priority: idx < 2 ? 'High' : 'Medium',
    timeline: [{
      id: `tl_${key}_${idx}`,
      type: 'lead',
      channel: idx % 2 === 0 ? 'Website Form' : 'Meta Ads (CSV)',
      title: 'Lead Captured',
      detail: `Added to ${p.name} CRM for ${item.eventType}.`,
      timestamp: nowIso
    }],
    createdAt: nowIso
  }));

  const proposals = leads.slice(1).map((l, idx) => ({
    id: `PR-${key.slice(0, 2).toUpperCase()}-${101 + idx}`,
    leadId: l.id,
    leadName: l.name,
    company: l.company,
    title: `${l.eventType} Proposal`,
    eventType: l.eventType,
    amount: l.estimatedValue,
    channel: 'Email & WhatsApp',
    status: l.crmStatus === p.stages[p.stages.length - 1] ? 'Accepted' : 'Sent',
    followUpsCount: l.followUpsSent,
    sentAt: nowIso
  }));

  const tasks = leads.slice(0, 3).map((l, idx) => ({
    id: `task_${key}_${idx}`,
    leadId: l.id,
    leadName: l.name,
    company: l.company,
    title: `Follow up with ${l.name} on ${l.eventType}`,
    dueDate: new Date(Date.now() + (idx + 1) * 86400000).toISOString().split('T')[0],
    channel: idx % 2 === 0 ? 'WhatsApp' : 'Phone Call',
    priority: 'High',
    completed: false,
    automated: true
  }));

  const fleet = assetsList.map((a, idx) => ({ id: `${key}_asset_${idx + 1}`, ...a }));

  return { leads, proposals, tasks, fleet };
}

module.exports = { INDUSTRY_PROFILES, generateIndustrySeed };
