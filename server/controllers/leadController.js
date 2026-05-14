const Lead = require('../models/Lead');

// @desc    Get all leads
// @route   GET /api/leads
// @access  Private
const getLeads = async (req, res) => {
    try {
        const leads = await Lead.find().sort({ createdAt: -1 });
        res.json(leads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single lead
// @route   GET /api/leads/:id
// @access  Private
const getLeadById = async (req, res) => {
    try {
        const lead = await Lead.findById(req.params.id);

        if (lead) {
            res.json(lead);
        } else {
            res.status(404).json({ message: 'Lead not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a lead
// @route   POST /api/leads
// @access  Private
const createLead = async (req, res) => {
    const { name, email, phone, source, status, notes } = req.body;

    try {
        const lead = new Lead({
            name,
            email,
            phone,
            source,
            status,
            notes
        });

        const createdLead = await lead.save();
        res.status(201).json(createdLead);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a lead
// @route   PUT /api/leads/:id
// @access  Private
const updateLead = async (req, res) => {
    const { name, email, phone, source, status, notes } = req.body;

    try {
        const lead = await Lead.findById(req.params.id);

        if (lead) {
            lead.name = name || lead.name;
            lead.email = email || lead.email;
            lead.phone = phone || lead.phone;
            lead.source = source || lead.source;
            lead.status = status || lead.status;
            lead.notes = notes || lead.notes;

            const updatedLead = await lead.save();
            res.json(updatedLead);
        } else {
            res.status(404).json({ message: 'Lead not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a lead
// @route   DELETE /api/leads/:id
// @access  Private
const deleteLead = async (req, res) => {
    try {
        const lead = await Lead.findById(req.params.id);

        if (lead) {
            await Lead.deleteOne({ _id: req.params.id });
            res.json({ message: 'Lead removed' });
        } else {
            res.status(404).json({ message: 'Lead not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get lead statistics
// @route   GET /api/leads/stats
// @access  Private
const getStats = async (req, res) => {
    try {
        const totalLeads = await Lead.countDocuments();
        const contactedLeads = await Lead.countDocuments({ status: 'contacted' });
        const convertedLeads = await Lead.countDocuments({ status: 'converted' });
        const newLeads = await Lead.countDocuments({ status: 'new' });

        res.json({
            total: totalLeads,
            contacted: contactedLeads,
            converted: convertedLeads,
            new: newLeads
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getLeads,
    getLeadById,
    createLead,
    updateLead,
    deleteLead,
    getStats
};
