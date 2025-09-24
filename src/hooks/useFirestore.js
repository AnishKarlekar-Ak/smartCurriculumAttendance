import { useState, useEffect } from 'react';
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from '../utils/firebase';

const useFirestore = (collectionName) => {
  const [docs, setDocs] = useState([]);
  const [docData, setDocData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCollection = async () => {
      try {
        setLoading(true);
        const q = await getDocs(collection(db, collectionName));
        const fetchedDocs = q.docs.map((d) => ({ id: d.id, ...d.data() }));
        setDocs(fetchedDocs);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        console.error("Error fetching collection:", err);
      }
    };

    if (collectionName) {
      fetchCollection();
    }
  }, [collectionName]);

  const getSingleDoc = async (docId) => {
    try {
      setLoading(true);
      const docRef = doc(db, collectionName, docId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setDocData({ id: docSnap.id, ...docSnap.data() });
      } else {
        setDocData(null);
      }
      setLoading(false);
      return docSnap.data();
    } catch (err) {
      setError(err.message);
      setLoading(false);
      console.error("Error fetching document:", err);
    }
  };

  const addDocument = async (data) => {
    try {
      const docRef = await addDoc(collection(db, collectionName), data);
      return docRef.id;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateDocument = async (docId, data) => {
    try {
      const docRef = doc(db, collectionName, docId);
      await updateDoc(docRef, data);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteDocument = async (docId) => {
    try {
      const docRef = doc(db, collectionName, docId);
      await deleteDoc(docRef);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    docs,
    docData,
    loading,
    error,
    getSingleDoc,
    addDocument,
    updateDocument,
    deleteDocument,
  };
};

export default useFirestore;