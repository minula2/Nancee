const express = require("express");
const router = express.Router();

//Insert Model - FIXED: Import correct model
const Manager = require("../Model/ManagerModel");

//Insert Manager Controller
const ManagerController = require("../Controllers/ManagerControllers");

router.get("/",ManagerController.getAllManagers); // All Data display
router.post("/",ManagerController.addManagers); // Data insert
router.get("/:id",ManagerController.getById); // Data display by id
router.put("/:id",ManagerController.updateManager); // Data Update
router.delete("/:id",ManagerController.deleeManager); // Data Delete

//export
module.exports = router;