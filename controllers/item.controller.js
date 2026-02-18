const { readData, writeData } = require('../utils/fs')
const { v4: uuidv4 } = require('uuid')
const path = require('path')
const fs = require('fs')

const getItems = (req, res) => {
	const items = readData('items.json')
	res.render('index', { items })
}

const createItem = (req, res) => {
	const { title, desc } = req.body
	const items = readData('items.json')

	const newItem = {
		id: uuidv4(),
		title: title || 'No title',
		description: desc || '',
		image: req.file ? req.file.filename : null,
	}

	items.push(newItem)
	writeData('items.json', items)
	res.redirect('/')
}

const deleteItem = (req, res) => {
	const { id } = req.params
	let items = readData('items.json')
	const item = items.find(i => i.id === id)

	if (item && item.image) {
		const imagePath = path.join(__dirname, '../public/images', item.image)
		if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath)
	}

	const filteredItems = items.filter(i => i.id !== id)
	writeData('items.json', filteredItems)
	res.redirect('/')
}

module.exports = { getItems, createItem, deleteItem }
