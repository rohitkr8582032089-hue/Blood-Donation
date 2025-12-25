import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC7_69Q5LARXBjzUgtKDm8VZ1h0XxX9EZw",
  authDomain: "blood-donation-aef1e.firebaseapp.com",
  projectId: "blood-donation-aef1e",
  storageBucket: "blood-donation-aef1e.firebasestorage.app",
  messagingSenderId: "79923892794",
  appId: "1:79923892794:web:36487077c3e5b193ac5b03",
  measurementId: "G-LS0LJ581BK"};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.getElementById("recipientForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "recipients"), {
        name: name.value,
        phone: phone.value,
        city: city.value,
        locality: locality.value,
        bloodGroup: blood.value,
        time: new Date()
    });

    alert("Recipient data saved to Google Cloud");
});