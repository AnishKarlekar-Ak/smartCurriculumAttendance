import React, { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { collection, query, where, getDocs, doc } from 'firebase/firestore';
import Card from '../components/common/Card/Card';
import Button from '../components/common/Button/Button';
import Toast from '../components/common/Toast/Toast';
import { auth, db } from '../utils/firebase';
import useFirestore from '../hooks/useFirestore';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [toast, setToast] = useState(null);

  // Use the Firestore hook for writing data
  const { setDocument } = useFirestore('users');

  const handleAuthError = (error) => {
    let errorMessage = 'An unexpected error occurred. Please try again.';
    switch (error.code) {
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        errorMessage = 'Invalid email/username or password.';
        break;
      case 'auth/email-already-in-use':
        errorMessage = 'This email is already registered.';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Invalid email address.';
        break;
      case 'auth/weak-password':
        errorMessage = 'Password must be at least 6 characters.';
        break;
      default:
        console.error(error);
        break;
    }
    setToast({ message: errorMessage, type: 'error' });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setToast(null);
    let finalEmail = email;

    if (!email.includes('@')) {
      try {
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('username', '==', email));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
          setToast({ message: 'User not found.', type: 'error' });
          return;
        }

        const userDoc = querySnapshot.docs[0];
        finalEmail = userDoc.data().email;
      } catch (error) {
        handleAuthError(error);
        return;
      }
    }

    try {
      await signInWithEmailAndPassword(auth, finalEmail, password);
      setToast({ message: 'Login successful!', type: 'success' });
    } catch (error) {
      handleAuthError(error);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setToast(null);

    // Basic validation to prevent duplicate usernames
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('username', '==', username));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        setToast({ message: 'Username is already taken.', type: 'error' });
        return;
      }
    } catch (error) {
      console.error("Error checking username:", error);
      setToast({ message: "An error occurred. Please try again.", type: "error" });
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Use the custom hook to save user data
      await setDocument(user.uid, {
        email: email,
        username: username,
        role: 'student',
        createdAt: new Date(),
      });

      setToast({ message: 'Account created successfully! You are now logged in.', type: 'success' });
    } catch (error) {
      handleAuthError(error);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setEmail('');
    setUsername('');
    setPassword('');
    setToast(null);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#D7EFF8] p-4 font-sans">
      <Card className="w-full max-w-md">
        <div className="flex flex-col items-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#363C49] text-white">
            A
          </div>
          <h1 className="mb-2 text-3xl font-bold text-[#363C49]">
            {isLogin ? 'Welcome Back' : 'Create an Account'}
          </h1>
          <p className="mb-6 text-center text-gray-600">
            {isLogin ? 'Sign in to access your dashboard.' : 'Join your college’s free management system.'}
          </p>
        </div>

        <form onSubmit={isLogin ? handleLogin : handleSignUp}>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#363C49]"
            >
              {isLogin ? 'Email or Username' : 'Email Address'}
            </label>
            <input
              type="text"
              id="email"
              className="w-full rounded-md border border-gray-300 p-3 shadow-sm transition-colors focus:border-[#363C49] focus:ring-[#363C49]"
              placeholder={isLogin ? 'Enter your email or username' : 'Enter your email'}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {!isLogin && (
            <div className="mb-4">
              <label
                htmlFor="username"
                className="mb-2 block text-sm font-medium text-[#363C49]"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                className="w-full rounded-md border border-gray-300 p-3 shadow-sm transition-colors focus:border-[#363C49] focus:ring-[#363C49]"
                placeholder="Choose a unique username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          )}

          <div className="mb-6">
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#363C49]"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full rounded-md border border-gray-300 p-3 shadow-sm transition-colors focus:border-[#363C49] focus:ring-[#363C49]"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#363C49] text-white hover:bg-[#525969] focus:ring-[#363C49]"
          >
            {isLogin ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          {isLogin ? (
            <>
              Don't have an account?{' '}
              <a
                href="#"
                onClick={toggleAuthMode}
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                Sign Up
              </a>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <a
                href="#"
                onClick={toggleAuthMode}
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                Sign In
              </a>
            </>
          )}
        </p>
      </Card>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default LoginPage;