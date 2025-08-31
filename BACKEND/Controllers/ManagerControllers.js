const Manager = require("../Model/ManagerModel");

const getAllManagers = async (req, res, next) => {
    let Managers;
//Get all users
    try{
        managers = await Manager.find();
    }catch (err) {
        console.log(err);
    }
    // not found
    if (!managers){
        return res.status(404).json({message:"User not found"});
    }


//Display all managers
return res.status(200).json({managers});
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
    }
    //not insert managers

    if (!managers){
        return res.status(404).json({message:"unable to add managers"});
    }

    return res.status (200).json({managers});
};
    //Get by ID

    const getById = async (req,res,next) => {
        const id = req.params.id;

        let managers;

        try{
            managers = await Manager.findById(id); 
        }catch (err) {
            console.log(err);
        }

         //not available managers
    if (!managers){
        return res.status(404).json({message:"manager not found"});
    }

    return res.status (200).json({managers});
    }

    //Update Manager details

    const updateManager = async (req, res, next) => {
        const id = req.params.id;
            const {name,age,email,phone_number,address,salary,position,work_experience,work_started_date,working_place} = req.body;

            let managers;
            
            try{
                managers = await Manager.findByIdAndUpdate(id,{name:name,age:age,email:email,phone_number:phone_number,address:address,salary:salary,position:position,work_experience:work_experience,work_started_date:work_started_date,working_place:working_place});

                managers = await managers.save();

            }catch(err){
                console.log(err);
            }
            if (!managers){
        return res.status(404).json({message:"Unable to Update Manager details"});
    }

    return res.status (200).json({managers});
    }

    // Delete Manager Details
    const deleeManager = async (req, res, next) => {
        const id = req.params.id;

        let manager;

        try{

            manager = await Manager.findByIdAndDelete(id);

        }catch(err){
            console.log(err);
        }
        if (!manager){
        return res.status(404).json({message:"Unable to Delete Manager details"});
    }

    return res.status (200).json({manager});

    };




exports.getAllManagers = getAllManagers;
exports.addManagers = addManagers;
exports.getById = getById;
exports.updateManager = updateManager;
exports.deleeManager = deleeManager;