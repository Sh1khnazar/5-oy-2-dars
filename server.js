const express = require('express')
const path = require('path')
const itemRoutes = require('./routes/item.routes')

const app = express()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname, 'public')))

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use('/', itemRoutes)

const PORT = 3000
app.listen(PORT, () =>
	console.log(`Server http://localhost:${PORT} portida yonib turibdi.`),
)
