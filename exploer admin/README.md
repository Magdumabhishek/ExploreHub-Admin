# Tourist Organization Admin Panel

A modern admin panel for managing tourist places, categories, and user submissions. Built with React, Vite, Redux, and Firebase.

## Features

- **Authentication**: Secure login system for admin users
- **Dashboard**: Overview of key metrics and recent activities
- **Places Management**: Add, edit, delete, and view tourist places
- **Categories Management**: Organize places with customizable categories
- **Approval System**: Review and approve user-submitted places
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: React with Vite
- **State Management**: Redux Toolkit
- **Database & Authentication**: Firebase (Firestore, Authentication, Storage)
- **Styling**: CSS-in-JS with styled-components
- **Forms**: Formik with Yup validation
- **Routing**: React Router v6
- **Icons**: React Icons
- **Notifications**: React Toastify

## Getting Started

### Prerequisites

- Node.js (v14+)
- npm or yarn
- Firebase account

### Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Configure Firebase:
   - Create a Firebase project
   - Enable Authentication (Email/Password)
   - Create Firestore database
   - Update the Firebase configuration in `src/firebase/config.js`

4. Start the development server:
   ```
   npm run dev
   ```

### Firebase Setup

The application requires the following Firestore collections:

- **places**: Stores all tourist places
- **categories**: Stores place categories

### Demo Credentials

For testing purposes, you can use:
- Email: admin@example.com
- Password: admin123

## Project Structure

```
src/
├── components/       # Reusable UI components
├── firebase/         # Firebase configuration
├── layouts/          # Page layout components
├── pages/            # Application pages
├── redux/            # Redux store and slices
│   └── slices/       # Redux slices for state management
├── App.jsx           # Main application component
├── main.jsx          # Application entry point
└── index.css         # Global styles
```

## Deployment

Build the project for production:

```
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## License

This project is licensed under the MIT License.
