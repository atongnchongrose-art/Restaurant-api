// Import express to create the API server
import express from 'express'

// Create the express app
const app = express()

// Allow the app to read JSON data from requests
app.use(express.json())

// Temporary storage for users (like a simple database)
const users = []

// GET menu - sends back the menu when someone visits /menu
app.get('/menu', (req, res) => {
  res.json({ message: 'Menu is working!' })
})

// POST order - receives an order from a customer
app.post('/order', (req, res) => {
  const order = req.body // get the order data sent by customer
  console.log('New order received:', order) // print order in terminal
  res.json({ message: 'Order received!', order }) // send confirmation back
})

// POST register - creates a new user account
app.post('/register', (req, res) => {
  const { name, email, password } = req.body // get user details
  const user = { name, email, password } // create user object
  users.push(user) // save user to our list
  res.json({ message: 'Registration successful!', user }) // send confirmation
})

// POST login - checks if user exists and password is correct
app.post('/login', (req, res) => {
  const { email, password } = req.body // get email and password
  const user = users.find(u => u.email === email) // find user by email
  if (!user || user.password !== password) { // if user not found or wrong password
    return res.status(401).json({ message: 'Invalid email or password' })
  }
  res.json({ message: 'Login successful!', user }) // send success response
})

// Start the server on port 3000
app.listen(3000, () => {
  console.log('Server is running on port 3000')
})