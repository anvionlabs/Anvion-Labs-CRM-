const express = require('express');
const cors = require('cors');
const multer = require('multer');
const xlsx = require('xlsx');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const https = require('https');
const { INDUSTRY_PROFILES, generateIndustrySeed } = require('./industries');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const IS_VERCEL = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const DATA_DIR = IS_VERCEL ? '/tmp/zepaste-data' : path.join(__dirname, 'data');
const UPLOADS_DIR = IS_VERCEL ? '/tmp/zepaste-uploads' : path.join(__dirname, 'uploads');
try {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
} catch (err) {
  console.warn('Directory init warning:', err.message);
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const LEADS_FILE = path.join(DATA_DIR, 'leads.json');
const PROPOSALS_FILE = path.join(DATA_DIR, 'proposals.json');
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');
const FLEET_FILE = path.join(DATA_DIR, 'fleet.json');
const TEAM_FILE = path.join(DATA_DIR, 'team.json');
const AUDIT_FILE = path.join(DATA_DIR, 'audit.json');

function logAudit(action, detail, industry = 'zepaste_ev') {
  const logs = readJSON(AUDIT_FILE, []);
  logs.unshift({
    id: `aud_${Date.now()}`,
    action,
    detail,
    industry,
    timestamp: new Date().toISOString()
  });
  if (logs.length > 100) logs.length = 100;
  writeJSON(AUDIT_FILE, logs);
}

const DEFAULT_TEAM = [
  { id: 'tm_admin', name: 'Anvion Admin', email: 'anvion.lab@gmail.com', role: 'Admin', status: 'Active' },
  { id: 'tm_sales1', name: 'Priya Mehta', email: 'priya@zepaste.com', role: 'Sales Executive', status: 'Active' },
  { id: 'tm_fleet1', name: 'Rohan Kapoor', email: 'rohan@zepaste.com', role: 'Fleet Manager', status: 'Active' }
];

function getTeam() {
  const saved = readJSON(TEAM_FILE, null);
  if (Array.isArray(saved) && saved.length) return saved;
  writeJSON(TEAM_FILE, DEFAULT_TEAM);
  return DEFAULT_TEAM;
}

function getStore(req) {
  const rawKey = (req && (req.query?.industry || req.body?.industry)) || 'zepaste_ev';
  const key = INDUSTRY_PROFILES[rawKey] ? rawKey : 'zepaste_ev';
  const profile = INDUSTRY_PROFILES[key];
  if (key === 'zepaste_ev') {
    return {
      industry: key,
      profile,
      leadsFile: LEADS_FILE,
      proposalsFile: PROPOSALS_FILE,
      tasksFile: TASKS_FILE,
      fleetFile: FLEET_FILE,
      ticketsFile: path.join(DATA_DIR, 'tickets.json'),
      callsFile: path.join(DATA_DIR, 'calls.json'),
      workflowsFile: path.join(DATA_DIR, 'workflows.json'),
      invoicesFile: path.join(DATA_DIR, 'invoices.json'),
      receptionistFile: path.join(DATA_DIR, 'receptionist.json')
    };
  }
  const leadsFile = path.join(DATA_DIR, `ind_${key}_leads.json`);
  const proposalsFile = path.join(DATA_DIR, `ind_${key}_proposals.json`);
  const tasksFile = path.join(DATA_DIR, `ind_${key}_tasks.json`);
  const fleetFile = path.join(DATA_DIR, `ind_${key}_fleet.json`);
  const ticketsFile = path.join(DATA_DIR, `ind_${key}_tickets.json`);
  const callsFile = path.join(DATA_DIR, `ind_${key}_calls.json`);
  const workflowsFile = path.join(DATA_DIR, `ind_${key}_workflows.json`);
  const invoicesFile = path.join(DATA_DIR, `ind_${key}_invoices.json`);
  const receptionistFile = path.join(DATA_DIR, `ind_${key}_receptionist.json`);
  if (!fs.existsSync(leadsFile)) {
    const seed = generateIndustrySeed(key);
    if (seed) {
      writeJSON(leadsFile, seed.leads);
      writeJSON(proposalsFile, seed.proposals);
      writeJSON(tasksFile, seed.tasks);
      writeJSON(fleetFile, seed.fleet);
    }
  }
  return { industry: key, profile, leadsFile, proposalsFile, tasksFile, fleetFile, ticketsFile, callsFile, workflowsFile, invoicesFile, receptionistFile };
}

const DEFAULT_FLEET = [
  { id: 'veh_1', name: 'Mercedes-Benz E-Class LWB', category: 'Luxury Sedan', regNo: 'DL-01-ZP-1001', seats: 4, ratePerDay: 24000, city: 'Delhi NCR', driverName: 'Rajesh Sharma', driverPhone: '+919811001001', status: 'Available' },
  { id: 'veh_2', name: 'BMW i7 Electric Flagship', category: 'EV Luxury', regNo: 'DL-01-EV-7007', seats: 4, ratePerDay: 45000, city: 'Delhi NCR', driverName: 'Vikram Singh', driverPhone: '+919811001002', status: 'Available' },
  { id: 'veh_3', name: 'Toyota Vellfire VIP Lounge', category: 'Executive MPV', regNo: 'DL-01-ZP-4004', seats: 6, ratePerDay: 38000, city: 'Delhi NCR', driverName: 'Manoj Verma', driverPhone: '+919811001003', status: 'Booked' },
  { id: 'veh_4', name: 'BYD e6 Electric Fleet (5x)', category: 'EV Corporate', regNo: 'DL-01-EV-5500', seats: 20, ratePerDay: 35000, city: 'Gurugram', driverName: 'Fleet Pool A', driverPhone: '+919811001004', status: 'Available' },
  { id: 'veh_5', name: 'Force Urbania 17-Seater', category: 'Group & Delegation', regNo: 'DL-01-ZP-9090', seats: 17, ratePerDay: 18000, city: 'Jaipur', driverName: 'Suresh Yadav', driverPhone: '+919811001005', status: 'Available' },
  { id: 'veh_6', name: 'Rolls-Royce Ghost Bridal', category: 'Wedding Bridal', regNo: 'DL-01-ZP-0001', seats: 4, ratePerDay: 125000, city: 'Udaipur', driverName: 'Arjun Rathore', driverPhone: '+919811001006', status: 'Booked' }
];

function getFleet() {
  const saved = readJSON(FLEET_FILE, null);
  if (Array.isArray(saved) && saved.length) return saved;
  writeJSON(FLEET_FILE, DEFAULT_FLEET);
  return DEFAULT_FLEET;
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `zepaste-leads-${Date.now()}${ext}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }
});

function readJSON(file, fallback = []) {
  try {
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
    if (IS_VERCEL) {
      const seedPath = path.join(__dirname, 'data', path.basename(file));
      if (fs.existsSync(seedPath)) {
        const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
        writeJSON(file, seedData);
        return seedData;
      }
    }
  } catch (err) {
    console.error(`Error reading ${file}:`, err.message);
  }
  return fallback;
}

function writeJSON(file, data) {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error(`Error writing ${file}:`, err.message);
  }
}

const defaultConfig = {
  whatsappProvider: 'simulation', // 'simulation' | 'meta_cloud' | 'twilio'
  metaPhoneNumberId: process.env.META_PHONE_NUMBER_ID || '',
  metaAccessToken: process.env.META_ACCESS_TOKEN || '',
  twilioAccountSid: process.env.TWILIO_ACCOUNT_SID || '',
  twilioAuthToken: process.env.TWILIO_AUTH_TOKEN || '',
  twilioFrom: process.env.TWILIO_FROM || '',
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: process.env.SMTP_PORT || 587,
  smtpSecure: process.env.SMTP_SECURE === 'true',
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  fromEmail: process.env.FROM_EMAIL || 'bookings@zepaste.com',
  fromName: process.env.FROM_NAME || 'Zepaste Fleet & Event Concierge',
  monthlyTarget: Number(process.env.MONTHLY_TARGET) || 2500000,
  groqApiKey: process.env.GROQ_API_KEY || '',
  groqModel: process.env.GROQ_MODEL || 'llama-3.1-8b-instant'
};

function getConfig() {
  const saved = readJSON(CONFIG_FILE, {});
  return { ...defaultConfig, ...saved };
}

let activeCampaign = {
  status: 'idle', // 'idle' | 'running' | 'paused' | 'completed' | 'stopped'
  campaignName: '',
  channels: 'both',
  throttleSec: 3,
  includeFollowUps: true,
  total: 0,
  processed: 0,
  proposalsSent: 0,
  followUpsSent: 0,
  sentWhatsApp: 0,
  sentEmail: 0,
  failed: 0,
  currentIndex: 0,
  logs: [],
  leads: [],
  templates: {
    proposalTitle: '',
    whatsapp: '',
    emailSubject: '',
    emailBody: '',
    followUp1Wa: '',
    followUp2Email: ''
  }
};

function addLog(message, type = 'info') {
  const entry = {
    time: new Date().toLocaleTimeString(),
    message,
    type
  };
  activeCampaign.logs.unshift(entry);
  if (activeCampaign.logs.length > 200) activeCampaign.logs.pop();
  console.log(`[${entry.time}] [${type.toUpperCase()}] ${message}`);
}

function normalizePhone(val) {
  if (!val) return '';
  let str = String(val).trim();
  let cleaned = str.replace(/[^\d+]/g, '');
  if (cleaned && !cleaned.startsWith('+')) {
    cleaned = cleaned.length === 10 ? '+91' + cleaned : '+' + cleaned;
  }
  return cleaned;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function renderTemplate(template, lead) {
  if (!template) return '';
  const valFormatted = lead.estimatedValue
    ? `INR ${Number(lead.estimatedValue).toLocaleString('en-IN')}`
    : 'Custom Fleet Quote';
  return template
    .replace(/\{\{\s*name\s*\}\}/gi, lead.name || 'Valued Client')
    .replace(/\{\{\s*first_name\s*\}\}/gi, lead.firstName || 'Valued Client')
    .replace(/\{\{\s*last_name\s*\}\}/gi, lead.lastName || '')
    .replace(/\{\{\s*company\s*\}\}/gi, lead.company || 'your organization')
    .replace(/\{\{\s*event_type\s*\}\}/gi, lead.eventType || 'Event & Travel')
    .replace(/\{\{\s*vehicle\s*\}\}/gi, lead.vehicleInterest || 'Luxury & EV Fleet')
    .replace(/\{\{\s*event_date\s*\}\}/gi, lead.eventDate || 'Upcoming Date')
    .replace(/\{\{\s*city\s*\}\}/gi, lead.city || 'Delhi NCR')
    .replace(/\{\{\s*value\s*\}\}/gi, valFormatted)
    .replace(/\{\{\s*email\s*\}\}/gi, lead.email || '')
    .replace(/\{\{\s*phone\s*\}\}/gi, lead.phone || '');
}

async function dispatchWhatsApp(lead, message, config) {
  if (!lead.phone) throw new Error('No contact number provided');

  if (config.whatsappProvider === 'simulation' || (!config.metaAccessToken && !config.twilioAccountSid)) {
    await sleep(180);
    return { success: true, mode: 'simulation', id: `sim_wa_${Date.now()}` };
  }

  if (config.whatsappProvider === 'meta_cloud' && config.metaPhoneNumberId && config.metaAccessToken) {
    const cleanNumber = lead.phone.replace('+', '');
    const url = `https://graph.facebook.com/v19.0/${config.metaPhoneNumberId}/messages`;
    const payload = JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: cleanNumber,
      type: 'text',
      text: { preview_url: false, body: message }
    });

    return new Promise((resolve, reject) => {
      const parsedUrl = new URL(url);
      const req = https.request({
        hostname: parsedUrl.hostname,
        path: parsedUrl.pathname,
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${config.metaAccessToken}`,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload)
        }
      }, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve({ success: true, response: JSON.parse(body) });
          } else {
            reject(new Error(`Meta API Error ${res.statusCode}: ${body}`));
          }
        });
      });
      req.on('error', reject);
      req.write(payload);
      req.end();
    });
  }

  if (config.whatsappProvider === 'twilio' && config.twilioAccountSid && config.twilioAuthToken) {
    const auth = Buffer.from(`${config.twilioAccountSid}:${config.twilioAuthToken}`).toString('base64');
    const toParam = lead.phone.startsWith('whatsapp:') ? lead.phone : `whatsapp:${lead.phone}`;
    const fromParam = config.twilioFrom.startsWith('whatsapp:') ? config.twilioFrom : `whatsapp:${config.twilioFrom}`;
    const postData = new URLSearchParams({ To: toParam, From: fromParam, Body: message }).toString();
    const url = `https://api.twilio.com/2010-04-01/Accounts/${config.twilioAccountSid}/Messages.json`;

    return new Promise((resolve, reject) => {
      const parsedUrl = new URL(url);
      const req = https.request({
        hostname: parsedUrl.hostname,
        path: parsedUrl.pathname,
        method: 'POST',
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
          'Content-Length': Buffer.byteLength(postData)
        }
      }, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve({ success: true, response: JSON.parse(body) });
          } else {
            reject(new Error(`Twilio Error ${res.statusCode}: ${body}`));
          }
        });
      });
      req.on('error', reject);
      req.write(postData);
      req.end();
    });
  }

  throw new Error('Unsupported or incomplete WhatsApp provider configuration');
}

async function dispatchEmail(lead, subject, bodyText, config) {
  if (!lead.email) throw new Error('No email address provided');

  if (!config.smtpHost || config.smtpHost === 'simulation') {
    await sleep(180);
    return { success: true, mode: 'simulation', id: `sim_mail_${Date.now()}` };
  }

  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: parseInt(config.smtpPort, 10) || 587,
    secure: config.smtpSecure || false,
    auth: { user: config.smtpUser, pass: config.smtpPass }
  });

  const info = await transporter.sendMail({
    from: `"${config.fromName}" <${config.fromEmail}>`,
    to: lead.email,
    subject,
    text: bodyText,
    html: bodyText.replace(/\n/g, '<br>')
  });
  return { success: true, messageId: info.messageId };
}

