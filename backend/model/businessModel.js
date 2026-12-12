import mongoose from 'mongoose';

const businessSchema = new mongoose.Schema({
    businessName: {type: String, trim: true, required: true},
    contactPerson: {type: String, trim: true, required: true},
    phone: {type: String, trim: true, required: true},
    address: {type: String, trim: true, required: true},
    township: {type: String, trim: true, required: true},
    email: {type: String, trim: true, required: true},
    website: {type: String, trim: true, required: true},
    category: {type: String, trim: true, required: true},
    description: {type: String, trim: true, required: true},
    status: {type: String, trim: true, required: true}
});

const Model = mongoose.model('Business', businessSchema)
export default Model;