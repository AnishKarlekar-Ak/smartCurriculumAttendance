import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import Card from '../components/common/Card/Card';
import Button from '../components/common/Button/Button';
import Toast from '../components/common/Toast/Toast';
import { auth } from '../utils/firebase';
import useFirestore from '../hooks/useFirestore';
import { Lock } from 'lucide-react';

const CollegeRegistration = () => {
  const [collegeName, setCollegeName] = useState('');
  const [domain, setDomain] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [toast, setToast] = useState(null);

  // Use the Firestore hook for writing data
  const { setDocument: setCollegeDoc } = useFirestore('colleges');
  const { setDocument: setUserDoc } = useFirestore('users');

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

    if (!email.endsWith(`@${domain}`)) {
      setToast({ message: 'Email domain must match college domain.', type: 'error' });
      return;
    }

    const collegeId = collegeName.toLowerCase().replace(/ /g, '-');

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setCollegeDoc(collegeId, {
        name: collegeName,
        domain: domain,
        adminUids: [user.uid],
      });

      await setUserDoc(user.uid, {
        email: email,
        collegeId: collegeId,
        role: 'college',
        createdAt: new Date(),
      });

      setToast({ message: 'College and admin account created successfully!', type: 'success' });
    } catch (error) {
      handleAuthError(error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#D7EFF8] p-4 font-sans">
      <Card className="w-full max-w-lg">
        <div className="flex flex-col items-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#363C49] text-[#D7EFF8]">
            <Lock className="h-8 w-8" />
          </div>
          <h1 className="mb-2 text-3xl font-bold text-[#363C49]">
            Register Your College
          </h1>
          <p className="mb-6 text-center text-gray-600">
            Create an administrator account for your institution.
          </p>
        </div>

        <form onSubmit={handleRegister}>
          <div className="mb-4">
            <label htmlFor="collegeName" className="mb-2 block text-sm font-medium text-[#363C49]">
              College Name
            </label>
            <input
              type="text"
              id="collegeName"
              className="w-full rounded-md border border-gray-300 p-3 shadow-sm transition-colors focus:border-[#363C49] focus:ring-[#363C49]"
              placeholder="e.g., Amity University"
              required
              value={collegeName}
              onChange={(e) => setCollegeName(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="domain" className="mb-2 block text-sm font-medium text-[#363C49]">
              College Email Domain
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">@</span>
              <input
                type="text"
                id="domain"
                className="w-full rounded-md border border-gray-300 p-3 pl-8 shadow-sm transition-colors focus:border-[#363C49] focus:ring-[#363C49]"
                placeholder="e.g., amity.edu"
                required
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#363C49]">
              Administrator Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full rounded-md border border-gray-300 p-3 shadow-sm transition-colors focus:border-[#363C49] focus:ring-[#363C49]"
              placeholder="e.g., admin@amity.edu"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              placeholder="Enter password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full bg-[#363C49] text-white hover:bg-[#525969] focus:ring-[#363C49]">
            Register College
          </Button>
        </form>
      </Card>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default CollegeRegistration;