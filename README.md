# Minimal Zoom App (React)

A fully functional Zoom App built with React and Vite that demonstrates core Zoom Apps SDK capabilities. This app runs inside Zoom meetings and provides interactive features using the Zoom Apps Client SDK.

## ✨ Features

This minimal Zoom App successfully:

- ✅ **Initializes Zoom Apps SDK** - Properly configures and connects to the Zoom Apps SDK
- ✅ **Displays User Information** - Shows your Zoom display name in real-time
- ✅ **Shows Meeting ID** - Displays the current meeting ID automatically
- ✅ **Fetch Meeting Context** - Interactive button to retrieve detailed meeting information (meeting ID, topic, etc.)
- ✅ **Show Dialog** - Opens URLs in a Zoom dialog using `openUrl()`
- ✅ **Open Popout Window** - Launches the app in a separate popout window
- ✅ **Show Notifications** - Displays native Zoom notifications to users

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- A Zoom account
- Zoom Desktop Client (for testing in meetings)
- ngrok account (for HTTPS tunneling during development)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   The app will run on `http://localhost:3000`

3. **Set up ngrok tunnel for HTTPS:**
   ```bash
   # Install ngrok globally (if not already installed)
   # Download from https://ngrok.com/download
   
   # Add your auth token
   ngrok config add-authtoken YOUR_AUTH_TOKEN
   
   # Start the tunnel
   ngrok http 3000
   ```
   
   Copy the HTTPS URL (e.g., `https://your-subdomain.ngrok-free.dev`)

## 🔧 Zoom App Configuration

### 1. Create a Zoom App

1. Go to [Zoom Marketplace](https://marketplace.zoom.us/develop/create)
2. Click **"Build App"** → Choose **"General App"**
3. Fill in basic information

### 2. Configure App Settings

#### Basic Information
- Set **OAuth Redirect URL** to your ngrok HTTPS URL

#### Features
- Enable **"Zoom Apps SDK"** (toggle it on)
- Select where to use your app: **Meetings** (check this option)
- In the **APIs** section, select:
  - `getMeetingContext`
  - `openUrl`
  - `getRunningContext`

#### Scopes
- Add scope: **`zoomapp:inmeeting`**

#### Surface
- Set **Home URL** to your ngrok HTTPS URL (e.g., `https://your-subdomain.ngrok-free.dev`)
- Set **Domain Allow List** to your ngrok domain

### 3. Update Vite Config

Update `vite.config.js` with your ngrok domain:

```javascript
server: {
  port: 3000,
  allowedHosts: ['your-subdomain.ngrok-free.dev']
}
```

### 4. Install the App

1. In the Zoom Marketplace, go to **"Local Test"**
2. Click **"Add app now"**
3. Authorize the app

## 🧪 Testing in Zoom

1. Open **Zoom Desktop Client**
2. Start or join a meeting
3. Click the **"Apps"** button in the meeting toolbar
4. Find your app (it will show as "General app 397" or your custom name)
5. Click to launch

You should see:
- Your Zoom display name
- The current meeting ID
- Four interactive buttons that demonstrate SDK capabilities

## 📁 Project Structure

```
zoom/
├── src/
│   ├── App.jsx          # Main React component with Zoom SDK integration
│   ├── App.css          # Styling with gradient background
│   └── main.jsx         # React entry point
├── index.html           # HTML template
├── package.json         # Dependencies (@zoom/appssdk, react, vite)
├── vite.config.js       # Vite configuration with ngrok host
└── README.md            # This file
```

## 🎨 App Screenshot

The app features:
- Clean, modern UI with purple gradient background
- Real-time user and meeting information
- Four interactive buttons for SDK demonstrations
- JSON output display for API responses

## 🛠️ Technical Details

### Dependencies

- **React 18.2.0** - UI framework
- **@zoom/appssdk ^0.16.0** - Zoom Apps Client SDK
- **Vite 5.0** - Fast development server and build tool

### SDK Configuration

The app configures the following capabilities:
- `getUserContext` - Get current user information
- `getMeetingContext` - Get meeting details
- `openUrl` - Open URLs in dialogs/popouts
- `showNotification` - Display notifications
- `authorize` - OAuth authorization

## 🏗️ Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder. Deploy this to a web server with HTTPS.

## 🐛 Troubleshooting

### "Zoom Apps SDK is not supported by this browser"
This is expected when viewing in a regular browser. The SDK only works inside Zoom meetings.

### ngrok Connection Failed
- Ensure `npm start` is running on port 3000
- Check that ngrok is tunneling to port 3000
- Verify the ngrok domain is added to `vite.config.js` allowedHosts

### App Not Appearing in Zoom
- Verify you clicked "Add app now" in the Marketplace
- Check that the app is enabled for Meetings in Features section
- Ensure the `zoomapp:inmeeting` scope is added

### Buttons Disabled
- The SDK must initialize first (wait for green "SDK initialized successfully!" message)
- Ensure you're in an actual Zoom meeting, not just the Zoom app

## 📚 Resources

- [Zoom Apps SDK Documentation](https://developers.zoom.us/docs/zoom-apps/)
- [Zoom Apps Client SDK Reference](https://developers.zoom.us/docs/zoom-apps/client-sdk/reference/)
- [ngrok Documentation](https://ngrok.com/docs)

## 📝 License

MIT

---

**Built with ❤️ using React + Vite + Zoom Apps SDK**
