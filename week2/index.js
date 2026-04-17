require('dotenv').config()
const express = require('express')

const app = express()
app.use(express.json())

app.get('/', (req, res) => {
    res.send('My Week 2 API!')
})

app.post('/user', (req, res) => {
    const { name, email } = req.body
    if (!name || !email) {
        return res.status(400).send({ message: 'Name and email are required!' })
    }
    res.status(201).json({ message: `Hello ${name}!` })
})

app.get('/user/:id', (req, res) => {
    res.json({ message: `User ${req.params.id} profile3` })
})

const PORT = process.env.PORT || 5000 // port 5000 shows dotenv is not working

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})