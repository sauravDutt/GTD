import {auth} from "./firebase";

import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, GoogleAuthProvider} from "firebase/auth";

const doCreateUserWithEmailAndPassword = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

const doSignInWithEmailAndPassword = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

const doSignOut = () => {
  return signOut(auth);
};

const doSignInWithGoogle = () => {
  const provider = new GoogleAuthProvider();
  return auth.signInWithPopup(provider);
};

// const doPasswordReset = (email) => {
//   return sendPasswordResetEmail(auth, email);
// };

// const doUpdatePassword = (password) => {
//   return updatePassword(auth.currentUser, password);
// };

// const doSendEmailVerification = () => {
//   return sendEmailVerification(auth.currentUser);
// };  

export { doCreateUserWithEmailAndPassword, doSignInWithEmailAndPassword, doSignOut, doSignInWithGoogle};