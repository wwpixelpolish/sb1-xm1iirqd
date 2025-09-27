import React, { useState, useEffect } from 'react';
import { Upload, MapPin, Clock, Mic, CheckCircle, User, Building, Monitor, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { AuthModal } from '../components/AuthModal';

export const OrderForm: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    propertyAddress: '',
    propertyPhotosUrl: '',
    aspectRatios: '16:9', // Changed to single string
    videoLength: '60',
    voiceoverType: 'none',
    notes: '',
    agreeToTerms: false,
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [logoFiles, setLogoFiles] = useState<File[]>([]);
  const [headshotFiles, setHeadshotFiles] = useState<File[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isLogoDragOver, setIsLogoDragOver] = useState(false);
  const [isHeadshotDragOver, setIsHeadshotDragOver] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<string>('');
  const [projectCreated, setProjectCreated] = useState(false);
  const [createdProjectId, setCreatedProjectId] = useState<string | null>(null);

  // Pre-populate user information when user is available
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
      }));
    }
  }, [user]);

  // If user is not authenticated, show login prompt
  if (!isAuthenticated) {
    return (
      <>
        <div className="min-h-screen bg-gray-950 pt-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <div className="bg-gray-900 rounded-xl shadow-lg p-12 border border-gray-800">
                <h1 className="text-3xl font-bold text-white mb-4">
                  Create Your Account
                </h1>
                <p className="text-gray-300 mb-8 text-lg">
                  Please create an account or log in to place your video order.
                </p>
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Sign Up / Log In
                </button>
              </div>
            </div>
          </div>
        </div>
        <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      </>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checkbox = e.target as HTMLInputElement;
      setFormData(prev => ({
        ...prev,
        [name]: checkbox.checked
      }));
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileUpload = (files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files).filter(file => 
        file.type.startsWith('image/')
      );
      setUploadedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleLogoUpload = (files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files).filter(file => 
        file.type.startsWith('image/')
      );
      setLogoFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleHeadshotUpload = (files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files).filter(file => 
        file.type.startsWith('image/')
      );
      setHeadshotFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const handleLogoDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsLogoDragOver(false);
    handleLogoUpload(e.dataTransfer.files);
  };

  const handleHeadshotDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsHeadshotDragOver(false);
    handleHeadshotUpload(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleLogoDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsLogoDragOver(true);
  };

  const handleLogoDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsLogoDragOver(false);
  };

  const handleHeadshotDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsHeadshotDragOver(true);
  };

  const handleHeadshotDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsHeadshotDragOver(false);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const removeLogoFile = (index: number) => {
    setLogoFiles(prev => prev.filter((_, i) => i !== index));
  };

  const removeHeadshotFile = (index: number) => {
    setHeadshotFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Calculate price based on video length
  const getPrice = (videoLength: string) => {
    const priceMap: Record<string, number> = {
      '5': 9,   // Test - $9
      '30': 49, // Essential - $49
      '60': 79,
      '90': 139, // Professional - $139
    };
    return priceMap[videoLength] || 0;
  };

  // Get Stripe payment link based on video length
  const getStripePaymentLink = (videoLength: string) => {
    const linkMap: Record<string, string> = {
      '5': 'https://buy.stripe.com/fZu14nc7b8s4aN3bEubfO0g',   // Sample - $9
      '30': 'https://buy.stripe.com/5kQ5kD8UZ9w85sJ37YbfO0b',  // Essential - $49
      '60': 'https://buy.stripe.com/5kQ4gz4EJ9w81ctdMCbfO0a',  // Polished - $79
      '90': 'https://buy.stripe.com/bJe8wP0oteQsbR7cIybfO0f',  // Professional - $139
    };
    return linkMap[videoLength] || '';
  };

  // Get package name based on video length
  const getPackageName = (videoLength: string) => {
    const packageMap: Record<string, string> = {
      '5': 'Sample Package',
      '30': 'Essential Package',
      '60': 'Polished Package',
      '90': 'Professional Package',
    };
    return packageMap[videoLength] || 'Unknown Package';
  };

  // Helper function to record asset in project_assets table
  const recordAsset = async (projectId: string, kind: string, storagePath: string, fileSize: number) => {
    const { error } = await supabase
      .from('project_assets')
      .insert([{
        project_id: parseInt(projectId),
        kind: kind,
        storage_bucket: 'uploads',
        storage_path: storagePath,
        bytes: fileSize,
        status: 'ready'
      }]);

    if (error) {
      throw new Error(`Failed to record asset: ${error.message}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate phone number format
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
    if (!phoneRegex.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      setSubmitError('Please enter a valid phone number');
      return;
    }

    // Validate property address length
    if (formData.propertyAddress.trim().length < 5) {
      setSubmitError('Property address must be at least 5 characters long');
      return;
    }

    if (!user) {
      setSubmitError('You must be logged in to create a project');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setUploadProgress('');

    try {
      setUploadProgress('Creating project...');

      // First, create the project record to get the project ID
      const projectData = {
        property_address: formData.propertyAddress,
        property_photos_url: formData.propertyPhotosUrl || null,
        aspect_ratios: [formData.aspectRatios], // Convert back to array for database
        video_length: parseInt(formData.videoLength),
        voiceover_type: formData.voiceoverType,
        property_video_notes: formData.notes || null,
        status: 'pending',
        property_photos_videos: null,
        logos: null,
        headshot: null,
        generated_videos: null
      };

      const { data, error } = await supabase
        .from('projects')
        .insert([projectData])
        .select('id')
        .single();

      if (error) {
        throw error;
      }

      const projectId = data.id.toString();
      setCreatedProjectId(projectId);
      console.log('Project created successfully with ID:', projectId);

      // Now upload files and record them in project_assets
      // Upload property photos/videos
      if (uploadedFiles.length > 0) {
        setUploadProgress('Uploading property photos...');
        for (const file of uploadedFiles) {
          const storagePath = `${user.id}/${projectId}/${Date.now()}-${Math.random().toString(36).substring(2)}.${file.name.split('.').pop()}`;
          
          // Upload to storage
          const { error: uploadError } = await supabase.storage
            .from('uploads')
            .upload(storagePath, file);

          if (uploadError) {
            throw new Error(`Failed to upload ${file.name}: ${uploadError.message}`);
          }

          // Record in project_assets
          await recordAsset(projectId, 'photo', storagePath, file.size);
        }
      }

      // Upload logos
      if (logoFiles.length > 0) {
        setUploadProgress('Uploading logos...');
        for (const file of logoFiles) {
          const storagePath = `${user.id}/${projectId}/${Date.now()}-${Math.random().toString(36).substring(2)}.${file.name.split('.').pop()}`;
          
          // Upload to storage
          const { error: uploadError } = await supabase.storage
            .from('uploads')
            .upload(storagePath, file);

          if (uploadError) {
            throw new Error(`Failed to upload ${file.name}: ${uploadError.message}`);
          }

          // Record in project_assets
          await recordAsset(projectId, 'photo', storagePath, file.size);
        }
      }

      // Upload headshot
      if (headshotFiles.length > 0) {
        setUploadProgress('Uploading headshot...');
        const file = headshotFiles[0];
        const storagePath = `${user.id}/${projectId}/${Date.now()}-${Math.random().toString(36).substring(2)}.${file.name.split('.').pop()}`;
        
        // Upload to storage
        const { error: uploadError } = await supabase.storage
          .from('uploads')
          .upload(storagePath, file);

        if (uploadError) {
          throw new Error(`Failed to upload ${file.name}: ${uploadError.message}`);
        }

        // Record in project_assets
        await recordAsset(projectId, 'photo', storagePath, file.size);
      }

      setUploadProgress('Project created successfully!');
      setProjectCreated(true);

      // Send order notification email
      try {
        setUploadProgress('Sending order notification...');
        
        const emailData = {
          projectId: projectId,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          propertyAddress: formData.propertyAddress,
          propertyPhotosUrl: formData.propertyPhotosUrl,
          aspectRatios: formData.aspectRatios,
          videoLength: formData.videoLength,
          voiceoverType: formData.voiceoverType,
          notes: formData.notes,
          uploadedFilesCount: uploadedFiles.length,
          logoFilesCount: logoFiles.length,
          headshotFilesCount: headshotFiles.length,
        };

        const emailResponse = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-order-email`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(emailData),
        });

        if (!emailResponse.ok) {
          const emailError = await emailResponse.json();
          console.error('Failed to send order notification email:', emailError);
          // Don't throw error here - we don't want to fail the entire process if email fails
        } else {
          console.log('Order notification email sent successfully');
        }
      } catch (emailError) {
        console.error('Error sending order notification email:', emailError);
        // Don't throw error here - we don't want to fail the entire process if email fails
      }

      // Send customer confirmation email
      try {
        setUploadProgress('Sending confirmation email...');
        
        const customerEmailData = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          projectId: projectId,
          packageName: getPackageName(formData.videoLength),
          videoLength: formData.videoLength,
          propertyAddress: formData.propertyAddress,
        };

        const customerEmailResponse = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-customer-order-confirmation`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(customerEmailData),
        });

        if (!customerEmailResponse.ok) {
          const customerEmailError = await customerEmailResponse.json();
          console.error('Failed to send customer confirmation email:', customerEmailError);
          // Don't throw error here - we don't want to fail the entire process if email fails
        } else {
          console.log('Customer confirmation email sent successfully');
        }
      } catch (customerEmailError) {
        console.error('Error sending customer confirmation email:', customerEmailError);
        // Don't throw error here - we don't want to fail the entire process if email fails
      }

      setUploadProgress('Project created successfully!');

    } catch (error: any) {
      console.error('Error creating project:', error);
      setSubmitError(error.message || 'Failed to create project. Please try again.');
      setIsSubmitting(false);
      setUploadProgress('');
    }
  };

  const handlePayment = () => {
    const paymentLink = getStripePaymentLink(formData.videoLength);
    if (paymentLink) {
      window.open(paymentLink, '_blank');
    }
  };

  const aspectRatios = [
    { value: '16:9', label: '16:9', description: 'Landscape', width: 'w-12', height: 'h-7' },
    { value: '9:16', label: '9:16', description: 'Vertical', width: 'w-7', height: 'h-12' },
    { value: '1:1', label: '1:1', description: 'Square', width: 'w-10', height: 'h-10' },
    { value: '4:5', label: '4:5', description: 'Portrait', width: 'w-8', height: 'h-10' },
  ];

  const videoLengthOptions = [
    { 
      value: '5', 
      label: 'Sample Package', 
      price: '$9',
      duration: '5 seconds',
      icon: '🧪'
    },
    { 
      value: '30', 
      label: 'Essential Package', 
      price: '$49',
      duration: '30 seconds',
      icon: '📹'
    },
    { 
      value: '60', 
      label: 'Polished Package', 
      price: '$79',
      duration: '60 seconds',
      icon: '🎬'
    },
    { 
      value: '90', 
      label: 'Professional Package', 
      price: '$139',
      duration: '90 seconds',
      icon: '⭐'
    },
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-950 pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 bg-gray-900 rounded-xl border border-gray-800"
          >
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">
              Order Submitted Successfully!
            </h3>
            <p className="text-gray-300 mb-6">
              Your project has been created and we'll start processing your video soon.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white px-6 py-3 rounded-lg transition-all transform hover:scale-105"
            >
              Create Another Video
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  // Show payment step after project is created
  if (projectCreated && createdProjectId) {
    return (
      <div className="min-h-screen bg-gray-950 pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 bg-gray-900 rounded-xl border border-gray-800"
          >
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">
              Complete Payment to Start Project
            </h3>
            <p className="text-gray-300 mb-6">
              Your project details have been saved. Complete your payment to begin video creation.
            </p>
            
            <div className="bg-gray-800 rounded-lg p-6 mb-6 max-w-md mx-auto">
              <h4 className="text-lg font-semibold text-white mb-2">Order Summary</h4>
              <div className="flex justify-between items-center text-gray-300 mb-2">
                <span>Package:</span>
                <span className="font-medium">
                  {formData.videoLength === '5' && 'Test Package'}
                  {formData.videoLength === '30' && 'Essential Package'}
                  {formData.videoLength === '60' && 'Polished Package'}
                  {formData.videoLength === '90' && 'Professional Package'}
                </span>
              </div>
              <div className="flex justify-between items-center text-gray-300 mb-2">
                <span>Video Length:</span>
                <span>{formData.videoLength} seconds</span>
              </div>
              <div className="flex justify-between items-center text-white font-bold text-lg border-t border-gray-700 pt-2">
                <span>Total:</span>
                <span>${getPrice(formData.videoLength)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handlePayment}
                className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-bold px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-lg"
              >
                Complete Payment - ${getPrice(formData.videoLength)}
              </button>
              <p className="text-sm text-gray-400">
                This will open Stripe payment in a new tab
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Create Your Video</h1>
            <p className="text-gray-300">Fill out the form below to get started</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {submitError && (
              <div className="bg-red-900/50 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg">
                {submitError}
              </div>
            )}

            {uploadProgress && (
              <div className="bg-blue-900/50 border border-blue-500/50 text-blue-400 px-4 py-3 rounded-lg">
                {uploadProgress}
              </div>
            )}

            {/* User Information Fields */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                  <User className="h-4 w-4 mr-2 text-blue-500" />
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="Enter your first name"
                />
              </div>
              <div>
                <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                  <User className="h-4 w-4 mr-2 text-blue-500" />
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="Enter your last name"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                  <User className="h-4 w-4 mr-2 text-blue-500" />
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="Enter your email address"
                />
              </div>
              <div>
                <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                  <User className="h-4 w-4 mr-2 text-blue-500" />
                  Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  pattern="[\+]?[0-9\s\-\(\)]{10,15}"
                  title="Please enter a valid phone number with numbers only (e.g., +1 (555) 123-4567)"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  placeholder="e.g., +1 (555) 123-4567"
                  onInput={(e) => {
                    const target = e.target as HTMLInputElement;
                    target.value = target.value.replace(/[^0-9\+\s\-\(\)]/g, '');
                  }}
                />
              </div>
            </div>

            {/* Property Address */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                <MapPin className="h-4 w-4 mr-2 text-blue-500" />
                Property Address *
              </label>
              <input
                type="text"
                name="propertyAddress"
                value={formData.propertyAddress}
                onChange={handleInputChange}
                required
                minLength={5}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                placeholder="Enter the full property address"
              />
              <p className="text-xs text-gray-400 mt-1">
                Minimum 5 characters required
              </p>
            </div>

            {/* Property Photos URL */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                <MapPin className="h-4 w-4 mr-2 text-blue-500" />
                Property Photos URL (Optional)
              </label>
              <input
                type="url"
                name="propertyPhotosUrl"
                value={formData.propertyPhotosUrl}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                placeholder="https://example.com/property-photos"
              />
              <p className="text-xs text-gray-400 mt-1">
                Provide a URL to external property photos (e.g., Google Drive, Dropbox, iCloud, etc.) if not uploading files directly
              </p>
            </div>

            {/* Photo Upload */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                <Upload className="h-4 w-4 mr-2 text-teal-500" />
                Property Photos & Videos (Optional)
              </label>
              
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                  isDragOver
                    ? 'border-teal-400 bg-teal-500/10'
                    : 'border-gray-600 hover:border-teal-400 hover:bg-teal-500/5'
                }`}
              >
                <Upload className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-white mb-2">
                  Drag and drop your photos & videos here
                </h3>
                <p className="text-gray-400 mb-4">
                  or click to browse files
                </p>
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={(e) => handleFileUpload(e.target.files)}
                  className="hidden"
                  id="photo-upload"
                />
                <label
                  htmlFor="photo-upload"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-medium rounded-lg transition-all cursor-pointer transform hover:scale-105"
                >
                  Choose Files
                </label>
              </div>

              {/* Uploaded Files Preview */}
              {uploadedFiles.length > 0 && (
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Upload ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Video Length Selector */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-300 mb-4">
                <Clock className="h-4 w-4 mr-2 text-blue-500" />
                Video Package (Select one) *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {videoLengthOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer p-4 rounded-lg border-2 transition-all ${
                      formData.videoLength === option.value
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-gray-600 hover:border-blue-400 hover:bg-blue-500/5'
                    }`}
                  >
                    <input
                      type="radio"
                      name="videoLength"
                      value={option.value}
                      checked={formData.videoLength === option.value}
                      onChange={handleInputChange}
                      className="sr-only"
                      required
                    />
                    <div className="text-center">
                      <div className="text-3xl mb-2">{option.icon}</div>
                      <div className="text-white font-bold text-lg mb-1">{option.label}</div>
                      <div className="text-blue-400 font-semibold text-xl mb-1">{option.price}</div>
                      <div className="text-gray-300 text-sm mb-1">{option.duration}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Aspect Ratio Selector - Changed to Radio Buttons */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-300 mb-4">
                <Monitor className="h-4 w-4 mr-2 text-green-500" />
                Aspect Ratio (Select one) *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {aspectRatios.map((ratio) => (
                  <label
                    key={ratio.value}
                    className={`cursor-pointer p-4 rounded-lg border-2 transition-all ${
                      formData.aspectRatios === ratio.value
                        ? 'border-green-500 bg-green-500/10'
                        : 'border-gray-600 hover:border-green-400 hover:bg-green-500/5'
                    }`}
                  >
                    <input
                      type="radio"
                      name="aspectRatios"
                      value={ratio.value}
                      checked={formData.aspectRatios === ratio.value}
                      onChange={handleInputChange}
                      className="sr-only"
                      required
                    />
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-3">
                        <div className={`bg-gradient-to-br from-green-400 to-green-500 ${ratio.width} ${ratio.height} rounded border-2 border-white/20`}></div>
                      </div>
                      <div className="text-white font-medium text-sm">{ratio.label}</div>
                      <div className="text-gray-400 text-xs">{ratio.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-1 gap-6">
              {/* Voiceover Options */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                  <Mic className="h-4 w-4 mr-2 text-purple-500" />
                  Voiceover Type
                </label>
                <select
                  name="voiceoverType"
                  value={formData.voiceoverType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                >
                  <option value="none">No Voiceover</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
            </div>

            {/* Notes Section */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                <Sparkles className="h-4 w-4 mr-2 text-purple-500" />
                Property & Video Notes (Optional)
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleTextareaChange}
                rows={4}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                placeholder="Provide any additional notes about the property, special features to highlight, or specific video requirements..."
              />
              <p className="text-xs text-gray-400 mt-1">
                Include details about unique features, target audience, or any specific requests
              </p>
            </div>

            {/* Logo Upload */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                <Building className="h-4 w-4 mr-2 text-purple-500" />
                Logo(s) (Optional)
              </label>
              
              <div
                onDrop={handleLogoDrop}
                onDragOver={handleLogoDragOver}
                onDragLeave={handleLogoDragLeave}
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                  isLogoDragOver
                    ? 'border-purple-400 bg-purple-500/10'
                    : 'border-gray-600 hover:border-purple-400 hover:bg-purple-500/5'
                }`}
              >
                <Building className="h-8 w-8 text-gray-500 mx-auto mb-3" />
                <p className="text-gray-400 mb-3">Upload your company logo</p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => handleLogoUpload(e.target.files)}
                  className="hidden"
                  id="logo-upload"
                />
                <label
                  htmlFor="logo-upload"
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all cursor-pointer transform hover:scale-105"
                >
                  Choose Logo
                </label>
              </div>

              {/* Logo Files Preview */}
              {logoFiles.length > 0 && (
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {logoFiles.map((file, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Logo ${index + 1}`}
                        className="w-full h-16 object-contain bg-white rounded-lg p-2"
                      />
                      <button
                        type="button"
                        onClick={() => removeLogoFile(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Headshot Upload */}
            <div>
              <label className="flex items-center text-sm font-medium text-gray-300 mb-3">
                <User className="h-4 w-4 mr-2 text-blue-500" />
                Headshot (Optional)
              </label>
              
              <div
                onDrop={handleHeadshotDrop}
                onDragOver={handleHeadshotDragOver}
                onDragLeave={handleHeadshotDragLeave}
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                  isHeadshotDragOver
                    ? 'border-blue-400 bg-blue-500/10'
                    : 'border-gray-600 hover:border-blue-400 hover:bg-blue-500/5'
                }`}
              >
                <User className="h-8 w-8 text-gray-500 mx-auto mb-3" />
                <p className="text-gray-400 mb-3">Upload your professional headshot</p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleHeadshotUpload(e.target.files)}
                  className="hidden"
                  id="headshot-upload"
                />
                <label
                  htmlFor="headshot-upload"
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium rounded-lg transition-all cursor-pointer transform hover:scale-105"
                >
                  Choose Headshot
                </label>
              </div>

              {/* Headshot Files Preview */}
              {headshotFiles.length > 0 && (
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {headshotFiles.map((file, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Headshot ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeHeadshotFile(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Terms & Conditions Checkbox */}
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="agreeToTerms"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleInputChange}
                required
                className="mt-1 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-600 rounded bg-gray-700"
              />
              <label htmlFor="agreeToTerms" className="text-sm text-gray-300">
                I agree to the{' '}
                <Link
                  to="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 underline"
                >
                  Terms & Conditions
                </Link>
                {' '}*
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={isSubmitting || !formData.propertyAddress || !formData.aspectRatios || !formData.agreeToTerms}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-medium py-4 px-6 rounded-lg transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-xl text-lg"
              >
                {isSubmitting ? 'Creating Project...' : `Create Project`}
              </button>
              <p className="text-xs text-gray-400 text-center mt-2">
                You'll complete payment on the next step
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};