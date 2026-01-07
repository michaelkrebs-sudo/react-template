/**
 * FILE: src/app/dashboard/my-data/page.tsx
 * PURPOSE: Customer data management page
 * FEATURES: Edit personal/business data, address, shipping address, VAT number
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { ChevronLeft } from 'lucide-react';

interface CustomerData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  vatNumber: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  shippingAddress: string;
  shippingCity: string;
  shippingPostalCode: string;
  shippingCountry: string;
  sameAsShipping: boolean;
  updatedAt?: Date;
}

export default function MyDataPage() {
  const router = useRouter();
  const { user: currentUser, loading } = useAuth();
  const [data, setData] = useState<CustomerData | null>(null);
  const [loadingData, setLoadingData] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Check authentication
  useEffect(() => {
    if (!loading && !currentUser) {
      router.push('/login');
    }
  }, [currentUser, loading, router]);

  // Fetch customer data
  useEffect(() => {
    if (!currentUser) return;

    const fetchData = async () => {
      try {
        setLoadingData(true);
        const docRef = doc(db, 'customer_data', currentUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setData(docSnap.data() as CustomerData);
        } else {
          // Initialize with empty data
          setData({
            firstName: '',
            lastName: '',
            email: currentUser.email || '',
            phone: '',
            companyName: '',
            vatNumber: '',
            address: '',
            city: '',
            postalCode: '',
            country: '',
            shippingAddress: '',
            shippingCity: '',
            shippingPostalCode: '',
            shippingCountry: '',
            sameAsShipping: true,
          });
        }
      } catch (error) {
        console.error('Error fetching customer data:', error);
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, [currentUser]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    field: keyof CustomerData
  ) => {
    if (!data) return;

    const value = e.target.type === 'checkbox' 
      ? (e.target as HTMLInputElement).checked 
      : e.target.value;

    setData((prev) => {
      if (!prev) return prev;
      return { ...prev, [field]: value };
    });

    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSameAsShippingChange = () => {
    setData((prev) => {
      if (!prev) return prev;
      
      const newValue = !prev.sameAsShipping;
      
      if (newValue) {
        return {
          ...prev,
          sameAsShipping: true,
          shippingAddress: prev.address,
          shippingCity: prev.city,
          shippingPostalCode: prev.postalCode,
          shippingCountry: prev.country,
        };
      } else {
        return {
          ...prev,
          sameAsShipping: false,
        };
      }
    });
  };

  const validateForm = (): boolean => {
    if (!data) return false;

    const newErrors: Record<string, string> = {};

    // Required fields
    if (!data.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!data.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!data.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!data.address.trim()) newErrors.address = 'Address is required';
    if (!data.city.trim()) newErrors.city = 'City is required';
    if (!data.postalCode.trim()) newErrors.postalCode = 'Postal code is required';
    if (!data.country.trim()) newErrors.country = 'Country is required';

    if (!data.sameAsShipping) {
      if (!data.shippingAddress.trim()) newErrors.shippingAddress = 'Shipping address is required';
      if (!data.shippingCity.trim()) newErrors.shippingCity = 'Shipping city is required';
      if (!data.shippingPostalCode.trim()) newErrors.shippingPostalCode = 'Shipping postal code is required';
      if (!data.shippingCountry.trim()) newErrors.shippingCountry = 'Shipping country is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!currentUser || !data || !validateForm()) return;

    try {
      setSaving(true);
      setSavedMessage('');

      const docRef = doc(db, 'customer_data', currentUser.uid);
      const dataToSave = {
        ...data,
        updatedAt: new Date(),
      };

      // Check if document exists
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        await updateDoc(docRef, dataToSave);
      } else {
        await setDoc(docRef, dataToSave);
      }

      setSavedMessage('✓ Your data has been saved successfully');
      setTimeout(() => setSavedMessage(''), 3000);
    } catch (error) {
      console.error('Error saving customer data:', error);
      setSavedMessage('✗ Error saving data. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!currentUser || !data) return null;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => router.back()}
              className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back to Dashboard
            </button>
            <h1 className="text-4xl font-bold text-gray-900">Manage My Data</h1>
            <p className="text-gray-600 mt-2">
              Update your personal and business information
            </p>
          </div>

          {/* Save Message */}
          {savedMessage && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                savedMessage.includes('✓')
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {savedMessage}
            </div>
          )}

          {/* Main Form */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Personal Information Section */}
            <div className="p-8 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Personal Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* First Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={data.firstName}
                    onChange={(e) => handleInputChange(e, 'firstName')}
                    className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                      errors.firstName
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                  />
                  {errors.firstName && (
                    <p className="text-red-600 text-sm mt-1">{errors.firstName}</p>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    value={data.lastName}
                    onChange={(e) => handleInputChange(e, 'lastName')}
                    className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                      errors.lastName
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                  />
                  {errors.lastName && (
                    <p className="text-red-600 text-sm mt-1">{errors.lastName}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={data.email}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={data.phone}
                    onChange={(e) => handleInputChange(e, 'phone')}
                    className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Business Information Section */}
            <div className="p-8 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Business Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Company Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={data.companyName}
                    onChange={(e) => handleInputChange(e, 'companyName')}
                    className="w-full px-4 py-2 text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  />
                </div>

                {/* VAT Number */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    VAT/USt Number
                  </label>
                  <input
                    type="text"
                    value={data.vatNumber}
                    onChange={(e) => handleInputChange(e, 'vatNumber')}
                    placeholder="e.g., DE123456789"
                    className="w-full px-4 py-2 text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  />
                </div>
              </div>
            </div>

            {/* Billing Address Section */}
            <div className="p-8 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Billing Address
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Address */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={data.address}
                    onChange={(e) => handleInputChange(e, 'address')}
                    placeholder="Street and house number"
                    className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                      errors.address ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.address && (
                    <p className="text-red-600 text-sm mt-1">{errors.address}</p>
                  )}
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    value={data.city}
                    onChange={(e) => handleInputChange(e, 'city')}
                    className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                      errors.city ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-red-600 text-sm mt-1">{errors.city}</p>
                  )}
                </div>

                {/* Postal Code */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    value={data.postalCode}
                    onChange={(e) => handleInputChange(e, 'postalCode')}
                    className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                      errors.postalCode ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.postalCode && (
                    <p className="text-red-600 text-sm mt-1">{errors.postalCode}</p>
                  )}
                </div>

                {/* Country */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Country *
                  </label>
                  <input
                    type="text"
                    value={data.country}
                    onChange={(e) => handleInputChange(e, 'country')}
                    placeholder="e.g., Germany, United States, Japan"
                    className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                      errors.country ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.country && (
                    <p className="text-red-600 text-sm mt-1">{errors.country}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Shipping Address Section */}
            <div className="p-8">
              <div className="mb-6 flex items-center justify-between">
                <label className="text-gray-700 font-medium">
                  Shipping address same as billing address
                </label>
                <button
                  onClick={handleSameAsShippingChange}
                  className={`toggle-switch ${
                    data.sameAsShipping ? 'enabled' : 'disabled'
                  }`}
                >
                  <div className="toggle-slider"></div>
                </button>
              </div>

              {!data.sameAsShipping && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Shipping Address
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Shipping Address */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        value={data.shippingAddress}
                        onChange={(e) => handleInputChange(e, 'shippingAddress')}
                        placeholder="Street and house number"
                        className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                          errors.shippingAddress
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                      />
                      {errors.shippingAddress && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.shippingAddress}
                        </p>
                      )}
                    </div>

                    {/* Shipping City */}
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        value={data.shippingCity}
                        onChange={(e) => handleInputChange(e, 'shippingCity')}
                        className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                          errors.shippingCity
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                      />
                      {errors.shippingCity && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.shippingCity}
                        </p>
                      )}
                    </div>

                    {/* Shipping Postal Code */}
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Postal Code *
                      </label>
                      <input
                        type="text"
                        value={data.shippingPostalCode}
                        onChange={(e) =>
                          handleInputChange(e, 'shippingPostalCode')
                        }
                        className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                          errors.shippingPostalCode
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                      />
                      {errors.shippingPostalCode && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.shippingPostalCode}
                        </p>
                      )}
                    </div>

                    {/* Shipping Country */}
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Country *
                      </label>
                      <input
                        type="text"
                        value={data.shippingCountry}
                        onChange={(e) =>
                          handleInputChange(e, 'shippingCountry')
                        }
                        placeholder="e.g., Germany, United States, Japan"
                        className={`w-full px-4 py-2 text-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                          errors.shippingCountry
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                      />
                      {errors.shippingCountry && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.shippingCountry}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Save Button */}
            <div className="p-8 border-t border-gray-200 bg-gray-50 rounded-b-lg">
              <button
                onClick={handleSave}
                disabled={saving}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
              >
                {saving ? 'Saving...' : 'Save My Data'}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
