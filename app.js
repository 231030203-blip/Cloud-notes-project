import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDpU59HAsa6-yGAFJ_ZD0geJhZE68ZrK4c",
  authDomain: "notes--cloud.firebaseapp.com",
  projectId: "notes--cloud",
  storageBucket: "notes--cloud.firebasestorage.app",
  messagingSenderId: "608942304838",
  appId: "1:608942304838:web:fa605a201cd1920acde447",
  measurementId: "G-P6RKFB8Z7H"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function addNote() {
  const noteText = document.getElementById("noteInput").value;
  if (!noteText.trim()) return;
  await addDoc(collection(db, "notes"), {
    text: noteText,
    time: Date.now()
  });
  document.getElementById("noteInput").value = "";
  loadNotes();
}

async function loadNotes() {
  const notesDiv = document.getElementById("notes");
  notesDiv.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "notes"));
  querySnapshot.forEach((docSnap) => {
    const note = docSnap.data();
    notesDiv.innerHTML += `
      <div class="note">
        ${note.text}
        <br><br>
        <button onclick="deleteNote('${docSnap.id}')">Delete</button>
      </div>
    `;
  });
}

async function deleteNote(id) {
  await deleteDoc(doc(db, "notes", id));
  loadNotes();
}

loadNotes();
window.addNote = addNote;
window.deleteNote = deleteNote;

