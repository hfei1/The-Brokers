import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CurrentShipment, Shipment, ShipmentStatus } from '../types/shipment';
import { mockShipments, shippingMethods } from '../constants/mockData';
import { BACKEND } from '../constants/config';

interface ShipmentState {
  currentShipment: CurrentShipment;
  shipmentHistory: Shipment[];
  updateCurrentShipment: (field: keyof CurrentShipment, value: string | boolean) => void;
  resetCurrentShipment: () => void;
  createShipment: () => Shipment;
  addToHistory: (shipment: Shipment) => void;
}

// Helper to parse dimensions string in format 'HxLxW' (e.g., '10x20x30')
function parseDimensions(dimStr?: string): { height: number | null, length: number | null, width: number | null } {
  if (!dimStr) return { height: null, length: null, width: null };
  const parts = dimStr.split('x').map(s => parseFloat(s.trim()));
  if (parts.length !== 3 || parts.some(isNaN)) {
    return { height: null, length: null, width: null };
  }
  return { height: parts[0], length: parts[1], width: parts[2] };
}

export const useShipmentStore = create<ShipmentState>()(
  persist(
    (set, get) => ({
      currentShipment: {},
      shipmentHistory: [...mockShipments],
      
      updateCurrentShipment: (field, value) => {
        set((state) => ({
          currentShipment: {
            ...state.currentShipment,
            [field]: value,
          },
        }));
      },
      
      resetCurrentShipment: () => {
        set({ currentShipment: {} });
      },
      
      createShipment: () => {
        const { currentShipment } = get();
        
        // Generate a random ID
        const id = 'SHP' + Math.floor(Math.random() * 100000);
        
        // Find selected shipping method
        const selectedMethod = shippingMethods.find(
          method => method.id === currentShipment.selectedShippingMethod
        ) || shippingMethods[0];
        
        const newShipment: Shipment = {
          id,
          shipFrom: {
            country: currentShipment.fromCountry || '',
            fullName: currentShipment.fromFullName || '',
            contactName: currentShipment.fromContactName || '',
            email: currentShipment.fromEmail || '',
            phone: currentShipment.fromPhone || '',
            streetAddress: currentShipment.fromStreetAddress || '',
            city: currentShipment.fromCity || '',
            state: currentShipment.fromState || '',
            zipCode: currentShipment.fromZipCode || '',
          },
          shipTo: {
            country: currentShipment.toCountry || '',
            fullName: currentShipment.toFullName || '',
            contactName: currentShipment.toContactName || '',
            email: currentShipment.toEmail || '',
            phone: currentShipment.toPhone || '',
            streetAddress: currentShipment.toStreetAddress || '',
            city: currentShipment.toCity || '',
            state: currentShipment.toState || '',
            zipCode: currentShipment.toZipCode || '',
          },
          packageDetails: {
            contents: currentShipment.packageContents || '',
            nickname: currentShipment.packageNickname || '',
            value: currentShipment.packageValue || '',
            weight: currentShipment.packageWeight || '',
            dimensions: currentShipment.packageDimensions || '',
            packagingType: currentShipment.packagingType || 'standard',
            upsPackageType: currentShipment.upsPackageType || '',
          },
          options: {
            carbonOffset: currentShipment.carbonOffset || false,
            requireSignature: currentShipment.requireSignature || false,
            requireAdultSignature: currentShipment.requireAdultSignature || false,
            pickupOrDropoff: currentShipment.pickupOrDropoff || 'dropoff',
          },
          shippingMethod: selectedMethod,
          createdAt: new Date(),
          status: ShipmentStatus.PENDING,
          totalCost: selectedMethod.cost,
        };
        
        // Parse dimensions for payload
        const { height, length, width } = parseDimensions(newShipment.packageDetails.dimensions);
        // Send to backend in required format
        const payload = {
          tracking_number: id,
          recipient_name: newShipment.shipTo.fullName,
          recipient_address: newShipment.shipTo.streetAddress,
          recipient_city: newShipment.shipTo.city,
          recipient_state: newShipment.shipTo.state,
          recipient_postal_code: newShipment.shipTo.zipCode,
          recipient_country: newShipment.shipTo.country,
          sender_name: newShipment.shipFrom.fullName,
          sender_address: newShipment.shipFrom.streetAddress,
          sender_city: newShipment.shipFrom.city,
          sender_state: newShipment.shipFrom.state,
          sender_postal_code: newShipment.shipFrom.zipCode,
          sender_country: newShipment.shipFrom.country,
          shipment_date: null, // Not available in frontend
          estimated_delivery_date: null, // Not available in frontend
          package_weight: parseFloat(newShipment.packageDetails.weight) || 0,
          package_length: length,
          package_width: width,
          package_height: height,
          shipping_method: newShipment.shippingMethod.name,
          service_level: null, // Not available in frontend
          shipping_cost: parseFloat(newShipment.totalCost.replace('$', '')) || 0,
          contents_description: newShipment.packageDetails.contents,
        };
        fetch(`${BACKEND}/create_shipments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }).catch((err) => {
          console.error('Failed to send shipment to backend:', err);
        });
        get().addToHistory(newShipment);
        return newShipment;
      },
      
      addToHistory: (shipment) => {
        set((state) => ({
          shipmentHistory: [shipment, ...state.shipmentHistory],
        }));
      },
    }),
    {
      name: 'shipment-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ shipmentHistory: state.shipmentHistory }),
    }
  )
);