function appendTimeline(lead, entry) {
  if (!Array.isArray(lead.timeline)) lead.timeline = [];
  lead.timeline.unshift({
    id: `tl_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    ...entry
  });
}

async function executeSingleLeadStep(lead, campaignCfg, itemNum, total, config) {
  const stepLogs = [];
  const logStep = (message, type = 'info') => {
    const entry = { time: new Date().toLocaleTimeString(), message, type };
    stepLogs.push(entry);
    addLog(message, type);
  };

  logStep(`[${itemNum}/${total}] Sending Proposal to ${lead.name} (${lead.company}) — ${lead.eventType || 'Event Fleet'}`, 'info');

  let waSuccess = false;
  let emailSuccess = false;
  let sentWhatsApp = 0;
  let sentEmail = 0;
  let proposalsSent = 0;
  let followUpsSent = 0;
  let failed = 0;
  let createdProposal = null;

  if (campaignCfg.channels === 'both' || campaignCfg.channels === 'whatsapp') {
    if (lead.phone) {
      try {
        const waMsg = renderTemplate(campaignCfg.templates.whatsapp, lead);
        await dispatchWhatsApp(lead, waMsg, config);
        waSuccess = true;
        sentWhatsApp++;
        lead.whatsappStatus = 'Delivered';
        logStep(`  -> WhatsApp Proposal delivered to ${lead.phone}`, 'success');
      } catch (err) {
        lead.whatsappStatus = 'Failed';
        logStep(`  -> WhatsApp failed for ${lead.phone}: ${err.message}`, 'error');
      }
    } else {
      lead.whatsappStatus = 'Skipped (No Phone)';
      logStep(`  -> Skipped WhatsApp: Missing phone number`, 'warn');
    }
  }

  if (campaignCfg.channels === 'both' || campaignCfg.channels === 'email') {
    if (lead.email) {
      try {
        const subject = renderTemplate(campaignCfg.templates.emailSubject, lead);
        const body = renderTemplate(campaignCfg.templates.emailBody, lead);
        await dispatchEmail(lead, subject, body, config);
        emailSuccess = true;
        sentEmail++;
        lead.emailStatus = 'Sent';
        logStep(`  -> Email Proposal sent to ${lead.email}`, 'success');
      } catch (err) {
        lead.emailStatus = 'Failed';
        logStep(`  -> Email failed for ${lead.email}: ${err.message}`, 'error');
      }
    } else {
      lead.emailStatus = 'Skipped (No Email)';
      logStep(`  -> Skipped Email: Missing email address`, 'warn');
    }
  }

  const proposalId = `ZP-${Math.floor(105 + Math.random() * 890)}`;
  const channelLabel = waSuccess && emailSuccess ? 'Email & WhatsApp' : (waSuccess ? 'WhatsApp' : (emailSuccess ? 'Email' : 'None'));

  if (waSuccess || emailSuccess) {
    proposalsSent++;
    lead.proposalsSent = (lead.proposalsSent || 0) + 1;
    lead.crmStatus = 'Proposal Sent';
    lead.lastContacted = new Date().toISOString();

    appendTimeline(lead, {
      type: 'proposal',
      channel: channelLabel,
      title: `Proposal #${proposalId} Sent`,
      detail: `${campaignCfg.templates.proposalTitle || 'Fleet Proposal'} dispatched to ${lead.email || lead.phone}.`
    });

    const proposals = readJSON(PROPOSALS_FILE, []);
    let followUpCount = 0;

    if (campaignCfg.includeFollowUps) {
      if (lead.phone && (campaignCfg.channels === 'both' || campaignCfg.channels === 'whatsapp') && campaignCfg.templates.followUp1Wa) {
        try {
          const fu1 = renderTemplate(campaignCfg.templates.followUp1Wa, lead);
          await dispatchWhatsApp(lead, fu1, config);
          sentWhatsApp++;
          followUpsSent++;
          followUpCount++;
          lead.followUpsSent = (lead.followUpsSent || 0) + 1;
          lead.crmStatus = 'Follow-up 1';
          appendTimeline(lead, {
            type: 'followup',
            channel: 'WhatsApp',
            title: `Automated Follow-up #1 Sent`,
            detail: `Follow-up reminder delivered via WhatsApp to ${lead.phone}.`
          });
          logStep(`  -> Automated Follow-up #1 (WhatsApp) sent to ${lead.phone}`, 'success');
        } catch (err) {
          logStep(`  -> Follow-up #1 failed: ${err.message}`, 'warn');
        }
      }

      if (lead.email && (campaignCfg.channels === 'both' || campaignCfg.channels === 'email') && campaignCfg.templates.followUp2Email) {
        try {
          const fu2 = renderTemplate(campaignCfg.templates.followUp2Email, lead);
          await dispatchEmail(lead, `Re: ${renderTemplate(campaignCfg.templates.emailSubject, lead)}`, fu2, config);
          sentEmail++;
          followUpsSent++;
          followUpCount++;
          lead.followUpsSent = (lead.followUpsSent || 0) + 1;
          lead.crmStatus = 'Follow-up 2';
          appendTimeline(lead, {
            type: 'followup',
            channel: 'Email',
            title: `Automated Follow-up #2 Sent`,
            detail: `Follow-up email sent to ${lead.email}.`
          });
          logStep(`  -> Automated Follow-up #2 (Email) sent to ${lead.email}`, 'success');
        } catch (err) {
          logStep(`  -> Follow-up #2 failed: ${err.message}`, 'warn');
        }
      }
    }

    createdProposal = {
      id: proposalId,
      leadId: lead.id,
      leadName: lead.name,
      company: lead.company,
      title: campaignCfg.templates.proposalTitle || `${lead.eventType} Fleet Proposal`,
      eventType: lead.eventType || 'Event',
      amount: Number(lead.estimatedValue) || 250000,
      channel: channelLabel,
      status: followUpCount > 0 ? 'Follow-up Sent' : 'Sent',
      followUpsCount: followUpCount,
      sentAt: new Date().toISOString()
    };
    proposals.unshift(createdProposal);
    writeJSON(PROPOSALS_FILE, proposals);

    const tasks = readJSON(TASKS_FILE, []);
    tasks.unshift({
      id: `task_${Date.now()}_${Math.floor(Math.random() * 100)}`,
      leadId: lead.id,
      leadName: lead.name,
      company: lead.company,
      title: `Confirm fleet availability & booking deposit for ${lead.eventType || 'event'}`,
      dueDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
      channel: channelLabel,
      priority: 'High',
      completed: false,
      automated: true
    });
    writeJSON(TASKS_FILE, tasks);
  } else {
    failed++;
  }

  const allLeads = readJSON(LEADS_FILE, []);
  const idx = allLeads.findIndex(l => l.id === lead.id);
  if (idx >= 0) {
    allLeads[idx] = { ...allLeads[idx], ...lead };
  } else {
    allLeads.unshift(lead);
  }
  writeJSON(LEADS_FILE, allLeads);

  return {
    logs: stepLogs,
    proposalsSent,
    followUpsSent,
    sentWhatsApp,
    sentEmail,
    failed,
    proposal: createdProposal
  };
}

async function processCampaignQueue() {
  if (activeCampaign.status !== 'running') return;
  const config = getConfig();

  while (activeCampaign.currentIndex < activeCampaign.leads.length) {
    if (activeCampaign.status !== 'running') break;

    const lead = activeCampaign.leads[activeCampaign.currentIndex];
    const itemNum = activeCampaign.currentIndex + 1;
    const total = activeCampaign.leads.length;

    addLog(`[${itemNum}/${total}] Sending Proposal to ${lead.name} (${lead.company}) — ${lead.eventType || 'Event Fleet'}`, 'info');

    let waSuccess = false;
    let emailSuccess = false;

    // 1. Send Initial Proposal via WhatsApp
    if (activeCampaign.channels === 'both' || activeCampaign.channels === 'whatsapp') {
      if (lead.phone) {
        try {
          const waMsg = renderTemplate(activeCampaign.templates.whatsapp, lead);
          await dispatchWhatsApp(lead, waMsg, config);
          waSuccess = true;
          activeCampaign.sentWhatsApp++;
          lead.whatsappStatus = 'Delivered';
          addLog(`  -> WhatsApp Proposal delivered to ${lead.phone}`, 'success');
        } catch (err) {
          lead.whatsappStatus = 'Failed';
          addLog(`  -> WhatsApp failed for ${lead.phone}: ${err.message}`, 'error');
        }
      } else {
        lead.whatsappStatus = 'Skipped (No Phone)';
        addLog(`  -> Skipped WhatsApp: Missing phone number`, 'warn');
      }
    }

    // 2. Send Initial Proposal via Email
    if (activeCampaign.channels === 'both' || activeCampaign.channels === 'email') {
      if (lead.email) {
        try {
          const subject = renderTemplate(activeCampaign.templates.emailSubject, lead);
          const body = renderTemplate(activeCampaign.templates.emailBody, lead);
          await dispatchEmail(lead, subject, body, config);
          emailSuccess = true;
          activeCampaign.sentEmail++;
          lead.emailStatus = 'Sent';
          addLog(`  -> Email Proposal sent to ${lead.email}`, 'success');
        } catch (err) {
          lead.emailStatus = 'Failed';
          addLog(`  -> Email failed for ${lead.email}: ${err.message}`, 'error');
        }
      } else {
        lead.emailStatus = 'Skipped (No Email)';
        addLog(`  -> Skipped Email: Missing email address`, 'warn');
      }
    }

    const proposalId = `ZP-${Math.floor(105 + Math.random() * 890)}`;
    const channelLabel = waSuccess && emailSuccess ? 'Email & WhatsApp' : (waSuccess ? 'WhatsApp' : (emailSuccess ? 'Email' : 'None'));

    if (waSuccess || emailSuccess) {
      activeCampaign.proposalsSent++;
      lead.proposalsSent = (lead.proposalsSent || 0) + 1;
      lead.crmStatus = 'Proposal Sent';
      lead.lastContacted = new Date().toISOString();

      appendTimeline(lead, {
        type: 'proposal',
        channel: channelLabel,
        title: `Proposal #${proposalId} Sent`,
        detail: `${activeCampaign.templates.proposalTitle || 'Fleet Proposal'} dispatched to ${lead.email || lead.phone}.`
      });

      // Record proposal in proposals.json
      const proposals = readJSON(PROPOSALS_FILE, []);
      let followUpCount = 0;

      // 3. Automated Follow-up Sequence (if enabled)
      if (activeCampaign.includeFollowUps) {
        await sleep(300);
        if (activeCampaign.status === 'running') {
          if (lead.phone && (activeCampaign.channels === 'both' || activeCampaign.channels === 'whatsapp') && activeCampaign.templates.followUp1Wa) {
            try {
              const fu1 = renderTemplate(activeCampaign.templates.followUp1Wa, lead);
              await dispatchWhatsApp(lead, fu1, config);
              activeCampaign.sentWhatsApp++;
              activeCampaign.followUpsSent++;
              followUpCount++;
              lead.followUpsSent = (lead.followUpsSent || 0) + 1;
              lead.crmStatus = 'Follow-up 1';
              appendTimeline(lead, {
                type: 'followup',
                channel: 'WhatsApp',
                title: `Automated Follow-up #1 Sent`,
                detail: `Follow-up reminder delivered via WhatsApp to ${lead.phone}.`
              });
              addLog(`  -> Automated Follow-up #1 (WhatsApp) sent to ${lead.phone}`, 'success');
            } catch (err) {
              addLog(`  -> Follow-up #1 failed: ${err.message}`, 'warn');
            }
          }

          if (lead.email && (activeCampaign.channels === 'both' || activeCampaign.channels === 'email') && activeCampaign.templates.followUp2Email) {
            try {
              const fu2 = renderTemplate(activeCampaign.templates.followUp2Email, lead);
              await dispatchEmail(lead, `Re: ${renderTemplate(activeCampaign.templates.emailSubject, lead)}`, fu2, config);
              activeCampaign.sentEmail++;
              activeCampaign.followUpsSent++;
              followUpCount++;
              lead.followUpsSent = (lead.followUpsSent || 0) + 1;
              lead.crmStatus = 'Follow-up 2';
              appendTimeline(lead, {
                type: 'followup',
                channel: 'Email',
                title: `Automated Follow-up #2 Sent`,
                detail: `Follow-up email sent to ${lead.email}.`
              });
              addLog(`  -> Automated Follow-up #2 (Email) sent to ${lead.email}`, 'success');
            } catch (err) {
              addLog(`  -> Follow-up #2 failed: ${err.message}`, 'warn');
            }
          }
        }
      }

      proposals.unshift({
        id: proposalId,
        leadId: lead.id,
        leadName: lead.name,
        company: lead.company,
        title: activeCampaign.templates.proposalTitle || `${lead.eventType} Fleet Proposal`,
        eventType: lead.eventType || 'Event',
        amount: Number(lead.estimatedValue) || 250000,
        channel: channelLabel,
        status: followUpCount > 0 ? 'Follow-up Sent' : 'Sent',
        followUpsCount: followUpCount,
        sentAt: new Date().toISOString()
      });
      writeJSON(PROPOSALS_FILE, proposals);

      // Schedule next manual check-in task in tasks.json
      const tasks = readJSON(TASKS_FILE, []);
      tasks.unshift({
        id: `task_${Date.now()}_${Math.floor(Math.random() * 100)}`,
        leadId: lead.id,
        leadName: lead.name,
        company: lead.company,
        title: `Confirm fleet availability & booking deposit for ${lead.eventType || 'event'}`,
        dueDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
        channel: channelLabel,
        priority: 'High',
        completed: false,
        automated: true
      });
      writeJSON(TASKS_FILE, tasks);
    } else {
      activeCampaign.failed++;
    }

    activeCampaign.processed++;
    activeCampaign.currentIndex++;

    // Persist lead updates
    const allLeads = readJSON(LEADS_FILE, []);
    const idx = allLeads.findIndex(l => l.id === lead.id);
    if (idx >= 0) {
      allLeads[idx] = { ...allLeads[idx], ...lead };
    } else {
      allLeads.unshift(lead);
    }
    writeJSON(LEADS_FILE, allLeads);

    if (activeCampaign.currentIndex < activeCampaign.leads.length && activeCampaign.status === 'running') {
      const delay = (parseInt(activeCampaign.throttleSec, 10) || 3) * 1000;
      addLog(`Waiting ${activeCampaign.throttleSec}s safety delay before next contact...`, 'info');
      await sleep(delay);
    }
  }

  if (activeCampaign.currentIndex >= activeCampaign.leads.length) {
    activeCampaign.status = 'completed';
    addLog(`Automation complete! Proposals Sent: ${activeCampaign.proposalsSent}, Automated Follow-ups Sent: ${activeCampaign.followUpsSent}.`, 'success');
  }
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Global Day / Month / Year filter helper
function matchesGlobalPeriod(dateStr, query = {}) {
  const { year, month, day } = query;
  const hasYear = year && year !== 'all';
  const hasMonth = month !== undefined && month !== '' && month !== 'all';
  const hasDay = day && day !== 'all';
  if (!hasYear && !hasMonth && !hasDay) return true;
  if (!dateStr) return false;

  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return false;
  const itemKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  if (hasDay) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(day)) {
      return itemKey === day;
    }
    const daysBack = day === '7d' ? 7 : (day === '14d' ? 14 : (day === '30d' ? 30 : 0));
    if (daysBack > 0) {
      const cutoff = new Date();
      cutoff.setHours(0, 0, 0, 0);
      cutoff.setDate(cutoff.getDate() - (daysBack - 1));
      return d >= cutoff;
    }
  }
  if (hasYear && d.getFullYear() !== parseInt(year, 10)) return false;
  if (hasMonth && d.getMonth() !== parseInt(month, 10)) return false;
  return true;
}

// Industries Catalog
app.get('/api/industries', (req, res) => {
  res.json({ industries: Object.values(INDUSTRY_PROFILES) });
});

// Auth Login Endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password, industry } = req.body || {};
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (cleanEmail === 'admin@anvionlab.com' && password === 'Anvion@2003') {
    const chosen = INDUSTRY_PROFILES[industry] ? industry : 'zepaste_ev';
    logAudit('User Login', `Admin@Anvionlab.com signed in (${INDUSTRY_PROFILES[chosen].name})`, chosen);
    return res.json({
      success: true,
      token: `anvion_${Date.now()}`,
      industry: chosen,
      user: { name: 'Anvion Admin', email: 'Admin@Anvionlab.com', role: 'Admin' }
    });
  }
  return res.status(401).json({ error: 'Invalid email or password. Please check your credentials.' });
});

