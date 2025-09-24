import React from 'react';
import { Mail } from 'lucide-react';
import Card from '../components/common/Card/Card';

const ContactPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-8">
      <Card className="max-w-3xl">
        <h1 className="mb-4 text-4xl font-extrabold text-blue-600">Contact Us</h1>
        <p className="mb-8 text-lg text-gray-700">
          If you have any questions or feedback, feel free to reach out to us.
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Mail className="h-8 w-8 text-gray-600" />
          <p className="text-xl font-bold text-gray-800">contact@example.com</p>
        </div>
      </Card>
    </div>
  );
};

export default ContactPage;