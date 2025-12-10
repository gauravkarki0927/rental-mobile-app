# RentHub - Quick Start Guide

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Step 1: Install Dependencies
```bash
cd d:\react-native-app\rental-app
npm install
```

### Step 2: Start the Application
```bash
npm start
```

### Step 3: Run on Your Device/Simulator
- **Android**: Press `a` in terminal or run `npm run android`
- **iOS**: Press `i` in terminal or run `npm run ios`
- **Web**: Press `w` in terminal or run `npm run web`

## Default Test Credentials

### Login
- **Email**: john@example.com
- **Password**: password

### Or Create New Account
- Use the Register page to create a new account with any credentials

## Application Flow

### 1. Landing Page
- First page you see
- Contains app description and features
- Two main buttons: "Login" and "Create Account"

### 2. Authentication
- **Login**: Enter your email and password
- **Register**: Create a new account
- **Forgot Password**: Reset password (demo feature)

### 3. Dashboard - Room Listing
- After login, you'll see all available rooms
- Use filters (State → District → Municipality → Type) to narrow down
- Click on any room card to see details
- Use the hamburger menu (top-left) or profile icon to open sidebar

### 4. Room Details
- Click any room card to view full details
- See images, description, features, and landlord info
- Click "Apply Now" to apply for the room

### 5. Sidebar Menu
- Click hamburger menu icon or profile icon (top navigation)
- Navigate to different sections:
  - **Profile**: View your profile information
  - **Create Post**: List a new room
  - **My Posts**: Manage your listings
  - **Payment**: Select payment method
  - **Invoice**: View past payments
  - **Settings**: App preferences and account settings
  - **Logout**: Sign out

## Features Overview

### Search & Filter
- **Search Bar**: Search by room title or location
- **Filters**: State → District → Municipality → Room Type
- Filters are hierarchical (selecting a state enables district filter, etc.)

### Room Listing
- Each room shows:
  - Main image
  - Price in NPR (₨)
  - Address
  - Room type (Flat/Single Room)
  - Time posted (e.g., "2m ago", "1h ago", "Yesterday")
  - Apply button

### Create New Post
- Fill in all room details
- Select room type (Flat or Single Room)
- List features (comma-separated)
- Post will appear in room listing

### My Posts Management
- View all your listed rooms
- Edit button for each room
- Delete button to remove listings

## Mock Data Included

### Sample Users
1. **John Doe**
   - Email: john@example.com
   - Phone: 9841234567
   - Has 2 sample rooms posted

2. **Jane Smith**
   - Email: jane@example.com
   - Phone: 9849876543
   - Has 2 sample rooms posted

### Sample Rooms
1. Beautiful 2BHK Apartment - ₨25,000
2. Cozy Single Room - ₨12,000
3. 3BHK Modern Flat - ₨45,000
4. Budget Friendly Room - ₨8,000

## Tips & Tricks

### Navigation Shortcuts
- Pull hamburger menu from left or tap profile icon for quick navigation
- Click room images to see full details
- Use filters to quickly find properties

### Creating a Post
1. Go to Sidebar → Create Post
2. Fill in all required fields
3. Add features (WiFi, Parking, etc.)
4. Click "Post Room"
5. Post will appear in listings immediately

### Testing Features
- Try logging in with provided credentials
- Create a new room listing
- Click on different rooms to see details
- Use filters to narrow down results
- Check My Posts to manage listings

## Troubleshooting

### App Not Starting
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
npm start
```

### Styles Not Applied
- NativeWind requires proper setup
- Clear Expo cache: `expo start -c`

### Navigation Issues
- Make sure all routes are in the correct folders
- Check folder structure matches the file paths

## Project Structure Recap

```
rental-app/
├── app/                 # All screens and routes
├── components/          # Reusable UI components
├── context/            # Auth and Room state management
├── data/               # Mock data
├── types/              # TypeScript interfaces
└── utils/              # Helper functions
```

## Key Components

### Header
- Logo and title
- Authentication buttons (on home page)
- Navigation menu toggle

### RoomCard
- Shows room preview
- Displays price, address, type, and time
- Apply button for quick access

### FilterBar
- State selector
- District selector (dependent)
- Municipality selector (dependent)
- Room type selector

### Sidebar
- User profile section
- Navigation menu
- Logout button

## Context API Usage

### AuthContext
- Manages user login/logout
- Stores user information
- Provides login and register functions

### RoomContext
- Manages room listings
- Handles filtering
- Stores user's created posts

## Time Display Format

- **Less than 1 minute**: "just now"
- **Less than 1 hour**: "Xm ago" (e.g., "5m ago")
- **Less than 1 day**: "Xh ago" (e.g., "3h ago")
- **Less than 7 days**: "Xd ago" (e.g., "2d ago")
- **More than 7 days**: Full date (e.g., "12/08/2024")

## Next Steps for Development

1. **Backend Integration**
   - Replace mock data with API calls
   - Implement real authentication

2. **Image Upload**
   - Add image picker functionality
   - Store images on server

3. **Real Payments**
   - Integrate payment gateways (Khalti, eSewa)
   - Add payment processing

4. **Notifications**
   - Push notifications for new listings
   - In-app notifications

5. **User Profiles**
   - Profile picture upload
   - User rating system

6. **Messaging**
   - Chat between landlord and tenant
   - Message notifications

## Support & Documentation

For more details, see:
- `APP_DOCUMENTATION.md` - Full feature documentation
- `package.json` - Project dependencies
- `tsconfig.json` - TypeScript configuration

## License

MIT - Open source for learning and development

---

**Ready to use!** Start the app and explore all features. Happy coding! 🚀