// Dashboard & Sales Analytics
app.get('/api/dashboard', (req, res) => {
  const store = getStore(req);
  const wonStage = store.profile.stages[store.profile.stages.length - 1];
  const allLeads = readJSON(store.leadsFile, []);
  const allProposals = readJSON(store.proposalsFile, []);
  const allTasks = readJSON(store.tasksFile, []);

  const leads = allLeads.filter(l => matchesGlobalPeriod(l.updatedAt || l.lastContacted || l.createdAt, req.query));
  const proposals = allProposals.filter(p => matchesGlobalPeriod(p.sentAt, req.query));
  const tasks = allTasks.filter(t => matchesGlobalPeriod(t.dueDate || t.createdAt, req.query));

  const companies = new Set(leads.map(l => (l.company || '').trim()).filter(Boolean));
  const totalProposalsSent = proposals.length;
  const totalFollowUps = leads.reduce((sum, l) => sum + (l.followUpsSent || 0), 0);
  const bookedLeads = leads.filter(l => l.crmStatus === wonStage || l.crmStatus === 'Booked / Won');
  const bookedRevenue = bookedLeads.reduce((sum, l) => sum + (Number(l.estimatedValue) || 0), 0);
  const pipelineValue = leads
    .filter(l => l.crmStatus !== 'Lost')
    .reduce((sum, l) => sum + (Number(l.estimatedValue) || 0), 0);
  const conversionRate = leads.length ? Math.round((bookedLeads.length / leads.length) * 100) : 0;

  // Stage breakdown
  const stages = [...store.profile.stages, 'Lost'];
  const stageBreakdown = stages.map(stage => ({
    stage,
    count: leads.filter(l => l.crmStatus === stage).length,
    value: leads.filter(l => l.crmStatus === stage).reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0)
  }));

  // Event type breakdown
  const eventMap = {};
  leads.forEach(l => {
    const type = l.eventType || 'Other Event';
    if (!eventMap[type]) eventMap[type] = { type, count: 0, value: 0 };
    eventMap[type].count++;
    eventMap[type].value += Number(l.estimatedValue) || 0;
  });

  // Lead Source breakdown
  const LEAD_SOURCES = [
    'Website Form',
    'Meta Ads (CSV)',
    'Google Ads (CSV)',
    'Referral',
    'Channel Partner',
    'Walk-in',
    'CSV Import',
    'Simulated Discovery'
  ];
  const sourceBreakdown = LEAD_SOURCES.map(source => {
    const matching = leads.filter(l => (l.source || 'CSV Import') === source);
    return {
      source,
      count: matching.length,
      value: matching.reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0)
    };
  });

  // Recent communication timeline across all leads
  const recentTimeline = [];
  leads.forEach(l => {
    (l.timeline || []).forEach(item => {
      recentTimeline.push({
        ...item,
        leadId: l.id,
        leadName: l.name,
        company: l.company
      });
    });
  });
  recentTimeline.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // Revenue & Pipeline Curves (Day / Month / Year with dropdown filters)
  const now = new Date();
  const cYearRaw = req.query.curveYear || req.query.year;
  const cMonthRaw = req.query.curveMonth !== undefined ? req.query.curveMonth : req.query.month;
  const cDayRaw = req.query.curveDay || req.query.day;
  const selYear = (cYearRaw && cYearRaw !== 'all') ? (parseInt(cYearRaw, 10) || now.getFullYear()) : now.getFullYear();
  const selMonth = cMonthRaw !== undefined && cMonthRaw !== 'all' && cMonthRaw !== ''
    ? parseInt(cMonthRaw, 10)
    : null;
  const selDay = (cDayRaw && cDayRaw !== 'all') ? cDayRaw : '7d';

  // Monthly view: either all 12 months of selYear, or all days of selMonth in selYear
  const monthlyCurve = [];
  if (selMonth !== null && !Number.isNaN(selMonth)) {
    const daysInMonth = new Date(selYear, selMonth + 1, 0).getDate();
    for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
      const d = new Date(selYear, selMonth, dayNum);
      const dayKey = `${selYear}-${String(selMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      const dayLeads = allLeads.filter(l => (l.createdAt || '').split('T')[0] === dayKey);
      const booked = dayLeads.filter(l => l.crmStatus === 'Booked / Won').reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
      const pipeline = dayLeads.filter(l => l.crmStatus !== 'Lost').reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
      const dayProposals = allProposals.filter(p => (p.sentAt || '').split('T')[0] === dayKey).length;
      monthlyCurve.push({
        label: String(dayNum),
        date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        booked,
        pipeline,
        leads: dayLeads.length,
        proposals: dayProposals
      });
    }
  } else {
    for (let mo = 0; mo < 12; mo++) {
      const d = new Date(selYear, mo, 1);
      const label = d.toLocaleDateString('en-US', { month: 'short' });
      const monthLeads = allLeads.filter(l => {
        const ld = new Date(l.createdAt || l.lastContacted || now);
        return ld.getFullYear() === selYear && ld.getMonth() === mo;
      });
      const booked = monthLeads
        .filter(l => l.crmStatus === 'Booked / Won')
        .reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
      const pipeline = monthLeads
        .filter(l => l.crmStatus !== 'Lost')
        .reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
      const monthProposals = allProposals.filter(p => {
        const pd = new Date(p.sentAt || now);
        return pd.getFullYear() === selYear && pd.getMonth() === mo;
      }).length;
      monthlyCurve.push({
        label,
        date: `${label} ${selYear}`,
        booked,
        pipeline,
        leads: monthLeads.length,
        proposals: monthProposals
      });
    }
  }

  // Daily view: 7d / 14d / 30d window, or 7-day window ending on a specific YYYY-MM-DD date
  const dailyCurve = [];
  let dailyCount = 7;
  let dailyEnd = new Date(now);
  if (selDay === '14d') dailyCount = 14;
  else if (selDay === '30d') dailyCount = 30;
  else if (/^\d{4}-\d{2}-\d{2}$/.test(selDay)) {
    const parsed = new Date(`${selDay}T00:00:00`);
    if (!Number.isNaN(parsed.getTime())) dailyEnd = parsed;
  }

  for (let i = dailyCount - 1; i >= 0; i--) {
    const d = new Date(dailyEnd);
    d.setDate(dailyEnd.getDate() - i);
    const dayKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const label = dailyCount > 14
      ? String(d.getDate())
      : d.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
    const dayLeads = allLeads.filter(l => (l.createdAt || '').split('T')[0] === dayKey);
    const booked = dayLeads
      .filter(l => l.crmStatus === 'Booked / Won')
      .reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
    const pipeline = dayLeads
      .filter(l => l.crmStatus !== 'Lost')
      .reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
    const dayProposals = allProposals.filter(p => (p.sentAt || '').split('T')[0] === dayKey).length;
    dailyCurve.push({
      label,
      date: dayKey,
      booked,
      pipeline,
      leads: dayLeads.length,
      proposals: dayProposals
    });
  }

  const yearlyCurve = [];
  for (let i = 3; i >= 0; i--) {
    const yr = selYear - i;
    const yearLeads = allLeads.filter(l => {
      const ld = new Date(l.createdAt || l.lastContacted || now);
      return ld.getFullYear() === yr;
    });
    const booked = yearLeads
      .filter(l => l.crmStatus === 'Booked / Won')
      .reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
    const pipeline = yearLeads
      .filter(l => l.crmStatus !== 'Lost')
      .reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
    const yearProposals = allProposals.filter(p => {
      const pd = new Date(p.sentAt || now);
      return pd.getFullYear() === yr;
    }).length;
    yearlyCurve.push({
      label: String(yr),
      date: `FY ${yr}`,
      booked,
      pipeline,
      leads: yearLeads.length,
      proposals: yearProposals
    });
  }

  // Top priority open deals
  const topDeals = leads
    .filter(l => l.crmStatus !== 'Lost')
    .sort((a, b) => (Number(b.estimatedValue) || 0) - (Number(a.estimatedValue) || 0))
    .slice(0, 6)
    .map(l => ({
      id: l.id,
      name: l.name,
      company: l.company,
      eventType: l.eventType,
      estimatedValue: Number(l.estimatedValue) || 0,
      crmStatus: l.crmStatus,
      priority: l.priority || 'Medium',
      city: l.city || 'Delhi NCR'
    }));

  const cfg = getConfig();
  const monthlyTarget = Number(cfg.monthlyTarget) || 2500000;
  const totalAdvanceCollected = leads.reduce((sum, l) => sum + (Number(l.advancePaid) || 0), 0);
  const targetProgress = Math.min(100, Math.round((bookedRevenue / monthlyTarget) * 100));

  res.json({
    kpis: {
      totalLeads: leads.length,
      totalCompanies: companies.size,
      totalProposalsSent,
      totalFollowUps,
      bookedCount: bookedLeads.length,
      bookedRevenue,
      pipelineValue,
      conversionRate,
      pendingTasks: tasks.filter(t => !t.completed).length,
      monthlyTarget,
      totalAdvanceCollected,
      targetProgress
    },
    stageBreakdown,
    eventBreakdown: Object.values(eventMap),
    sourceBreakdown,
    revenueCurve: {
      daily: dailyCurve,
      monthly: monthlyCurve,
      yearly: yearlyCurve
    },
    topDeals,
    recentTimeline: recentTimeline.slice(0, 12)
  });
});

// Smart Universal File Upload (CSV, Excel, TSV, TXT, JSON)
function extractEmailFromText(str) {
  const m = String(str || '').match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return m ? m[0].toLowerCase() : '';
}

function extractPhoneFromText(str) {
  const s = String(str || '').trim();
  if (!s || s.includes('@')) return '';
  const digits = s.replace(/[^\d]/g, '');
  if (digits.length >= 8 && digits.length <= 15) {
    return normalizePhone(s);
  }
  const m = s.match(/(\+?\d[\d\s\-().]{7,16}\d)/);
  if (m) {
    const d = m[1].replace(/[^\d]/g, '');
    if (d.length >= 8 && d.length <= 15) return normalizePhone(m[1]);
  }
  return '';
}

app.post('/api/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please select a CSV, Excel, or text file to upload.' });
    }

    const ext = path.extname(req.file.originalname || '').toLowerCase();
    let rawRows = [];

    if (ext === '.json') {
      const parsed = JSON.parse(fs.readFileSync(req.file.path, 'utf8'));
      rawRows = Array.isArray(parsed) ? parsed : (parsed.leads || parsed.data || []);
    } else if (ext === '.txt') {
      const lines = fs.readFileSync(req.file.path, 'utf8').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      rawRows = lines.map(line => {
        const parts = line.split(/[,\t|;]+/).map(p => p.trim());
        const obj = {};
        parts.forEach((p, idx) => { obj[`col_${idx}`] = p; });
        return obj;
      });
    } else {
      const workbook = xlsx.readFile(req.file.path, { raw: false });
      for (const sheetName of workbook.SheetNames) {
        const worksheet = workbook.Sheets[sheetName];
        const matrix = xlsx.utils.sheet_to_json(worksheet, { header: 1, defval: '' });
        if (!matrix || matrix.length === 0) continue;

        // Locate real header row (handles title/blank rows above headers)
        const headerKeywords = ['name', 'email', 'mail', 'phone', 'whatsapp', 'mobile', 'contact', 'company', 'organization', 'client', 'tel'];
        let headerIdx = matrix.findIndex(r =>
          Array.isArray(r) && r.some(cell => headerKeywords.some(kw => String(cell).toLowerCase().includes(kw)))
        );
        if (headerIdx === -1) headerIdx = 0;

        const headers = matrix[headerIdx].map((h, idx) => String(h || '').trim() || `col_${idx}`);
        const dataRows = matrix.slice(headerIdx + 1).filter(r => Array.isArray(r) && r.some(c => String(c).trim() !== ''));

        if (dataRows.length > 0) {
          rawRows = dataRows.map(r => {
            const obj = {};
            headers.forEach((h, idx) => { obj[h] = r[idx] !== undefined ? r[idx] : ''; });
            return obj;
          });
          break;
        }
      }
    }

    if (!rawRows || rawRows.length === 0) {
      return res.status(400).json({ error: 'No readable rows found in the uploaded file.' });
    }

    const extractedLeads = rawRows.map((row, index) => {
      const keys = Object.keys(row);
      const findVal = (exactPatterns, fuzzyPatterns = []) => {
        for (const pattern of exactPatterns) {
          const matchKey = keys.find(k => k.trim().toLowerCase() === pattern.toLowerCase());
          if (matchKey && row[matchKey] !== undefined && String(row[matchKey]).trim() !== '') {
            return String(row[matchKey]).trim();
          }
        }
        for (const pattern of fuzzyPatterns) {
          const matchKey = keys.find(k => k.trim().toLowerCase().includes(pattern.toLowerCase()));
          if (matchKey && row[matchKey] !== undefined && String(row[matchKey]).trim() !== '') {
            return String(row[matchKey]).trim();
          }
        }
        return '';
      };

      const allValues = keys.map(k => String(row[k] ?? '').trim()).filter(Boolean);

      // 1. Email (header match + cell regex fallback)
      let email = findVal(['email', 'e-mail', 'mail', 'email address', 'work email'], ['email', 'e-mail', 'mail']).toLowerCase();
      email = extractEmailFromText(email) || allValues.map(extractEmailFromText).find(Boolean) || '';

      // 2. Phone / WhatsApp (header match + cell regex fallback)
      let rawPhone = findVal(
        ['whatsapp', 'whatsapp number', 'phone', 'phone number', 'mobile', 'mobile number', 'contact number', 'cell', 'tel'],
        ['whatsapp', 'phone', 'mobile', 'tel', 'contact no', 'number']
      );
      let phone = extractPhoneFromText(rawPhone) || allValues.map(extractPhoneFromText).find(Boolean) || '';

      // 3. Name (header match + fallback to first text cell or email username)
      let fullName = findVal(
        ['name', 'full name', 'fullname', 'contact name', 'client name', 'lead name', 'customer name', 'person', 'contact'],
        ['full name', 'client', 'contact name', 'lead name', 'person', 'name']
      );
      let firstName = findVal(['firstname', 'first name', 'first'], ['first name', 'fname']);
      let lastName = findVal(['lastname', 'last name', 'last'], ['last name', 'lname']);

      // Avoid picking company column as name if header was fuzzy 'name'
      const compHeaderVal = findVal(
        ['company', 'company name', 'organization', 'organisation', 'business', 'firm', 'planner', 'agency', 'account'],
        ['company', 'organization', 'organisation', 'business', 'firm', 'agency', 'planner']
      );
      if (fullName && compHeaderVal && fullName === compHeaderVal && !firstName) {
        fullName = '';
      }

      if (!firstName && fullName) {
        const parts = fullName.split(/\s+/);
        firstName = parts[0];
        lastName = parts.slice(1).join(' ');
      }
      if (!fullName && firstName) {
        fullName = `${firstName} ${lastName}`.trim();
      }
      if (!fullName) {
        const textCandidate = allValues.find(v => !extractEmailFromText(v) && !extractPhoneFromText(v) && v !== compHeaderVal && /[a-zA-Z]/.test(v));
        if (textCandidate) {
          fullName = textCandidate;
          firstName = textCandidate.split(/\s+/)[0];
          lastName = textCandidate.split(/\s+/).slice(1).join(' ');
        } else if (email) {
          const handle = email.split('@')[0].replace(/[._-]+/g, ' ');
          fullName = handle.replace(/\b\w/g, c => c.toUpperCase());
          firstName = fullName.split(' ')[0];
        }
      }

      // 4. Company (header match + email domain fallback)
      let company = compHeaderVal;
      if (!company && email) {
        const domain = email.split('@')[1] || '';
        const freeDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com', 'yahoo.co.in'];
        if (domain && !freeDomains.includes(domain)) {
          const base = domain.split('.')[0];
          company = base.charAt(0).toUpperCase() + base.slice(1);
        }
      }
      if (!company) company = 'Private Client';

      const eventType = findVal(['eventtype', 'event type', 'event', 'category', 'service', 'occasion'], ['event', 'category', 'service', 'occasion']) || 'Wedding';
      const vehicleInterest = findVal(['vehicleinterest', 'vehicle interest', 'vehicle', 'car', 'fleet', 'cars'], ['vehicle', 'fleet', 'car']) || 'Luxury & EV Fleet';
      const eventDate = findVal(['eventdate', 'event date', 'date'], ['event date']) || '';
      const estValRaw = findVal(['estimatedvalue', 'estimated value', 'value', 'budget', 'amount'], ['value', 'budget', 'amount']);
      const estimatedValue = parseInt(String(estValRaw).replace(/[^\d]/g, ''), 10) || 250000;
      const city = findVal(['city', 'location', 'region'], ['city', 'location']) || 'Delhi NCR';
      const source = findVal(['source', 'lead source', 'channel', 'origin'], ['source', 'origin']) || req.body?.source || 'CSV Import';

      return {
        id: `lead_${Date.now()}_${index}`,
        name: fullName || 'Valued Client',
        firstName: firstName || 'Valued Client',
        lastName: lastName || '',
        email,
        phone,
        company,
        eventType,
        vehicleInterest,
        eventDate,
        estimatedValue,
        city,
        source,
        crmStatus: 'New Inquiry',
        proposalsSent: 0,
        followUpsSent: 0,
        whatsappStatus: phone ? 'Ready' : 'No Phone',
        emailStatus: email ? 'Ready' : 'No Email',
        notes: '',
        timeline: [{
          id: `tl_imp_${Date.now()}_${index}`,
          type: 'lead',
          channel: 'CSV / Excel Import',
          title: 'Lead Extracted from Spreadsheet',
          detail: `Extracted Email (${email || 'N/A'}) and Contact (${phone || 'N/A'}) for ${eventType}.`,
          timestamp: new Date().toISOString()
        }],
        createdAt: new Date().toISOString()
      };
    }).filter(lead => lead.email || lead.phone);

    const store = getStore(req);
    const existingLeads = readJSON(store.leadsFile, []);
    const merged = [...existingLeads];
    extractedLeads.forEach(newLead => {
      if (!newLead.crmStatus || newLead.crmStatus === 'New Inquiry') {
        newLead.crmStatus = store.profile.stages[0] || 'New Inquiry';
      }
      const idx = merged.findIndex(m => (newLead.email && m.email === newLead.email) || (newLead.phone && m.phone === newLead.phone));
      if (idx === -1) {
        merged.unshift(newLead);
      } else {
        // Keep existing ID & timeline if already in CRM
        newLead.id = merged[idx].id;
        newLead.timeline = merged[idx].timeline || newLead.timeline;
        newLead.proposalsSent = merged[idx].proposalsSent || 0;
        newLead.followUpsSent = merged[idx].followUpsSent || 0;
      }
    });
    writeJSON(store.leadsFile, merged);

    res.json({
      success: true,
      filename: req.file.originalname,
      stats: {
        totalUploaded: rawRows.length,
        validContacts: extractedLeads.length,
        withPhone: extractedLeads.filter(l => l.phone).length,
        withEmail: extractedLeads.filter(l => l.email).length
      },
      leads: extractedLeads
    });
  } catch (err) {
    console.error('Upload parsing error:', err);
    res.status(500).json({ error: `Failed to parse file: ${err.message}` });
  }
});

// Serverless-safe single-lead campaign step endpoint
app.post('/api/campaign/step', async (req, res) => {
  const { lead, channels, includeFollowUps, templates, itemNum, total } = req.body;
  if (!lead) return res.status(400).json({ error: 'Lead is required.' });
  try {
    const config = getConfig();
    const result = await executeSingleLeadStep(
      lead,
      {
        channels: channels || 'both',
        includeFollowUps: includeFollowUps !== false,
        templates: templates || {}
      },
      itemNum || 1,
      total || 1,
      config
    );
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Campaign Start / Controls
app.post('/api/campaign/start', (req, res) => {
  const { campaignName, channels, throttleSec, includeFollowUps, leads, templates } = req.body;
  if (!leads || leads.length === 0) {
    return res.status(400).json({ error: 'No leads provided. Please upload a CSV/Excel file first.' });
  }

  activeCampaign = {
    status: 'running',
    campaignName: campaignName || 'Zepaste Proposal & Follow-up Automation',
    channels: channels || 'both',
    throttleSec: Math.max(1, parseInt(throttleSec, 10) || 3),
    includeFollowUps: includeFollowUps !== false,
    total: leads.length,
    processed: 0,
    proposalsSent: 0,
    followUpsSent: 0,
    sentWhatsApp: 0,
    sentEmail: 0,
    failed: 0,
    currentIndex: 0,
    logs: [],
    leads,
    templates: templates || {}
  };

  addLog(`Started "${activeCampaign.campaignName}" for ${leads.length} leads (${activeCampaign.channels.toUpperCase()}).`, 'info');
  processCampaignQueue();
  res.json({ success: true, campaign: activeCampaign });
});

app.get('/api/campaign/status', (req, res) => {
  res.json({
    status: activeCampaign.status,
    campaignName: activeCampaign.campaignName,
    channels: activeCampaign.channels,
    total: activeCampaign.total,
    processed: activeCampaign.processed,
    proposalsSent: activeCampaign.proposalsSent,
    followUpsSent: activeCampaign.followUpsSent,
    sentWhatsApp: activeCampaign.sentWhatsApp,
    sentEmail: activeCampaign.sentEmail,
    failed: activeCampaign.failed,
    progressPercent: activeCampaign.total ? Math.round((activeCampaign.processed / activeCampaign.total) * 100) : 0,
    logs: activeCampaign.logs.slice(0, 60)
  });
});

app.post('/api/campaign/pause', (req, res) => {
  if (activeCampaign.status === 'running') {
    activeCampaign.status = 'paused';
    addLog('Automation paused by operator.', 'warn');
  }
  res.json({ success: true, status: activeCampaign.status });
});

app.post('/api/campaign/resume', (req, res) => {
  if (activeCampaign.status === 'paused') {
    activeCampaign.status = 'running';
    addLog('Automation resumed.', 'info');
    processCampaignQueue();
  }
  res.json({ success: true, status: activeCampaign.status });
});

app.post('/api/campaign/stop', (req, res) => {
  activeCampaign.status = 'stopped';
  addLog('Automation stopped by operator.', 'warn');
  res.json({ success: true, status: activeCampaign.status });
});

// Leads & Companies CRUD (most recent / recently updated always at the top)
function computeLeadScore(l) {
  let score = 20;
  if (l.phone) score += 15;
  if (l.email) score += 10;
  const val = Number(l.estimatedValue) || 0;
  if (val >= 1000000) score += 25;
  else if (val >= 250000) score += 15;
  else if (val > 0) score += 8;
  if ((l.proposalsSent || 0) > 0) score += 15;
  if ((l.followUpsSent || 0) > 0) score += 10;
  if (Array.isArray(l.checklist)) {
    score += Math.min(15, l.checklist.filter(Boolean).length * 4);
  }
  if (l.crmStatus === 'Lost') score = Math.min(score, 15);
  return Math.min(100, score);
}

app.get('/api/leads', (req, res) => {
  const store = getStore(req);
  const leads = readJSON(store.leadsFile, []).filter(l =>
    matchesGlobalPeriod(l.updatedAt || l.lastContacted || l.createdAt, req.query)
  ).map(l => ({ ...l, leadScore: l.leadScore ?? computeLeadScore(l), tags: l.tags || [] }));
  leads.sort((a, b) => {
    const ta = new Date(a.updatedAt || a.lastContacted || a.createdAt || 0).getTime();
    const tb = new Date(b.updatedAt || b.lastContacted || b.createdAt || 0).getTime();
    return tb - ta;
  });
  res.json({ leads });
});

app.post('/api/leads', (req, res) => {
  const store = getStore(req);
  const { name, company, email, phone, eventType, vehicleInterest, eventDate, estimatedValue, city, source } = req.body;
  if (!name || (!email && !phone)) {
    return res.status(400).json({ error: 'Name and at least an email or phone number are required.' });
  }
  const leads = readJSON(store.leadsFile, []);
  const newLead = {
    id: `lead_${Date.now()}`,
    name,
    firstName: name.split(' ')[0],
    lastName: name.split(' ').slice(1).join(' '),
    email: (email || '').toLowerCase(),
    phone: normalizePhone(phone),
    company: company || 'Private Client',
    eventType: eventType || store.profile.categories[0] || 'Inquiry',
    vehicleInterest: vehicleInterest || 'Standard Package',
    eventDate: eventDate || '',
    estimatedValue: parseInt(estimatedValue, 10) || 250000,
    city: city || 'Delhi NCR',
    source: source || 'Walk-in',
    crmStatus: store.profile.stages[0] || 'New Inquiry',
    proposalsSent: 0,
    followUpsSent: 0,
    whatsappStatus: phone ? 'Ready' : 'No Phone',
    emailStatus: email ? 'Ready' : 'No Email',
    notes: '',
    timeline: [{
      id: `tl_${Date.now()}`,
      type: 'lead',
      channel: 'Manual Entry',
      title: 'Lead Created',
      detail: `Added to ${store.profile.name} CRM.`,
      timestamp: new Date().toISOString()
    }],
    createdAt: new Date().toISOString()
  };
  leads.unshift(newLead);
  writeJSON(store.leadsFile, leads);
  runWorkflowsForEvent(store, 'lead_created', newLead);
  if ((newLead.estimatedValue || 0) >= 1000000) runWorkflowsForEvent(store, 'high_value_deal', newLead);
  res.json({ success: true, lead: newLead });
});

app.post('/api/leads/update-status', (req, res) => {
  const store = getStore(req);
  const { leadId, crmStatus, notes, lostReason } = req.body;
  const leads = readJSON(store.leadsFile, []);
  const lead = leads.find(l => l.id === leadId);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });

  if (crmStatus && crmStatus !== lead.crmStatus) {
    lead.crmStatus = crmStatus;
    if (lostReason) lead.lostReason = lostReason;
    appendTimeline(lead, {
      type: 'status',
      channel: 'Pipeline',
      title: `Stage Changed to ${crmStatus}`,
      detail: lostReason ? `Deal marked Lost (${lostReason}).` : `Deal stage updated in sales pipeline.`
    });
    logAudit('Stage Updated', `${lead.name} → ${crmStatus}${lostReason ? ` (${lostReason})` : ''}`, store.industry);
    runWorkflowsForEvent(store, 'stage_changed', lead);
  }
  if (notes !== undefined) lead.notes = notes;
  lead.updatedAt = new Date().toISOString();

  writeJSON(store.leadsFile, leads);
  res.json({ success: true, lead });
});

app.post('/api/leads/:id/note', (req, res) => {
  const store = getStore(req);
  const { text } = req.body;
  const leads = readJSON(store.leadsFile, []);
  const lead = leads.find(l => l.id === req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  if (text) {
    appendTimeline(lead, {
      type: 'note',
      channel: 'Internal Note',
      title: 'Team Note Added',
      detail: text
    });
    writeJSON(store.leadsFile, leads);
  }
  res.json({ success: true, lead });
});

app.delete('/api/leads/clear', (req, res) => {
  const store = getStore(req);
  writeJSON(store.leadsFile, []);
  logAudit('Cleared Leads', `Cleared all leads in ${store.profile.name}`, store.industry);
  res.json({ success: true });
});

app.post('/api/leads/merge-duplicates', (req, res) => {
  const store = getStore(req);
  const leads = readJSON(store.leadsFile, []);
  const unique = [];
  let mergedCount = 0;

  leads.forEach(l => {
    const match = unique.find(u =>
      (l.phone && u.phone && l.phone === u.phone) ||
      (l.email && u.email && l.email === u.email)
    );
    if (!match) {
      unique.push(l);
    } else {
      mergedCount++;
      match.timeline = [...(match.timeline || []), ...(l.timeline || [])]
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 50);
      match.proposalsSent = (match.proposalsSent || 0) + (l.proposalsSent || 0);
      match.followUpsSent = (match.followUpsSent || 0) + (l.followUpsSent || 0);
      if (!match.email && l.email) match.email = l.email;
      if (!match.phone && l.phone) match.phone = l.phone;
    }
  });

  writeJSON(store.leadsFile, unique);
  logAudit('Merged Duplicates', `Merged ${mergedCount} duplicate lead(s) in ${store.profile.name}`, store.industry);
  res.json({ success: true, mergedCount, remaining: unique.length });
});

app.put('/api/leads/:id', (req, res) => {
  const store = getStore(req);
  const leads = readJSON(store.leadsFile, []);
  const lead = leads.find(l => l.id === req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });

  const fields = ['name', 'company', 'email', 'phone', 'eventType', 'vehicleInterest', 'eventDate', 'expectedCloseDate', 'city', 'source', 'crmStatus', 'notes', 'priority', 'paymentStatus', 'assignedFleetId', 'assignedTo', 'lostReason', 'customData', 'checklist', 'tags', 'leadScore'];
  fields.forEach(f => {
    if (req.body[f] !== undefined) {
      lead[f] = f === 'phone' ? normalizePhone(req.body[f]) : (f === 'email' ? String(req.body[f]).toLowerCase() : req.body[f]);
    }
  });
  if (req.body.name) {
    lead.firstName = req.body.name.split(' ')[0];
    lead.lastName = req.body.name.split(' ').slice(1).join(' ');
  }
  if (req.body.estimatedValue !== undefined) {
    lead.estimatedValue = parseInt(req.body.estimatedValue, 10) || 0;
  }
  if (req.body.advancePaid !== undefined) {
    lead.advancePaid = parseInt(req.body.advancePaid, 10) || 0;
  }
  lead.updatedAt = new Date().toISOString();
  appendTimeline(lead, {
    type: 'edit',
    channel: 'CRM Update',
    title: 'Lead Profile Updated',
    detail: `Details updated (${lead.crmStatus}, ₹${Number(lead.estimatedValue || 0).toLocaleString('en-IN')}).`
  });

  writeJSON(store.leadsFile, leads);
  res.json({ success: true, lead });
});

app.delete('/api/leads/:id', (req, res) => {
  const store = getStore(req);
  const leads = readJSON(store.leadsFile, []);
  const next = leads.filter(l => l.id !== req.params.id);
  if (next.length === leads.length) return res.status(404).json({ error: 'Lead not found' });
  writeJSON(store.leadsFile, next);
  res.json({ success: true });
});

app.post('/api/leads/bulk-status', (req, res) => {
  const store = getStore(req);
  const { leadIds, crmStatus } = req.body;
  if (!Array.isArray(leadIds) || !crmStatus) {
    return res.status(400).json({ error: 'leadIds array and crmStatus are required.' });
  }
  const leads = readJSON(store.leadsFile, []);
  let updated = 0;
  leads.forEach(l => {
    if (leadIds.includes(l.id) && l.crmStatus !== crmStatus) {
      l.crmStatus = crmStatus;
      l.updatedAt = new Date().toISOString();
      appendTimeline(l, {
        type: 'status',
        channel: 'Bulk Pipeline',
        title: `Stage Changed to ${crmStatus}`,
        detail: 'Updated via bulk pipeline action.'
      });
      updated++;
    }
  });
  writeJSON(store.leadsFile, leads);
  res.json({ success: true, updated });
});

app.post('/api/leads/:id/send-message', async (req, res) => {
  const store = getStore(req);
  const { channel, subject, message, isProposal } = req.body;
  if (!message) return res.status(400).json({ error: 'Message content is required.' });

  const leads = readJSON(store.leadsFile, []);
  const lead = leads.find(l => l.id === req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });

  const config = getConfig();
  try {
    if (channel === 'whatsapp') {
      await dispatchWhatsApp(lead, message, config);
      lead.whatsappStatus = 'Delivered';
    } else if (channel === 'email') {
      await dispatchEmail(lead, subject || `Zepaste Fleet Concierge — ${lead.company}`, message, config);
      lead.emailStatus = 'Delivered';
    } else {
      return res.status(400).json({ error: 'Invalid channel' });
    }

    if (isProposal) {
      lead.proposalsSent = (lead.proposalsSent || 0) + 1;
      if (lead.crmStatus === 'New Inquiry') lead.crmStatus = 'Proposal Sent';
    } else {
      lead.followUpsSent = (lead.followUpsSent || 0) + 1;
    }
    lead.lastContacted = new Date().toISOString();

    appendTimeline(lead, {
      type: isProposal ? 'proposal' : 'followup',
      channel: channel === 'whatsapp' ? 'WhatsApp' : 'Email',
      title: isProposal ? '1-on-1 Proposal Dispatched' : `Direct ${channel === 'whatsapp' ? 'WhatsApp' : 'Email'} Sent`,
      detail: message.slice(0, 140) + (message.length > 140 ? '...' : '')
    });

    writeJSON(store.leadsFile, leads);
    res.json({ success: true, lead });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Proposals Management
app.get('/api/proposals', (req, res) => {
  const store = getStore(req);
  const proposals = readJSON(store.proposalsFile, []).filter(p => matchesGlobalPeriod(p.sentAt, req.query));
  res.json({ proposals });
});

app.post('/api/proposals/:id/status', (req, res) => {
  const store = getStore(req);
  const { status } = req.body;
  const proposals = readJSON(store.proposalsFile, []);
  const prop = proposals.find(p => p.id === req.params.id);
  if (!prop) return res.status(404).json({ error: 'Proposal not found' });
  prop.status = status || prop.status;
  writeJSON(store.proposalsFile, proposals);
  res.json({ success: true, proposal: prop });
});

// Follow-up Tasks Management
app.get('/api/tasks', (req, res) => {
  const store = getStore(req);
  const tasks = readJSON(store.tasksFile, []).filter(t => matchesGlobalPeriod(t.dueDate || t.createdAt, req.query));
  res.json({ tasks });
});

app.post('/api/tasks', (req, res) => {
  const store = getStore(req);
  const { leadId, leadName, company, title, dueDate, channel, priority } = req.body;
  if (!title) return res.status(400).json({ error: 'Task title is required.' });
  const tasks = readJSON(store.tasksFile, []);
  const newTask = {
    id: `task_${Date.now()}`,
    leadId: leadId || '',
    leadName: leadName || 'General',
    company: company || '',
    title,
    dueDate: dueDate || new Date().toISOString().split('T')[0],
    channel: channel || 'WhatsApp',
    priority: priority || 'High',
    completed: false,
    automated: false
  };
  tasks.unshift(newTask);
  writeJSON(store.tasksFile, tasks);
  res.json({ success: true, task: newTask });
});

app.post('/api/tasks/:id/toggle', (req, res) => {
  const store = getStore(req);
  const tasks = readJSON(store.tasksFile, []);
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  task.completed = !task.completed;
  writeJSON(store.tasksFile, tasks);
  res.json({ success: true, task });
});

app.delete('/api/tasks/:id', (req, res) => {
  const store = getStore(req);
  const tasks = readJSON(store.tasksFile, []);
  const next = tasks.filter(t => t.id !== req.params.id);
  if (next.length === tasks.length) return res.status(404).json({ error: 'Task not found' });
  writeJSON(store.tasksFile, next);
  res.json({ success: true });
});

// Support Tickets & SLA Management
app.get('/api/tickets', (req, res) => {
  const store = getStore(req);
  const tickets = readJSON(store.ticketsFile, []);
  res.json({ tickets });
});

app.post('/api/tickets', (req, res) => {
  const store = getStore(req);
  const { leadId, leadName, subject, priority, category, description, assignee } = req.body;
  if (!subject) return res.status(400).json({ error: 'Ticket subject is required.' });
  const tickets = readJSON(store.ticketsFile, []);
  const slaHours = priority === 'High' ? 4 : (priority === 'Low' ? 48 : 24);
  const newTicket = {
    id: `TKT-${Date.now().toString().slice(-4)}`,
    leadId: leadId || '',
    leadName: leadName || 'General Customer',
    subject,
    category: category || 'General Support',
    priority: priority || 'Medium',
    status: 'Open',
    slaHours,
    slaDueAt: new Date(Date.now() + slaHours * 3600000).toISOString(),
    assignee: assignee || 'Anvion Admin',
    description: description || '',
    feedback: '',
    createdAt: new Date().toISOString()
  };
  tickets.unshift(newTicket);
  writeJSON(store.ticketsFile, tickets);
  logAudit('Ticket Created', `${newTicket.id}: ${subject} (${newTicket.priority} SLA ${slaHours}h)`, store.industry);
  res.json({ success: true, ticket: newTicket });
});

app.put('/api/tickets/:id', (req, res) => {
  const store = getStore(req);
  const tickets = readJSON(store.ticketsFile, []);
  const t = tickets.find(x => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: 'Ticket not found' });
  ['status', 'priority', 'assignee', 'feedback'].forEach(f => {
    if (req.body[f] !== undefined) t[f] = req.body[f];
  });
  t.updatedAt = new Date().toISOString();
  writeJSON(store.ticketsFile, tickets);
  logAudit('Ticket Updated', `${t.id} marked ${t.status}`, store.industry);
  res.json({ success: true, ticket: t });
});

app.delete('/api/tickets/:id', (req, res) => {
  const store = getStore(req);
  const tickets = readJSON(store.ticketsFile, []);
  const next = tickets.filter(x => x.id !== req.params.id);
  if (next.length === tickets.length) return res.status(404).json({ error: 'Ticket not found' });
  writeJSON(store.ticketsFile, next);
  res.json({ success: true });
});

// ============================================================================
// PROVIDER-INDEPENDENT CALLING MODULE (OUTBOUND, INBOUND IVR, AI, TRAI)
// ============================================================================
function isWithinCallingHoursIST(startStr = '09:00', endStr = '21:00') {
  const now = new Date();
  const istMinutes = ((now.getUTCHours() * 60 + now.getUTCMinutes() + 330) % 1440);
  const [sh, sm] = String(startStr).split(':').map(Number);
  const [eh, em] = String(endStr).split(':').map(Number);
  const startMin = (sh || 9) * 60 + (sm || 0);
  const endMin = (eh || 21) * 60 + (em || 0);
  return istMinutes >= startMin && istMinutes <= endMin;
}

const TelephonyAdapter = {
  async placeOutbound(cfg, { to, agentName, leadName }) {
    const provider = cfg.telephonyProvider || 'sandbox';
    const callSid = `CALL-${provider.toUpperCase().slice(0, 3)}-${Date.now().toString().slice(-6)}`;
    // Provider-independent interface: Exotel / Ozonetel / Twilio / Knowlarity / Sandbox
    return {
      callSid,
      provider,
      from: cfg.telephonyCallerId || '+91-80-4568-0000',
      to,
      agentName: agentName || 'Anvion Admin',
      recordingNoticePlayed: cfg.recordingNotice !== false,
      recordingUrl: `https://recordings.anvionlabs.local/${callSid}.mp3`,
      status: provider === 'sandbox' ? 'Simulated Connected' : `Dispatched via ${provider}`
    };
  }
};

