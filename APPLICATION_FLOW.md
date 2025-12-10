# RentHub - Application Flow Diagram

## User Authentication Flow

```
┌─────────────────────────────────────┐
│         LANDING PAGE                │
│  (Home with Logo & Features)        │
└─────────┬───────────────────────────┘
          │
          ├─────────────────┬─────────────────┐
          │                 │                 │
          ▼                 ▼                 ▼
     ┌─────────┐      ┌─────────┐      ┌──────────┐
     │  LOGIN  │      │ REGISTER│      │  FORGOT  │
     │  PAGE   │      │  PAGE   │      │PASSWORD  │
     └────┬────┘      └────┬────┘      └──────────┘
          │                │
          └────────┬───────┘
                   │
          ┌────────▼────────┐
          │ AUTHENTICATION  │
          │ Context Check   │
          └────────┬────────┘
                   │
          ┌────────▼──────────┐
          │ ROOM LISTING PAGE │
          │ (MAIN DASHBOARD)  │
          └────────┬──────────┘
                   │
```

## Dashboard Navigation Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   MAIN DASHBOARD                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Header: Logo | Search | Menu | Profile Icon        │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │ Filters: State → District → Municipality → Type    │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │                                                       │   │
│  │  ┌──────────────────┐  ┌──────────────────┐        │   │
│  │  │   ROOM CARD 1    │  │   ROOM CARD 2    │  ...  │   │
│  │  │  Price: ₨25,000  │  │  Price: ₨12,000  │        │   │
│  │  │  Address: Thamel │  │  Address: Patan  │        │   │
│  │  │  2m ago          │  │  30m ago         │        │   │
│  │  └────────┬─────────┘  └────────┬─────────┘        │   │
│  │           │                     │                   │   │
│  │           └─────────────────────┘                   │   │
│  │                   │                                  │   │
│  │                   ▼                                  │   │
│  │         ┌─────────────────────┐                    │   │
│  │         │ ROOM DETAILS PAGE   │                    │   │
│  │         │ • Images (Slider)   │                    │   │
│  │         │ • Description       │                    │   │
│  │         │ • Features          │                    │   │
│  │         │ • Landlord Info     │                    │   │
│  │         │ • Apply Button      │                    │   │
│  │         └─────────────────────┘                    │   │
│  │                                                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │            SIDEBAR MENU (Collapsible)                   │ │
│ ├─────────────────────────────────────────────────────────┤ │
│ │ [User Profile]                                          │ │
│ │ • Profile                                               │ │
│ │ • Create Post      ──────┐                             │ │
│ │ • My Posts         ───┐  │                             │ │
│ │ • Payment          │  │  │                             │ │
│ │ • Invoice          │  │  │                             │ │
│ │ • Settings         │  │  │                             │ │
│ │ • [Logout]         │  │  │                             │ │
│ └─────────────────────────────────────────────────────────┘ │
│                       │  │  │                               │
└───────────────────────┼──┼──┼───────────────────────────────┘
                        │  │  │
       ┌────────────────┘  │  │
       │                   │  │
       ▼                   │  │
  ┌──────────┐             │  │
  │ PROFILE  │             │  │
  │  PAGE    │             │  │
  └──────────┘             │  │
                           │  │
       ┌───────────────────┘  │
       │                      │
       ▼                      │
  ┌──────────────┐            │
  │ MY POSTS     │            │
  │  PAGE        │            │
  └──────────────┘            │
                              │
       ┌──────────────────────┘
       │
       ▼
  ┌─────────────────────┐
  │  CREATE POST PAGE   │
  │  • Fill Form        │
  │  • Add Features     │
  │  • Submit           │
  └─────────────────────┘
```

## Context API Flow

```
┌──────────────────────────────────────────────────────────────┐
│              ROOT LAYOUT (_layout.tsx)                        │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐  │
│  │         AuthProvider (AuthContext)                    │  │
│  │  • user state                                         │  │
│  │  • isLoggedIn state                                   │  │
│  │  • login() function                                   │  │
│  │  • register() function                                │  │
│  │  • logout() function                                  │  │
│  │                                                        │  │
│  │  ┌──────────────────────────────────────────────────┐ │  │
│  │  │     RoomProvider (RoomContext)                   │ │  │
│  │  │  • rooms array                                  │ │  │
│  │  │  • filteredRooms array                          │ │  │
│  │  │  • filter object                               │ │  │
│  │  │  • setFilter() function                         │ │  │
│  │  │  • addRoom() function                           │ │  │
│  │  │  • getUserRooms() function                      │ │  │
│  │  │                                                  │ │  │
│  │  │  ┌────────────────────────────────────────────┐ │ │  │
│  │  │  │        All Pages & Components             │ │ │  │
│  │  │  │  Can access:                              │ │ │  │
│  │  │  │  • useAuth()                              │ │ │  │
│  │  │  │  • useRooms()                             │ │ │  │
│  │  │  └────────────────────────────────────────────┘ │ │  │
│  │  │                                                  │ │  │
│  │  └──────────────────────────────────────────────────┘ │  │
│  │                                                        │  │
│  └────────────────────────────────────────────────────────┘  │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

## Page Navigation Structure

