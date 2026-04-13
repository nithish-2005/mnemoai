require('dotenv').config();
const mongoose = require('mongoose');
const Customer = require('./models/Customer');
const Ticket = require('./models/Ticket');
const Memory = require('./models/Memory');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/Mnemo';

const customers = [
  {
    customerId: 'CUST-1001',
    name: 'Priya Sharma',
    email: 'priya@enterprise.com',
    plan: 'enterprise',
    environment: {
      os: 'macOS Sonoma',
      browser: 'Chrome 124',
      device: 'MacBook Pro 16'
    },
    frustrationScore: 8,
    totalSessions: 5
  },
  {
    customerId: 'CUST-1002',
    name: 'Rahul Mehta',
    email: 'rahul@pro.com',
    plan: 'pro',
    environment: {
      os: 'Windows 11',
      browser: 'Edge 123',
      device: 'Dell XPS 15'
    },
    frustrationScore: 4,
    totalSessions: 3
  },
  {
    customerId: 'CUST-1003',
    name: 'Ananya Iyer',
    email: 'ananya@free.com',
    plan: 'free',
    environment: {
      os: 'iOS 17',
      browser: 'Safari',
      device: 'iPhone 15 Pro'
    },
    frustrationScore: 1,
    totalSessions: 1
  }
];

const memories = [
  {
    customerId: 'CUST-1001',
    sessionId: 'SESS-998',
    summary: 'Priya reported a persistent billing issue where her enterprise discount was not applied to the last three invoices. She expressed significant frustration as this is the third time she is calling about it.',
    keyFacts: ['Billing discount (Enterprise) not applied', 'Recurring issue', 'Invoices #882, #883, #884 affected'],
    unresolvedIssues: ['Credit adjustment for invoice #884'],
    resolvedIssues: ['Invoice #882 and #883 credited'],
    customerMood: 'frustrated',
    importantContext: 'Customer is likely to churn if this is not resolved permanently. Escalation to Billing Manager might be needed.'
  },
  {
    customerId: 'CUST-1001',
    sessionId: 'SESS-999',
    summary: 'Follow-up session regarding the billing issue. Priya was slightly more calm because some credits appeared, but still annoyed that it happened again.',
    keyFacts: ['Partial credits seen', 'Requested automated monthly audits'],
    unresolvedIssues: ['Automated audit setup'],
    resolvedIssues: ['Manual credit for #884'],
    customerMood: 'neutral',
    importantContext: 'Waiting for billing team to confirm automated audit capability.'
  },
  {
    customerId: 'CUST-1002',
    sessionId: 'SESS-501',
    summary: 'Rahul had trouble rotating his API keys. He was confused by the UI but managed to do it after being guided.',
    keyFacts: ['API key rotation confusion', 'UI navigation difficult'],
    unresolvedIssues: [],
    resolvedIssues: ['API Key Rotated'],
    customerMood: 'neutral',
    importantContext: 'suggested a simpler UI for key management.'
  }
];

const tickets = [
  {
    ticketId: 'TICK-4001',
    customerId: 'CUST-1001',
    issue: 'Enterprise billing discount mismatch',
    status: 'open',
    whatWorked: ['Manual credit application'],
    whatFailed: ['Automated discount trigger'],
    agentNotes: 'Needs manager approval for recurring discount fix.'
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to DB for seeding...');

    await Customer.deleteMany({});
    await Ticket.deleteMany({});
    await Memory.deleteMany({});

    await Customer.insertMany(customers);
    await Memory.insertMany(memories);
    await Ticket.insertMany(tickets);

    console.log('✅ Database Seeded Successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Seeding Error:', error);
    process.exit(1);
  }
};

seedDB();
