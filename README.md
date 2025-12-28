# User Management Dashboard

A professional frontend web application built with React, TypeScript, Redux Toolkit, and Material-UI that demonstrates common real-world frontend skills including data fetching, state management, pagination, searching, authentication flow, and form validation.

## 🚀 Features

### Core Features
- **Mock Authentication**: Login screen with form validation
- **User List Dashboard**: Display users fetched from Random User API
- **Client-Side Pagination**: 10 users per page with navigation controls
- **Search Functionality**: Case-insensitive search by user name
- **User Details Modal**: Detailed view of user information
- **Profile Management**: Edit user profile with form validation
- **State Persistence**: Authentication and profile data persisted across sessions

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **Redux Toolkit**: Modern Redux state management
- **RTK Query**: Efficient data fetching and caching
- **Redux Persist**: State persistence in localStorage
- **Material-UI**: Professional, responsive UI components
- **React Router**: Client-side routing with protected routes
- **Form Validation**: React Hook Form with Yup validation
- **Error Handling**: Comprehensive error and loading states

## 📋 Tech Stack

- **Build Tool**: Vite
- **Framework**: React 18
- **Language**: TypeScript
- **State Management**: Redux Toolkit + RTK Query + Redux Persist
- **UI Library**: Material-UI (MUI)
- **HTTP Client**: Axios (via RTK Query)
- **Routing**: React Router DOM
- **Form Management**: React Hook Form
- **Validation**: Yup
- **Code Quality**: ESLint

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository** (or extract the zip file)
```bash
cd user-dashboard
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:5173`

## 🔐 Login Credentials

Use the following credentials to access the application:

- **Email**: `q@quantum.io`
- **Password**: `qTask123#`

## 📁 Project Structure

```
user-dashboard/
├── src/
│   ├── components/
│   │   ├── Layout.tsx              # Main layout with navigation
│   │   ├── ProtectedRoute.tsx      # Route protection component
│   │   └── UserDetailsModal.tsx    # User details modal dialog
│   ├── pages/
│   │   ├── Login.tsx               # Login page
│   │   ├── Dashboard.tsx           # Users dashboard
│   │   └── Profile.tsx             # Profile management page
│   ├── store/
│   │   ├── api/
│   │   │   └── usersApi.ts         # RTK Query API for users
│   │   ├── slices/
│   │   │   ├── authSlice.ts        # Authentication state
│   │   │   └── profileSlice.ts     # Profile state
│   │   ├── store.ts                # Redux store configuration
│   │   └── hooks.ts                # Typed Redux hooks
│   ├── App.tsx                     # Main App component with routing
│   ├── main.tsx                    # Application entry point
│   ├── index.css                   # Global styles
│   └── vite-env.d.ts              # Vite type definitions
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎯 Key Functionalities

### 1. Authentication
- Login form with email and password validation
- Mock authentication (no real API)
- Token storage in Redux and localStorage
- Protected routes that redirect to login
- Logout functionality

### 2. User Dashboard
- Fetches 50 users from Random User API
- Displays user information: name, email, city, country
- Avatar thumbnails for each user
- Responsive table layout
- Refresh button to reload users

### 3. Search & Filter
- Real-time search by user name
- Case-insensitive filtering
- Search integrates seamlessly with pagination
- Results update instantly

### 4. Pagination
- Client-side pagination (10 users per page)
- Page navigation controls
- Current page indicator
- Total results count

### 5. User Details Modal
- Click "View Details" to see full user information
- Displays: avatar, full name, email, phone, cell, address, DOB, gender
- Professional modal dialog with Material-UI
- Dismissible overlay

### 6. Profile Management
- Editable fields: Name, Phone, Job Title, Years of Experience, Address, Working Hours
- Form validation using Yup schema
- Loading state during save
- Success notification on save
- Error handling

### 7. State Management
- **Redux Toolkit** for centralized state
- **RTK Query** for API data fetching and caching
- **Redux Persist** for state persistence
- Separate slices for auth and profile
- Typed hooks for better TypeScript support

## 🧪 API Integration

### Random User API
- **Endpoint**: `https://randomuser.me/api/?results=50`
- **Method**: GET
- **Returns**: 50 random user profiles
- **Caching**: Implemented via RTK Query
- **Refetch**: Manual refresh button available

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🎨 UI/UX Highlights

- **Clean and Professional Design**: Material-UI components with consistent styling
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Intuitive Navigation**: Clear menu with active state indicators
- **Loading States**: Spinners and disabled states during async operations
- **Error Handling**: User-friendly error messages
- **Accessibility**: Semantic HTML and ARIA attributes
- **Visual Feedback**: Hover effects, transitions, and animations

## 🔧 Configuration

### Environment Variables
No environment variables required. All configurations are built-in.

### TypeScript Configuration
- Strict mode enabled
- Path aliases configured
- Full type checking

### Vite Configuration
- React plugin enabled
- Fast Hot Module Replacement (HMR)
- Optimized build output

## 💡 Design Decisions & Assumptions

1. **Mock Authentication**: 
   - Fully frontend-based, no backend required
   - Tokens stored in Redux and persisted to localStorage
   - Single valid credential set for demo purposes

2. **Data Persistence**:
   - Auth state and profile data persist across page refreshes
   - User list data is fetched fresh (with caching via RTK Query)

3. **Pagination**:
   - Client-side pagination chosen for simplicity
   - All 50 users loaded once, then paginated locally
   - Reduces API calls and improves performance

4. **Search**:
   - Searches only by name (first + last)
   - Case-insensitive for better UX
   - Resets to page 1 when search query changes

5. **Profile Management**:
   - Mock save operation (no real backend)
   - Data stored in Redux with persistence
   - Simulates 1.5s save delay for realistic UX

6. **Error Handling**:
   - Graceful degradation on API errors
   - User-friendly error messages
   - Retry mechanisms where appropriate

## ✅ Bonus Features Implemented

- ✅ **TypeScript Support**: Full TypeScript implementation
- ✅ **Persist Authentication State**: Redux Persist integration
- ✅ **Refresh Users Button**: Manual refetch capability
- ✅ **Vite**: Fast build tool and HMR
- ✅ **Professional UI**: Modern, responsive design with Material-UI
- ✅ **Loading States**: Comprehensive loading indicators
- ✅ **Error Boundaries**: Proper error handling throughout

## 🚧 Future Enhancements

- Unit tests with Jest and React Testing Library
- E2E tests with Cypress or Playwright
- Dark mode toggle
- Export users to CSV/PDF
- Advanced filtering (by location, age, etc.)
- User sorting functionality
- Infinite scroll option
- Multi-language support (i18n)

## 📝 License

This project is created for demonstration purposes.

## 👨‍💻 Author

Technical assessment submission for User Management Dashboard

---

**Note**: This is a demonstration project with mock authentication and no real backend integration. All data is fetched from the public Random User API, and authentication is simulated on the frontend.
