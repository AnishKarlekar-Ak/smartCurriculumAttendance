import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Toast from '../components/common/Toast';
import { auth } from '../utils/firebase';
import useFirestore from '../hooks/useFirestore';
import { UserPlus } from 'lucide-react';

const TeacherRegistration = () => {
  const [teacherName, setTeacherName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [collegeId, setCollegeId] = useState(''); // This should be pre-populated by the college admin context
  const [toast, setToast] = useState(null);

  // Use the Firestore hook for writing data to two different collections
  const { setDocument: setTeacherDoc } = useFirestore('teachers');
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

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Use the custom hook to save the teacher document
      await setTeacherDoc(user.uid, {
        name: teacherName,
        email: email,
        collegeId: collegeId,
        courses: [],
        is_admin: false,
      });

      // Use the custom hook to save the user document
      await setUserDoc(user.uid, {
        email: email,
        collegeId: collegeId,
        role: 'teacher',
        createdAt: new Date(),
      });

      setToast({ message: `Teacher account for ${teacherName} created!`, type: 'success' });
      // Reset form fields
      setTeacherName('');
      setEmail('');
      setPassword('');

    } catch (error) {
      handleAuthError(error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#D7EFF8] p-4 font-sans">
      <Card className="w-full max-w-lg">
        <div className="flex flex-col items-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#363C49] text-[#D7EFF8]">
            <UserPlus className="h-8 w-8" />
          </div>
          <h1 className="mb-2 text-3xl font-bold text-[#363C49]">
            Register a New Teacher
          </h1>
          <p className="mb-6 text-center text-gray-600">
            Complete the form to create a new teacher account.
          </p>
        </div>

        <form onSubmit={handleRegister}>
          <div className="mb-4">
            <label htmlFor="teacherName" className="mb-2 block text-sm font-medium text-[#363C49]">
              Teacher Name
            </label>
            <input
              type="text"
              id="teacherName"
              className="w-full rounded-md border border-gray-300 p-3 shadow-sm transition-colors focus:border-[#363C49] focus:ring-[#363C49]"
              placeholder="e.g., Jane Doe"
              required
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#363C49]">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="w-full rounded-md border border-gray-300 p-3 shadow-sm transition-colors focus:border-[#363C49] focus:ring-[#363C49]"
              placeholder="e.g., jane.doe@college.edu"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#363C49]">
              Temporary Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full rounded-md border border-gray-300 p-3 shadow-sm transition-colors focus:border-[#363C49] focus:ring-[#363C49]"
              placeholder="Enter a temporary password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full bg-[#363C49] text-[#D7EFF8] hover:bg-[#525969] focus:ring-[#363C49]">
            Create Teacher Account
          </Button>
        </form>
      </Card>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default TeacherRegistration;