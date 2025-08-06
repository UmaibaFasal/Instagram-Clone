import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
const firebaseConfig = {
        apiKey: "AIzaSyD_LjXjy-pRyAv2PUwLDtPXBKMFCVTQA40",
        authDomain: "instagram-clone-69b15.firebaseapp.com",
        projectId: "instagram-clone-69b15",
        storageBucket: "instagram-clone-69b15.appspot.com",
        messagingSenderId: "536578275456",
        appId: "1:536578275456:web:421aa52ebfa2eff78c4e65",
        measurementId: "G-MXN3J7FR57"
    };

 export const Firebase= firebase.initializeApp(firebaseConfig)

export const db = firebaseApp.firestore();
export const auth = fb.auth();
export const storage = fb.storage();