```
                         ┌─────────────┐
                         │   HOME      │
                         │ (index.tsx) │
                         └──────┬──────┘
                                │
                    ┌───────────┴───────────┐
                    │                       │
                    ▼                       ▼
              ┌──────────────┐        ┌──────────────┐
              │    LOGIN     │        │   REGISTER   │
              │ (auth)       │        │ (auth)       │
              └────────┬─────┘        └────────┬─────┘
                       │                      │
                       └──────────┬───────────┘
                                  │
                          ┌───────▼────────┐
                          │  FORGOT PASS   │
                          │  (auth)        │
                          └────────────────┘
                                  │
                    ┌─────────────▼────────────────┐
                    │  MAIN DASHBOARD (Protected) │
                    │ (dashboard/main/index)     │
                    └─────────────┬────────────────┘
                                  │
                ┌─────────────────┼─────────────────┐
                │                 │                 │
                ▼                 ▼                 ▼
        ┌──────────────┐  ┌──────────────┐  ┌────────────────┐
        │   PROFILE    │  │ CREATE POST  │  │   MY POSTS     │
        │ (dashboard)  │  │ (dashboard)  │  │  (dashboard)   │
        └──────────────┘  └──────────────┘  └────────────────┘
                │                 │                 │
        ┌───────┼─────────────────┼─────────────────┤
        │       │                 │                 │
        ▼       ▼                 ▼                 ▼
    ┌────────────────────┐  ┌──────────────┐  ┌──────────────┐
    │  ROOM DETAILS      │  │   PAYMENT    │  │   INVOICE    │
    │ (room/[id])        │  │ (dashboard)  │  │ (dashboard)  │
    └────────────────────┘  └──────────────┘  └──────────────┘
                                  │
                                  ▼
                            ┌────────────────┐
                            │   SETTINGS     │
                            │ (dashboard)    │
                            └────────────────┘
```

## Data Flow: Creating a Room Post

```
┌──────────────────────────────────────────────────────────┐
│  CREATE POST PAGE                                        │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Form Inputs:                                       │ │
│  │ • Title                                            │ │
│  │ • Price                                            │ │
│  │ • Address, State, District, Municipality, Street   │ │
│  │ • Type (Flat/Room)                                 │ │
│  │ • Description                                      │ │
│  │ • Features (comma-separated)                       │ │
│  │                                                    │ │
│  │ [POST ROOM] Button                                 │ │
│  └─────────────┬────────────────────────────────────┘ │
└────────────────┼──────────────────────────────────────┘
                 │
                 │ handleSubmit()
                 │
                 ▼
         ┌──────────────────┐
         │  Validate Form   │
         │  Check Required  │
         │  Fields          │
         └────────┬─────────┘
                  │
         ┌────────▼────────┐
         │   Create Room   │
         │   Object        │
         └────────┬────────┘
                  │
         ┌────────▼────────────────────┐
         │ useRooms() → addRoom()       │
         │ Update RoomContext          │
         └────────┬────────────────────┘
                  │
         ┌────────▼─────────────────────┐
         │ Room added to rooms array    │
         │ Appears in listings          │
         │ Appears in "My Posts"        │
         └─────────────────────────────┘
```

## Filtering Flow

```
┌──────────────────────────────────────────────────────────┐
│           FILTER BAR COMPONENT                          │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │ [State ▼] → [District ▼] → [Municipality ▼]    │  │
│  │            [Room Type ▼]                        │  │
│  └─────────────┬──────────────────────────────────┘  │
│                │                                      │
└────────────────┼──────────────────────────────────────┘
                 │
    ┌────────────┴────────────┐
    │                         │
    ▼                         ▼
┌─────────────┐           ┌─────────────┐
│ User selects│           │ Dependent  │
│ State       │           │ filters    │
│             │           │ activate   │
└──────┬──────┘           └────────────┘
       │
       ▼
┌──────────────────┐
│ setFilter() in   │
│ RoomContext      │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────────┐
│ useMemo() calculates         │
│ filteredRooms based on       │
│ current filter object        │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│ Room cards re-render with    │
│ filtered results             │
└──────────────────────────────┘
```

## Component Hierarchy

```
RootLayout
│
├── AuthProvider
│   └── RoomProvider
│       ├── Home (public)
│       ├── Auth Pages (public)
│       │   ├── Login
│       │   │   └── Header
│       │   ├── Register
│       │   │   └── Header
│       │   └── ForgotPassword
│       │       └── Header
│       │
│       └── Dashboard (protected)
│           ├── MainLayout
│           │   └── HomePage
│           │       ├── Header
│           │       ├── SearchBar
│           │       ├── FilterBar
│           │       │   └── Picker (cascading)
│           │       ├── RoomCard (×N)
│           │       └── Sidebar
│           │
│           ├── RoomDetailsPage
│           │   ├── ImageSlider
│           │   ├── RoomInfo
│           │   ├── Description
│           │   ├── Features
│           │   └── LandlordInfo
│           │
│           ├── ProfilePage
│           ├── CreatePostPage
│           ├── MyPostsPage
│           ├── PaymentPage
│           ├── InvoicePage
│           └── SettingsPage
```

## State Management Summary

```
AuthContext
├── State
│   ├── user: User | null
│   └── isLoggedIn: boolean
├── Functions
│   ├── login(email, password)
│   ├── register(username, email, phone, password)
│   └── logout()
└── Used By
    ├── Auth Pages
    ├── Protected Pages
    ├── Sidebar
    └── Profile Page

RoomContext
├── State
│   ├── rooms: Room[]
│   ├── filteredRooms: Room[]
│   └── filter: RoomFilter
├── Functions
│   ├── setFilter(filter)
│   ├── addRoom(room)
│   └── getUserRooms(userId)
└── Used By
    ├── HomePage
    ├── FilterBar
    ├── RoomDetailsPage
    ├── MyPostsPage
    └── CreatePostPage
```

---

This visual guide helps understand the complete application structure and data flow.
