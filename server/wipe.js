const mongoose = require('mongoose');
require('dotenv').config();

const Customer = require('./models/Customer');
const Memory = require('./models/Memory');
const Ticket = require('./models/Ticket');
const Message = require('./models/Message');

async function wipeDatabase() {
  try {
    console.log('🧹 Connecting to database for cleanup...');
    await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('🗑️  Wiping Customers...');
    await Customer.deleteMany({});
    
    console.log('🗑️  Wiping Memories...');
    await Memory.deleteMany({});
    
    console.log('🗑️  Wiping Tickets...');
    await Ticket.deleteMany({});
    
    console.log('🗑️  Wiping Messages...');
    await Message.deleteMany({});
    
    console.log('✨ Database clean! You can now use original information.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Wipe failed:', err);
    process.exit(1);
  }
}

wipeDatabase();
