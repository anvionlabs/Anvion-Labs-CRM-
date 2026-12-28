const INDUSTRY_PROFILES = {
  zepaste_ev: {
    id: 'zepaste_ev',
    icon: 'car-front',
    name: 'Anvion Labs EV & Fleet',
    subtitle: 'Luxury Weddings • Executive Travel • VIP Events',
    heroBadge: 'Anvion Labs Multi-Industry CRM OS',
    heroTitle: 'Turn Event Inquiries into Confirmed Fleet Bookings',
    heroSubtitle: 'Orchestrate luxury wedding convoys, corporate travel retainers, and VIP delegation shuttles with precision Email & WhatsApp automation.',
    assetTabName: 'Fleet Garage',
    scheduleLabel: 'Event Schedule',
    wonLabel: 'Confirmed Bookings',
    stages: ['Enquiry', 'Fleet requirement', 'Demo/trial', 'Quote', 'Agreement', 'Delivery', 'Service'],
    specialModules: [
      'Vehicle & battery master, VIN, allocation',
      'Driver KYC, licence expiry, rental/lease billing',
      'GPS/telematics, charging logs, battery health',
      'Service schedule, breakdown tickets, downtime report'
    ],
    categories: ['Wedding', 'Corporate Travel', 'Corporate Event', 'Other Event'],
    customFields: [
      { key: 'pickupCity', label: 'Pickup Hub / Venue' },
      { key: 'convoyCount', label: 'Vehicles Required' },
      { key: 'chauffeurReq', label: 'Marshal / Decor' }
    ],
    checklistTitle: 'Fleet Dispatch Checklist',
    checklistItems: ['Route & Timing Confirmed', 'Chauffeur Assigned', 'Advance Deposit Received', 'Vehicle Inspection Done'],
    waTemplate: "Warm greetings {{first_name}} from Anvion Labs Concierge. We have curated a bespoke {{vehicle}} convoy proposal for {{company}}'s upcoming {{event_type}} on {{event_date}} in {{city}} (Est. {{value}}). Shall we reserve your fleet allocation?",
    emailSubject: 'Bespoke Fleet Proposal — {{vehicle}} | Anvion Labs x {{company}}'
  },
  loan_dsa: {
    id: 'loan_dsa',
    icon: 'landmark',
    name: 'Loan & Financial Consultancy (DSA)',
    subtitle: 'Personal • Business • Home • LAP • Car Loans',
    heroBadge: 'DSA Loan Origination & Payout CRM',
    heroTitle: 'Track Loan Files from Lead to Bank Disbursement',
    heroSubtitle: 'Manage KYC documents, bank/NBFC logins, RM follow-ups, and DSA commission payouts in one unified workspace.',
    assetTabName: 'Bank & NBFCs',
    scheduleLabel: 'Disbursement Schedule',
    wonLabel: 'Disbursed Volume',
    stages: ['Lead', 'Eligibility', 'Documents', 'Bank login', 'Sanction', 'Disbursement', 'Payout'],
    specialModules: [
      'Eligibility, FOIR & EMI calculator',
      'Lender-wise policy & application status',
      'Document checklist per loan type',
      'Sub-DSA management, commission & payout reconciliation'
    ],
    categories: ['Personal Loan', 'Business Loan', 'Home Loan', 'Loan Against Property', 'Car Loan'],
    customFields: [
      { key: 'bankName', label: 'Selected Bank / NBFC' },
      { key: 'cibilScore', label: 'CIBIL Score' },
      { key: 'commissionPct', label: 'DSA Commission (%)' }
    ],
    checklistTitle: 'KYC & Bank Login Checklist',
    checklistItems: ['PAN Card Verified', 'Aadhaar Verified', '6M Bank Statement', 'ITR / Salary Slip'],
    waTemplate: "Hello {{first_name}}, this is from Financial Advisory Desk. Your {{event_type}} requirement of {{value}} for {{company}} is eligible for fast-track approval. Please share your PAN, Aadhaar & 6-month bank statement to initiate Bank Login.",
    emailSubject: 'Loan Eligibility & Bank Offer — {{event_type}} ({{value}}) | {{company}}'
  },
  logistics: {
    id: 'logistics',
    icon: 'truck',
    name: 'Logistics & Transportation',
    subtitle: 'Bulk Haulage • Last-Mile • Regional Freight',
    heroBadge: 'Freight & Fleet Operations CRM',
    heroTitle: 'Streamline Bulk Haulage & Last-Mile Dispatch',
    heroSubtitle: 'Quote freight lanes faster, assign trucks & bikes, track PODs, and automate client rate follow-ups.',
    assetTabName: 'Fleet & Routes',
    scheduleLabel: 'Dispatch Schedule',
    wonLabel: 'Delivered Freight',
    stages: ['Enquiry', 'Rate quote', 'Booking', 'Dispatch', 'In transit', 'POD', 'Invoice'],
    specialModules: [
      'Rate cards, LR/consignment, e-way bill',
      'Vehicle & driver allocation, live tracking',
      'Proof of delivery upload, freight billing',
      'Fuel, toll, trip expense & profit per trip'
    ],
    categories: ['Bulk Haulage', 'Last-Mile Delivery', 'Cold Chain', 'Container Freight'],
    customFields: [
      { key: 'routeLane', label: 'Origin → Destination' },
      { key: 'cargoWeight', label: 'Cargo Weight / Tons' },
      { key: 'lrNumber', label: 'LR / Consignment No.' }
    ],
    checklistTitle: 'Dispatch & POD Checklist',
    checklistItems: ['Rate Sheet Approved', 'Truck / Driver Assigned', 'E-Way Bill Generated', 'POD Signed & Uploaded'],
    waTemplate: "Hello {{first_name}}, our Logistics Dispatch Desk has prepared the freight quote for {{company}} ({{event_type}} — {{vehicle}}) in {{city}} at {{value}}. Ready to lock in the truck/fleet allocation?",
    emailSubject: 'Freight & Route Quotation — {{vehicle}} | {{company}}'
  },
  solar: {
    id: 'solar',
    icon: 'sun',
    name: 'Solar Installation & EPC',
    subtitle: 'Rooftop Solar • Commercial EPC • Net Metering',
    heroBadge: 'Solar EPC & Subsidy Pipeline CRM',
    heroTitle: 'Convert Solar Enquiries into Net-Metered Plants',
    heroSubtitle: 'Schedule rooftop site surveys, send kW ROI proposals, track PM Surya Ghar subsidies, and manage installations.',
    assetTabName: 'Solar Kits & Panels',
    scheduleLabel: 'Survey & Install Schedule',
    wonLabel: 'Installed Capacity Value',
    stages: ['Lead', 'Site survey', 'Design', 'Proposal', 'Order', 'Approvals', 'Installation', 'Commissioning', 'AMC'],
    specialModules: [
      'Survey app with photos, system size & ROI calculator',
      'BOQ, material stock, vendor purchase',
      'Subsidy & net-metering document tracking',
      'Project milestones, warranty & AMC'
    ],
    categories: ['Residential Rooftop', 'Commercial Solar', 'Industrial EPC', 'Solar Water Pump'],
    customFields: [
      { key: 'systemKw', label: 'System Size (kW)' },
      { key: 'monthlyBill', label: 'Avg Monthly Bill (₹)' },
      { key: 'subsidyStatus', label: 'Subsidy / DISCOM' }
    ],
    checklistTitle: 'Solar EPC Milestone Checklist',
    checklistItems: ['Electricity Bill Collected', 'Rooftop Site Survey Done', '3D Shadow Analysis Sent', 'Net Metering Approved'],
    waTemplate: "Hello {{first_name}}, thank you for your {{event_type}} inquiry for {{company}} in {{city}}. Based on your {{vehicle}} requirement (Est. {{value}}), we can schedule a free rooftop site survey this week. Which day works best?",
    emailSubject: 'Solar EPC Proposal & ROI Savings — {{vehicle}} | {{company}}'
  },
  manufacturing: {
    id: 'manufacturing',
    icon: 'factory',
    name: 'Small & Medium Manufacturers',
    subtitle: 'B2B RFQs • Samples • MOQ & Production',
    heroBadge: 'B2B Manufacturing & RFQ CRM',
    heroTitle: 'Turn B2B RFQs & Samples into Confirmed POs',
    heroSubtitle: 'Manage custom inquiries, sample dispatches, MOQ pricing, purchase orders, and factory dispatch timelines.',
    assetTabName: 'Product Catalog',
    scheduleLabel: 'Dispatch Schedule',
    wonLabel: 'Dispatched PO Value',
    stages: ['RFQ', 'Sample', 'Quote', 'Purchase order', 'Production', 'Dispatch', 'Payment'],
    specialModules: [
      'Product catalogue, price lists, BOM',
      'Job cards, production status, quality check',
      'Raw material & finished stock',
      'Dealer orders, outstanding & reorder alerts'
    ],
    categories: ['Bulk OEM Order', 'Custom Fabrication', 'Packaging Supply', 'Machinery Parts'],
    customFields: [
      { key: 'moqQty', label: 'MOQ / Order Qty' },
      { key: 'poNumber', label: 'Buyer PO Number' },
      { key: 'leadTimeDays', label: 'Production Lead Time' }
    ],
    checklistTitle: 'RFQ to Dispatch Checklist',
    checklistItems: ['Spec Sheet / Drawing Verified', 'Sample Dispatched', 'PO & Advance Received', 'QC Passed & Shipped'],
    waTemplate: "Hello {{first_name}}, we have reviewed {{company}}'s RFQ for {{vehicle}} ({{event_type}}). Estimated order value is {{value}}. Shall we dispatch product samples and our MOQ price sheet today?",
    emailSubject: 'B2B Manufacturing Quotation & MOQ — {{company}}'
  },
  real_estate: {
    id: 'real_estate',
    icon: 'home',
    name: 'Real Estate & Builders',
    subtitle: 'Residential • Commercial • Plots • Site Visits',
    heroBadge: 'Real Estate Sales & Site Visit CRM',
    heroTitle: 'Convert Property Leads into Registered Bookings',
    heroSubtitle: 'Schedule weekend site visits, share project brochures on WhatsApp, track token payments, and close units faster.',
    assetTabName: 'Properties & Units',
    scheduleLabel: 'Site Visit Schedule',
    wonLabel: 'Registered Sales',
    stages: ['Lead', 'Site visit', 'Negotiation', 'Booking', 'Agreement', 'Payments', 'Possession'],
    specialModules: [
      'Project, tower, unit inventory map',
      'Site visit scheduling, unit hold/block',
      'Construction-linked payment plan & demand letters',
      'Broker commission, RERA details'
    ],
    categories: ['Residential Flat', 'Commercial Office', 'Villa / Plot', 'Retail Shop'],
    customFields: [
      { key: 'unitNo', label: 'Unit / Plot No.' },
      { key: 'carpetArea', label: 'Area (sq.ft / sq.yd)' },
      { key: 'loanBank', label: 'Home Loan Bank' }
    ],
    checklistTitle: 'Booking & Registry Checklist',
    checklistItems: ['Floor Plan Brochure Sent', 'Site Visit Completed', 'Token Cheque Received', 'Agreement / RERA Done'],
    waTemplate: "Hello {{first_name}}, thank you for inquiring about {{vehicle}} ({{event_type}}) in {{city}} (Budget: {{value}}). Would you like us to schedule a VIP site visit this weekend and share the floor plan brochure?",
    emailSubject: 'Project Brochure & Site Visit Invite — {{vehicle}} | {{city}}'
  },
  coaching: {
    id: 'coaching',
    icon: 'graduation-cap',
    name: 'Coaching Institutes',
    subtitle: 'JEE • NEET • UPSC • IELTS • Study Abroad',
    heroBadge: 'Student Admission & Fee CRM',
    heroTitle: 'Maximize Student Admissions & Demo Conversions',
    heroSubtitle: 'Track every student enquiry, schedule demo classes, monitor counsellor follow-ups, and collect batch fees on time.',
    assetTabName: 'Courses & Batches',
    scheduleLabel: 'Demo Class Schedule',
    wonLabel: 'Enrolled Fee Value',
    stages: ['Enquiry', 'Counselling', 'Demo class', 'Admission', 'Fees', 'Batch', 'Result'],
    specialModules: [
      'Course, batch & timetable',
      'Fee instalments & due reminders',
      'Attendance, test scores, parent updates',
      'Student/parent portal'
    ],
    categories: ['JEE / NEET', 'UPSC / State PSC', 'IELTS / Study Abroad', 'Foundation Batch'],
    customFields: [
      { key: 'targetExam', label: 'Target Exam / Intake' },
      { key: 'batchTiming', label: 'Preferred Batch' },
      { key: 'scholarshipPct', label: 'Scholarship (%)' }
    ],
    checklistTitle: 'Admission & Fee Checklist',
    checklistItems: ['Counselling Call Done', 'Demo Class Attended', 'ID & Photo Collected', 'Fee Receipt Issued'],
    waTemplate: "Hello {{first_name}}, greetings from Admissions Desk! Your demo class for {{event_type}} ({{vehicle}}) in {{city}} is ready. Batch fee is {{value}} with scholarship options. Shall we book your free counselling slot?",
    emailSubject: 'Admission Brochure & Demo Class Schedule — {{event_type}}'
  },
  travel: {
    id: 'travel',
    icon: 'plane',
    name: 'Travel & Tour Agencies',
    subtitle: 'Domestic • International • Visa • Packages',
    heroBadge: 'Tour & Itinerary Automation CRM',
    heroTitle: 'Turn Holiday Enquiries into Confirmed Trips',
    heroSubtitle: 'Send curated itineraries on WhatsApp & Email, track visa & hotel bookings, and automate balance payment reminders.',
    assetTabName: 'Tour Packages',
    scheduleLabel: 'Departure Schedule',
    wonLabel: 'Confirmed Bookings',
    stages: ['Enquiry', 'Itinerary', 'Quote', 'Booking', 'Payment', 'Trip', 'Feedback'],
    specialModules: [
      'Itinerary & package builder',
      'Flight, hotel, cab vendor bookings',
      'Passport/visa checklist, travel date reminders',
      'Booking-wise margin, repeat offers'
    ],
    categories: ['International Tour', 'Domestic Holiday', 'Corporate Offsite', 'Visa & Flights'],
    customFields: [
      { key: 'paxCount', label: 'Travelers (Pax)' },
      { key: 'visaStatus', label: 'Visa / Passport Status' },
      { key: 'hotelTier', label: 'Hotel Category' }
    ],
    checklistTitle: 'Trip Readiness Checklist',
    checklistItems: ['Passports / IDs Collected', 'Itinerary Approved', 'Flights & Hotels Blocked', 'Visa & Vouchers Sent'],
    waTemplate: "Hello {{first_name}}, your custom {{event_type}} itinerary for {{company}} ({{vehicle}}) is ready at {{value}}! Includes curated stays, transfers & sightseeing. Ready to review the day-by-day plan?",
    emailSubject: 'Custom Travel Itinerary & Quote — {{event_type}} | {{company}}'
  },
  recruitment: {
    id: 'recruitment',
    icon: 'briefcase',
    name: 'Recruitment & Staffing',
    subtitle: 'IT Hiring • Bulk Staffing • Overseas',
    heroBadge: 'Talent Pipeline & Placement CRM',
    heroTitle: 'Accelerate Candidate Screening & Client Placements',
    heroSubtitle: 'Track candidate pipelines, schedule client interviews, manage offer rollouts, and monitor placement fees.',
    assetTabName: 'Open Job Roles',
    scheduleLabel: 'Interview Schedule',
    wonLabel: 'Placement Billing',
    stages: ['Client requirement', 'Sourcing', 'Screening', 'Interview', 'Offer', 'Joining', 'Invoice'],
    specialModules: [
      'Candidate database, resume parsing, job matching',
      'Client & candidate dual pipelines',
      'Interview scheduling',
      'Placement fee, replacement period, contract timesheets'
    ],
    categories: ['IT & Tech Hiring', 'Bulk / Non-IT', 'Executive Search', 'Overseas Placement'],
    customFields: [
      { key: 'experienceYrs', label: 'Experience (Years)' },
      { key: 'noticePeriod', label: 'Notice Period' },
      { key: 'ctcOffered', label: 'Expected / Offered CTC' }
    ],
    checklistTitle: 'Candidate Placement Checklist',
    checklistItems: ['Resume & Skills Screened', 'L1 / Client Interview Done', 'Offer Letter Accepted', 'Joining & Invoice Raised'],
    waTemplate: "Hello {{first_name}}, regarding the {{event_type}} mandate for {{company}} ({{vehicle}}). We have shortlisted top candidates ready for interviews this week. Shall we share the profiles?",
    emailSubject: 'Shortlisted Candidate Profiles — {{event_type}} | {{company}}'
  },
  automobile: {
    id: 'automobile',
    icon: 'car',
    name: 'Automobile Dealerships',
    subtitle: 'Showrooms • Used Cars • 2W / EV Dealers',
    heroBadge: 'Showroom & Test-Drive CRM',
    heroTitle: 'Convert Showroom Walk-ins into Vehicle Deliveries',
    heroSubtitle: 'Schedule test drives, track auto finance & EMI approvals, manage PDI/RTO paperwork, and automate service nudges.',
    assetTabName: 'Showroom Inventory',
    scheduleLabel: 'Test Drive & Delivery',
    wonLabel: 'Delivered Vehicles',
    stages: ['Enquiry', 'Test drive', 'Quote', 'Finance', 'Booking', 'Delivery', 'Service'],
    specialModules: [
      'Vehicle stock & variant pricing',
      'Test drive booking, exchange valuation',
      'Loan & insurance tie-up, RTO tracking',
      'Service reminders, job cards'
    ],
    categories: ['New Car / SUV', 'Pre-Owned Car', 'EV Two-Wheeler', 'Commercial Vehicle'],
    customFields: [
      { key: 'variantColor', label: 'Variant & Color' },
      { key: 'financeBank', label: 'EMI / Finance Partner' },
      { key: 'vinChassis', label: 'VIN / Chassis No.' }
    ],
    checklistTitle: 'Delivery & RTO Checklist',
    checklistItems: ['Test Drive Completed', 'Auto Loan Sanctioned', 'Insurance & RTO Done', 'PDI & Keys Handed Over'],
    waTemplate: "Hello {{first_name}}, thank you for your interest in {{vehicle}} ({{event_type}}) in {{city}} (On-road est. {{value}}). Would you like to book a doorstep test drive tomorrow?",
    emailSubject: 'Test Drive & On-Road Price Quote — {{vehicle}}'
  },
  insurance: {
    id: 'insurance',
    icon: 'shield',
    name: 'Insurance Agencies & POSP',
    subtitle: 'Health • Motor • Term • Policy Renewals',
    heroBadge: 'Policy Sales & Renewal CRM',
    heroTitle: 'Never Miss a Policy Quote or Annual Renewal',
    heroSubtitle: 'Compare insurer quotes, track KYC & medicals, manage POSP agent performance, and automate renewal reminders.',
    assetTabName: 'Policy Plans',
    scheduleLabel: 'Renewal Schedule',
    wonLabel: 'Premium Collected',
    stages: ['Lead', 'Need analysis', 'Quote', 'Proposal', 'KYC', 'Policy issued', 'Renewal', 'Claim'],
    specialModules: [
      'Policy register, insurer-wise products',
      'Renewal reminders & lapsed policy campaigns',
      'Claim tracking',
      'POSP onboarding, training records, commission'
    ],
    categories: ['Health Insurance', 'Motor Insurance', 'Term Life', 'Commercial / Fire'],
    customFields: [
      { key: 'sumInsured', label: 'Sum Insured (₹)' },
      { key: 'insurerName', label: 'Insurer Company' },
      { key: 'policyNo', label: 'Policy Number' }
    ],
    checklistTitle: 'Policy Issuance Checklist',
    checklistItems: ['Quote Comparison Sent', 'KYC & Proposal Form', 'Medical / Inspection Clear', 'Policy Copy Delivered'],
    waTemplate: "Hello {{first_name}}, here is your {{event_type}} policy comparison for {{company}} ({{vehicle}}) at {{value}}. Instant cashless coverage & zero-paperwork KYC. Shall we issue the policy today?",
    emailSubject: 'Insurance Policy Quote & Renewal — {{event_type}}'
  },
  distributor: {
    id: 'distributor',
    icon: 'boxes',
    name: 'Distributors & Wholesalers',
    subtitle: 'FMCG • Pharma • Electrical • Hardware',
    heroBadge: 'Retailer & Wholesale Order CRM',
    heroTitle: 'Boost Repeat Retailer Orders & Collection Speed',
    heroSubtitle: 'Manage retailer accounts, share updated SKU rate lists on WhatsApp, track credit limits, and follow up on dues.',
    assetTabName: 'SKU & Stock Catalog',
    scheduleLabel: 'Delivery & Collection',
    wonLabel: 'Collected Orders',
    stages: ['Retailer onboarding', 'Order', 'Credit check', 'Picking', 'Delivery', 'Collection'],
    specialModules: [
      'Field sales app, beat plan, GPS check-in',
      'Stock, batch/expiry, multiple godowns',
      'Schemes, discounts, credit limit',
      'Returns, outstanding ageing, collections'
    ],
    categories: ['FMCG Wholesale', 'Pharma Supply', 'Electrical & Cables', 'Hardware & Tools'],
    customFields: [
      { key: 'beatRoute', label: 'Territory / Beat' },
      { key: 'creditLimit', label: 'Credit Limit (₹)' },
      { key: 'gstin', label: 'Retailer GSTIN' }
    ],
    checklistTitle: 'Order & Collection Checklist',
    checklistItems: ['Rate List Shared', 'GST & Credit Verified', 'Invoice & E-Way Generated', 'Payment Collected'],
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
        { name: 'Amitabh Verma', company: 'Verma Textiles Pvt Ltd', eventType: 'Business Loan', vehicleInterest: 'HDFC Unsecured BL', estimatedValue: 2500000, city: 'Mumbai', crmStatus: 'Bank Login', phone: '+919820112233', email: 'amitabh@vermatextiles.in', customData: { bankName: 'HDFC Bank', cibilScore: '765', commissionPct: '1.5%' }, checklist: [true, true, true, false] },
        { name: 'Sneha Kulkarni', company: 'Private Client', eventType: 'Home Loan', vehicleInterest: 'SBI MaxGain HL', estimatedValue: 6500000, city: 'Pune', crmStatus: 'Sanctioned', phone: '+919822334455', email: 'sneha.k@gmail.com', customData: { bankName: 'SBI', cibilScore: '790', commissionPct: '0.6%' }, checklist: [true, true, true, true] },
        { name: 'Rajeev Malhotra', company: 'Malhotra Logistics', eventType: 'Loan Against Property', vehicleInterest: 'ICICI LAP 8.9%', estimatedValue: 12000000, city: 'Delhi NCR', crmStatus: 'Docs Pending', phone: '+919811445566', email: 'rajeev@malhotralogistics.com', customData: { bankName: 'ICICI Bank', cibilScore: '742', commissionPct: '1.0%' }, checklist: [true, true, false, false] },
        { name: 'Karan Patel', company: 'Patel Traders', eventType: 'Personal Loan', vehicleInterest: 'Bajaj Finserv PL', estimatedValue: 800000, city: 'Ahmedabad', crmStatus: 'Disbursed', phone: '+919825001122', email: 'karan@pateltraders.in', customData: { bankName: 'Bajaj Finserv', cibilScore: '775', commissionPct: '2.0%' }, checklist: [true, true, true, true] },
        { name: 'Neha Joshi', company: 'Joshi Dental Clinic', eventType: 'Car Loan', vehicleInterest: 'Axis Auto Loan', estimatedValue: 1800000, city: 'Bengaluru', crmStatus: 'New Lead', phone: '+919845667788', email: 'drneha@joshidental.com', customData: { bankName: 'Axis Bank', cibilScore: '755', commissionPct: '1.2%' }, checklist: [true, false, false, false] }
      ],
      assets: [
        { name: 'HDFC Bank — Business & Personal', category: 'Business Loan', regNo: 'ROI 10.75%', seats: 48, ratePerDay: 18000, city: 'Pan India', driverName: 'RM: Vikram Nair', status: 'Available' },
        { name: 'SBI — Home & LAP Desk', category: 'Home Loan', regNo: 'ROI 8.50%', seats: 72, ratePerDay: 12000, city: 'Pan India', driverName: 'RM: Anjali Rao', status: 'Available' },
        { name: 'ICICI Bank — LAP & Auto', category: 'Loan Against Property', regNo: 'ROI 9.10%', seats: 48, ratePerDay: 15000, city: 'Metro Cities', driverName: 'RM: Siddharth Jain', status: 'Available' },
        { name: 'Bajaj Finserv — Instant BL', category: 'Personal Loan', regNo: 'ROI 13.5%', seats: 24, ratePerDay: 22000, city: 'Tier 1-3', driverName: 'RM: Pooja Shah', status: 'Available' }
      ]
    },
    logistics: {
      leads: [
        { name: 'Vikramjit Gill', company: 'Gill Agro Foods', eventType: 'Bulk Haulage', vehicleInterest: '32ft Container Truck', estimatedValue: 480000, city: 'Ludhiana', crmStatus: 'In Transit', phone: '+919814001122', email: 'dispatch@gillagro.in', customData: { routeLane: 'Ludhiana → Mumbai', cargoWeight: '18 Tons', lrNumber: 'LR-88412' }, checklist: [true, true, true, false] },
        { name: 'Ritu Bansal', company: 'QuickKart E-Com', eventType: 'Last-Mile Delivery', vehicleInterest: '20 EV Cargo Bikes', estimatedValue: 360000, city: 'Delhi NCR', crmStatus: 'Delivered', phone: '+919811229900', email: 'ritu@quickkart.co', customData: { routeLane: 'Noida → South Delhi', cargoWeight: 'Daily 400 Parcels', lrNumber: 'LM-2041' }, checklist: [true, true, true, true] },
        { name: 'Manish Tiwari', company: 'FreshMed Pharma', eventType: 'Cold Chain', vehicleInterest: 'Reefer Van 14ft', estimatedValue: 620000, city: 'Hyderabad', crmStatus: 'Route Quote', phone: '+919849112233', email: 'manish@freshmed.in', customData: { routeLane: 'Hyderabad → Pune', cargoWeight: '4.5 Tons', lrNumber: 'Pending' }, checklist: [true, false, false, false] },
        { name: 'Farhan Shaikh', company: 'Apex Steel Works', eventType: 'Container Freight', vehicleInterest: '40ft Flatbed Trailer', estimatedValue: 850000, city: 'Pune', crmStatus: 'Truck Assigned', phone: '+919822556677', email: 'farhan@apexsteel.in', customData: { routeLane: 'Pune → Mundra Port', cargoWeight: '28 Tons', lrNumber: 'LR-88509' }, checklist: [true, true, true, false] }
      ],
      assets: [
        { name: '32ft Multi-Axle Container Truck', category: 'Bulk Haulage', regNo: 'MH-04-TR-4410', seats: 2, ratePerDay: 65000, city: 'West & North', driverName: 'Driver: Baldev Singh', status: 'Available' },
        { name: '14ft Reefer Cold-Chain Van', category: 'Cold Chain', regNo: 'TS-09-CC-1122', seats: 2, ratePerDay: 38000, city: 'South India', driverName: 'Driver: Ravi Kumar', status: 'Booked' },
        { name: 'Urban EV Cargo Bike Fleet (10x)', category: 'Last-Mile Delivery', regNo: 'DL-01-EV-900', seats: 10, ratePerDay: 18000, city: 'Delhi NCR', driverName: 'Hub: Okhla Phase 2', status: 'Available' }
      ]
    },
    solar: {
      leads: [
        { name: 'Suresh Agarwal', company: 'Agarwal Cold Storage', eventType: 'Industrial EPC', vehicleInterest: '50 kW On-Grid Plant', estimatedValue: 2250000, city: 'Jaipur', crmStatus: 'kW Quote Sent', phone: '+919829001122', email: 'suresh@agarwalcold.com', customData: { systemKw: '50 kW', monthlyBill: '₹72,000', subsidyStatus: 'Commercial Tax Benefit' }, checklist: [true, true, false, false] },
        { name: 'Meera Deshmukh', company: 'Greenview Bungalow', eventType: 'Residential Rooftop', vehicleInterest: '5 kW + PM Surya Ghar', estimatedValue: 290000, city: 'Nagpur', crmStatus: 'Site Survey', phone: '+919823445566', email: 'meera.d@gmail.com', customData: { systemKw: '5 kW', monthlyBill: '₹6,800', subsidyStatus: 'PM Surya Ghar Applied' }, checklist: [true, true, false, false] },
        { name: 'Harish Patel', company: 'Sunrise Spinning Mills', eventType: 'Commercial Solar', vehicleInterest: '100 kW Mono-PERC', estimatedValue: 4400000, city: 'Surat', crmStatus: 'Net Metered', phone: '+919825112299', email: 'harish@sunrisemills.in', customData: { systemKw: '100 kW', monthlyBill: '₹1,45,000', subsidyStatus: 'DISCOM Approved' }, checklist: [true, true, true, true] },
        { name: 'Deepak Nair', company: 'Lakeside School', eventType: 'Commercial Solar', vehicleInterest: '25 kW Hybrid System', estimatedValue: 1350000, city: 'Kochi', crmStatus: 'Installation', phone: '+919847009988', email: 'admin@lakesideschool.org', customData: { systemKw: '25 kW', monthlyBill: '₹34,000', subsidyStatus: 'In Progress' }, checklist: [true, true, true, false] }
      ],
      assets: [
        { name: '5 kW Residential Mono-PERC Kit', category: 'Residential Rooftop', regNo: '545Wp Panels', seats: 25, ratePerDay: 290000, city: 'All India', driverName: 'Eng: Rahul Verma', status: 'Available' },
        { name: '10 kW Commercial Rooftop Kit', category: 'Commercial Solar', regNo: '550Wp Bifacial', seats: 25, ratePerDay: 520000, city: 'All India', driverName: 'Eng: Kunal Joshi', status: 'Available' },
        { name: '50 kW Industrial EPC Package', category: 'Industrial EPC', regNo: 'Sungrow Inv.', seats: 25, ratePerDay: 2250000, city: 'West & North', driverName: 'Eng: Amit Shah', status: 'Booked' }
      ]
    },
    manufacturing: {
      leads: [
        { name: 'Nitin Bansal', company: 'Bansal FMCG Packaging', eventType: 'Packaging Supply', vehicleInterest: '50,000 Corrugated Boxes', estimatedValue: 950000, city: 'Bhiwandi', crmStatus: 'PO Confirmed', phone: '+919820445511', email: 'purchase@bansalfmcg.in', customData: { moqQty: '50,000 Units', poNumber: 'PO-2026-441', leadTimeDays: '12 Days' }, checklist: [true, true, true, false] },
        { name: 'Kishore Shetty', company: 'Shetty Auto Components', eventType: 'Bulk OEM Order', vehicleInterest: 'CNC Precision Brackets', estimatedValue: 1650000, city: 'Pune', crmStatus: 'Sample Sent', phone: '+919822990011', email: 'kishore@shettyauto.com', customData: { moqQty: '10,000 Pcs', poNumber: 'Awaiting PO', leadTimeDays: '18 Days' }, checklist: [true, true, false, false] },
        { name: 'Alok Chatterjee', company: 'Bengal Agro Equip', eventType: 'Machinery Parts', vehicleInterest: 'SS Hopper Assemblies', estimatedValue: 720000, city: 'Kolkata', crmStatus: 'Dispatched', phone: '+919830112244', email: 'alok@bengalagro.in', customData: { moqQty: '25 Units', poNumber: 'PO-2026-398', leadTimeDays: '10 Days' }, checklist: [true, true, true, true] },
        { name: 'Ramesh Goyal', company: 'Goyal Hardware', eventType: 'Custom Fabrication', vehicleInterest: 'Powder-Coated Racks', estimatedValue: 410000, city: 'Jaipur', crmStatus: 'RFQ Received', phone: '+919829554433', email: 'ramesh@goyalhw.com', customData: { moqQty: '150 Racks', poNumber: 'Pending', leadTimeDays: '14 Days' }, checklist: [true, false, false, false] }
      ],
      assets: [
        { name: '5-Ply Corrugated Export Box (SKU-101)', category: 'Packaging Supply', regNo: 'MOQ 5,000', seats: 5000, ratePerDay: 19, city: 'Mumbai', driverName: 'Plant: Unit A', status: 'Available' },
        { name: 'CNC Machined Alloy Bracket (SKU-204)', category: 'Bulk OEM Order', regNo: 'MOQ 1,000', seats: 1000, ratePerDay: 165, city: 'Pune', driverName: 'Plant: Chakan', status: 'Available' },
        { name: 'Heavy Duty Warehouse Rack (SKU-309)', category: 'Custom Fabrication', regNo: 'MOQ 50', seats: 50, ratePerDay: 4200, city: 'Delhi NCR', driverName: 'Plant: IMT Manesar', status: 'Booked' }
      ]
    },
    real_estate: {
      leads: [
        { name: 'Rohan Singhania', company: 'Singhania Exports', eventType: 'Commercial Office', vehicleInterest: '2,400 sq.ft Cyber Hub', estimatedValue: 28000000, city: 'Gurugram', crmStatus: 'Site Visit Booked', phone: '+919810223344', email: 'rohan@singhaniaexports.com', customData: { unitNo: 'Tower A - 1104', carpetArea: '2,400 sq.ft', loanBank: 'Self Funded' }, checklist: [true, false, false, false] },
        { name: 'Ananya Sharma', company: 'Private Buyer', eventType: 'Residential Flat', vehicleInterest: '3 BHK Skydeck Tower B', estimatedValue: 14500000, city: 'Noida', crmStatus: 'Negotiation', phone: '+919811998877', email: 'ananya.sharma@gmail.com', customData: { unitNo: 'B-1802', carpetArea: '1,850 sq.ft', loanBank: 'HDFC Home Loan' }, checklist: [true, true, false, false] },
        { name: 'Vikramaditya Rao', company: 'Rao Infra', eventType: 'Villa / Plot', vehicleInterest: '400 sq.yd Corner Plot', estimatedValue: 19000000, city: 'Hyderabad', crmStatus: 'Token Paid', phone: '+919849001122', email: 'vikram@raoinfra.in', customData: { unitNo: 'Plot #42', carpetArea: '400 sq.yd', loanBank: 'SBI' }, checklist: [true, true, true, false] },
        { name: 'Pooja Bhatia', company: 'Bhatia Bakery', eventType: 'Retail Shop', vehicleInterest: 'Ground Floor High-Street', estimatedValue: 8500000, city: 'Pune', crmStatus: 'Registered', phone: '+919822110099', email: 'pooja@bhatiabakery.in', customData: { unitNo: 'GF-12', carpetArea: '650 sq.ft', loanBank: 'ICICI LAP' }, checklist: [true, true, true, true] }
      ],
      assets: [
        { name: 'Emerald Heights — 3 BHK Luxury', category: 'Residential Flat', regNo: '1,850 sq.ft', seats: 3, ratePerDay: 14500000, city: 'Noida Ext.', driverName: 'Mgr: Kabir Malhotra', status: 'Available' },
        { name: 'Cybercrest Tower — Grade A Office', category: 'Commercial Office', regNo: '2,400 sq.ft', seats: 24, ratePerDay: 28000000, city: 'Gurugram', driverName: 'Mgr: Riya Kapoor', status: 'Available' },
        { name: 'Palm Greens — Villa Plots', category: 'Villa / Plot', regNo: '400 sq.yd', seats: 1, ratePerDay: 19000000, city: 'Hyderabad', driverName: 'Mgr: Arjun Reddy', status: 'Booked' }
      ]
    },
    coaching: {
      leads: [
        { name: 'Aryan Saxena', company: 'Student (Class 12)', eventType: 'JEE / NEET', vehicleInterest: 'IIT-JEE 1-Year Target', estimatedValue: 125000, city: 'Kota / Online', crmStatus: 'Demo Class', phone: '+919828001122', email: 'aryan.saxena@gmail.com', customData: { targetExam: 'JEE Adv 2027', batchTiming: 'Morning 7 AM', scholarshipPct: '20%' }, checklist: [true, true, false, false] },
        { name: 'Simran Kaur', company: 'Study Abroad Applicant', eventType: 'IELTS / Study Abroad', vehicleInterest: 'IELTS 8-Band + UK Visa', estimatedValue: 45000, city: 'Chandigarh', crmStatus: 'Enrolled', phone: '+919815445566', email: 'simran.kaur@gmail.com', customData: { targetExam: 'IELTS Academic', batchTiming: 'Evening 5 PM', scholarshipPct: '10%' }, checklist: [true, true, true, true] },
        { name: 'Prashant Kulkarni', company: 'Graduate Aspirant', eventType: 'UPSC / State PSC', vehicleInterest: 'UPSC GS Foundation', estimatedValue: 165000, city: 'Delhi NCR', crmStatus: 'Fee Pending', phone: '+919811776655', email: 'prashant.k@gmail.com', customData: { targetExam: 'CSE 2027', batchTiming: 'Weekend Batch', scholarshipPct: '15%' }, checklist: [true, true, true, false] },
        { name: 'Tanvi Deshpande', company: 'Student (Class 10)', eventType: 'Foundation Batch', vehicleInterest: 'NEET 2-Year Integrated', estimatedValue: 210000, city: 'Pune', crmStatus: 'Batch Active', phone: '+919822009988', email: 'tanvi.d@gmail.com', customData: { targetExam: 'NEET UG 2028', batchTiming: 'Afternoon 3 PM', scholarshipPct: '25%' }, checklist: [true, true, true, true] }
      ],
      assets: [
        { name: 'IIT-JEE Rankers Target Batch', category: 'JEE / NEET', regNo: '60 Seats', seats: 60, ratePerDay: 125000, city: 'Kota / Hybrid', driverName: 'Faculty: Dr. A. Verma', status: 'Available' },
        { name: 'UPSC Prelims + Mains GS Batch', category: 'UPSC / State PSC', regNo: '80 Seats', seats: 80, ratePerDay: 165000, city: 'Old Rajinder Nagar', driverName: 'Faculty: S. Iyer', status: 'Available' },
        { name: 'IELTS Fast-Track + Admissions', category: 'IELTS / Study Abroad', regNo: '25 Seats', seats: 25, ratePerDay: 45000, city: 'Chandigarh / Online', driverName: 'Counselor: Neha Gill', status: 'Available' }
      ]
    },
    travel: {
      leads: [
        { name: 'Kunal & Riya Khanna', company: 'Family Holiday', eventType: 'International Tour', vehicleInterest: '6N/7D Bali Honeymoon', estimatedValue: 240000, city: 'Mumbai', crmStatus: 'Token Paid', phone: '+919820778899', email: 'kunal.khanna@gmail.com', customData: { paxCount: '2 Adults', visaStatus: 'Visa on Arrival', hotelTier: '5-Star Resort' }, checklist: [true, true, true, false] },
        { name: 'Devika Menon', company: 'FinEdge Tech', eventType: 'Corporate Offsite', vehicleInterest: '3N Goa Team Retreat (45 Pax)', estimatedValue: 980000, city: 'Bengaluru', crmStatus: 'Itinerary Sent', phone: '+919845001199', email: 'devika@finedge.io', customData: { paxCount: '45 Staff', visaStatus: 'Domestic', hotelTier: '5-Star Beachfront' }, checklist: [true, true, false, false] },
        { name: 'Harpreet Bedi', company: 'Bedi Family', eventType: 'Domestic Holiday', vehicleInterest: '5N Kashmir Premium', estimatedValue: 175000, city: 'Delhi NCR', crmStatus: 'Confirmed', phone: '+919811334422', email: 'harpreet.bedi@gmail.com', customData: { paxCount: '5 Adults, 2 Kids', visaStatus: 'Domestic', hotelTier: '4-Star + Houseboat' }, checklist: [true, true, true, true] },
        { name: 'Sonal Jain', company: 'Private Client', eventType: 'Visa & Flights', vehicleInterest: 'Schengen Tourist Visa (4x)', estimatedValue: 110000, city: 'Ahmedabad', crmStatus: 'Hotel / Visa', phone: '+919825443322', email: 'sonal.jain@gmail.com', customData: { paxCount: '4 Adults', visaStatus: 'VFS Appointment Booked', hotelTier: '4-Star Europe' }, checklist: [true, true, false, false] }
      ],
      assets: [
        { name: 'Bali Luxury Villa + Nusa Penida (6N)', category: 'International Tour', regNo: 'PKG-INT-01', seats: 20, ratePerDay: 115000, city: 'Ex-Mumbai/Delhi', driverName: 'Expert: Kabir Roy', status: 'Available' },
        { name: 'Dubai + Abu Dhabi Ferrari World (5N)', category: 'International Tour', regNo: 'PKG-INT-02', seats: 30, ratePerDay: 78000, city: 'Pan India', driverName: 'Expert: Sana Khan', status: 'Available' },
        { name: 'Kashmir Gulmarg & Pahalgam (5N)', category: 'Domestic Holiday', regNo: 'PKG-DOM-05', seats: 15, ratePerDay: 34000, city: 'Ex-Delhi', driverName: 'Expert: Rohit Sharma', status: 'Available' }
      ]
    },
    recruitment: {
      leads: [
        { name: 'Siddharth Bose', company: 'CloudScale Systems', eventType: 'IT & Tech Hiring', vehicleInterest: 'Senior React + Node Lead', estimatedValue: 350000, city: 'Bengaluru', crmStatus: 'Interview', phone: '+919845998811', email: 'siddharth.b@cloudscale.io', customData: { experienceYrs: '7 Years', noticePeriod: '30 Days', ctcOffered: '₹32 LPA' }, checklist: [true, true, false, false] },
        { name: 'Meenakshi Iyer', company: 'Nova Retail Chain', eventType: 'Bulk / Non-IT', vehicleInterest: '25 Store Executives', estimatedValue: 500000, city: 'Chennai', crmStatus: 'Offered', phone: '+919840112233', email: 'hr@novaretail.in', customData: { experienceYrs: '1–3 Years', noticePeriod: 'Immediate', ctcOffered: '₹3.6 LPA avg' }, checklist: [true, true, true, false] },
        { name: 'Arvind Thakur', company: 'Gulf Infra LLC', eventType: 'Overseas Placement', vehicleInterest: 'Site Civil Engineers (10x)', estimatedValue: 1200000, city: 'Dubai / Mumbai', crmStatus: 'Joined', phone: '+919820991100', email: 'arvind@gulfinfra.ae', customData: { experienceYrs: '5+ Years', noticePeriod: 'Joined', ctcOffered: 'AED 9,500/mo' }, checklist: [true, true, true, true] },
        { name: 'Neha Chawla', company: 'FinServe India', eventType: 'Executive Search', vehicleInterest: 'VP Sales & Partnerships', estimatedValue: 450000, city: 'Gurugram', crmStatus: 'Shortlisted', phone: '+919810556644', email: 'neha.c@finserve.in', customData: { experienceYrs: '12 Years', noticePeriod: '60 Days', ctcOffered: '₹55 LPA' }, checklist: [true, false, false, false] }
      ],
      assets: [
        { name: 'Full-Stack React/Node Engineer', category: 'IT & Tech Hiring', regNo: 'JOB-IT-401', seats: 5, ratePerDay: 250000, city: 'Bengaluru', driverName: 'Recruiter: Anjali', status: 'Available' },
        { name: 'Retail Store Manager (Bulk)', category: 'Bulk / Non-IT', regNo: 'JOB-RET-108', seats: 25, ratePerDay: 20000, city: 'Pan India', driverName: 'Recruiter: Karan', status: 'Available' },
        { name: 'VP Enterprise Sales Mandate', category: 'Executive Search', regNo: 'JOB-EX-009', seats: 1, ratePerDay: 450000, city: 'Delhi NCR', driverName: 'Recruiter: Priya', status: 'Booked' }
      ]
    },
    automobile: {
      leads: [
        { name: 'Gaurav Tandon', company: 'Private Buyer', eventType: 'New Car / SUV', vehicleInterest: 'Tata Nexon EV Empowered+', estimatedValue: 1950000, city: 'Delhi NCR', crmStatus: 'Test Drive', phone: '+919811887766', email: 'gaurav.tandon@gmail.com', customData: { variantColor: 'Oxide Grey LR', financeBank: 'SBI Green Car Loan', vinChassis: 'MAT624109P' }, checklist: [true, false, false, false] },
        { name: 'Preeti Deshmukh', company: 'Private Buyer', eventType: 'EV Two-Wheeler', vehicleInterest: 'Aarya Commander EV', estimatedValue: 165000, city: 'Surat', crmStatus: 'Booking Paid', phone: '+919825334455', email: 'preeti.d@gmail.com', customData: { variantColor: 'Matte Black 125km', financeBank: 'IDFC First EMI', vinChassis: 'ARY2026EV091' }, checklist: [true, true, false, false] },
        { name: 'Rajeshwar Singh', company: 'Singh Travels', eventType: 'Pre-Owned Car', vehicleInterest: '2023 Innova Crysta ZX', estimatedValue: 2200000, city: 'Jaipur', crmStatus: 'Delivered', phone: '+919829110022', email: 'singhtravels@gmail.com', customData: { variantColor: 'Pearl White 7S', financeBank: 'HDFC Used Car', vinChassis: 'MBJ11JV400' }, checklist: [true, true, true, true] },
        { name: 'Mohit Luthra', company: 'Luthra Logistics', eventType: 'Commercial Vehicle', vehicleInterest: 'Tata Ace EV (3 Units)', estimatedValue: 2700000, city: 'Noida', crmStatus: 'Finance / EMI', phone: '+919810112299', email: 'mohit@luthralogistics.in', customData: { variantColor: 'Commercial White', financeBank: 'Cholamandalam', vinChassis: 'Pending' }, checklist: [true, true, false, false] }
      ],
      assets: [
        { name: 'Aarya Commander EV Cruiser', category: 'EV Two-Wheeler', regNo: '125km Range', seats: 2, ratePerDay: 165000, city: 'Surat / West', driverName: 'Advisor: Tushar', status: 'Available' },
        { name: 'Nexon EV Empowered+ LR', category: 'New Car / SUV', regNo: '465km Range', seats: 5, ratePerDay: 1950000, city: 'Delhi NCR', driverName: 'Advisor: Rohit', status: 'Available' },
        { name: '2023 Innova Crysta ZX (Certified)', category: 'Pre-Owned Car', regNo: '28,000 km', seats: 7, ratePerDay: 2200000, city: 'Jaipur', driverName: 'Advisor: Aman', status: 'Booked' }
      ]
    },
    insurance: {
      leads: [
        { name: 'Dr. Vivek Joshi', company: 'Joshi Family Floater', eventType: 'Health Insurance', vehicleInterest: 'HDFC Ergo Optima 25L', estimatedValue: 48000, city: 'Pune', crmStatus: 'Policy Issued', phone: '+919822443311', email: 'drvivek@gmail.com', customData: { sumInsured: '₹25,00,000', insurerName: 'HDFC Ergo', policyNo: 'HE-992014' }, checklist: [true, true, true, true] },
        { name: 'Sandeep Kapoor', company: 'Kapoor Fleet', eventType: 'Motor Insurance', vehicleInterest: 'Zero-Dep Comprehensive (6x)', estimatedValue: 185000, city: 'Delhi NCR', crmStatus: 'Renewal Due', phone: '+919811665544', email: 'sandeep@kapoorfleet.in', customData: { sumInsured: '₹95,00,000', insurerName: 'ICICI Lombard', policyNo: 'IL-441022' }, checklist: [true, true, true, false] },
        { name: 'Ankita Verma', company: 'Private Client', eventType: 'Term Life', vehicleInterest: 'Max Life Smart Secure 2Cr', estimatedValue: 32000, city: 'Bengaluru', crmStatus: 'KYC / Medical', phone: '+919845119900', email: 'ankita.v@gmail.com', customData: { sumInsured: '₹2,00,00,000', insurerName: 'Max Life', policyNo: 'Underwriting' }, checklist: [true, true, false, false] },
        { name: 'Bharat Plastics', company: 'Bharat Plastics Pvt Ltd', eventType: 'Commercial / Fire', vehicleInterest: 'Factory Fire & Burglary', estimatedValue: 140000, city: 'Ahmedabad', crmStatus: 'Quote Shared', phone: '+919825998877', email: 'accounts@bharatplastics.in', customData: { sumInsured: '₹5,00,00,000', insurerName: 'Tata AIG', policyNo: 'Quoted' }, checklist: [true, false, false, false] }
      ],
      assets: [
        { name: 'HDFC Ergo Optima Secure 25L', category: 'Health Insurance', regNo: '2X Cover Day 1', seats: 4, ratePerDay: 42000, city: 'Pan India', driverName: 'POSP: Meera', status: 'Available' },
        { name: 'ICICI Lombard Zero-Dep Motor', category: 'Motor Insurance', regNo: 'Cashless 6500+', seats: 1, ratePerDay: 28000, city: 'Pan India', driverName: 'POSP: Rahul', status: 'Available' },
        { name: 'Max Life Smart Term 2 Cr', category: 'Term Life', regNo: '99.5% Claim', seats: 1, ratePerDay: 30000, city: 'Pan India', driverName: 'POSP: Priya', status: 'Available' }
      ]
    },
    distributor: {
      leads: [
        { name: 'Mahesh Kirana Mart', company: 'Mahesh Supermart', eventType: 'FMCG Wholesale', vehicleInterest: 'Monthly Beverages & Snacks', estimatedValue: 320000, city: 'Indore', crmStatus: 'Dispatched', phone: '+919826001122', email: 'maheshmart@gmail.com', customData: { beatRoute: 'Indore Central', creditLimit: '₹5,00,000', gstin: '23AABCM1234F1Z5' }, checklist: [true, true, true, false] },
        { name: 'Apollo Medicos', company: 'Apollo Retail Pharmacy', eventType: 'Pharma Supply', vehicleInterest: 'OTC & Chronic Stock', estimatedValue: 540000, city: 'Nagpur', crmStatus: 'Order Placed', phone: '+919823112200', email: 'orders@apollomedicos.in', customData: { beatRoute: 'Nagpur West', creditLimit: '₹8,00,000', gstin: '27AAACA5544D1Z1' }, checklist: [true, true, false, false] },
        { name: 'Shree Ganesh Electricals', company: 'Ganesh Hardware & Elec.', eventType: 'Electrical & Cables', vehicleInterest: 'Polycab Wires & Switchgear', estimatedValue: 780000, city: 'Surat', crmStatus: 'Payment Due', phone: '+919825887766', email: 'ganeshelec@gmail.com', customData: { beatRoute: 'Surat Ring Road', creditLimit: '₹10,00,000', gstin: '24AABCG9988E1Z2' }, checklist: [true, true, true, false] },
        { name: 'Kisan Hardware Store', company: 'Kisan Agro Tools', eventType: 'Hardware & Tools', vehicleInterest: 'Power Tools & Fasteners', estimatedValue: 210000, city: 'Nashik', crmStatus: 'Catalog Shared', phone: '+919823776655', email: 'kisanhw@gmail.com', customData: { beatRoute: 'Nashik Highway', creditLimit: '₹3,00,000', gstin: '27AABCK4433P1Z8' }, checklist: [true, false, false, false] }
      ],
      assets: [
        { name: 'FMCG Beverage & Snack Combo', category: 'FMCG Wholesale', regNo: 'SKU-FMCG-01', seats: 100, ratePerDay: 85000, city: 'MP & MH', driverName: 'Rep: Suresh', status: 'Available' },
        { name: 'Polycab FR Cables 90m Coils (50x)', category: 'Electrical & Cables', regNo: 'SKU-ELC-12', seats: 50, ratePerDay: 145000, city: 'Gujarat', driverName: 'Rep: Amit', status: 'Available' },
        { name: 'Industrial Power Tools Lot', category: 'Hardware & Tools', regNo: 'SKU-HW-08', seats: 25, ratePerDay: 95000, city: 'Maharashtra', driverName: 'Rep: Vikram', status: 'Available' }
      ]
    }
  };

  const chosen = sampleSeeds[key];
  const nowIso = new Date().toISOString();
  const leads = chosen.leads.map((item, idx) => ({
    id: `${key}_lead_${idx + 1}`,
    name: item.name,
    firstName: item.name.split(' ')[0],
    lastName: item.name.split(' ').slice(1).join(' '),
    email: item.email,
    phone: item.phone,
    company: item.company,
    eventType: item.eventType,
    vehicleInterest: item.vehicleInterest,
    eventDate: new Date(Date.now() + (idx + 2) * 86400000).toISOString().split('T')[0],
    estimatedValue: item.estimatedValue,
    advancePaid: item.crmStatus === p.stages[p.stages.length - 1] ? Math.round(item.estimatedValue * 0.3) : 0,
    paymentStatus: item.crmStatus === p.stages[p.stages.length - 1] ? 'Deposit Paid' : 'Unpaid',
    city: item.city,
    source: idx % 2 === 0 ? 'Website Form' : 'Meta Ads (CSV)',
    crmStatus: item.crmStatus,
    proposalsSent: idx === 0 ? 0 : 1,
    followUpsSent: idx > 1 ? 1 : 0,
    priority: idx < 2 ? 'High' : 'Medium',
    customData: item.customData || {},
    checklist: item.checklist || [false, false, false, false],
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

  const fleet = chosen.assets.map((a, idx) => ({ id: `${key}_asset_${idx + 1}`, ...a }));

  return { leads, proposals, tasks, fleet };
}

module.exports = { INDUSTRY_PROFILES, generateIndustrySeed };