app.get('/api/calls', (req, res) => {
  const store = getStore(req);
  const calls = readJSON(store.callsFile, []);
  const outbound = calls.filter(c => c.direction === 'Outbound').length;
  const inbound = calls.filter(c => c.direction === 'Inbound').length;
  const missed = calls.filter(c => c.status === 'Missed').length;
  const totalDur = calls.reduce((s, c) => s + (Number(c.durationSec) || 0), 0);
  const avgDurationSec = calls.length ? Math.round(totalDur / calls.length) : 0;

  const agentMap = {};
  calls.forEach(c => {
    const a = c.agentName || 'Unassigned';
    if (!agentMap[a]) agentMap[a] = { agent: a, total: 0, connected: 0, durationSec: 0 };
    agentMap[a].total++;
    if (c.status !== 'Missed' && c.disposition !== 'No Answer') agentMap[a].connected++;
    agentMap[a].durationSec += Number(c.durationSec) || 0;
  });

  res.json({
    calls,
    stats: {
      total: calls.length,
      outbound,
      inbound,
      missed,
      avgDurationSec,
      agentReport: Object.values(agentMap)
    }
  });
});

app.post('/api/calls/outbound', async (req, res) => {
  const store = getStore(req);
  const cfg = getConfig();
  const { leadId, phone, agentName, disposition, durationSec, notes, transcript, callbackAt, campaignName, bypassCompliance } = req.body;

  const leads = readJSON(store.leadsFile, []);
  const lead = leadId ? leads.find(l => l.id === leadId) : leads.find(l => normalizePhone(l.phone) === normalizePhone(phone));
  const targetPhone = normalizePhone(phone || lead?.phone || '');
  if (!targetPhone) return res.status(400).json({ error: 'Valid phone number is required for outbound call.' });

  // TRAI Compliance Checks
  if (!bypassCompliance) {
    const start = cfg.callingHoursStart || '09:00';
    const end = cfg.callingHoursEnd || '21:00';
    if (!isWithinCallingHoursIST(start, end)) {
      return res.status(403).json({ error: `TRAI Compliance Block: Outbound calls allowed only between ${start} and ${end} IST.` });
    }
    if (cfg.enforceDnd !== false && lead?.dnd && !lead?.consentRecorded) {
      return res.status(403).json({ error: 'TRAI DND Block: Number is marked DND without recorded consent.' });
    }
  }

  const dispatch = await TelephonyAdapter.placeOutbound(cfg, {
    to: targetPhone,
    agentName: agentName || 'Anvion Admin',
    leadName: lead?.name || 'Prospect'
  });

  const callRecord = {
    id: dispatch.callSid,
    direction: 'Outbound',
    provider: dispatch.provider,
    leadId: lead?.id || '',
    leadName: lead?.name || 'Walk-in / Manual Dial',
    company: lead?.company || '',
    phone: targetPhone,
    agentName: dispatch.agentName,
    campaignName: campaignName || 'Direct Click-to-Call',
    disposition: disposition || 'Connected - Interested',
    status: disposition === 'No Answer' ? 'No Answer' : 'Answered',
    durationSec: parseInt(durationSec, 10) || 125,
    recordingNoticePlayed: dispatch.recordingNoticePlayed,
    recordingUrl: dispatch.recordingUrl,
    consentRecorded: lead?.consentRecorded ?? true,
    transcript: transcript || notes || `Outbound call to ${lead?.name || targetPhone} by ${dispatch.agentName}. Disposition: ${disposition || 'Connected - Interested'}.`,
    aiSummary: '',
    sentiment: '',
    timestamp: new Date().toISOString()
  };

  const calls = readJSON(store.callsFile, []);
  calls.unshift(callRecord);
  writeJSON(store.callsFile, calls);

  if (lead) {
    lead.lastContacted = callRecord.timestamp;
    lead.updatedAt = callRecord.timestamp;
    appendTimeline(lead, {
      type: 'call',
      channel: 'Outbound Call',
      title: `Call (${callRecord.disposition}) • ${callRecord.durationSec}s`,
      detail: `${callRecord.agentName} via ${callRecord.provider}. ${notes || ''}`.trim()
    });
    writeJSON(store.leadsFile, leads);
  }

  if (callbackAt) {
    const tasks = readJSON(store.tasksFile, []);
    tasks.unshift({
      id: `task_cb_${Date.now()}`,
      leadId: lead?.id || '',
      leadName: callRecord.leadName,
      company: callRecord.company,
      title: `Scheduled Callback: ${callRecord.leadName}`,
      dueDate: String(callbackAt).slice(0, 10),
      channel: 'Phone Call',
      priority: 'High',
      completed: false,
      automated: true
    });
    writeJSON(store.tasksFile, tasks);
  }

  logAudit('Outbound Call', `${callRecord.leadName} (${targetPhone}) - ${callRecord.disposition}`, store.industry);
  res.json({ success: true, call: callRecord });
});

