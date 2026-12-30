// Shared login logic used by every admin page
import { auth, db } from "./firebase-config.js";
import {
  signInWithEmailAndPassword, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Returns true only if this user has an admins/{uid} document with role "owner"
export async function isOwner(user) {
  if (!user) return false;
  const snap = await getDoc(doc(db, "admins", user.uid));
  return snap.exists() && snap.data().role === "owner";
}

export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  if (!(await isOwner(cred.user))) {
    await signOut(auth);
    throw new Error("This account is not allowed to open the admin dashboard.");
  }
  return cred.user;
}

export function logout() {
  return signOut(auth).then(() => window.location.replace("./index.html"));
}

// Call this on every protected admin page. Non-owners are sent to the login page.
export function protectAdminPage(onOwner) {
  onAuthStateChanged(auth, async (user) => {
    try {
      if (user && (await isOwner(user))) {
        onOwner(user);
      } else {
        if (user) await signOut(auth);
        window.location.replace("./index.html");
      }
    } catch (err) {
      await signOut(auth);
      window.location.replace("./index.html");
    }
  });
}
