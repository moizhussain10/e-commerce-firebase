import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAI0wnsPT8Nhp2Ue3lrsC5lSJIxV_r-lpI",
  authDomain: "ecommerce-web-4413d.firebaseapp.com",
  projectId: "ecommerce-web-4413d",
  storageBucket: "ecommerce-web-4413d.appspot.com" ,
  messagingSenderId: "158113754568",
  appId: "1:158113754568:web:88e06a1d800acda59c64fd",
  measurementId: "G-Z66ERRGSDT"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let getbtn = document.querySelector('#sbtn')

if (getbtn) {
    getbtn.addEventListener('click', (e) => {
        e.preventDefault()
        let email = document.querySelector('#semail').value.trim()
        let password = document.querySelector('#spassword').value.trim()

        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                window.location.href = "login.html"
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode, errorMessage)
            });

    })
}

let getlbtn = document.querySelector('#lbtn')

if (getlbtn) {
    getlbtn.addEventListener('click', (e) => {
        e.preventDefault()

        let email = document.querySelector('#lemail').value.trim()
        let password = document.querySelector('#lpassword').value.trim()

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                if(email == 'admin@gmail.com' && password == "123456"){
                    window.location.href = "admindashboard.html"
                }
                else{
                    window.location.href = "customerdashboard.html"
                }
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode,errorMessage)
            });
    })
}