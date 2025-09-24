import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { collection, query, where, getDocs } from 'firebase/firestore';
import Card from '../components/common/Card/Card';
import Button from '../components/common/Button/Button';
import Toast from '../components/common/Toast/Toast';
import { auth, db } from '../utils/firebase';
import useFirestore from '../hooks/useFirestore';
import { GraduationCap } from 'lucide-react';

const StudentRegistration = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [toast, setToast] = useState(null);

  const { setDocument } = useFirestore('users');

  const handleAuthError = (error) => {
    let errorMessage = 'An unexpected error occurred. Please try again.';
    switch (error.code) {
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

  const handleRegister = async (e) => {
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

      await setDocument(user.uid, {
        email: email,
        username: username,
        role: 'student',
        createdAt: new Date(),
      });

      setToast({ message: 'Student account created successfully! You are now logged in.', type: 'success' });
    } catch (error) {
      handleAuthError(error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#D7EFF8] p-4 font-sans">
      <Card className="w-full max-w-md">
        <div className="flex flex-col items-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#363C49] text-[#D7EFF8]">
            <GraduationCap className="h-8 w-8" />
          </div>
          <h1 className="mb-2 text-3xl font-bold text-[#363C49]">
            Student Sign Up
          </h1>
          <p className="mb-6 text-center text-gray-600">
            Create an account to track your attendance.
          </p>
        </div>

        <form onSubmit={handleRegister}>
          <div className="mb-4">
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#363C49]">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="w-full rounded-md border border-gray-300 p-3 shadow-sm transition-colors focus:border-[#363C49] focus:ring-[#363C49]"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="username" className="mb-2 block text-sm font-medium text-[#363C49]">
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

          <div className="mb-6">
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#363C49]">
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

          <Button type="submit" className="w-full bg-[#363C49] text-white hover:bg-[#525969] focus:ring-[#363C49]">
            Sign Up
          </Button>
        </form>
      </Card>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default StudentRegistration;