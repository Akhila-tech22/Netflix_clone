
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyAqYbIBqBGS3EM8Apqtuz8kcAUa2bIBnAs",
  authDomain: "netflix-d7320.firebaseapp.com",
  projectId: "netflix-d7320",
  storageBucket: "netflix-d7320.firebasestorage.app",
  messagingSenderId: "551951205046",
  appId: "1:551951205046:web:c76cff3e04b7477e695c17",
  measurementId: "G-Y26D3G1SLT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)  //authentication
export const db = getFirestore(app); // firestore connect to db 

export const signup = async (name , email, password) => {

    if(!name || !email || !password) {
        toast.error("All fields are required")
        return;
    }
      const nameRegex = /^[A-Za-z\s]+$/;
  if (!nameRegex.test(name)) {
    toast.error("Name should not contain numbers or special characters");
    return;
  }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    toast.error("Invalid email address");
    return;
  }

    if (password.length < 6) {
    toast.error("Password must be at least 6 characters");
    return;
  }
    try{
        const res = await createUserWithEmailAndPassword(auth, email, password)
        const user = res.user;   // return from res 
        await addDoc(collection(db, "user"), {  //Firestore il extra user details save cheyyunnu
            uid : user.uid,  //unique id
            name ,
            authProvide : "local",
            email,
        })
    }catch(error) {
        console.log(error);
          toast.error(error.code.split('/')[1].split('-').join(" "));     
    }
}

export const login = async (email, password) => {

      if (!email || !password) {
    toast.error("All fields are required");
    return;
  }

   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    toast.error("Invalid email address");
    return;
  }

  
  if (password.length < 6) {
    toast.error("Password must be at least 6 characters");
    return;
  }

    try{
        await signInWithEmailAndPassword(auth, email, password)

    }catch(error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
        
    }
}

export const logout = () => {
    signOut(auth)
}

