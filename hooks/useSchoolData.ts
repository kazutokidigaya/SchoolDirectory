
import { useState, useCallback, useEffect } from 'react';
import { School, NewSchool } from '../types';

const SCHOOLS_STORAGE_KEY = 'schools';

// Initial dummy data to make the app look populated on first load
const initialSchools: School[] = [
    {
        id: 1,
        name: "Springfield Elementary",
        address: "123 Main Street",
        city: "Springfield",
        state: "Illinois",
        contact: "555-1234",
        image: "https://picsum.photos/seed/springfield/400/300",
        email_id: "info@springfieldelementary.edu"
    },
    {
        id: 2,
        name: "North Central High",
        address: "456 Oak Avenue",
        city: "Indianapolis",
        state: "Indiana",
        contact: "555-5678",
        image: "https://picsum.photos/seed/northcentral/400/300",
        email_id: "contact@northcentralhigh.org"
    },
    {
        id: 3,
        name: "Riverside Academy",
        address: "789 River Road",
        city: "New Orleans",
        state: "Louisiana",
        contact: "555-8765",
        image: "https://picsum.photos/seed/riverside/400/300",
        email_id: "admissions@riversideacademy.com"
    }
];

export const useSchoolData = () => {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      const storedSchools = localStorage.getItem(SCHOOLS_STORAGE_KEY);
      if (storedSchools) {
        setSchools(JSON.parse(storedSchools));
      } else {
        // If no data, populate with initial data
        localStorage.setItem(SCHOOLS_STORAGE_KEY, JSON.stringify(initialSchools));
        setSchools(initialSchools);
      }
    } catch (error) {
      console.error("Failed to load schools from localStorage", error);
      // Fallback to initial data if localStorage is corrupt
      setSchools(initialSchools);
    } finally {
      setLoading(false);
    }
  }, []);

  const addSchool = useCallback(async (newSchool: NewSchool): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(() => { // Simulate network delay
            setSchools(prevSchools => {
                const schoolWithId: School = {
                    ...newSchool,
                    id: Date.now(), // Simple unique ID generation
                };
                const updatedSchools = [...prevSchools, schoolWithId];
                localStorage.setItem(SCHOOLS_STORAGE_KEY, JSON.stringify(updatedSchools));
                return updatedSchools;
            });
            resolve();
        }, 500);
    });
  }, []);
  
  return { schools, addSchool, loading };
};
