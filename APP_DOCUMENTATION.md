# RentHub - Room Rental Application

A complete React Native mobile application built with Expo Router for browsing and posting room rentals.

## Features

### 1. **Initial Landing Page**
- Hero section with application details
- Top navigation bar with logo, Sign Up, and Login buttons
- Information about the platform and how it works

### 2. **Authentication Pages**

#### Login Page
- Email and password input fields
- "Forgot Password?" link
- Login button
- "Register Now" link for new users

#### Register Page
- Full Name input
- Email input
- Phone number input
- Password input
- Confirm Password input
- Sign Up button
- "Login Now" link for existing users

#### Forgot Password Page
- Email input for password reset
- Send reset link functionality

### 3. **Dashboard - Room Listing Page**

#### Top Bar
- Logo on the left
- Search bar in the middle
- User profile icon in the right corner
- Toggle button for sidebar

#### Filter Section
- State filter (dropdown)
- District filter (dependent on state)
- Municipality filter (dependent on district)
- Room Type filter (Flat/Room)

#### Room Display
- Room cards showing:
  - Room image
  - Price (left side)
  - Address (left side)
  - Room/Flat type (left side)
  - Time posted (sec ago, min ago, hour ago, days ago, or date)
  - Apply button

#### Empty State
- Displays "No room listed yet" when no rooms available

### 4. **Room Details Page**

When user clicks on a room card:
- Image slider (if multiple images)
- Price, Address, and Room Type information
- Time posted
- Room description
- Room features (WiFi, Parking, Kitchen, etc.)
- Landlord information box containing:
  - Landlord name
  - Email
  - Phone number
  - Address
- Apply Now button

### 5. **User Profile**

Accessible from the sidebar:
- User information display (Name, Email, Phone, Address)
- Edit profile button
- Logout button

### 6. **Create Post Page**

Form to list a new room with:
- Room Title
- Monthly Price (in ₨)
- Full Address
- State
- District
- Municipality
- Street
- Room Type (Flat/Single Room selection)
- Description (multiline)
- Features (comma-separated)
- Post Room button

### 7. **My Posts Page**

Shows all posts created by the user:
- Room cards for each post
- Edit button for each post
- Delete button for each post
- "Create Post" button if no posts exist

### 8. **Sidebar Navigation**

Collapsible sidebar accessible from top-right menu:
- User profile section
- Navigation items:
  - Profile
  - Create Post
  - My Posts
  - Payment
  - Invoice
  - Settings
- Logout button at bottom

### 9. **Additional Pages**

#### Payment Page
- Payment method selection (Credit/Debit Card, eSewa, Khalti, Bank Transfer)
- Continue to payment button

#### Invoice Page
- List of past invoices
- Invoice details (ID, Date, Amount, Status)
- Download invoice option

#### Settings Page
- Notification settings (toggle)
- Email updates (toggle)
- Dark mode (toggle)
- Account options:
  - Change Password
  - Privacy Policy
  - Terms & Conditions
- Delete Account option

## Project Structure

```
rental-app/
├── app/
│   ├── (auth)/              # Auth screens group
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   ├── (dashboard)/         # Dashboard screens group
│   │   ├── (main)/
│   │   │   ├── _layout.tsx
│   │   │   └── index.tsx    # Room listing page
│   │   ├── _layout.tsx
│   │   ├── profile.tsx
│   │   ├── create-post.tsx
│   │   ├── my-posts.tsx
│   │   ├── payment.tsx
│   │   ├── invoice.tsx
│   │   └── settings.tsx
│   ├── room/                # Room details page
│   │   ├── _layout.tsx
│   │   └── [id].tsx
│   ├── _layout.tsx          # Root layout
│   ├── global.css           # Global styles
│   └── index.tsx            # Home/landing page
├── components/              # Reusable components
│   ├── Header.tsx
│   ├── RoomCard.tsx
│   ├── FilterBar.tsx
│   └── Sidebar.tsx
├── context/                 # Context API
│   ├── AuthContext.tsx
│   └── RoomContext.tsx
├── data/                    # Mock data
│   └── mockData.ts
├── types/                   # TypeScript types
│   └── index.ts
├── utils/                   # Utility functions
│   └── timeUtils.ts
└── package.json
```

## Technologies Used

- **React Native**: Mobile development framework
- **Expo Router**: File-based routing
- **TypeScript**: Type safety
- **Tailwind CSS (NativeWind)**: Styling
- **React Context API**: State management
- **@react-native-picker/picker**: Dropdown selectors
- **@expo/vector-icons**: Icons (Ionicons)

## Data Types

### User
```typescript
{
  id: string;
  username: string;
  email: string;
  phone: string;
  address: string;
  profileImage?: string;
}
```

### Room
```typescript
{
  id: string;
  title: string;
  price: number;
  address: string;
  state: string;
  district: string;
  municipality: string;
  street: string;
  type: 'flat' | 'room';
  description: string;
  images: string[];
  features: string[];
  createdAt: Date;
  landlordId: string;
  landlord: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}
```

## Mock Data

The application comes with mock data including:
- 2 mock users
- 4 sample rooms with varying details
- State, District, and Municipality hierarchical data

Default login credentials:
- **Email**: john@example.com
- **Password**: password

## Running the Application

```bash
# Install dependencies
npm install

# Start the app
npm start

# For Android
npm run android

# For iOS
npm run ios

# For Web
npm run web
```

## Key Features Implementation

### Authentication Flow
- Mock authentication using Context API
- Protected dashboard routes
- Auto-redirect to login for unauthenticated users

### Room Filtering
- Multi-level cascading filters (State → District → Municipality)
- Real-time filtering with Context API
- Dynamic filter options based on selections

### Time Formatting
- Displays time as: "sec ago", "min ago", "hour ago", "days ago"
- Shows full date for posts older than 7 days

### Responsive Design
- Mobile-first approach
- Tailwind CSS for consistent styling
- Full-width layouts optimized for mobile screens

## Future Enhancements

1. Backend integration with API
2. Image upload functionality
3. Real-time notifications
4. User reviews and ratings
5. Payment gateway integration
6. Advanced search and filters
7. Saved favorites/wishlist
8. User location-based filtering
9. Chat messaging between users
10. Analytics and dashboard for landlords

## Notes

- This is a frontend application with mock data
- All data is stored in Context API and resets on app reload
- Integration with real backend is required for production
- Images are using sample URLs from Unsplash

## License

MIT License - Feel free to use this project for learning and development.