app.post('/api/calls/inbound', async (req, res) => {
  const store = getStore(req);
  const cfg = getConfig();
  const { from, ivrChoice, status, durationSec, agentName, transcript } = req.body;
  const callerPhone = normalizePhone(from || '');
  if (!callerPhone) return res.status(400).json({ error: 'Caller phone number is required.' });

  const leads = readJSON(store.leadsFile, []);
  const lead = leads.find(l => normalizePhone(l.phone) === callerPhone);
  const ivrRoutes = { '1': 'Sales Desk', '2': 'Support & SLA', '3': 'Billing & Accounts' };
  const routedDept = ivrRoutes[String(ivrChoice || '1')] || 'Sales Desk';
  const callStatus = status === 'Missed' ? 'Missed' : 'Answered';

  let autoWaSent = false;
  if (callStatus === 'Missed') {
    try {
      await dispatchWhatsApp(
        { phone: callerPhone, name: lead?.name || 'Valued Caller' },
        `Hello ${lead?.firstName || 'there'}, we noticed a missed call from you at ${store.profile.name}. Our ${routedDept} team will call you back shortly — or reply here on WhatsApp for instant help!`
      );
      autoWaSent = true;
    } catch (e) { }
  }

  const callRecord = {
    id: `INB-${Date.now().toString().slice(-6)}`,
    direction: 'Inbound',
    provider: cfg.telephonyProvider || 'sandbox',
    leadId: lead?.id || '',
    leadName: lead?.name || 'Unknown Caller',
    company: lead?.company || '',
    phone: callerPhone,
    ivrChoice: String(ivrChoice || '1'),
    routedDept,
    agentName: callStatus === 'Missed' ? 'IVR Auto-Responder' : (agentName || 'Anvion Admin'),
    disposition: callStatus === 'Missed' ? 'Missed Call (Auto-WA)' : `Answered (${routedDept})`,
    status: callStatus,
    durationSec: callStatus === 'Missed' ? 0 : (parseInt(durationSec, 10) || 140),
    recordingNoticePlayed: cfg.recordingNotice !== false,
    recordingUrl: callStatus === 'Missed' ? '' : `https://recordings.anvionlabs.local/INB-${Date.now().toString().slice(-6)}.mp3`,
    autoWaSent,
    transcript: transcript || (callStatus === 'Missed' ? 'Missed inbound call; auto WhatsApp sent.' : `Inbound call routed via IVR (${routedDept}).`),
    aiSummary: '',
    sentiment: '',
    timestamp: new Date().toISOString()
  };

  const calls = readJSON(store.callsFile, []);
  calls.unshift(callRecord);
  writeJSON(store.callsFile, calls);

  if (lead) {
    lead.updatedAt = callRecord.timestamp;
    appendTimeline(lead, {
      type: 'call',
      channel: 'Inbound Call',
      title: `${callRecord.disposition}`,
      detail: `IVR Dept: ${routedDept}${autoWaSent ? ' • Missed Call Auto-WhatsApp sent' : ''}`
    });
    writeJSON(store.leadsFile, leads);
  }

  logAudit('Inbound Call', `${callerPhone} -> ${routedDept} (${callStatus})`, store.industry);
  res.json({
    success: true,
    call: callRecord,
    callerPopup: {
      matched: !!lead,
      lead: lead ? { id: lead.id, name: lead.name, company: lead.company, crmStatus: lead.crmStatus, estimatedValue: lead.estimatedValue, timelineCount: (lead.timeline || []).length } : null,
      routedDept
    }
  });
});

