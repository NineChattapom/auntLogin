const express = require('express')
const router = express.Router()
//controller
const {createAndUpdateUser , currentUser } =require('../Controllers/auth')

//middleware
const {authCheck} = require('../Middleware/authCheck')

router.post('/auth',authCheck,createAndUpdateUser)
router.post('/current-user',authCheck,currentUser)

module.exports= router;