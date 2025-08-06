export enum ShipmentStatus {
  SENT = 'SENT',
  PENDING = 'PENDING',
  FAILED = 'FAILED',
}

export interface ShipmentAddress {
  country: string;
  fullName: string;
  contactName?: string;
  email: string;
  phone: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface PackageDetails {
  contents: string;
  nickname?: string;
  value: string;
  weight: string;
  dimensions: string;
  packagingType: 'standard' | 'ups';
  upsPackageType?: string;
}

export interface ShipmentOptions {
  carbonOffset: boolean;
  requireSignature: boolean;
  requireAdultSignature: boolean;
  pickupOrDropoff: 'pickup' | 'dropoff';
}

export interface ShippingMethod {
  id: string;
  name: string;
  type: 'LOWEST' | 'BALANCED' | 'FASTEST';
  deliveryDate: string;
  arrivalTime: string;
  cost: string;
}

export interface PaymentInfo {
  cardType: string;
  cardNumber: string;
  expirationDate: string;
  cvv: string;
  cardholderName: string;
  billingEqualsShipping: boolean;
}

export interface CurrentShipment {
  // Initial prompt
  initialPrompt?: string;
  
  // Ship From
  fromCountry?: string;
  fromFullName?: string;
  fromContactName?: string;
  fromEmail?: string;
  fromPhone?: string;
  fromStreetAddress?: string;
  fromCity?: string;
  fromState?: string;
  fromZipCode?: string;
  
  // Ship To
  toCountry?: string;
  toFullName?: string;
  toContactName?: string;
  toEmail?: string;
  toPhone?: string;
  toStreetAddress?: string;
  toCity?: string;
  toState?: string;
  toZipCode?: string;
  
  // Package Details
  packageContents?: string;
  packageNickname?: string;
  packageValue?: string;
  packageWeight?: string;
  packageDimensions?: string;
  packagingType?: 'standard' | 'ups';
  upsPackageType?: string;
  
  // Options
  carbonOffset?: boolean;
  requireSignature?: boolean;
  requireAdultSignature?: boolean;
  pickupOrDropoff?: 'pickup' | 'dropoff';
  
  // Shipping Method
  selectedShippingMethod?: string;
  
  // Payment (mock)
  cardType?: string;
  cardNumber?: string;
  expirationDate?: string;
  cvv?: string;
  cardholderName?: string;
  billingEqualsShipping?: boolean;
}

export interface Shipment {
  id: string;
  shipFrom: ShipmentAddress;
  shipTo: ShipmentAddress;
  packageDetails: PackageDetails;
  options: ShipmentOptions;
  shippingMethod: ShippingMethod;
  createdAt: Date;
  status: ShipmentStatus;
  totalCost: string;
}

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export enum VoiceStatus {
  IDLE = 'IDLE',
  LISTENING = 'LISTENING',
  TRANSCRIBING = 'TRANSCRIBING',
  CONFIRMING = 'CONFIRMING',
  ERROR = 'ERROR',
}

export interface VoiceQuestion {
  id: string;
  question: string;
  example: string;
  field: keyof CurrentShipment;
  section: string;
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}