
```markdown
# React Firebase User Auth Login

A React application implementing **Firebase Authentication** with full user management. Features include email/password login and signup, Google login, password reset, protected routes, and a simple book management interface.

---

## 🚀 Features

- ✅ Email & Password Authentication  
- ✅ Google Sign-In  
- ✅ Sign Up / Log In / Log Out  
- ✅ Password Reset (Forgot Password)  
- ✅ Protected Routes (only accessible when logged in)  
- ✅ Book Management (Add & View books with ISBN, price, and file uploads)  
- ✅ Responsive & Modern UI (Tailwind CSS + React Icons)  

---

## 🛠️ Technologies Used

- **Frontend:** React, React Router, Tailwind CSS, React Icons, Bootstrap  
- **Backend / Authentication:** Firebase Authentication, Firestore Database, Firebase Storage  
- **Others:** JavaScript (ES6+), HTML5, CSS3  

---

## 📂 Project Structure

```

src/
├─ components/
│  ├─ Header.jsx
│  ├─ Login.jsx
│  ├─ SignUp.jsx
│  ├─ ForgotPassword.jsx
│  ├─ List.jsx
│  └─ Home.jsx
├─ firebase.js
├─ App.jsx
└─ index.js

````

---

## 🔧 Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/react-firebase-user-auth-login.git
cd react-firebase-user-auth-login
````

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Install React Router

```bash
npm install react-router-dom
```

### 4️⃣ Install Tailwind CSS

Follow these steps for Tailwind setup:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Update `tailwind.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})

```

Add Tailwind directives in `src/index.css`:

```css
@import "tailwindcss";
```

### 5️⃣ Setup Firebase

1. Create a Firebase project at [https://console.firebase.google.com](https://console.firebase.google.com)
2. Enable **Authentication** (Email/Password & Google)
3. Enable **Firestore Database**
4. Enable **Storage** (for file uploads)
5. Copy your Firebase config and update `firebase.js`:

```javascript
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
```

### 6️⃣ Start the Development Server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.



---

## 💡 Usage

* Sign up a new user or login with Google.
* Navigate protected pages only after authentication.
* Add books with name, ISBN, price, and optional file upload.
* Reset password via the forgot password link.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Make your changes and commit: `git commit -m 'Add new feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.


```
