import Model from '../model/businessModel.js'

async function getBusinesses(req, res){
    try{
        const businesses = await Model.find({});
        res.json(businesses);
    }catch(error){
        console.error(error);
        res.status(500).json({msg: 'Server Error'})
    }
}

async function getBusinessById(req, res){
    try{
        const business = await Model.findById(req.params.id);
    if(!business){
        return res.status(404).json({msg: 'Business Not Found!'})
    }
    res.json(business)
    }catch(error){
        console.error(error);
        res.status(500).json({msg: 'Server Error'})
    }
}

async function createBusiness(req, res){
    try{
        const newBusiness = await Model.create(req.body);
        res.status(201).json(newBusiness)
    }catch(error){
        console.error(error);
        if(error.name === 'ValidationError'){
            return res.status(400).json({msg: 'Validation Error', detail: error.message})
        }
        res.status(500).json({msg: 'Server Error'})
    }
}

async function updateBusiness(req, res){
    try{
        const updateBusiness = await Model.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true},
        )

        if(!updateBusiness){
            return res.status(404).json({msg: 'Business Not Found!'})
        }

        res.json(updateBusiness)
    }catch(error){
        console.error(error);
        if(error.name === 'ValidationError'){
           return res.status(400).json({msg: 'Validation Error', detail: error.message})
        }
        res.status(500).json({msg: 'Server Error'})
    }
}

async function deleteBusiness(req, res){
    try{
        const deleteBusiness = await Model.findByIdAndDelete(
            req.params.id
        );
        if(!deleteBusiness){
            return res.status(404).json({msg: 'Business Not Found!'})
        }
        res.json(deleteBusiness);
    }catch(error){
        console.error(error);
        res.status(500).json({msg: 'Server Error'})
    }
}

export {
    deleteBusiness,
    updateBusiness,
    createBusiness,
    getBusinessById,
    getBusinesses
}