export const dummyData = {
  user: {
    name: 'Alex',
    avatar: 'A',
    avatarUrl: 'https://i.pravatar.cc/150?u=alex',
    bloodType: 'O+',
    allergies: ['Penicillin', 'Pollen'],
    lastCheckup: 'Jan 15, 2024',
    height: '175 cm',
    weight: '70 kg',
  },

  wallet: {
    balance: 2450.00,
    transactions: [
      { id: '1', title: 'Doctor Visit', subtitle: 'Dr. Sarah Clinic', amount: -150.00, date: 'Feb 1, 2024', icon: '🏥' },
      { id: '2', title: 'Lab Test', subtitle: 'City Lab', amount: -85.00, date: 'Jan 28, 2024', icon: '🔬' },
      { id: '3', title: 'Prescription', subtitle: 'Pharmacy', amount: -45.00, date: 'Jan 25, 2024', icon: '💊' },
      { id: '4', title: 'Insurance', subtitle: 'Monthly', amount: -120.00, date: 'Jan 20, 2024', icon: '📋' },
      { id: '5', title: 'Top Up', subtitle: 'Added funds', amount: 500.00, date: 'Jan 15, 2024', icon: '💰' },
    ],
    stats: {
      monthlySpent: 400,
      yearlySpent: 3200,
      savedThisMonth: 85,
    },
  },

  documents: [
    { id: '1', name: 'Blood Test Results', type: 'Lab Report', created_at: '2024-02-01', url: '', size: '2.4 MB' },
    { id: '2', name: 'MRI Scan', type: 'Imaging', created_at: '2024-01-28', url: '', size: '15.8 MB' },
    { id: '3', name: 'Prescription', type: 'Prescription', created_at: '2024-01-25', url: '', size: '0.5 MB' },
    { id: '4', name: 'Insurance Card', type: 'Insurance', created_at: '2024-01-20', url: '', size: '1.2 MB' },
    { id: '5', name: 'Vaccination Record', type: 'Vaccination', created_at: '2024-01-15', url: '', size: '0.8 MB' },
  ],

  providers: [
    { id: '1', name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', phone: '+1 555-0101', email: 'sarah@clinic.com', address: '123 Medical Center, NYC', isOnline: true, imageUrl: 'https://i.pravatar.cc/150?u=sarah' },
    { id: '2', name: 'City Hospital', specialty: 'General Hospital', phone: '+1 555-0102', email: 'info@cityhospital.com', address: '456 Health Ave, NYC', isOnline: true, imageUrl: 'https://i.pravatar.cc/150?u=city' },
    { id: '3', name: 'Dr. Michael Chen', specialty: 'Dermatologist', phone: '+1 555-0103', email: 'michael@skinclinic.com', address: '789 Beauty Blvd, NYC', isOnline: false, imageUrl: 'https://i.pravatar.cc/150?u=michael' },
    { id: '4', name: 'MedPlus Pharmacy', specialty: 'Pharmacy', phone: '+1 555-0104', email: 'contact@medplus.com', address: '321 Quick St, NYC', isOnline: true, imageUrl: 'https://i.pravatar.cc/150?u=pharmacy' },
    { id: '5', name: 'Dr. Emily Watson', specialty: 'Pediatrician', phone: '+1 555-0105', email: 'emily@kidsclinic.com', address: '654 Family Way, NYC', isOnline: true, imageUrl: 'https://i.pravatar.cc/150?u=emily' },
  ],

  doctors: [
    { id: '1', name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', distance: 1.2, isOnline: true, rating: 4.8, reviewCount: 156, imageUrl: 'https://i.pravatar.cc/150?u=sarah' },
    { id: '2', name: 'Dr. Michael Chen', specialty: 'Dermatologist', distance: 2.5, isOnline: false, rating: 4.6, reviewCount: 89, imageUrl: 'https://i.pravatar.cc/150?u=michael' },
    { id: '3', name: 'Dr. Emily Watson', specialty: 'Pediatrician', distance: 3.1, isOnline: true, rating: 4.9, reviewCount: 234, imageUrl: 'https://i.pravatar.cc/150?u=emily' },
    { id: '4', name: 'Dr. James Wilson', specialty: 'Orthopedic', distance: 4.0, isOnline: true, rating: 4.7, reviewCount: 112, imageUrl: 'https://i.pravatar.cc/150?u=james' },
    { id: '5', name: 'Dr. Lisa Park', specialty: 'Neurologist', distance: 5.5, isOnline: false, rating: 4.5, reviewCount: 78, imageUrl: 'https://i.pravatar.cc/150?u=lisa' },
  ],

  marketplace: [
    { id: '1', name: 'City General Hospital', specialty: 'Hospital', phone: '+1 555-1001', address: '100 Medical Plaza, NYC', rating: 4.8, reviewCount: 324, isOpen: true, imageUrl: 'https://i.pravatar.cc/150?u=hospital1', description: 'Full-service hospital with 24/7 emergency' },
    { id: '2', name: 'Heart Care Clinic', specialty: 'Clinic', phone: '+1 555-1002', address: '200 Cardiac Way, NYC', rating: 4.9, reviewCount: 189, isOpen: true, imageUrl: 'https://i.pravatar.cc/150?u=clinic1', description: 'Specialized cardiac care and diagnostics' },
    { id: '3', name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', phone: '+1 555-1003', address: '300 Health St, NYC', rating: 4.7, reviewCount: 156, isOpen: true, imageUrl: 'https://i.pravatar.cc/150?u=drsarah', description: 'Board-certified cardiologist with 15 years experience' },
    { id: '4', name: 'MedPlus Pharmacy', specialty: 'Pharmacy', phone: '+1 555-1004', address: '400 Quick Ave, NYC', rating: 4.5, reviewCount: 267, isOpen: true, imageUrl: 'https://i.pravatar.cc/150?u=medplus', description: '24-hour pharmacy with home delivery' },
    { id: '5', name: 'Family Health Center', specialty: 'Clinic', phone: '+1 555-1005', address: '500 Family Blvd, NYC', rating: 4.6, reviewCount: 198, isOpen: false, imageUrl: 'https://i.pravatar.cc/150?u=family', description: 'Comprehensive family care services' },
    { id: '6', name: 'Dr. Michael Chen', specialty: 'Dermatologist', phone: '+1 555-1006', address: '600 Skin Care Lane, NYC', rating: 4.8, reviewCount: 145, isOpen: true, imageUrl: 'https://i.pravatar.cc/150?u=drchen', description: 'Expert skin treatments and cosmetics' },
    { id: '7', name: 'Children Hospital', specialty: 'Hospital', phone: '+1 555-1007', address: '700 Kids Way, NYC', rating: 4.9, reviewCount: 412, isOpen: true, imageUrl: 'https://i.pravatar.cc/150?u=kids', description: 'Pediatric specialists and emergency care' },
    { id: '8', name: 'Dr. Emily Watson', specialty: 'Pediatrician', phone: '+1 555-1008', address: '800 Child Ave, NYC', rating: 4.7, reviewCount: 234, isOpen: true, imageUrl: 'https://i.pravatar.cc/150?u=dremily', description: 'Caring for children from birth to adolescence' },
  ],

  healthSummary: {
    heartRate: { value: '72 bpm', status: 'Normal', icon: '❤️' },
    sleep: { value: '7h 30m', status: 'Good', icon: '😴' },
    energy: { value: '85%', status: 'High', icon: '⚡' },
    stress: { value: 'Low', status: 'Good', icon: '🧘' },
    bloodPressure: { value: '120/80', status: 'Normal', icon: '💉' },
    steps: { value: '8,432', status: 'Active', icon: '👟' },
  },

  emergencyContacts: [
    { id: '1', name: 'Emergency Services', phone: '911', relationship: 'Emergency', isPrimary: true },
    { id: '2', name: 'Dr. Sarah Johnson', phone: '+1 555-0101', relationship: 'Doctor', isPrimary: false },
    { id: '3', name: 'Jane Doe (Wife)', phone: '+1 555-0199', relationship: 'Family', isPrimary: false },
  ],

  quickActions: [
    { id: '1', label: 'Documents', icon: '📄', action: 'Documents' },
    { id: '2', label: 'Chat', icon: '💬', action: 'Chat' },
    { id: '3', label: 'Zen Bracelet', icon: '⚙', action: 'ZenBracelet' },
    { id: '4', label: 'Records', icon: '📋', action: 'Records' },
  ],

  stories: [
    { id: '1', name: 'Checkup', image: '🏥', date: 'Feb 1' },
    { id: '2', name: 'Lab Results', image: '🔬', date: 'Jan 28' },
    { id: '3', name: 'Vaccine', image: '💉', date: 'Jan 15' },
    { id: '4', name: 'Prescription', image: '💊', date: 'Jan 10' },
  ],

  chatConversations: [
    { id: '1', providerId: '1', providerName: 'Dr. Sarah Johnson', lastMessage: 'Sure, let me check your records.', lastMessageTime: new Date(Date.now() - 1800000).toISOString(), isOnline: true, unreadCount: 2, imageUrl: 'https://i.pravatar.cc/150?u=sarah' },
    { id: '2', providerId: '2', providerName: 'City Hospital', lastMessage: 'Your appointment is confirmed for tomorrow.', lastMessageTime: new Date(Date.now() - 7200000).toISOString(), isOnline: true, unreadCount: 0, imageUrl: 'https://i.pravatar.cc/150?u=city' },
    { id: '3', providerId: '3', providerName: 'Dr. Michael Chen', lastMessage: 'Please send me the photos of your skin condition.', lastMessageTime: new Date(Date.now() - 86400000).toISOString(), isOnline: false, unreadCount: 1, imageUrl: 'https://i.pravatar.cc/150?u=michael' },
    { id: '4', providerId: '4', providerName: 'MedPlus Pharmacy', lastMessage: 'Your prescription is ready for pickup.', lastMessageTime: new Date(Date.now() - 172800000).toISOString(), isOnline: true, unreadCount: 0, imageUrl: 'https://i.pravatar.cc/150?u=pharmacy' },
    { id: '5', providerId: '5', providerName: 'Dr. Emily Watson', lastMessage: 'See you at the appointment next week!', lastMessageTime: new Date(Date.now() - 259200000).toISOString(), isOnline: true, unreadCount: 0, imageUrl: 'https://i.pravatar.cc/150?u=emily' },
  ],

  chatMessages: {
    '1': [
      { id: '1', text: 'Hello! How can I help you today?', senderId: 'provider', createdAt: new Date(Date.now() - 3600000).toISOString(), isMine: false },
      { id: '2', text: 'Hi Dr. Johnson, I have a question about my recent test results.', senderId: 'me', createdAt: new Date(Date.now() - 3500000).toISOString(), isMine: true },
      { id: '3', text: 'Of course! What would you like to know?', senderId: 'provider', createdAt: new Date(Date.now() - 3400000).toISOString(), isMine: false },
      { id: '4', text: 'The报告显示我的胆固醇有点高，我应该注意什么饮食？', senderId: 'me', createdAt: new Date(Date.now() - 3300000).toISOString(), isMine: true },
      { id: '5', text: 'I see. Try to avoid fatty foods and eat more vegetables. Also, regular exercise helps.', senderId: 'provider', createdAt: new Date(Date.now() - 3200000).toISOString(), isMine: false },
      { id: '6', text: 'Thank you! Should I come in for a follow-up?', senderId: 'me', createdAt: new Date(Date.now() - 1800000).toISOString(), isMine: true },
    ],
    '2': [
      { id: '1', text: 'Hello, I would like to schedule an appointment.', senderId: 'me', createdAt: new Date(Date.now() - 86400000).toISOString(), isMine: true },
      { id: '2', text: 'Sure! What date and time works for you?', senderId: 'provider', createdAt: new Date(Date.now() - 82800000).toISOString(), isMine: false },
      { id: '3', text: 'Would tomorrow at 2 PM work?', senderId: 'me', createdAt: new Date(Date.now() - 79200000).toISOString(), isMine: true },
      { id: '4', text: 'Yes, we have availability then. Please arrive 15 minutes early.', senderId: 'provider', createdAt: new Date(Date.now() - 75600000).toISOString(), isMine: false },
      { id: '5', text: 'Your appointment is confirmed for tomorrow at 2 PM.', senderId: 'provider', createdAt: new Date(Date.now() - 7200000).toISOString(), isMine: false },
    ],
  },
};