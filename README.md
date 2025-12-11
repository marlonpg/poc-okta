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

## Auth0 API Examples (Direct Authentication)

### 1. User Registration
```bash
curl -X POST https://YOUR_DOMAIN.auth0.com/dbconnections/signup \
  -H "Content-Type: application/json" \
  -d '{
    "client_id": "YOUR_CLIENT_ID",
    "email": "user@example.com",
    "password": "SecurePass123!",
    "connection": "Username-Password-Authentication"
  }'
```

### 2. Login (Get Access Token)
```bash
curl -X POST https://YOUR_DOMAIN.auth0.com/oauth/token \
  -H "Content-Type: application/json" \
  -d '{
    "grant_type": "password",
    "username": "user@example.com",
    "password": "SecurePass123!",
    "client_id": "YOUR_CLIENT_ID",
    "scope": "openid profile email"
  }'
```

### 3. Get User Profile
```bash
curl -X GET https://YOUR_DOMAIN.auth0.com/userinfo \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 4. Refresh Token
```bash
curl -X POST https://YOUR_DOMAIN.auth0.com/oauth/token \
  -H "Content-Type: application/json" \
  -d '{
    "grant_type": "refresh_token",
    "client_id": "YOUR_CLIENT_ID",
    "refresh_token": "YOUR_REFRESH_TOKEN"
  }'
```

### 5. Logout (Revoke Token)
```bash
curl -X POST https://YOUR_DOMAIN.auth0.com/oauth/revoke \
  -H "Content-Type: application/json" \
  -d '{
    "client_id": "YOUR_CLIENT_ID",
    "token": "YOUR_ACCESS_TOKEN"
  }'
```

### 6. Test Your Local API Endpoints
```bash
# Get user info (requires authentication)
curl -X GET http://localhost:3000/api/user \
  -H "Cookie: appSession=YOUR_SESSION_COOKIE"

# Get profile (requires authentication)
curl -X GET http://localhost:3000/profile \
  -H "Cookie: appSession=YOUR_SESSION_COOKIE"
```

**Note**: Replace `YOUR_DOMAIN`, `YOUR_CLIENT_ID`, and tokens with your actual Auth0 values.