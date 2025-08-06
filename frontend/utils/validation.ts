import { ValidationResult } from '@/types/shipment';

export const validateEmail = (email: string): ValidationResult => {
  if (!email || !email.trim()) {
    return { isValid: false, error: 'Email is required' };
  }
  
  if (!email.includes('@')) {
    return { isValid: false, error: 'Email must contain @' };
  }
  
  // Basic domain check
  const emailParts = email.split('@');
  if (emailParts.length !== 2 || !emailParts[1].includes('.')) {
    return { isValid: false, error: 'Please enter a valid email address' };
  }
  
  return { isValid: true };
};

export const validatePhone = (phone: string): ValidationResult => {
  if (!phone || !phone.trim()) {
    return { isValid: false, error: 'Phone number is required' };
  }
  
  // Remove all non-numeric characters
  const numericPhone = phone.replace(/\D/g, '');
  
  if (numericPhone.length < 10) {
    return { isValid: false, error: 'Phone number must contain at least 10 digits' };
  }
  
  return { isValid: true };
};

export const validateZipCode = (zipCode: string): ValidationResult => {
  if (!zipCode || !zipCode.trim()) {
    return { isValid: false, error: 'ZIP code is required' };
  }
  
  // Remove all non-numeric characters
  const numericZip = zipCode.replace(/\D/g, '');
  
  if (numericZip.length < 5) {
    return { isValid: false, error: 'ZIP code must be at least 5 digits' };
  }
  
  return { isValid: true };
};

export const validateNumericValue = (value: string, fieldName: string): ValidationResult => {
  if (!value || !value.trim()) {
    return { isValid: false, error: `${fieldName} is required` };
  }
  
  // Remove currency symbols and spaces
  const cleanValue = value.replace(/[$,\s]/g, '');
  
  if (isNaN(Number(cleanValue)) || Number(cleanValue) <= 0) {
    return { isValid: false, error: `${fieldName} must be a valid positive number` };
  }
  
  return { isValid: true };
};

export const validateDimensions = (dimensions: string): ValidationResult => {
  if (!dimensions || !dimensions.trim()) {
    return { isValid: false, error: 'Package dimensions are required' };
  }
  
  // Check for HxWxL format (e.g., "10x5x3" or "10 x 5 x 3")
  const dimensionPattern = /^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i;
  const match = dimensions.match(dimensionPattern);
  
  if (!match) {
    return { isValid: false, error: 'Dimensions must be in format: Height x Width x Length (in inches). For example: 10x5x3' };
  }
  
  const [, height, width, length] = match;
  
  // Ensure all values are positive
  if (Number(height) <= 0 || Number(width) <= 0 || Number(length) <= 0) {
    return { isValid: false, error: 'All dimension values must be positive numbers' };
  }
  
  return { isValid: true };
};

export const validateRequired = (value: string, fieldName: string): ValidationResult => {
  if (!value || !value.trim()) {
    return { isValid: false, error: `${fieldName} is required` };
  }
  
  return { isValid: true };
};

export const validateShipmentData = (shipment: any): { [key: string]: string } => {
  const errors: { [key: string]: string } = {};
  
  // Ship From validation
  const fromNameResult = validateRequired(shipment.fromFullName, 'Sender name');
  if (!fromNameResult.isValid) errors.fromFullName = fromNameResult.error!;
  
  const fromEmailResult = validateEmail(shipment.fromEmail);
  if (!fromEmailResult.isValid) errors.fromEmail = fromEmailResult.error!;
  
  const fromPhoneResult = validatePhone(shipment.fromPhone);
  if (!fromPhoneResult.isValid) errors.fromPhone = fromPhoneResult.error!;
  
  const fromAddressResult = validateRequired(shipment.fromStreetAddress, 'Sender address');
  if (!fromAddressResult.isValid) errors.fromStreetAddress = fromAddressResult.error!;
  
  const fromCityResult = validateRequired(shipment.fromCity, 'Sender city');
  if (!fromCityResult.isValid) errors.fromCity = fromCityResult.error!;
  
  const fromStateResult = validateRequired(shipment.fromState, 'Sender state');
  if (!fromStateResult.isValid) errors.fromState = fromStateResult.error!;
  
  const fromZipResult = validateZipCode(shipment.fromZipCode);
  if (!fromZipResult.isValid) errors.fromZipCode = fromZipResult.error!;
  
  // Ship To validation
  const toNameResult = validateRequired(shipment.toFullName, 'Receiver name');
  if (!toNameResult.isValid) errors.toFullName = toNameResult.error!;
  
  const toEmailResult = validateEmail(shipment.toEmail);
  if (!toEmailResult.isValid) errors.toEmail = toEmailResult.error!;
  
  const toPhoneResult = validatePhone(shipment.toPhone);
  if (!toPhoneResult.isValid) errors.toPhone = toPhoneResult.error!;
  
  const toAddressResult = validateRequired(shipment.toStreetAddress, 'Receiver address');
  if (!toAddressResult.isValid) errors.toStreetAddress = toAddressResult.error!;
  
  const toCityResult = validateRequired(shipment.toCity, 'Receiver city');
  if (!toCityResult.isValid) errors.toCity = toCityResult.error!;
  
  const toStateResult = validateRequired(shipment.toState, 'Receiver state');
  if (!toStateResult.isValid) errors.toState = toStateResult.error!;
  
  const toZipResult = validateZipCode(shipment.toZipCode);
  if (!toZipResult.isValid) errors.toZipCode = toZipResult.error!;
  
  // Package Details validation
  const contentsResult = validateRequired(shipment.packageContents, 'Package contents');
  if (!contentsResult.isValid) errors.packageContents = contentsResult.error!;
  
  const valueResult = validateNumericValue(shipment.packageValue, 'Package value');
  if (!valueResult.isValid) errors.packageValue = valueResult.error!;
  
  const weightResult = validateNumericValue(shipment.packageWeight, 'Package weight');
  if (!weightResult.isValid) errors.packageWeight = weightResult.error!;
  
  const dimensionsResult = validateDimensions(shipment.packageDimensions);
  if (!dimensionsResult.isValid) errors.packageDimensions = dimensionsResult.error!;
  
  return errors;
};