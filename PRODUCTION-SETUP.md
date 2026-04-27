# Production Setup Instructions

## Current Domain
**https://lionsinternationaleyebankbangalore.in/**

## Server Structure
```
/home/lionsinternation/
├── public_html/              # Frontend (React build files)
│   ├── index.html
│   ├── assets/
│   └── .htaccess            # Proxies /api/* to backend
└── backend/                  # Backend (Node.js app)
    ├── app.js
    ├── server.js
    ├── .env
    ├── .htaccess            # Passenger config
    └── node_modules/
```

## Steps to Deploy

### 1. Upload Backend Files
**Already done** ✅ - Files are in `/backend/` folder

Make sure these files are in the backend folder:
- app.js
- server.js
- package.json
- package-lock.json
- .env (with your email credentials)
- .htaccess

### 2. Install Backend Dependencies
In cPanel Terminal or SSH:
```bash
cd ~/backend
npm install --production
```

### 3. Setup Node.js App in cPanel
1. Go to cPanel → **Setup Node.js App**
2. Click **Create Application**
3. Configure:
   - Node.js version: **18.x or 20.x**
   - Application mode: **Production**
   - Application root: `backend`
   - Application URL: `backend` (or leave blank)
   - Application startup file: `app.js`
   - Passenger log file: (default)
4. Click **Create**
5. After creation, click **Run NPM Install** button
6. Make sure status shows **Running** (green)

### 4. Upload Frontend Files
1. Go to File Manager → `public_html/`
2. **Delete all old files** (backup first!)
3. Upload ALL files from `bwlion/dist/*`:
   - index.html
   - assets/ folder (entire folder)
   - All other files

### 5. Configure .htaccess in public_html
Upload the `.htaccess.public` file to `public_html/` and rename it to `.htaccess`

Content should be:
```apache
# Enable rewrite engine
RewriteEngine On

# Proxy API requests to backend Node.js app
RewriteCond %{REQUEST_URI} ^/api/
RewriteRule ^api/(.*)$ /backend/$1 [P,L]

# Handle React Router - redirect all non-file requests to index.html
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} !^/api/
RewriteRule ^ index.html [L]
```

### 6. Verify Backend is Running
Visit: **https://lionsinternationaleyebankbangalore.in/backend/api/health**

Should return:
```json
{"status":"OK","message":"Server is running"}
```

If you get 404 or error:
- Check Node.js app is running in cPanel
- Check .htaccess in backend folder
- Check Passenger logs in cPanel

### 7. Test the Website
Visit: **https://lionsinternationaleyebankbangalore.in/**

Test the contact form and pledge form - they should work!

## Troubleshooting

### "Server returned invalid JSON" Error
- Backend Node.js app is not running
- Check cPanel → Node.js App → Status should be "Running"
- Click "Restart" button if needed

### Backend Health Check Returns 404
- .htaccess in backend folder might be wrong
- Check Application URL in cPanel Node.js setup
- Verify file paths match your actual server paths

### Forms Not Submitting
- Check browser console for errors
- Verify .env file in backend has correct email settings
- Check backend logs in cPanel

### After Updating Code
1. Rebuild frontend: `npm run build` (local)
2. Re-upload dist/* files to public_html/
3. Restart Node.js app in cPanel: "Restart" button

## Important Files

**Backend (.env):**
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_TO=recipient@example.com
PORT=5000
```

**Frontend (.env.production):**
```env
VITE_API_URL=https://lionsinternationaleyebankbangalore.in
```

## Support
If issues persist, check:
1. cPanel Error Logs
2. Node.js App logs
3. Browser Developer Tools Console
