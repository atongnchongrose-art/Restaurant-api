import express from 'express'
const app = express()

app.use(express.json())

app.get('/menu', (req, res)) =>  {
    res.json({ message: 'menu is working!' })
})

app.listen(3000, ()  => { 
    console.log('Server is running on port 3000')
})