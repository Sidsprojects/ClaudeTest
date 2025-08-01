const express = require("express")
const UserController = require("../controllers/users")
const router = express.Router()

router.get('/',UserController.findAll)
router.get('/:id',UserController.findOne)
router.post('/',UserController.create)
router.patch('/:id',UserController.update)
router.delete('/:id',UserController.Delete)

module.exports = router