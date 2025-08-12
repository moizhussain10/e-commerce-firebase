import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { 
    getFirestore, collection, addDoc, getDocs, updateDoc, doc, getDoc, deleteDoc 
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAI0wnsPT8Nhp2Ue3lrsC5lSJIxV_r-lpI",
    authDomain: "ecommerce-web-4413d.firebaseapp.com",
    projectId: "ecommerce-web-4413d",
    storageBucket: "ecommerce-web-4413d.firebasestorage.app",
    messagingSenderId: "158113754568",
    appId: "1:158113754568:web:88e06a1d800acda59c64fd",
    measurementId: "G-Z66ERRGSDT"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// 🔹 Logout
document.getElementById('logout-btn').addEventListener('click', () => {
    signOut(auth).then(() => {
        console.log("User signed out");
    }).catch((error) => {
        console.error("Error signing out: ", error);
    });
});

onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = "login.html";
    } else {
        console.log("✅ User logged in:", user.email);
    }
});

async function readdata() {
    let getDiv = document.getElementById("main");
    const querySnapshot = await getDocs(collection(db, "items"));
    console.log("📦 Items count:", querySnapshot.size);

    querySnapshot.forEach((docSnap) => {
        console.log("📄 Item data:", docSnap.data());
        let render = docSnap.data();
        getDiv.innerHTML += `
            <div class="product-card">
                <img src="${render.iimg}" alt="${render.iName}">
                <div class="product-info">
                    <h5>${render.iName}</h5>
                    <p class="desc">${render.ides}</p>
                    <p class="price">₹${render.iprice}</p>
                    <div class="btn-group">
                        <button class="btn btn-success" onclick="editItem('${docSnap.id}')">Edit</button>
                        <button class="btn btn-danger" onclick="deleteItem('${docSnap.id}')">Delete</button>
                    </div>
                </div>
            </div>`;
    });
}

readdata()