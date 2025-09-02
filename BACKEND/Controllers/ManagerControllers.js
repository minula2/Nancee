const Manager = require("../Model/ManagerModel");

const getAllManagers = async (req, res, next) => {
    let managers; // FIXED: variable name consistency
//Get all users
    try{
        managers = await Manager.find();
    }catch (err) {
        console.log(err);
    }
    // not found
    if (!managers){
        return res.status(404).json({message:"Managers not found"});
    }

//Display all managers
return res.status(200).json(managers); // FIXED: Return managers directly for easier frontend handling
};

//data insert 
const addManagers = async (req, res, next) => {
    
    const {name,age,email,phone_number,address,salary,position,work_experience,work_started_date,working_place} = req.body;

    let managers;

    try{
        managers = new Manager ({name,age,email,phone_number,address,salary,position,work_experience,work_started_date,working_place});
        await managers.save();
    }catch (err) {
        console.log(err);
        return res.status(400).json({message: err.message});
    }
    //not insert managers

    if (!managers){
        return res.status(404).json({message:"unable to add managers"});
    }

    return res.status (201).json(managers); // FIXED: Return 201 for creation and return manager directly
};

//Get by ID
const getById = async (req,res,next) => {
    const id = req.params.id;

    let manager; // FIXED: singular name

    try{
        manager = await Manager.findById(id); 
    }catch (err) {
        console.log(err);
        return res.status(400).json({message: err.message});
    }

     //not available managers
    if (!manager){
        return res.status(404).json({message:"manager not found"});
    }

    return res.status(200).json(manager); // FIXED: Return manager directly
}

//Update Manager details
const updateManager = async (req, res, next) => {
    const id = req.params.id;
    const {name,age,email,phone_number,address,salary,position,work_experience,work_started_date,working_place} = req.body;

    let manager; // FIXED: singular name
    
    try{
        manager = await Manager.findByIdAndUpdate(id,{
            name:name,
            age:age,
            email:email,
            phone_number:phone_number,
            address:address,
            salary:salary,
            position:position,
            work_experience:work_experience,
            work_started_date:work_started_date,
            working_place:working_place
        }, { new: true }); // FIXED: Added new: true to return updated document

        // REMOVED: managers.save() - not needed with findByIdAndUpdate

    }catch(err){
        console.log(err);
        return res.status(400).json({message: err.message});
    }
    
    if (!manager){
        return res.status(404).json({message:"Unable to Update Manager details"});
    }

    return res.status(200).json(manager); // FIXED: Return manager directly
}

// Delete Manager Details
const deleteManager = async (req, res, next) => { // FIXED: function name typo
    const id = req.params.id;

    let manager;

    try{
        manager = await Manager.findByIdAndDelete(id);
    }catch(err){
        console.log(err);
        return res.status(400).json({message: err.message});
    }
    
    if (!manager){
        return res.status(404).json({message:"Unable to Delete Manager details"});
    }

    return res.status(200).json({message: "Manager deleted successfully"});
};

exports.getAllManagers = getAllManagers;
exports.addManagers = addManagers;
exports.getById = getById;
exports.updateManager = updateManager;
exports.deleeManager = deleteManager; // Keep original export name for compatibility