app.post('/api/calls/:id/ai-analyze', async (req, res) => {
  const store = getStore(req);
  const calls = readJSON(store.callsFile, []);
  const call = calls.find(c => c.id === req.params.id);
  if (!call) return res.status(404).json({ error: 'Call record not found' });

  const cfg = getConfig();
  const groqKey = cfg.groqApiKey || process.env.GROQ_API_KEY;
  let aiSummary = `Summary: ${call.direction} call with ${call.leadName} (${call.disposition}). Follow up with proposal/next milestone.`;
  let sentiment = call.status === 'Missed' ? 'Neutral' : 'Positive';
  let nextStep = `Follow up with ${call.leadName} via WhatsApp/Call`;

  if (groqKey) {
    try {
      const gRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${groqKey}` },
        body: JSON.stringify({
          model: cfg.groqModel || 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: 'Return ONLY JSON with keys: summary, sentiment (Positive/Neutral/Negative), nextStep.' },
            { role: 'user', content: `Analyze this CRM call transcript:\n${call.transcript || call.disposition}` }
          ],
          temperature: 0.3
        })
      });
      const gData = await gRes.json();
      const raw = gData?.choices?.[0]?.message?.content || '';
      const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
      if (parsed.summary) aiSummary = parsed.summary;
      if (parsed.sentiment) sentiment = parsed.sentiment;
      if (parsed.nextStep) nextStep = parsed.nextStep;
    } catch (e) { }
  }

  call.aiSummary = aiSummary;
  call.sentiment = sentiment;
  call.nextStep = nextStep;
  writeJSON(store.callsFile, calls);

  // Auto-create follow-up task from AI next step
  const tasks = readJSON(store.tasksFile, []);
  tasks.unshift({
    id: `task_ai_${Date.now()}`,
    leadId: call.leadId || '',
    leadName: call.leadName,
    company: call.company || '',
    title: `AI Call Action: ${nextStep}`,
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    channel: 'WhatsApp',
    priority: 'High',
    completed: false,
    automated: true
  });
  writeJSON(store.tasksFile, tasks);

  res.json({ success: true, call });
});

app.delete('/api/calls/:id', (req, res) => {
  const store = getStore(req);
  const calls = readJSON(store.callsFile, []);
  const next = calls.filter(c => c.id !== req.params.id);
  writeJSON(store.callsFile, next);
  res.json({ success: true });
});

// ============================================================================
// TRIGGER-BASED WORKFLOW AUTOMATION, APPROVALS, GST INVOICES & BACKUP
// ============================================================================
function getWorkflows(store) {
  let rules = readJSON(store.workflowsFile, null);
  if (!Array.isArray(rules)) {
    rules = [
      { id: 'wf_1', name: 'New Lead Instant Follow-up Task', triggerEvent: 'lead_created', conditionValue: '', actionType: 'create_task', enabled: true },
      { id: 'wf_2', name: 'High-Value Deal (≥ ₹10L) Manager Approval', triggerEvent: 'high_value_deal', conditionValue: '1000000', actionType: 'require_approval', enabled: true },
      { id: 'wf_3', name: 'Stage Progression Follow-up Nudge', triggerEvent: 'stage_changed', conditionValue: '', actionType: 'create_task', enabled: true }
    ];
    writeJSON(store.workflowsFile, rules);
  }
  return rules;
}

function runWorkflowsForEvent(store, eventName, lead) {
  const rules = getWorkflows(store).filter(r => r.enabled && r.triggerEvent === eventName);
  if (!rules.length) return;
  const tasks = readJSON(store.tasksFile, []);
  let tasksChanged = false;
  rules.forEach(r => {
    if (r.actionType === 'create_task') {
      tasks.unshift({
        id: `task_wf_${Date.now()}_${Math.floor(Math.random() * 100)}`,
        leadId: lead.id,
        leadName: lead.name,
        company: lead.company || '',
        title: `[Auto: ${r.name}] Follow up with ${lead.name}`,
        dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        channel: 'WhatsApp',
        priority: 'High',
        completed: false,
        automated: true
      });
      tasksChanged = true;
    } else if (r.actionType === 'require_approval') {
      lead.approvalStatus = 'Pending Approval';
      const leads = readJSON(store.leadsFile, []);
      const idx = leads.findIndex(x => x.id === lead.id);
      if (idx >= 0) {
        leads[idx].approvalStatus = 'Pending Approval';
        writeJSON(store.leadsFile, leads);
      }
      logAudit('Approval Required', `${lead.name} (₹${Number(lead.estimatedValue || 0).toLocaleString('en-IN')}) flagged by "${r.name}"`, store.industry);
    }
  });
  if (tasksChanged) writeJSON(store.tasksFile, tasks);
}

app.get('/api/workflows', (req, res) => {
  const store = getStore(req);
  res.json({ workflows: getWorkflows(store) });
});

app.post('/api/workflows', (req, res) => {
  const store = getStore(req);
  const { name, triggerEvent, conditionValue, actionType } = req.body;
  if (!name) return res.status(400).json({ error: 'Workflow name required' });
  const rules = getWorkflows(store);
  const newRule = {
    id: `wf_${Date.now()}`,
    name,
    triggerEvent: triggerEvent || 'lead_created',
    conditionValue: conditionValue || '',
    actionType: actionType || 'create_task',
    enabled: true
  };
  rules.unshift(newRule);
  writeJSON(store.workflowsFile, rules);
  logAudit('Workflow Created', `${name} (${newRule.triggerEvent} -> ${newRule.actionType})`, store.industry);
  res.json({ success: true, workflow: newRule });
});

app.post('/api/workflows/:id/toggle', (req, res) => {
  const store = getStore(req);
  const rules = getWorkflows(store);
  const r = rules.find(x => x.id === req.params.id);
  if (!r) return res.status(404).json({ error: 'Workflow not found' });
  r.enabled = !r.enabled;
  writeJSON(store.workflowsFile, rules);
  res.json({ success: true, workflow: r });
});

app.delete('/api/workflows/:id', (req, res) => {
  const store = getStore(req);
  const rules = getWorkflows(store).filter(x => x.id !== req.params.id);
  writeJSON(store.workflowsFile, rules);
  res.json({ success: true });
});

app.post('/api/leads/:id/approve', (req, res) => {
  const store = getStore(req);
  const { decision } = req.body;
  const leads = readJSON(store.leadsFile, []);
  const lead = leads.find(l => l.id === req.params.id);
  if (!lead) return res.status(404).json({ error: 'Lead not found' });
  lead.approvalStatus = decision === 'Rejected' ? 'Rejected' : 'Approved';
  appendTimeline(lead, {
    type: 'approval',
    channel: 'Admin Approval',
    title: `Deal ${lead.approvalStatus}`,
    detail: `Manager marked deal as ${lead.approvalStatus}.`
  });
  writeJSON(store.leadsFile, leads);
  logAudit('Manager Approval', `${lead.name} -> ${lead.approvalStatus}`, store.industry);
  res.json({ success: true, lead });
});

// Quotation, Proforma & GST Invoice + Payment Link
app.get('/api/invoices', (req, res) => {
  const store = getStore(req);
  res.json({ invoices: readJSON(store.invoicesFile, []) });
});

app.post('/api/invoices', (req, res) => {
  const store = getStore(req);
  const { leadId, docType, baseAmount, gstRate, dueDate } = req.body;
  const leads = readJSON(store.leadsFile, []);
  const lead = leads.find(l => l.id === leadId);
  const base = Number(baseAmount ?? lead?.estimatedValue ?? 0);
  if (!base || base <= 0) return res.status(400).json({ error: 'Valid base amount is required.' });
  const gstPct = Number(gstRate ?? 18);
  const gstAmt = Math.round(base * (gstPct / 100));
  const totalAmt = base + gstAmt;
  const prefix = docType === 'Proforma' ? 'PI' : (docType === 'Quotation' ? 'QT' : 'INV');
  const id = `${prefix}-${new Date().getFullYear()}-${Date.now().toString().slice(-4)}`;

  const inv = {
    id,
    docType: docType || 'GST Invoice',
    leadId: lead?.id || '',
    leadName: lead?.name || 'Walk-in Client',
    company: lead?.company || 'Private',
    phone: lead?.phone || '',
    baseAmount: base,
    gstRate: gstPct,
    gstAmount: gstAmt,
    totalAmount: totalAmt,
    paymentLink: `https://pay.anvionlabs.in/${id}?amt=${totalAmt}`,
    dueDate: dueDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    status: 'Unpaid',
    createdAt: new Date().toISOString()
  };

  const invoices = readJSON(store.invoicesFile, []);
  invoices.unshift(inv);
  writeJSON(store.invoicesFile, invoices);

  if (lead) {
    appendTimeline(lead, {
      type: 'invoice',
      channel: 'Billing',
      title: `${inv.docType} ${inv.id} Generated`,
      detail: `Base ₹${base.toLocaleString('en-IN')} + ${gstPct}% GST = ₹${totalAmt.toLocaleString('en-IN')} | Link: ${inv.paymentLink}`
    });
    writeJSON(store.leadsFile, leads);
  }
  logAudit('Invoice Generated', `${inv.id} (${inv.docType}) ₹${totalAmt.toLocaleString('en-IN')} for ${inv.leadName}`, store.industry);
  res.json({ success: true, invoice: inv });
});

app.put('/api/invoices/:id', (req, res) => {
  const store = getStore(req);
  const invoices = readJSON(store.invoicesFile, []);
  const inv = invoices.find(x => x.id === req.params.id);
  if (!inv) return res.status(404).json({ error: 'Invoice not found' });
  inv.status = req.body.status || 'Paid';
  inv.updatedAt = new Date().toISOString();
  writeJSON(store.invoicesFile, invoices);

  if (inv.status === 'Paid' && inv.leadId) {
    const leads = readJSON(store.leadsFile, []);
    const lead = leads.find(l => l.id === inv.leadId);
    if (lead) {
      lead.advancePaid = (Number(lead.advancePaid) || 0) + inv.totalAmount;
      lead.paymentStatus = 'Paid';
      writeJSON(store.leadsFile, leads);
    }
  }
  res.json({ success: true, invoice: inv });
});

app.get('/api/backup', (req, res) => {
  const store = getStore(req);
  const snapshot = {
    exportedAt: new Date().toISOString(),
    industry: store.industry,
    leads: readJSON(store.leadsFile, []),
    proposals: readJSON(store.proposalsFile, []),
    tasks: readJSON(store.tasksFile, []),
    assets: readJSON(store.fleetFile, []),
    tickets: readJSON(store.ticketsFile, []),
    calls: readJSON(store.callsFile, []),
    workflows: getWorkflows(store),
    invoices: readJSON(store.invoicesFile, [])
  };
  res.setHeader('Content-Disposition', `attachment; filename="anvion-crm-backup-${store.industry}.json"`);
  res.json(snapshot);
});

// ============================================================================
// NATIVE AI RECEPTIONIST WORKSPACE API (NO PORT 3001 REQUIRED)
// ============================================================================
function getReceptionistData(store) {
  let data = readJSON(store.receptionistFile, null);
  if (!data || !Array.isArray(data.agents)) {
    const now = Date.now();
    data = {
      agents: [
        {
          id: `agt_${store.industry}_1`,
          name: `${store.profile.name.split(' ')[0]} Front Desk AI`,
          voice: 'marin',
          model: 'gpt-realtime-mini',
          phone: '+91-80-4568-1001',
          greeting: `Hello! Thank you for calling ${store.profile.name}. How may I assist you today?`,
          personality: 'Warm, concise & booking-focused',
          status: 'Active',
          callsHandled: 42
        },
        {
          id: `agt_${store.industry}_2`,
          name: 'After-Hours & VIP Concierge',
          voice: 'alloy',
          model: 'gpt-realtime-mini',
          phone: '+91-80-4568-1002',
          greeting: `You have reached ${store.profile.name} after-hours desk. I can answer FAQs or book a priority callback.`,
          personality: 'Polite, reassuring & detail-oriented',
          status: 'Active',
          callsHandled: 19
        }
      ],
      calls: [
        {
          id: `rc_${now}_1`,
          callerName: 'Aarav Sharma',
          phone: '+919811223344',
          agentName: `${store.profile.name.split(' ')[0]} Front Desk AI`,
          durationSec: 148,
          sentiment: 'Positive',
          outcome: 'Appointment Booked',
          summary: 'Asked about pricing & availability; booked a consultation slot for tomorrow at 11:00 AM.',
          transcript: 'AI: Hello, thank you for calling! Caller: Hi, I want to check availability and book a slot...',
          timestamp: new Date(now - 3600000).toISOString()
        },
        {
          id: `rc_${now}_2`,
          callerName: 'Neha Verma',
          phone: '+919820445566',
          agentName: `${store.profile.name.split(' ')[0]} Front Desk AI`,
          durationSec: 94,
          sentiment: 'Positive',
          outcome: 'FAQ Answered',
          summary: 'Inquired about business hours and required documents; details sent on WhatsApp.',
          transcript: 'AI: Sure! We are open Mon-Sat 9 AM to 7 PM...',
          timestamp: new Date(now - 7200000).toISOString()
        },
        {
          id: `rc_${now}_3`,
          callerName: 'Rohan Malhotra',
          phone: '+919845778899',
          agentName: 'After-Hours & VIP Concierge',
          durationSec: 65,
          sentiment: 'Neutral',
          outcome: 'Message Taken',
          summary: 'Requested a callback from senior manager regarding bulk pricing.',
          transcript: 'AI: I have noted your callback request for our senior team...',
          timestamp: new Date(now - 14400000).toISOString()
        }
      ],
      appointments: [
        {
          id: `apt_${now}_1`,
          customerName: 'Aarav Sharma',
          phone: '+919811223344',
          date: new Date(now + 86400000).toISOString().split('T')[0],
          time: '11:00',
          service: store.profile.categories?.[0] || 'Consultation',
          status: 'Confirmed',
          bookedBy: 'AI Voice Agent'
        },
        {
          id: `apt_${now}_2`,
          customerName: 'Priya Nair',
          phone: '+919847112233',
          date: new Date(now + 172800000).toISOString().split('T')[0],
          time: '15:30',
          service: store.profile.categories?.[1] || 'Discovery Call',
          status: 'Confirmed',
          bookedBy: 'AI Voice Agent'
        }
      ],
      settings: {
        businessHours: 'Mon–Sat: 09:00 AM – 07:00 PM IST',
        afterHoursMessage: `We are currently closed. Our AI Receptionist has logged your request and our team will call you back at 09:00 AM.`,
        transferNumber: '+91-98110-00000',
        calendarProvider: 'Google Calendar',
        faqs: `Q: What are your working hours? A: Mon-Sat 9 AM to 7 PM.\nQ: How can I get a quote? A: Share your requirement and our team sends a proposal within 15 minutes.`
      },
      phoneNumbers: [
        { id: `ph_${now}_1`, number: '+91-80-4568-1001', region: 'India (Bengaluru)', capability: 'Voice + SIP', assignedAgent: `${store.profile.name.split(' ')[0]} Front Desk AI`, monthlyCost: '₹499/mo', status: 'Active' },
        { id: `ph_${now}_2`, number: '+91-22-6100-2002', region: 'India (Mumbai)', capability: 'Voice + IVR', assignedAgent: 'After-Hours & VIP Concierge', monthlyCost: '₹499/mo', status: 'Active' }
      ],
      restaurant: {
        menu: [
          { id: `mn_${now}_1`, name: 'Paneer Tikka Platter', category: 'Starters', price: 320, available: true },
          { id: `mn_${now}_2`, name: 'Dal Makhani & Butter Naan', category: 'Main Course', price: 380, available: true },
          { id: `mn_${now}_3`, name: 'Hyderabadi Veg Biryani', category: 'Rice & Biryani', price: 350, available: true }
        ],
        orders: [
          { id: `ORD-${now.toString().slice(-4)}`, customerName: 'Rohan Kapoor', phone: '+919811002233', items: '2x Paneer Tikka Platter, 1x Dal Makhani', total: 1020, status: 'Preparing', source: 'AI Voice Order' }
        ]
      }
    };
    writeJSON(store.receptionistFile, data);
  }
  if (!Array.isArray(data.phoneNumbers)) data.phoneNumbers = [];
  if (!data.restaurant) data.restaurant = { menu: [], orders: [] };
  return data;
}

app.get('/api/receptionist', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const activeAgents = data.agents.filter(a => a.status === 'Active').length;
  const totalCalls = data.calls.length;
  const bookedAppointments = data.appointments.filter(a => a.status !== 'Cancelled').length;
  const avgSec = totalCalls ? Math.round(data.calls.reduce((s, c) => s + (Number(c.durationSec) || 0), 0) / totalCalls) : 0;
  res.json({
    ...data,
    stats: {
      activeAgents,
      totalCalls,
      bookedAppointments,
      avgDuration: `${Math.floor(avgSec / 60)}m ${avgSec % 60}s`
    }
  });
});

