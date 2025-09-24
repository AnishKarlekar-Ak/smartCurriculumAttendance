import React from 'react';
import Card from '../components/common/Card/Card';

const AboutPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-8">
      <Card className="max-w-3xl">
        <h1 className="mb-4 text-4xl font-extrabold text-blue-600">About Us</h1>
        <p className="mb-4 text-lg text-gray-700">
          This platform was built to provide a completely free, easy-to-use system
          for managing student attendance and sharing lecture materials. Our goal is to
          empower underdeveloped schools with modern, cost-effective technology.
        </p>
        <p className="text-lg text-gray-700">
          The entire system is powered by a serverless architecture using Firebase
          and Vercel, ensuring zero cost for infrastructure and hosting.
        </p>
      </Card>
    </div>
  );
};

export default AboutPage;