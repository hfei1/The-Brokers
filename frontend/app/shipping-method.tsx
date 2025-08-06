import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Check, Package, Clock, DollarSign } from 'lucide-react-native';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';
import { useShipmentStore } from '../store/shipmentStore';
import { shippingMethods } from '../constants/mockData';
import Card from '../components/Card';
import Button from '../components/Button';

export default function ShippingMethodScreen() {
  const router = useRouter();
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  const currentShipment = useShipmentStore((state) => state.currentShipment);
  const updateCurrentShipment = useShipmentStore((state) => state.updateCurrentShipment);
  
  const [selectedMethod, setSelectedMethod] = useState(
    currentShipment.selectedShippingMethod || shippingMethods[1].id
  );
  const [carbonOffset, setCarbonOffset] = useState(currentShipment.carbonOffset || false);
  const [requireSignature, setRequireSignature] = useState(currentShipment.requireSignature || false);
  const [requireAdultSignature, setRequireAdultSignature] = useState(currentShipment.requireAdultSignature || false);
  const [pickupOrDropoff, setPickupOrDropoff] = useState(currentShipment.pickupOrDropoff || 'dropoff');
  
  const handleMethodSelect = (methodId: string) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSelectedMethod(methodId);
    updateCurrentShipment('selectedShippingMethod', methodId);
  };
  
  const handleOptionToggle = (option: string, value: boolean) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    switch (option) {
      case 'carbonOffset':
        setCarbonOffset(value);
        updateCurrentShipment('carbonOffset', value);
        break;
      case 'requireSignature':
        setRequireSignature(value);
        updateCurrentShipment('requireSignature', value);
        break;
      case 'requireAdultSignature':
        setRequireAdultSignature(value);
        updateCurrentShipment('requireAdultSignature', value);
        break;
    }
  };
  
  const handlePickupToggle = (type: 'pickup' | 'dropoff') => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setPickupOrDropoff(type);
    updateCurrentShipment('pickupOrDropoff', type);
  };
  
  const handleContinue = () => {
    router.push('/payment');
  };
  
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'FASTEST':
        return theme.colors.status.error;
      case 'BALANCED':
        return theme.colors.status.warning;
      case 'LOWEST':
        return theme.colors.status.success;
      default:
        return theme.colors.textSecondary;
    }
  };
  
  const calculateTotal = () => {
    const selectedMethodData = shippingMethods.find(m => m.id === selectedMethod);
    const basePrice = parseFloat(selectedMethodData?.cost.replace('$', '') || '0');
    
    let total = basePrice;
    if (carbonOffset) total += 0.20;
    if (requireSignature) total += 7.20;
    if (requireAdultSignature) total += 8.70;
    if (pickupOrDropoff === 'pickup') total += 14.75;
    
    return total.toFixed(2);
  };
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom']}>
      <ScrollView 
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.header} padding="large" elevation="small">
          <Text style={[styles.title, theme.typography.h3]}>
            Choose Shipping Method
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
            Select your preferred delivery speed and options
          </Text>
        </Card>
        
        <Card style={styles.section} padding="large" elevation="small">
          <Text style={[styles.sectionTitle, theme.typography.h4]}>
            Shipping Speed
          </Text>
          
          {shippingMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.methodCard,
                selectedMethod === method.id
                  ? {
                      borderColor: isDark ? theme.colors.ups.yellow : theme.colors.ups.brown,
                    }
                  : {
                      borderColor: theme.colors.border,
                    },
                { backgroundColor: theme.colors.surface },
              ]}
              onPress={() => handleMethodSelect(method.id)}
              activeOpacity={0.7}
            >
              <View style={styles.methodHeader}>
                <View style={styles.methodInfo}>
                  <Text style={[
                    styles.methodName,
                    isDark
                      ? { color: theme.colors.ups.white, fontWeight: 700 }
                      : selectedMethod === method.id
                        ? { color: theme.colors.ups.brown, fontWeight: 700 }
                        : { color: theme.colors.text, fontWeight: 700 },
                  ]}>
                    {method.name}
                  </Text>
                  <Text style={[
                    styles.methodType,
                    isDark
                      ? { color: theme.colors.ups.white, fontWeight: 700 }
                      : selectedMethod === method.id
                        ? { color: theme.colors.ups.brown, fontWeight: 700 }
                        : { color: getTypeColor(method.type), fontWeight: 700 },
                  ]}>
                    {method.type}
                  </Text>
                </View>
                
                <View style={styles.methodDetails}>
                  <Text style={[
                    styles.methodCost,
                    isDark
                      ? { color: theme.colors.ups.white, fontWeight: 800 }
                      : selectedMethod === method.id
                        ? { color: theme.colors.ups.brown, fontWeight: 800 }
                        : { color: theme.colors.text, fontWeight: 800 },
                  ]}>
                    {method.cost}
                  </Text>
                  {selectedMethod === method.id && (
                    <Check color={isDark ? theme.colors.ups.brown : theme.colors.ups.brown} size={20} />
                  )}
                </View>
              </View>
              
              <View style={styles.methodMeta}>
                <View style={styles.metaItem}>
                  <Clock color={theme.colors.textSecondary} size={16} />
                  <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
                    {method.deliveryDate} • {method.arrivalTime}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </Card>
        
        <Card style={styles.section} padding="large" elevation="small">
          <Text style={[styles.sectionTitle, theme.typography.h4]}>
            Pickup or Drop-off
          </Text>
          
          <View style={styles.optionGroup}>
            <TouchableOpacity
              style={[
                styles.optionCard,
                pickupOrDropoff === 'dropoff'
                  ? {
                      borderColor: isDark ? theme.colors.ups.yellow : theme.colors.ups.brown,
                    }
                  : {
                      borderColor: theme.colors.border,
                    },
                { backgroundColor: theme.colors.surface },
              ]}
              onPress={() => handlePickupToggle('dropoff')}
              activeOpacity={0.7}
            >
              <View style={styles.optionHeader}>
                <Text style={[
                  styles.optionTitle,
                  isDark
                    ? { color: theme.colors.ups.white, fontWeight: 700 }
                    : pickupOrDropoff === 'dropoff'
                      ? { color: theme.colors.ups.brown, fontWeight: 700 }
                      : { color: theme.colors.text, fontWeight: 700 },
                ]}>
                  Drop-off
                </Text>
                <Text style={[
                  styles.optionPrice,
                  isDark
                    ? { color: theme.colors.ups.white, fontWeight: 800 }
                    : pickupOrDropoff === 'dropoff'
                      ? { color: theme.colors.ups.brown, fontWeight: 800 }
                      : { color: theme.colors.status.success, fontWeight: 800 },
                ]}>
                  FREE
                </Text>
              </View>
              <Text style={[styles.optionDescription, { color: theme.colors.textSecondary }]}>
                Drop off at any UPS location
              </Text>
              {pickupOrDropoff === 'dropoff' && (
                <Check color={isDark ? theme.colors.ups.brown : theme.colors.ups.brown} size={20} style={styles.optionCheck} />
              )}
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.optionCard,
                pickupOrDropoff === 'pickup'
                  ? {
                      borderColor: isDark ? theme.colors.ups.yellow : theme.colors.ups.brown,
                    }
                  : {
                      borderColor: theme.colors.border,
                    },
                { backgroundColor: theme.colors.surface },
              ]}
              onPress={() => handlePickupToggle('pickup')}
              activeOpacity={0.7}
            >
              <View style={styles.optionHeader}>
                <Text style={[
                  styles.optionTitle,
                  isDark
                    ? { color: theme.colors.ups.white, fontWeight: 700 }
                    : pickupOrDropoff === 'pickup'
                      ? { color: theme.colors.ups.brown, fontWeight: 700 }
                      : { color: theme.colors.text, fontWeight: 700 },
                ]}>
                  Schedule Pickup
                </Text>
                <Text style={[
                  styles.optionPrice,
                  isDark
                    ? { color: theme.colors.ups.white, fontWeight: 800 }
                    : pickupOrDropoff === 'pickup'
                      ? { color: theme.colors.ups.brown, fontWeight: 800 }
                      : { color: theme.colors.text, fontWeight: 800 },
                ]}>
                  $14.75
                </Text>
              </View>
              <Text style={[styles.optionDescription, { color: theme.colors.textSecondary }]}>
                We'll pick up from your location
              </Text>
              {pickupOrDropoff === 'pickup' && (
                <Check color={isDark ? theme.colors.ups.brown : theme.colors.ups.brown} size={20} style={styles.optionCheck} />
              )}
            </TouchableOpacity>
          </View>
        </Card>
        
        <Card style={styles.section} padding="large" elevation="small">
          <Text style={[styles.sectionTitle, theme.typography.h4]}>
            Additional Options
          </Text>
          
          <View style={styles.optionsList}>
            <TouchableOpacity
              style={styles.optionRow}
              onPress={() => handleOptionToggle('carbonOffset', !carbonOffset)}
              activeOpacity={0.7}
            >
              <View style={styles.optionRowContent}>
                <Text style={[styles.optionRowTitle, { color: theme.colors.text }]}>
                  Carbon Neutral Shipping
                </Text>
                <Text style={[styles.optionRowPrice, { color: theme.colors.textSecondary }]}>
                  +$0.20
                </Text>
              </View>
              <View style={[
                styles.checkbox,
                {
                  backgroundColor: carbonOffset ? theme.colors.ups.brown : 'transparent',
                  borderColor: theme.colors.border,
                }
              ]}>
                {carbonOffset && <Check color={theme.colors.ups.white} size={16} />}
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.optionRow}
              onPress={() => handleOptionToggle('requireSignature', !requireSignature)}
              activeOpacity={0.7}
            >
              <View style={styles.optionRowContent}>
                <Text style={[styles.optionRowTitle, { color: theme.colors.text }]}>
                  Signature Required
                </Text>
                <Text style={[styles.optionRowPrice, { color: theme.colors.textSecondary }]}>
                  +$7.20
                </Text>
              </View>
              <View style={[
                styles.checkbox,
                {
                  backgroundColor: requireSignature ? theme.colors.ups.brown : 'transparent',
                  borderColor: theme.colors.border,
                }
              ]}>
                {requireSignature && <Check color={theme.colors.ups.white} size={16} />}
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.optionRow}
              onPress={() => handleOptionToggle('requireAdultSignature', !requireAdultSignature)}
              activeOpacity={0.7}
            >
              <View style={styles.optionRowContent}>
                <Text style={[styles.optionRowTitle, { color: theme.colors.text }]}>
                  Adult Signature Required
                </Text>
                <Text style={[styles.optionRowPrice, { color: theme.colors.textSecondary }]}>
                  +$8.70
                </Text>
              </View>
              <View style={[
                styles.checkbox,
                {
                  backgroundColor: requireAdultSignature ? theme.colors.ups.brown : 'transparent',
                  borderColor: theme.colors.border,
                }
              ]}>
                {requireAdultSignature && <Check color={theme.colors.ups.white} size={16} />}
              </View>
            </TouchableOpacity>
          </View>
        </Card>
        
        <Card style={styles.totalCard} padding="large" elevation="medium">
          <View style={styles.totalRow}>
            <Text style={[styles.totalLabel, theme.typography.h4]}>
              Total Cost
            </Text>
            <Text style={[styles.totalAmount, { fontSize: 24, fontWeight: '800', color: isDark ? theme.colors.ups.yellow : theme.colors.ups.brown, lineHeight: 32 }]}>
              ${calculateTotal()}
            </Text>
          </View>
        </Card>
      </ScrollView>
      
      <View style={styles.buttonContainer}>
        <Button
          title="Continue to Payment"
          onPress={handleContinue}
          size="large"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    marginBottom: 8,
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
  methodCard: {
    borderRadius: 16,
    borderWidth: 3,
    padding: 20,
    marginBottom: 16,
  },
  methodHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  methodInfo: {
    flex: 1,
  },
  methodName: {
    fontSize: 17,
    fontWeight: 700,
    marginBottom: 6,
  },
  methodType: {
    fontSize: 12,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  methodDetails: {
    alignItems: 'flex-end',
    gap: 8,
  },
  methodCost: {
    fontSize: 20,
    fontWeight: 800,
  },
  methodMeta: {
    marginTop: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 14,
    fontWeight: 500,
  },
  optionGroup: {
    gap: 16,
  },
  optionCard: {
    borderRadius: 16,
    borderWidth: 3,
    padding: 20,
    position: 'relative',
  },
  optionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  optionTitle: {
    fontSize: 17,
    fontWeight: 700,
  },
  optionPrice: {
    fontSize: 16,
    fontWeight: 800,
  },
  optionDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  optionCheck: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  optionsList: {
    gap: 20,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionRowContent: {
    flex: 1,
  },
  optionRowTitle: {
    fontSize: 16,
    fontWeight: 600,
    marginBottom: 4,
  },
  optionRowPrice: {
    fontSize: 14,
    fontWeight: 500,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalCard: {
    marginBottom: 24,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    // Uses theme.typography.h4
  },
  totalAmount: {
    // Uses theme.typography.h3 with brown color
  },
  buttonContainer: {
    padding: 16,
    paddingTop: 8,
  },
});