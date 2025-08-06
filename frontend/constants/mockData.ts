import { Shipment, ShipmentStatus, VoiceQuestion } from '@/types/shipment';

export const mockShipments: Shipment[] = [
  {
    id: 'SHP12345',
    shipFrom: {
      country: 'United States',
      fullName: 'John Smith',
      email: 'john@example.com',
      phone: '(555) 123-4567',
      streetAddress: '123 Main St',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
    },
    shipTo: {
      country: 'United States',
      fullName: 'Jane Doe',
      email: 'jane@example.com',
      phone: '(555) 987-6543',
      streetAddress: '456 Market St',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94103',
    },
    packageDetails: {
      contents: 'Electronics',
      value: '$250.00',
      weight: '5.2 lbs',
      dimensions: '12 x 8 x 6 inches',
      packagingType: 'standard',
    },
    options: {
      carbonOffset: true,
      requireSignature: false,
      requireAdultSignature: false,
      pickupOrDropoff: 'dropoff',
    },
    shippingMethod: {
      id: 'ground',
      name: 'UPS Ground',
      type: 'BALANCED',
      deliveryDate: '2025-07-16',
      arrivalTime: 'End of day',
      cost: '$12.45',
    },
    createdAt: new Date('2025-07-10T14:30:00'),
    status: ShipmentStatus.SENT,
    totalCost: '$12.45',
  },
];

// Initial open-ended question followed by specific field questions
export const voiceQuestions: VoiceQuestion[] = [
  // Initial open-ended question
  {
    id: 'initialPrompt',
    question: "Tell me about your shipment. Include details like who you're sending to, what you're shipping, and any other information you have.",
    example: "For example, 'I need to send a laptop to Jane Doe at 123 Main Street in San Francisco, it weighs about 5 pounds'",
    field: 'initialPrompt',
    section: 'Initial Information',
  },
  
  // Ship From
  {
    id: 'fromCountry',
    question: "What country are you shipping from?",
    example: "For example, 'United States' or 'Canada'",
    field: 'fromCountry',
    section: 'Ship From',
  },
  {
    id: 'fromFullName',
    question: "What is the sender's full name or company name?",
    example: "For example, 'John Smith' or 'ABC Company'",
    field: 'fromFullName',
    section: 'Ship From',
  },
  {
    id: 'fromEmail',
    question: "What is the sender's email address?",
    example: "For example, 'john@example.com'",
    field: 'fromEmail',
    section: 'Ship From',
  },
  {
    id: 'fromPhone',
    question: "What is the sender's phone number?",
    example: "For example, '555-123-4567'",
    field: 'fromPhone',
    section: 'Ship From',
  },
  {
    id: 'fromStreetAddress',
    question: "What is the sender's street address?",
    example: "For example, '123 Main Street'",
    field: 'fromStreetAddress',
    section: 'Ship From',
  },
  {
    id: 'fromCity',
    question: "What city is the sender in?",
    example: "For example, 'Seattle'",
    field: 'fromCity',
    section: 'Ship From',
  },
  {
    id: 'fromState',
    question: "What state is the sender in?",
    example: "For example, 'Washington' or 'WA'",
    field: 'fromState',
    section: 'Ship From',
  },
  {
    id: 'fromZipCode',
    question: "What is the sender's ZIP code?",
    example: "For example, '98101'",
    field: 'fromZipCode',
    section: 'Ship From',
  },
  
  // Ship To
  {
    id: 'toCountry',
    question: "What country are you shipping to?",
    example: "For example, 'United States' or 'Canada'",
    field: 'toCountry',
    section: 'Ship To',
  },
  {
    id: 'toFullName',
    question: "What is the receiver's full name or company name?",
    example: "For example, 'Jane Doe' or 'XYZ Company'",
    field: 'toFullName',
    section: 'Ship To',
  },
  {
    id: 'toEmail',
    question: "What is the receiver's email address?",
    example: "For example, 'jane@example.com'",
    field: 'toEmail',
    section: 'Ship To',
  },
  {
    id: 'toPhone',
    question: "What is the receiver's phone number?",
    example: "For example, '555-987-6543'",
    field: 'toPhone',
    section: 'Ship To',
  },
  {
    id: 'toStreetAddress',
    question: "What is the receiver's street address?",
    example: "For example, '456 Market Street'",
    field: 'toStreetAddress',
    section: 'Ship To',
  },
  {
    id: 'toCity',
    question: "What city is the receiver in?",
    example: "For example, 'San Francisco'",
    field: 'toCity',
    section: 'Ship To',
  },
  {
    id: 'toState',
    question: "What state is the receiver in?",
    example: "For example, 'California' or 'CA'",
    field: 'toState',
    section: 'Ship To',
  },
  {
    id: 'toZipCode',
    question: "What is the receiver's ZIP code?",
    example: "For example, '94103'",
    field: 'toZipCode',
    section: 'Ship To',
  },
  
  // Package Details
  {
    id: 'packageContents',
    question: "What are you shipping?",
    example: "For example, 'Electronics', 'Clothing', or 'Documents'",
    field: 'packageContents',
    section: 'Package Details',
  },
  {
    id: 'packageValue',
    question: "What is the value of the package in USD?",
    example: "For example, '$250' or '250 dollars'",
    field: 'packageValue',
    section: 'Package Details',
  },
  {
    id: 'packageWeight',
    question: "What is the package weight?",
    example: "For example, '5 pounds' or '2.3 kilograms'",
    field: 'packageWeight',
    section: 'Package Details',
  },
  {
    id: 'packageDimensions',
    question: "What are the package dimensions?",
    example: "For example, '12 inches by 8 inches by 6 inches'",
    field: 'packageDimensions',
    section: 'Package Details',
  },
];

export const shippingMethods = [
  {
    id: 'next-day-air',
    name: 'UPS Next Day Air',
    type: 'FASTEST' as const,
    deliveryDate: '2025-07-15',
    arrivalTime: '10:30 AM',
    cost: '$45.99',
  },
  {
    id: '2nd-day-air',
    name: 'UPS 2nd Day Air',
    type: 'BALANCED' as const,
    deliveryDate: '2025-07-16',
    arrivalTime: 'End of day',
    cost: '$18.75',
  },
  {
    id: 'ground',
    name: 'UPS Ground',
    type: 'LOWEST' as const,
    deliveryDate: '2025-07-18',
    arrivalTime: 'End of day',
    cost: '$12.45',
  },
];

export const upsPackageTypes = [
  'UPS Letter',
  'UPS Express Box',
  'UPS 25 kg Box',
  'UPS 10 kg Box',
  'UPS Tube',
  'UPS Pak',
];