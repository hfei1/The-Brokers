import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { CreditCard, Shield } from 'lucide-react-native';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';
import { useShipmentStore } from '../store/shipmentStore';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

export default function PaymentScreen() {
  const router = useRouter();
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  const currentShipment = useShipmentStore((state) => state.currentShipment);
  const updateCurrentShipment = useShipmentStore((state) => state.updateCurrentShipment);
  const createShipment = useShipmentStore((state) => state.createShipment);
  
  // Mock payment form state
  const [cardType, setCardType] = useState(currentShipment.cardType || 'Visa');
  const [cardNumber, setCardNumber] = useState(currentShipment.cardNumber || '');
  const [expirationDate, setExpirationDate] = useState(currentShipment.expirationDate || '');
  const [cvv, setCvv] = useState(currentShipment.cvv || '');
  const [cardholderName, setCardholderName] = useState(currentShipment.cardholderName || '');
  const [billingEqualsShipping, setBillingEqualsShipping] = useState(
    currentShipment.billingEqualsShipping ?? true
  );
  
  const handleSubmit = () => {
    // TODO: Hook to payment API here
    // This is a mock implementation
    
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    
    // Update payment info in store
    updateCurrentShipment('cardType', cardType);
    updateCurrentShipment('cardNumber', cardNumber);
    updateCurrentShipment('expirationDate', expirationDate);
    updateCurrentShipment('cvv', cvv);
    updateCurrentShipment('cardholderName', cardholderName);
    updateCurrentShipment('billingEqualsShipping', billingEqualsShipping);
    
    // Debug: log current shipment before creating
    console.log('Current shipment before create:', currentShipment);
    // Create the shipment
    createShipment();
    
    // Navigate to confirmation
    router.push('/confirmation');
  };
  
  const formatCardNumber = (text: string) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');
    // Add spaces every 4 digits
    const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formatted.substring(0, 19); // Max 16 digits + 3 spaces
  };
  
  const formatExpirationDate = (text: string) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');
    // Add slash after 2 digits
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  };
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom']}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <ScrollView 
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <Card style={styles.header} padding="large" elevation="small">
            <View style={styles.headerContent}>
              <CreditCard color={theme.colors.ups.brown} size={32} />
              <View style={styles.headerText}>
                <Text style={[styles.title, theme.typography.h3]}>
                  Payment Information
                </Text>
                <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                  Enter your payment details to complete the shipment
                </Text>
              </View>
            </View>
          </Card>
          
          <Card style={styles.section} padding="large" elevation="small">
            <Text style={[styles.sectionTitle, theme.typography.h4]}>
              Credit Card Information
            </Text>
            
            <Input
              label="Card Type"
              value={cardType}
              onChangeText={setCardType}
              placeholder="Visa, Mastercard, American Express"
            />
            
            <Input
              label="Card Number"
              value={cardNumber}
              onChangeText={(text) => setCardNumber(formatCardNumber(text))}
              placeholder="1234 5678 9012 3456"
              keyboardType="numeric"
            />
            
            <View style={styles.row}>
              <View style={styles.halfWidth}>
                <Input
                  label="Expiration Date"
                  value={expirationDate}
                  onChangeText={(text) => setExpirationDate(formatExpirationDate(text))}
                  placeholder="MM/YY"
                  keyboardType="numeric"
                />
              </View>
              
              <View style={styles.halfWidth}>
                <Input
                  label="CVV"
                  value={cvv}
                  onChangeText={(text) => setCvv(text.replace(/\D/g, '').substring(0, 4))}
                  placeholder="123"
                  keyboardType="numeric"
                  isPassword
                />
              </View>
            </View>
            
            <Input
              label="Cardholder Name"
              value={cardholderName}
              onChangeText={setCardholderName}
              placeholder="John Smith"
            />
          </Card>
          
          <Card style={styles.securityCard} padding="large" elevation="small">
            <View style={styles.securityHeader}>
              <Shield color={theme.colors.status.success} size={24} />
              <Text style={[styles.securityTitle, { color: theme.colors.text }]}>
                Secure Payment
              </Text>
            </View>
            <Text style={[styles.securityText, { color: theme.colors.textSecondary }]}>
              Your payment information is encrypted and secure. UPS uses industry-standard security measures to protect your data.
            </Text>
          </Card>
          
          <Card style={styles.summaryCard} padding="large" elevation="medium">
            <Text style={[styles.sectionTitle, theme.typography.h4]}>
              Order Summary
            </Text>
            
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
                Shipping Method
              </Text>
              <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
                UPS 2nd Day Air
              </Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
                Base Cost
              </Text>
              <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
                $18.75
              </Text>
            </View>
            
            {currentShipment.carbonOffset && (
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
                  Carbon Offset
                </Text>
                <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
                  $0.20
                </Text>
              </View>
            )}
            
            {currentShipment.requireSignature && (
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
                  Signature Required
                </Text>
                <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
                  $7.20
                </Text>
              </View>
            )}
            
            {currentShipment.pickupOrDropoff === 'pickup' && (
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
                  Pickup Service
                </Text>
                <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
                  $14.75
                </Text>
              </View>
            )}
            
            <View style={[styles.summaryRow, styles.totalRow, { borderTopColor: theme.colors.border }]}>
              <Text style={[styles.totalLabel, theme.typography.h4]}>
                Total
              </Text>
              <Text style={[styles.totalValue, { ...theme.typography.h3, color: isDark ? theme.colors.ups.yellow : theme.colors.ups.brown, fontWeight: 800 }]}>
                $26.15
              </Text>
            </View>
          </Card>
        </ScrollView>
        
        <View style={styles.buttonContainer}>
          <Button
            title="Complete Payment & Ship"
            onPress={handleSubmit}
            size="large"
          />
          
          <Text style={[styles.disclaimer, { color: theme.colors.textSecondary }]}>
            By completing this payment, you agree to UPS Terms of Service and Privacy Policy.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardContainer: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerText: {
    flex: 1,
  },
  title: {
    marginBottom: 6,
  },
  subtitle: {
    lineHeight: 22,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  halfWidth: {
    flex: 1,
  },
  securityCard: {
    marginBottom: 24,
  },
  securityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  securityTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  securityText: {
    fontSize: 14,
    lineHeight: 22,
  },
  summaryCard: {
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  totalRow: {
    borderTopWidth: 2,
    paddingTop: 16,
    marginTop: 8,
    marginBottom: 0,
  },
  totalLabel: {
    // Uses theme.typography.h4
  },
  totalValue: {
    // Uses theme.typography.h3 with brown color
  },
  buttonContainer: {
    padding: 16,
    paddingTop: 8,
  },
  disclaimer: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 18,
  },
});