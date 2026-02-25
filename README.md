# Credo – Digital Wallet Application

Credo is a secure digital wallet application built using React, TypeScript, and Firebase.  
It enables UPI-based payments, QR transactions, real-time balance updates, and secure authentication with a clean and responsive user interface.

---

## Features

- UPI-based money transfer  
- QR code generation and scanning  
- Real-time wallet balance updates  
- Transaction history tracking  
- Secure authentication using Firebase  
- Email-based password reset  
- UPI PIN reset functionality  
- Responsive design with dark mode support  
- Role-based access (Admin/User)  

---

## Tech Stack

- Frontend: React 18 + TypeScript  
- Build Tool: Vite  
- Styling: Tailwind CSS  
- Backend: Firebase (Authentication + Firestore)  
- QR Integration: react-qr-code, jsqr  

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/Credo.git
cd Credo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Firebase

Create a `.env.local` file in the root directory and add:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 4. Run the development server

```bash
npm run dev
```

The app will run at:

```
http://localhost:3000
```

---

## Security

- Firebase Authentication for secure login  
- Firestore security rules for data protection  
- Encrypted handling of sensitive data  
- HTTPS-only communication  
- Session management with protected routes  

---

## Project Structure

```
Credo/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Navigation.tsx
│   ├── ErrorBoundary.tsx
│   ├── ForgotPassword.tsx
│   └── ResetUpiPin.tsx
├── screens/            # Main application screens
│   ├── Auth.tsx
│   ├── Dashboard.tsx
│   ├── Profile.tsx
│   ├── PaymentFlow.tsx
│   └── CheckBalance.tsx
├── firebase/           # Firebase configuration
│   ├── config.ts
│   ├── auth.service.ts
│   └── firestore.service.ts
├── App.tsx            # Main application component
├── types.ts           # TypeScript type definitions
└── utils.ts           # Utility functions
```

---

## Production Build

```bash
npm run build
npm run preview
```

---

## Highlights

- Real-time synchronization using Firestore  
- Modular and scalable architecture  
- Type-safe development with TypeScript  
- Clean UI built with Tailwind CSS  





---

Developed by Varshith
