# BWLion Eye Bank - Backend Server

Backend server for handling contact and pledge forms with email notifications.

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Email Settings

Edit the `.env` file with your email credentials:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_TO=support@sunsys.in
PORT=5000
```

#### For Gmail Users:
1. Enable 2-Factor Authentication on your Google Account
2. Generate an App Password:
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the generated 16-character password
   - Use this as `EMAIL_PASSWORD` in your `.env` file

#### For Other Email Providers:
Update `EMAIL_HOST` and `EMAIL_PORT` accordingly:
- **Outlook/Hotmail**: `smtp-mail.outlook.com`, Port `587`
- **Yahoo**: `smtp.mail.yahoo.com`, Port `587`
- **Custom SMTP**: Use your provider's SMTP settings

### 3. Start the Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

Server will run on: `http://localhost:5000`

## API Endpoints

### Health Check
```
GET /api/health
```

### Contact Form
```
POST /api/contact
Content-Type: application/json

{
  "firstName": "John",
  "secondName": "Doe",
  "email": "john@example.com",
  "mobile": "1234567890",
  "subject": "Inquiry",
  "message": "Your message here"
}
```

### Pledge Form
```
POST /api/pledge
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "mobile": "1234567890",
  "gender": "Male",
  "bloodGroup": "A +ve",
  "dateOfBirth": "1990-01-01",
  "doorNo": "123",
  "landmark": "Near Park",
  "area": "Downtown",
  "city": "Bangalore",
  "state": "Karnataka",
  "pincode": "560001",
  "relativeName": "Jane Doe",
  "relativeEmail": "jane@example.com",
  "relativeMobile": "0987654321"
}
```

## Testing

You can test the endpoints using:
- Postman
- curl commands
- Browser fetch API

Example curl:
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Test","email":"test@test.com","mobile":"1234567890","subject":"Test","message":"Testing"}'
```
