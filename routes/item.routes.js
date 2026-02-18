const router = require('express').Router()
const itemController = require('../controllers/item.controller')
const upload = require('../middleware/multer')

router.get('/', itemController.getItems)
router.post('/upload', upload.single('image'), itemController.createItem)
router.post('/delete/:id', itemController.deleteItem)

module.exports = router