app.post('/api/receptionist/agents', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const { name, voice, model, phone, greeting, personality } = req.body;
  if (!name) return res.status(400).json({ error: 'Agent name is required' });
  const agent = {
    id: `agt_${Date.now()}`,
    name,
    voice: voice || 'marin',
    model: model || 'gpt-realtime-mini',
    phone: phone || '+91-80-4568-1099',
    greeting: greeting || `Hello! Thank you for calling ${store.profile.name}.`,
    personality: personality || 'Helpful & professional',
    status: 'Active',
    callsHandled: 0
  };
  data.agents.unshift(agent);
  writeJSON(store.receptionistFile, data);
  logAudit('AI Agent Created', `${name} (${agent.voice})`, store.industry);
  res.json({ success: true, agent });
});

app.post('/api/receptionist/agents/:id/toggle', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const agt = data.agents.find(a => a.id === req.params.id);
  if (!agt) return res.status(404).json({ error: 'Agent not found' });
  agt.status = agt.status === 'Active' ? 'Paused' : 'Active';
  writeJSON(store.receptionistFile, data);
  res.json({ success: true, agent: agt });
});

app.delete('/api/receptionist/agents/:id', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  data.agents = data.agents.filter(a => a.id !== req.params.id);
  writeJSON(store.receptionistFile, data);
  res.json({ success: true });
});

app.post('/api/receptionist/calls', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const { callerName, phone, agentName, durationSec, sentiment, outcome, summary } = req.body;
  const call = {
    id: `rc_${Date.now()}`,
    callerName: callerName || 'Inbound Caller',
    phone: normalizePhone(phone || '+919800000000'),
    agentName: agentName || data.agents[0]?.name || 'Front Desk AI',
    durationSec: parseInt(durationSec, 10) || 110,
    sentiment: sentiment || 'Positive',
    outcome: outcome || 'Answered & Logged',
    summary: summary || 'AI Receptionist answered inquiry and captured caller details.',
    transcript: `AI: Hello ${callerName || 'there'}, thank you for calling ${store.profile.name}!`,
    timestamp: new Date().toISOString()
  };
  data.calls.unshift(call);
  const agt = data.agents.find(a => a.name === call.agentName);
  if (agt) agt.callsHandled = (agt.callsHandled || 0) + 1;
  writeJSON(store.receptionistFile, data);
  logAudit('AI Receptionist Call', `${call.callerName} (${call.outcome})`, store.industry);
  res.json({ success: true, call });
});

app.post('/api/receptionist/appointments', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const { customerName, phone, date, time, service } = req.body;
  if (!customerName) return res.status(400).json({ error: 'Customer name is required' });
  const apt = {
    id: `apt_${Date.now()}`,
    customerName,
    phone: normalizePhone(phone || ''),
    date: date || new Date().toISOString().split('T')[0],
    time: time || '11:00',
    service: service || store.profile.categories?.[0] || 'Consultation',
    status: 'Confirmed',
    bookedBy: 'AI Receptionist'
  };
  data.appointments.unshift(apt);
  writeJSON(store.receptionistFile, data);
  logAudit('Appointment Booked', `${customerName} on ${apt.date} ${apt.time}`, store.industry);
  res.json({ success: true, appointment: apt });
});

app.put('/api/receptionist/appointments/:id', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const apt = data.appointments.find(a => a.id === req.params.id);
  if (!apt) return res.status(404).json({ error: 'Appointment not found' });
  if (req.body.status) apt.status = req.body.status;
  writeJSON(store.receptionistFile, data);
  res.json({ success: true, appointment: apt });
});

app.post('/api/receptionist/settings', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  data.settings = { ...data.settings, ...req.body };
  writeJSON(store.receptionistFile, data);
  logAudit('Receptionist Settings', 'Updated business hours, transfer & FAQs', store.industry);
  res.json({ success: true, settings: data.settings });
});

app.post('/api/receptionist/phone/purchase', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const { number, region, assignedAgent } = req.body;
  if (!number) return res.status(400).json({ error: 'Phone number required' });
  const item = {
    id: `ph_${Date.now()}`,
    number,
    region: region || 'India',
    capability: 'Voice + SIP',
    assignedAgent: assignedAgent || data.agents[0]?.name || 'Front Desk AI',
    monthlyCost: '₹499/mo',
    status: 'Active'
  };
  data.phoneNumbers.unshift(item);
  writeJSON(store.receptionistFile, data);
  logAudit('Phone Purchased', `${number} linked to ${item.assignedAgent}`, store.industry);
  res.json({ success: true, phone: item });
});

app.delete('/api/receptionist/phone/:id', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  data.phoneNumbers = data.phoneNumbers.filter(p => p.id !== req.params.id);
  writeJSON(store.receptionistFile, data);
  res.json({ success: true });
});

app.post('/api/receptionist/restaurant/menu', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const { name, category, price } = req.body;
  if (!name) return res.status(400).json({ error: 'Item name required' });
  const item = { id: `mn_${Date.now()}`, name, category: category || 'Main Course', price: Number(price) || 250, available: true };
  data.restaurant.menu.unshift(item);
  writeJSON(store.receptionistFile, data);
  res.json({ success: true, item });
});

app.post('/api/receptionist/restaurant/orders', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const { customerName, phone, items, total } = req.body;
  if (!customerName || !items) return res.status(400).json({ error: 'Customer & items required' });
  const order = {
    id: `ORD-${Date.now().toString().slice(-4)}`,
    customerName,
    phone: normalizePhone(phone || ''),
    items,
    total: Number(total) || 500,
    status: 'New',
    source: 'AI Voice Order'
  };
  data.restaurant.orders.unshift(order);
  writeJSON(store.receptionistFile, data);
  res.json({ success: true, order });
});

app.put('/api/receptionist/restaurant/orders/:id', (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const ord = data.restaurant.orders.find(o => o.id === req.params.id);
  if (!ord) return res.status(404).json({ error: 'Order not found' });
  if (req.body.status) ord.status = req.body.status;
  writeJSON(store.receptionistFile, data);
  res.json({ success: true, order: ord });
});

