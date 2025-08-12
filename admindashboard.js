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

let currentEditId = null;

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
    }
});

// 🔹 Open modal for adding new item
document.getElementById("openAddModalBtn").addEventListener("click", () => {
    currentEditId = null; // New item mode
    addBtn.textContent = "Add Item";

    // Clear form fields
    document.getElementById("item-name").value = "";
    document.getElementById("itemDes").value = "";
    document.getElementById("item-price").value = "";
    document.getElementById("image-url").value = "";

    // Show modal
    let modal = new bootstrap.Modal(document.getElementById('itemModal'));
    modal.show();
});

// 🔹 Add / Update
let addBtn = document.getElementById("addBtn");
addBtn.addEventListener('click', async (e) => {
    e.preventDefault();

    let iName = document.getElementById("item-name").value;
    let ides = document.getElementById("itemDes").value;
    let iprice = document.getElementById("item-price").value;
    let iimg = document.getElementById("image-url").value;

    if (!iName || !ides || !iprice || !iimg) {
        alert("Please fill all fields");
        return;
    }

    if (currentEditId) {
        // Update existing item
        await updateDoc(doc(db, "items", currentEditId), { iName, ides, iprice, iimg });
        alert("Item updated successfully!");
    } else {
        // Add new item
        await addDoc(collection(db, "items"), { iName, ides, iprice, iimg });
        alert("Item added successfully!");
    }

    currentEditId = null;
    addBtn.textContent = "Add Item";

    // Close modal
    let modal = bootstrap.Modal.getInstance(document.getElementById('itemModal'));
    modal.hide();

    // Refresh list
    readdata();
});

// 🔹 Read
async function readdata() {
    let getDiv = document.getElementById("main");
    getDiv.innerHTML = "";

    const querySnapshot = await getDocs(collection(db, "items"));
    querySnapshot.forEach((docSnap) => {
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
readdata();

// 🔹 Delete
window.deleteItem = async (id) => {
    await deleteDoc(doc(db, "items", id));
    alert("Item deleted");
    readdata();
};

// 🔹 Edit
window.editItem = async (id) => {
    const snap = await getDoc(doc(db, "items", id));
    if (snap.exists()) {
        let data = snap.data();
        document.getElementById("item-name").value = data.iName;
        document.getElementById("itemDes").value = data.ides;
        document.getElementById("item-price").value = data.iprice;
        document.getElementById("image-url").value = data.iimg;

        currentEditId = id;
        addBtn.textContent = "Update Item";

        // Show modal
        let modal = new bootstrap.Modal(document.getElementById('itemModal'));
        modal.show();
    }
};
