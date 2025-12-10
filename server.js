require('dotenv').config();
const express = require('express');
const { auth, requiresAuth } = require('express-openid-connect');

const app = express();
const PORT = process.env.PORT || 3000;

// Auth0 configuration
const config = {
  authRequired: false,
  auth0Logout: true,
  secret: process.env.SESSION_SECRET,
  baseURL: `http://localhost:${PORT}`,
  clientID: process.env.AUTH0_CLIENT_ID,
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}`
};

// Auth middleware
app.use(auth(config));

// Serve static files
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.send(`
    <h1>Auth0 POC</h1>
    ${req.oidc.isAuthenticated() ? 
      `<p>Welcome, ${req.oidc.user.name}!</p>
       <a href="/profile">View Profile</a> | 
       <a href="/logout">Logout</a>` :
      `<a href="/login">Login with Auth0</a>`
    }
  `);
});

app.get('/profile', requiresAuth(), (req, res) => {
  res.json({
    user: req.oidc.user,
    isAuthenticated: req.oidc.isAuthenticated()
  });
});

app.get('/api/user', requiresAuth(), (req, res) => {
  res.json(req.oidc.user);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});