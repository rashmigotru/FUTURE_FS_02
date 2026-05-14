const mongoose = require('mongoose');
const User = require('./models/User');
const Lead = require('./models/Lead');
const dotenv = require('dotenv');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        // --- SEED ADMIN ---
        const userExists = await User.findOne({ email: 'admin@example.com' });
        if (!userExists) {
            await User.create({
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'password123'
            });
            console.log('Admin user created!');
        }

        // --- SEED LEADS ---
        const leadCount = await Lead.countDocuments();
        if (leadCount === 0) {
            const sampleLeads = [
                { name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', source: 'Website', status: 'new', notes: 'Interested in premium plan.' },
                { name: 'Alice Smith', email: 'alice@example.com', phone: '234-567-8901', source: 'LinkedIn', status: 'contacted', notes: 'Initial call completed.' },
                { name: 'Bob Johnson', email: 'bob@example.com', phone: '345-678-9012', source: 'Referral', status: 'converted', notes: 'Signed contract today!' },
                { name: 'Emma Wilson', email: 'emma@example.com', phone: '456-789-0123', source: 'Website', status: 'new', notes: 'Requested a demo.' },
                { name: 'Michael Brown', email: 'michael@example.com', phone: '567-890-1234', source: 'Social Media', status: 'contacted', notes: 'Budget too low.' }
            ];
            await Lead.insertMany(sampleLeads);
            console.log('5 Sample leads created successfully!');
        } else {
            console.log('Leads already exist in database.');
        }

        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error.message);
        process.exit(1);
    }
};

seedData();
