import express from 'express'
import { addDoctor, loginAdmin } from '../controllers/adminController.js'
import upload from '../middlewares/multer.js'
import { changeAvailability } from '../controllers/doctorControllers.js'
import authAdmin from '../middlewares/authAdmin.js'

adminRouter.post('/add-doctor', authAdmin, upload.single('image'), addDoctor)
adminRouter.post('/login', loginAdmin)

const adminRouter = express.Router()

adminRouter.post('/add-doctor', upload.single('image'), addDoctor)
adminRouter.post('/login', loginAdmin)
adminRouter.post('/change-availability', changeAvailability)

export default adminRouter