app.post('/api/receptionist/live-test', async (req, res) => {
  const store = getStore(req);
  const data = getReceptionistData(store);
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Message required' });
  const cfg = getConfig();
  const groqKey = cfg.groqApiKey || process.env.GROQ_API_KEY;
  let reply = `${data.agents[0]?.greeting || 'Hello!'} Regarding "${message}", our hours are ${data.settings.businessHours}. Would you like me to book an appointment or connect you to ${data.settings.transferNumber}?`;
  if (groqKey) {
    try {
      const gRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${groqKey}` },
        body: JSON.stringify({
          model: cfg.groqModel || 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: `You are ${data.agents[0]?.name || 'AI Receptionist'} for ${store.profile.name}. Hours: ${data.settings.businessHours}. FAQs: ${data.settings.faqs}. Reply in 2 concise sentences.` },
            { role: 'user', content: message }
          ],
          temperature: 0.4
        })
      });
      const gData = await gRes.json();
      if (gData?.choices?.[0]?.message?.content) reply = gData.choices[0].message.content;
    } catch (e) { }
  }
  res.json({ success: true, reply });
});

// Config & Test Endpoints
app.get('/api/config', (req, res) => {
  const cfg = getConfig();
  res.json({
    ...cfg,
    metaAccessToken: cfg.metaAccessToken ? '••••••••' : '',
    twilioAuthToken: cfg.twilioAuthToken ? '••••••••' : '',
    smtpPass: cfg.smtpPass ? '••••••••' : '',
    groqApiKey: cfg.groqApiKey ? '••••••••' : '',
    telephonyApiToken: cfg.telephonyApiToken ? '••••••••' : ''
  });
});

app.post('/api/config', (req, res) => {
  const current = getConfig();
  const updated = { ...current };
  const fields = [
    'whatsappProvider', 'metaPhoneNumberId', 'metaAccessToken',
    'twilioAccountSid', 'twilioAuthToken', 'twilioFrom',
    'smtpHost', 'smtpPort', 'smtpSecure', 'smtpUser', 'smtpPass',
    'fromEmail', 'fromName', 'monthlyTarget', 'groqApiKey', 'groqModel',
    'telephonyProvider', 'telephonyCallerId', 'telephonyApiKey', 'telephonyApiToken',
    'telephonySubdomain', 'callingHoursStart', 'callingHoursEnd', 'enforceDnd', 'recordingNotice', 'retryMaxAttempts'
  ];
  fields.forEach(f => {
    if (req.body[f] !== undefined && req.body[f] !== '••••••••') {
      updated[f] = req.body[f];
    }
  });
  writeJSON(CONFIG_FILE, updated);
  res.json({ success: true, message: 'Settings saved successfully' });
});

app.post('/api/test/whatsapp', async (req, res) => {
  const { phone, message } = req.body;
  if (!phone) return res.status(400).json({ error: 'Please provide a test phone number.' });
  try {
    const result = await dispatchWhatsApp(
      { phone: normalizePhone(phone), name: 'Test Client' },
      message || 'Hello from Zepaste Fleet & Event Concierge! Your WhatsApp integration is active.',
      getConfig()
    );
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/test/email', async (req, res) => {
  const { email, subject, body } = req.body;
  if (!email) return res.status(400).json({ error: 'Please provide a test email address.' });
  try {
    const result = await dispatchEmail(
      { email, name: 'Test Client' },
      subject || 'Zepaste Fleet & Event Proposal — Test Email',
      body || 'This is a test email from Zepaste CRM & Automated Proposal System.',
      getConfig()
    );
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fleet Inventory & Dispatch Master (or Industry Asset Catalog)
app.get('/api/fleet', (req, res) => {
  const store = getStore(req);
  if (store.industry === 'zepaste_ev') return res.json({ fleet: getFleet() });
  res.json({ fleet: readJSON(store.fleetFile, []) });
});

app.post('/api/fleet', (req, res) => {
  const store = getStore(req);
  const { name, category, regNo, seats, ratePerDay, city, driverName, driverPhone, status } = req.body;
  if (!name) return res.status(400).json({ error: 'Item name is required.' });
  const fleet = store.industry === 'zepaste_ev' ? getFleet() : readJSON(store.fleetFile, []);
  const vehicle = {
    id: `veh_${Date.now()}`,
    name,
    category: category || store.profile.categories[0] || 'Standard',
    regNo: regNo || 'REF-NEW',
    seats: parseInt(seats, 10) || 4,
    ratePerDay: parseInt(ratePerDay, 10) || 20000,
    city: city || 'Delhi NCR',
    driverName: driverName || 'Assigned Lead',
    driverPhone: normalizePhone(driverPhone || ''),
    status: status || 'Available'
  };
  fleet.unshift(vehicle);
  writeJSON(store.fleetFile, fleet);
  res.json({ success: true, vehicle });
});

app.put('/api/fleet/:id', (req, res) => {
  const store = getStore(req);
  const fleet = store.industry === 'zepaste_ev' ? getFleet() : readJSON(store.fleetFile, []);
  const veh = fleet.find(v => v.id === req.params.id);
  if (!veh) return res.status(404).json({ error: 'Item not found' });
  ['name', 'category', 'regNo', 'city', 'driverName', 'driverPhone', 'status'].forEach(f => {
    if (req.body[f] !== undefined) veh[f] = req.body[f];
  });
  if (req.body.seats !== undefined) veh.seats = parseInt(req.body.seats, 10) || 4;
  if (req.body.ratePerDay !== undefined) veh.ratePerDay = parseInt(req.body.ratePerDay, 10) || 0;
  writeJSON(store.fleetFile, fleet);
  res.json({ success: true, vehicle: veh });
});

app.delete('/api/fleet/:id', (req, res) => {
  const store = getStore(req);
  const fleet = store.industry === 'zepaste_ev' ? getFleet() : readJSON(store.fleetFile, []);
  const next = fleet.filter(v => v.id !== req.params.id);
  writeJSON(store.fleetFile, next);
  res.json({ success: true });
});

// Admin & Team Management
app.get('/api/team', (req, res) => {
  res.json({ team: getTeam() });
});

app.post('/api/team', (req, res) => {
  const { name, email, role } = req.body;
  if (!name) return res.status(400).json({ error: 'Member name is required.' });
  const team = getTeam();
  const member = {
    id: `tm_${Date.now()}`,
    name,
    email: (email || '').toLowerCase(),
    role: role || 'Sales Executive',
    status: 'Active'
  };
  team.push(member);
  writeJSON(TEAM_FILE, team);
  res.json({ success: true, member });
});

app.delete('/api/team/:id', (req, res) => {
  const team = getTeam();
  const next = team.filter(m => m.id !== req.params.id);
  writeJSON(TEAM_FILE, next);
  res.json({ success: true });
});

// Audit Log & Two-Way WhatsApp Incoming Webhook
app.get('/api/audit', (req, res) => {
  res.json({ logs: readJSON(AUDIT_FILE, []).slice(0, 30) });
});

app.post('/api/webhooks/whatsapp', (req, res) => {
  const { from, text, body } = req.body;
  const msgText = text || body || '';
  const phone = normalizePhone(from || '');
  if (!phone || !msgText) return res.status(400).json({ error: 'from and text are required.' });

  const leads = readJSON(LEADS_FILE, []);
  const lead = leads.find(l => l.phone === phone);
  if (lead) {
    appendTimeline(lead, {
      type: 'reply',
      channel: 'WhatsApp Reply',
      title: 'Inbound Client Reply',
      detail: msgText
    });
    lead.lastContacted = new Date().toISOString();
    writeJSON(LEADS_FILE, leads);
    logAudit('WhatsApp Reply', `${lead.name} replied: ${msgText.slice(0, 60)}`, 'zepaste_ev');
  }
  res.json({ success: true, matched: Boolean(lead) });
});

// Public Website / Ad Webhook Inquiry Capture (Speed-to-Lead)
app.post('/api/public/inquiry', (req, res) => {
  const { name, company, email, phone, eventType, vehicleInterest, eventDate, estimatedValue, city, source } = req.body;
  if (!name || (!email && !phone)) {
    return res.status(400).json({ error: 'Name and email or phone are required.' });
  }
  const leads = readJSON(LEADS_FILE, []);
  const newLead = {
    id: `lead_${Date.now()}`,
    name,
    firstName: name.split(' ')[0],
    lastName: name.split(' ').slice(1).join(' '),
    email: (email || '').toLowerCase(),
    phone: normalizePhone(phone),
    company: company || 'Website Inquiry',
    eventType: eventType || 'Wedding',
    vehicleInterest: vehicleInterest || 'Luxury & EV Fleet',
    eventDate: eventDate || '',
    estimatedValue: parseInt(estimatedValue, 10) || 250000,
    city: city || 'Delhi NCR',
    crmStatus: 'New Inquiry',
    proposalsSent: 0,
    followUpsSent: 0,
    advancePaid: 0,
    paymentStatus: 'Unpaid',
    whatsappStatus: phone ? 'Ready' : 'No Phone',
    emailStatus: email ? 'Ready' : 'No Email',
    timeline: [{
      id: `tl_${Date.now()}`,
      type: 'lead',
      channel: source || 'Website Form',
      title: 'Inbound Inquiry Captured',
      detail: `Captured via ${source || 'Website Webhook'} for ${eventType || 'Event'}.`,
      timestamp: new Date().toISOString()
    }],
    createdAt: new Date().toISOString()
  };
  leads.unshift(newLead);
  writeJSON(LEADS_FILE, leads);
  res.json({ success: true, lead: newLead });
});

// Groq LLM Helper
function callGroqOnce(messages, apiKey, model) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      model,
      messages,
      temperature: 0.3,
      max_tokens: 700
    });
    const req = https.request({
      hostname: 'api.groq.com',
      path: '/openai/v1/chat/completions',
      method: 'POST',
      family: 4,
      timeout: 10000,
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Zepaste-CRM/1.0',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          if (res.statusCode >= 200 && res.statusCode < 300 && parsed.choices?.[0]?.message?.content) {
            resolve(parsed.choices[0].message.content.trim());
          } else {
            reject(new Error(parsed.error?.message || `Groq HTTP ${res.statusCode}`));
          }
        } catch (e) {
          reject(e);
        }
      });
    });
    req.on('timeout', () => { req.destroy(new Error('Groq request timeout')); });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function callGroqLLM(messages, apiKey, preferredModel = 'llama-3.1-8b-instant') {
  const candidates = Array.from(new Set([preferredModel, 'llama-3.1-8b-instant', 'llama-3.3-70b-versatile', 'llama3-8b-8192']));
  let lastErr;
  for (const m of candidates) {
    try {
      return await callGroqOnce(messages, apiKey, m);
    } catch (err) {
      lastErr = err;
      if (!String(err.message).toLowerCase().includes('model')) break;
    }
  }
  throw lastErr;
}

// Zepaste CRM AI Concierge Chatbot Endpoint
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;
  if (!message || !String(message).trim()) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  const store = getStore(req);
  const wonStage = store.profile.stages[store.profile.stages.length - 1];
  const text = String(message).trim();
  const q = text.toLowerCase();
  const leads = readJSON(store.leadsFile, []);
  const proposals = readJSON(store.proposalsFile, []);
  const tasks = readJSON(store.tasksFile, []);
  const fleet = store.industry === 'zepaste_ev' ? getFleet() : readJSON(store.fleetFile, []);
  const cfg = getConfig();

  const bookedLeads = leads.filter(l => l.crmStatus === wonStage || l.crmStatus === 'Booked / Won');
  const bookedRev = bookedLeads.reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
  const pipelineVal = leads.filter(l => l.crmStatus !== 'Lost').reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
  const totalAdvance = leads.reduce((s, l) => s + (Number(l.advancePaid) || 0), 0);
  const pendingTasks = tasks.filter(t => !t.completed);

  // Direct Action: Create task via chat ("add task: ..." or "create task ...")
  const taskMatch = text.match(/^(?:add|create)\s+task[:\-\s]+(.+)/i);
  if (taskMatch) {
    const title = taskMatch[1].trim();
    const newTask = {
      id: `task_${Date.now()}`,
      leadId: '',
      leadName: 'AI Concierge',
      company: 'Zepaste CRM',
      title,
      dueDate: new Date().toISOString().split('T')[0],
      channel: 'WhatsApp',
      priority: 'High',
      completed: false,
      automated: false
    };
    tasks.unshift(newTask);
    writeJSON(TASKS_FILE, tasks);
    return res.json({
      reply: `Created follow-up task: **"${title}"** (Due: ${newTask.dueDate}, Priority: High).`,
      refresh: true
    });
  }

  // Find any leads specifically mentioned in user's query for clickable chips & full context
  const queryTokens = q.split(/\s+/).filter(w => w.length >= 3 && !['the', 'and', 'for', 'with', 'show', 'find', 'what', 'how', 'all', 'deals', 'leads', 'crm', 'about'].includes(w));
  const matchedLeads = queryTokens.length
    ? leads.filter(l => queryTokens.some(t =>
        (l.name || '').toLowerCase().includes(t) ||
        (l.company || '').toLowerCase().includes(t) ||
        (l.eventType || '').toLowerCase().includes(t) ||
        (l.city || '').toLowerCase().includes(t) ||
        (l.phone || '').includes(t)
      )).slice(0, 8)
    : [];

  // Use Groq LLM if API key is configured
  const apiKey = cfg.groqApiKey || process.env.GROQ_API_KEY;
  if (apiKey) {
    try {
      const stagesSummary = ['New Inquiry', 'Proposal Sent', 'Follow-up 1', 'Follow-up 2', 'Negotiation', 'Booked / Won', 'Lost']
        .map(st => {
          const stLeads = leads.filter(l => l.crmStatus === st);
          const stVal = stLeads.reduce((s, l) => s + (Number(l.estimatedValue) || 0), 0);
          return `${st}: ${stLeads.length} deals (₹${stVal.toLocaleString('en-IN')})`;
        }).join(' | ');

      const topLeadsList = [...leads]
        .sort((a, b) => (Number(b.estimatedValue) || 0) - (Number(a.estimatedValue) || 0))
        .slice(0, 25);
      const contextLeads = Array.from(new Map([...matchedLeads, ...topLeadsList].map(l => [l.id, l])).values()).slice(0, 35);

      const leadsBlock = contextLeads.map(l =>
        `- ${l.name} | Company: ${l.company} | Event: ${l.eventType} | Vehicle: ${l.vehicleInterest} | City: ${l.city} | Phone: ${l.phone || 'N/A'} | Email: ${l.email || 'N/A'} | Value: ₹${Number(l.estimatedValue || 0).toLocaleString('en-IN')} | Advance: ₹${Number(l.advancePaid || 0).toLocaleString('en-IN')} | Stage: ${l.crmStatus} | Proposals: ${l.proposalsSent || 0} | Follow-ups: ${l.followUpsSent || 0}`
      ).join('\n');

      const fleetBlock = fleet.map(v =>
        `- ${v.name} (${v.category}, ${v.regNo}, ${v.seats} seats) | ₹${Number(v.ratePerDay).toLocaleString('en-IN')}/day | City: ${v.city} | Driver: ${v.driverName} | Status: ${v.status}`
      ).join('\n');

      const tasksBlock = pendingTasks.slice(0, 15).map(t =>
        `- ${t.title} | Lead: ${t.leadName} (${t.company}) | Due: ${t.dueDate} | Channel: ${t.channel} | Priority: ${t.priority}`
      ).join('\n');

      const proposalsBlock = proposals.slice(0, 15).map(p =>
        `- #${p.id} | ${p.leadName} (${p.company}) | ${p.title} | ₹${Number(p.amount || 0).toLocaleString('en-IN')} | Status: ${p.status}`
      ).join('\n');

      const systemPrompt = `You are Zepaste AI Concierge, the intelligent assistant embedded inside Zepaste CRM (Luxury Wedding Convoys, Corporate Travel & VIP Event EV Fleet Management).
Today's date: ${new Date().toISOString().split('T')[0]}.

LIVE CRM SNAPSHOT:
- Total Leads: ${leads.length}
- Active Pipeline Value: ₹${pipelineVal.toLocaleString('en-IN')}
- Confirmed Bookings (Won): ${bookedLeads.length} deals worth ₹${bookedRev.toLocaleString('en-IN')} (Win rate: ${leads.length ? Math.round((bookedLeads.length / leads.length) * 100) : 0}%)
- Monthly Target: ₹${Number(cfg.monthlyTarget || 2500000).toLocaleString('en-IN')}
- Advance Collected: ₹${totalAdvance.toLocaleString('en-IN')}
- Proposals Sent: ${proposals.length}
- Pending Tasks: ${pendingTasks.length}
- Stages: ${stagesSummary}

FLEET GARAGE (${fleet.length} vehicles):
${fleetBlock || 'No vehicles'}

PENDING FOLLOW-UP TASKS (${pendingTasks.length} total):
${tasksBlock || 'None'}

RECENT PROPOSALS (${proposals.length} total):
${proposalsBlock || 'None'}

LEADS DIRECTORY (top & matching leads):
${leadsBlock || 'No leads'}

INSTRUCTIONS:
- Answer concisely, accurately, and professionally using ONLY the live CRM data above.
- Format currency in Indian Rupees (₹) with commas.
- If the user asks to draft a WhatsApp or Email message for a client/event, write a polished Zepaste-branded message.
- Keep responses well-structured with bullet points and **bold** highlights.`;

      const chatHistory = Array.isArray(history)
        ? history.slice(-6).map(h => ({ role: h.role === 'user' ? 'user' : 'assistant', content: String(h.content || '') }))
        : [];

      const llmReply = await callGroqLLM(
        [{ role: 'system', content: systemPrompt }, ...chatHistory, { role: 'user', content: text }],
        apiKey,
        cfg.groqModel || 'llama-3.1-8b-instant'
      );

      return res.json({
        reply: llmReply,
        provider: 'groq',
        leads: matchedLeads.slice(0, 5).map(l => ({ id: l.id, name: l.name, company: l.company }))
      });
    } catch (err) {
      console.error('Groq LLM fallback triggered:', err.message);
    }
  }

  // Action 2: Available Fleet / Vehicles
  if (q.includes('fleet') || q.includes('vehicle') || q.includes('car') || q.includes('available') || q.includes('garage')) {
    const avail = fleet.filter(v => v.status === 'Available');
    const list = avail.map(v => `• **${v.name}** (${v.category}) — ₹${Number(v.ratePerDay).toLocaleString('en-IN')}/day • Driver: ${v.driverName}`).join('\n');
    return res.json({
      reply: avail.length
        ? `Here are the **${avail.length} available vehicles** in Zepaste Fleet Garage:\n${list}`
        : `All ${fleet.length} vehicles are currently booked or in maintenance.`,
      navigateTab: 'fleet'
    });
  }

  // Action 3: Top / High-Value Deals
  if (q.includes('top') || q.includes('high') || q.includes('deal') || q.includes('biggest') || q.includes('hot')) {
    const top = leads
      .filter(l => l.crmStatus !== 'Lost')
      .sort((a, b) => (Number(b.estimatedValue) || 0) - (Number(a.estimatedValue) || 0))
      .slice(0, 5);
    const lines = top.map((l, i) => `${i + 1}. **${l.name}** (${l.company}) — ₹${Number(l.estimatedValue || 0).toLocaleString('en-IN')} • *${l.crmStatus}*`);
    return res.json({
      reply: top.length
        ? `Here are your **Top ${top.length} High-Value Deals**:\n${lines.join('\n')}`
        : 'No active deals found in the pipeline yet.',
      leads: top.map(l => ({ id: l.id, name: l.name, company: l.company }))
    });
  }

  // Action 4: Pending Tasks
  if (q.includes('task') || q.includes('pending') || q.includes('todo') || q.includes('follow-up') || q.includes('followup')) {
    if (q.includes('draft') || q.includes('write') || q.includes('template') || q.includes('pitch')) {
      return res.json({
        reply: `Here is a ready-to-send **Zepaste WhatsApp Follow-up**:\n\n"Warm greetings! Following up from Zepaste Luxury & EV Fleet Concierge regarding your upcoming event convoy. Our uniformed chauffeurs and flagship vehicles are ready for reservation — would you like us to lock in your fleet allocation today?"`
      });
    }
    const list = pendingTasks.slice(0, 6).map(t => `• **${t.title}** (${t.leadName} • Due: ${t.dueDate})`).join('\n');
    return res.json({
      reply: pendingTasks.length
        ? `You have **${pendingTasks.length} pending follow-up tasks**. Top items:\n${list}`
        : 'All follow-up tasks are completed!',
      navigateTab: 'tasks'
    });
  }

  // Action 5: Draft WhatsApp / Email pitch
  if (q.includes('draft') || q.includes('write') || q.includes('message') || q.includes('whatsapp') || q.includes('email')) {
    const isCorp = q.includes('corp') || q.includes('executive') || q.includes('office');
    const draft = isCorp
      ? `"Hello! Zepaste Executive Mobility Desk here. We offer zero-emission EV & luxury sedans with consolidated GST billing and 24/7 CXO dispatch. Can we arrange a complimentary test ride for your team this week?"`
      : `"Warm greetings from Zepaste Concierge! We have curated a bespoke luxury & EV wedding convoy with uniformed chauffeurs and a dedicated on-ground marshal. Shall we reserve your preferred fleet dates?"`;
    return res.json({
      reply: `Here is a tailored **${isCorp ? 'Corporate Mobility' : 'Wedding & Event'}** pitch:\n\n${draft}`
    });
  }

  // Action 6: Search specific lead / company / category
  const cleanSearch = q.replace(/^(find|search|show|lookup|details for|about|who is)\s+/i, '').trim();
  if (cleanSearch.length >= 2 && !['summary', 'summarize', 'pipeline', 'revenue', 'dashboard', 'status', 'report', 'help', 'hi', 'hello', 'hey'].includes(cleanSearch)) {
    const matches = leads.filter(l =>
      (l.name || '').toLowerCase().includes(cleanSearch) ||
      (l.company || '').toLowerCase().includes(cleanSearch) ||
      (l.eventType || '').toLowerCase().includes(cleanSearch) ||
      (l.city || '').toLowerCase().includes(cleanSearch) ||
      (l.phone || '').includes(cleanSearch)
    ).slice(0, 5);

    if (matches.length) {
      const lines = matches.map(l => `• **${l.name}** (${l.company}) — ${l.phone || l.email || 'No contact'} • ₹${Number(l.estimatedValue || 0).toLocaleString('en-IN')} (*${l.crmStatus}*)`);
      return res.json({
        reply: `Found **${matches.length} matching lead(s)** for "${cleanSearch}":\n${lines.join('\n')}`,
        leads: matches.map(l => ({ id: l.id, name: l.name, company: l.company }))
      });
    }
  }

  // Default: Executive Pipeline & CRM Summary
  const winRate = leads.length ? Math.round((bookedLeads.length / leads.length) * 100) : 0;
  return res.json({
    reply: `**Zepaste CRM Live Summary**\n• **Leads:** ${leads.length} total\n• **Active Pipeline:** ₹${pipelineVal.toLocaleString('en-IN')}\n• **Confirmed Bookings:** ₹${bookedRev.toLocaleString('en-IN')} (${bookedLeads.length} won, ${winRate}% win rate)\n• **Proposals Sent:** ${proposals.length}\n• **Pending Tasks:** ${pendingTasks.length}\n\n*Try asking:* "Show top deals", "Check available fleet", "Find Wedding leads", or "Add task: Call Rahul tomorrow".`
  });
});

if (!IS_VERCEL) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`  ZEPASTE CRM & PROPOSAL AUTOMATION PORTAL READY`);
    console.log(`  Access Dashboard: http://localhost:${PORT}`);
    console.log(`=======================================================`);
  });
}

module.exports = app;
