import { createContext, useContext } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  getDocs, 
  query,
  orderBy,
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

const FirebaseContext = createContext(null);

const firebaseConfig = {
  apiKey: "AIzaSyBves6fqYopj8ZDy6ZzOAfcUbb6u_XhJI4",
  authDomain: "from-data-4f16d.firebaseapp.com",
  projectId: "from-data-4f16d",
  storageBucket: "from-data-4f16d.firebasestorage.app",
  messagingSenderId: "836753137813",
  appId: "1:836753137813:web:9ee53939c1f5e177067b9c",
  measurementId: "G-TWE61NPXRG",
  databaseURL: "https://from-data-4f16d-default-rtdb.firebaseio.com/",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const provider = new GoogleAuthProvider();

export const FirebaseProvider = (props) => {
  // Sign Up
  const signUpUser = (email, password, userData) => {
    return createUserWithEmailAndPassword(auth, email, password).then(
      async (userCredential) => {
        const user = userCredential.user;
        await setDoc(doc(db, "users", user.uid), {
          ...userData,
          uid: user.uid,
          email: user.email,
          createdAt: new Date().toISOString(),
        });
        return user;
      }
    );
  };

  // Login
  const signInUser = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signInWithGoogle = () => {
    return signInWithPopup(auth, provider).then(async (result) => {
      const user = result.user;
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          name: user.displayName,
          email: user.email,
          profilePic: user.photoURL,
          uid: user.uid,
          createdAt: new Date().toISOString(),
        });
      }

      return user;
    });
  };

  const addBook = async ({ bookName, isbn, price, file }) => {
    try {
      let fileUrl = null;

      if (file) {
        const storageRef = ref(storage, `books/${Date.now()}_${file.name}`);
        await uploadBytes(storageRef, file);
        fileUrl = await getDownloadURL(storageRef);
      }

      const docRef = await addDoc(collection(db, "books"), {
        bookName,
        isbn,
        price,
        fileUrl,
        createdAt: new Date().toISOString(),
      });

      return docRef.id;
    } catch (error) {
      console.error("Error adding book:", error);
      throw error;
    }
  };
  const getBooks = async () => {
    try {
      const q = query(collection(db, "books"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q); 
      const books = [];
      querySnapshot.forEach((doc) => {
        books.push({ id: doc.id, ...doc.data() });
      });
      return books;
    } catch (error) {
      console.error("Error fetching books:", error);
      return [];
    }
  };

  return (
    <FirebaseContext.Provider
      value={{
        signUpUser,
        signInUser,
        signInWithGoogle,
        addBook,
        getBooks, 
        db,
        auth,
        storage,
      }}
    >
      {props.children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => useContext(FirebaseContext);
