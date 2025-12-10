# Auth0 POC Backend

Simple Node.js backend with Auth0 OIDC authentication.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Auth0:**
   - Copy `.env.example` to `.env`
   - Update with your Auth0 app credentials

3. **Auth0 App Configuration:**
   - Application type: Regular Web Application
   - Allowed Callback URLs: `http://localhost:3000/callback`
   - Allowed Logout URLs: `http://localhost:3000`

4. **Run:**
   ```bash
   npm start
   # or for development
   npm run dev
   ```

## Endpoints

- `GET /` - Home page with login/logout
- `GET /profile` - Protected route showing user data (JSON)
- `GET /api/user` - API endpoint for user info (protected)
- `GET /login` - Redirects to Auth0 login
- `GET /logout` - Logs out user

## Environment Variables

```
AUTH0_DOMAIN=your-domain.auth0.com
AUTH0_CLIENT_ID=your-client-id
SESSION_SECRET=random-secret-string
PORT=3000
```