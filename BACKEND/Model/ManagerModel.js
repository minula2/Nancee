const mongoose= require ("mongoose");
const Schema = mongoose.Schema;

const managerSchema = new Schema({
    name:{
        type: String,
        required: true, //Validate
    },

     age:{
        type: Number,
        required: true, 
    },

     email:{
        type: String,
        required: true, //Validate
    },

     phone_number:{
        type: Number,
        required: true, //Validate
    },

     address:{
        type: String,
        required: true, //Validate
    },

     salary:{
        type: String,
        required: true, //Validate
    },

     position:{
        type: String,
        required: true, //Validate
    },

     work_experience:{
        type: String,
        required: true, //Validate
    },

     work_started_date:{
        type: Date,
        required: true, //Validate
    },

     working_place: {
    type: String,
    required: true, // validate
}


     
});

module.exports = mongoose.model(
    "ManagerModel", //file namenpm
    managerSchema // function name 

)
