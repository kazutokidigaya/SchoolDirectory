
import React, { useState } from 'react';
import { NewSchool } from '../types';
import { useSchoolData } from '../hooks/useSchoolData';
import Input from '../components/ui/Input';
import Label from '../components/ui/Label';
import Button from '../components/ui/Button';

interface AddSchoolProps {
    onSchoolAdded: () => void;
}

const AddSchool: React.FC<AddSchoolProps> = ({ onSchoolAdded }) => {
  const { addSchool } = useSchoolData();
  const [formData, setFormData] = useState<Omit<NewSchool, 'image'>>({
    name: '', address: '', city: '', state: '', contact: '', email_id: ''
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "School name is required.";
    if (!formData.address.trim()) newErrors.address = "Address is required.";
    if (!formData.city.trim()) newErrors.city = "City is required.";
    if (!formData.state.trim()) newErrors.state = "State is required.";
    if (!formData.contact.trim()) newErrors.contact = "Contact number is required.";
    else if (!/^\+?[0-9\s-()]{7,20}$/.test(formData.contact)) newErrors.contact = "Invalid contact number format.";
    if (!formData.email_id.trim()) newErrors.email_id = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(formData.email_id)) newErrors.email_id = "Invalid email address.";
    if (!imageFile) newErrors.image = "School image is required.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsLoading(true);
    setSuccessMessage(null);
    
    try {
        const imageBase64 = await fileToBase64(imageFile!);
        const newSchool: NewSchool = {
            ...formData,
            image: imageBase64
        };
        await addSchool(newSchool);
        
        // Reset form
        setFormData({ name: '', address: '', city: '', state: '', contact: '', email_id: '' });
        setImageFile(null);
        setImagePreview(null);
        setErrors({});
        setSuccessMessage("School added successfully! Redirecting...");

        setTimeout(() => {
            onSchoolAdded();
        }, 2000);

    } catch (error) {
        console.error("Failed to add school", error);
        setErrors({ form: "An unexpected error occurred. Please try again." });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl shadow-2xl opacity-0 animate-fade-in-up">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">Add a New School</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">Fill in the details below to add a new school to the directory.</p>
        
        {successMessage && (
            <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded-md dark:bg-green-900/50 dark:text-green-300 dark:border-green-600" role="alert">
                <p className="font-bold">Success</p>
                <p>{successMessage}</p>
            </div>
        )}
        {errors.form && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md dark:bg-red-900/50 dark:text-red-300 dark:border-red-600" role="alert">
                <p>{errors.form}</p>
            </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <Label htmlFor="name">School Name</Label>
                    <Input type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} required />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                    <Label htmlFor="email_id">Email ID</Label>
                    <Input type="email" name="email_id" id="email_id" value={formData.email_id} onChange={handleInputChange} required />
                    {errors.email_id && <p className="text-red-500 text-xs mt-1">{errors.email_id}</p>}
                </div>
                <div className="md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input type="text" name="address" id="address" value={formData.address} onChange={handleInputChange} required />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
                <div>
                    <Label htmlFor="city">City</Label>
                    <Input type="text" name="city" id="city" value={formData.city} onChange={handleInputChange} required />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                </div>
                 <div>
                    <Label htmlFor="state">State</Label>
                    <Input type="text" name="state" id="state" value={formData.state} onChange={handleInputChange} required />
                    {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                </div>
                 <div>
                    <Label htmlFor="contact">Contact Number</Label>
                    <Input type="tel" name="contact" id="contact" value={formData.contact} onChange={handleInputChange} required />
                    {errors.contact && <p className="text-red-500 text-xs mt-1">{errors.contact}</p>}
                </div>
                <div className="md:col-span-2">
                    <Label htmlFor="image">School Image</Label>
                    <div className="mt-1 flex items-center gap-4">
                        {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="h-20 w-20 rounded-md object-cover"/>
                        ) : (
                            <div className="h-20 w-20 bg-gray-100 dark:bg-slate-700 rounded-md flex items-center justify-center text-gray-400">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            </div>
                        )}
                        <input type="file" name="image" id="image" accept="image/*" onChange={handleImageChange} className="block w-full text-sm text-gray-500 dark:text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-slate-600 dark:file:text-slate-200 dark:hover:file:bg-slate-500" />
                    </div>
                     {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
                </div>
            </div>
            <div className="mt-8">
                <Button type="submit" isLoading={isLoading}>Add School</Button>
            </div>
        </form>
    </div>
  );
};

export default AddSchool;
