import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Alert,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';
import { useShipmentStore } from '../store/shipmentStore';
import { CurrentShipment } from '../types/shipment';
import { voiceQuestions } from '../constants/mockData';
import { validateShipmentData } from '../utils/validation';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

export default function ReviewShipmentScreen() {
  const router = useRouter();
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  const currentShipment = useShipmentStore((state) => state.currentShipment);
  const updateCurrentShipment = useShipmentStore((state) => state.updateCurrentShipment);
  
  // Initialize all required fields if currentShipment is empty
  useEffect(() => {
    if (!currentShipment || Object.keys(currentShipment).length === 0) {
      const initialFields = {
        fromCountry: '',
        fromFullName: '',
        fromContactName: '',
        fromEmail: '',
        fromPhone: '',
        fromStreetAddress: '',
        fromCity: '',
        fromState: '',
        fromZipCode: '',
        toCountry: '',
        toFullName: '',
        toContactName: '',
        toEmail: '',
        toPhone: '',
        toStreetAddress: '',
        toCity: '',
        toState: '',
        toZipCode: '',
        packageContents: '',
        packageNickname: '',
        packageValue: '',
        packageWeight: '',
        packageDimensions: '',
        packagingType: 'standard',
        upsPackageType: '',
        carbonOffset: false,
        requireSignature: false,
        requireAdultSignature: false,
        pickupOrDropoff: 'dropoff',
        selectedShippingMethod: '',
        cardType: '',
        cardNumber: '',
        expirationDate: '',
        cvv: '',
        cardholderName: '',
        billingEqualsShipping: true,
      };
      Object.entries(initialFields).forEach(([field, value]) => {
        updateCurrentShipment(field, value);
      });
      console.log('Initialized currentShipment with all fields (review):', useShipmentStore.getState().currentShipment);
    }
  }, []);
  
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});
  
  const handleUpdateField = (field: keyof CurrentShipment, value: string) => {
    updateCurrentShipment(field, value);
    console.log('Current shipment after update (review):', useShipmentStore.getState().currentShipment);
    
    // Clear validation error for this field when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };
  
  const handleContinue = () => {
    // Validate all fields
    const errors = validateShipmentData(currentShipment);
    
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      
      // Show alert with first error
      const firstError = Object.values(errors)[0];
      Alert.alert(
        'Validation Error',
        firstError,
        [{ text: 'OK' }]
      );
      return;
    }
    
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    router.push('/shipping-method');
  };
  
  const handleGoBack = () => {
    router.back();
  };
  
  // Group questions by section, excluding Initial Information
  const sections = voiceQuestions
    .filter(question => question.section !== 'Initial Information')
    .reduce((acc, question) => {
      if (!acc[question.section]) {
        acc[question.section] = [];
      }
      acc[question.section].push(question);
      return acc;
    }, {} as Record<string, typeof voiceQuestions>);
  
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
            <Text style={[styles.title, theme.typography.h3]}>
              Review Your Shipment
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
              Please review and edit your shipment details before continuing
            </Text>
          </Card>
          
          {Object.entries(sections).map(([sectionName, questions]) => (
            <Card key={sectionName} style={styles.section} padding="large" elevation="small">
              <Text style={[styles.sectionTitle, theme.typography.h4]}>
                {sectionName}
              </Text>
              
              {questions.map((question) => {
                const value = currentShipment[question.field] as string || '';
                const label = question.question.replace(/^What (is|are) (the )?/, '').replace(/\?$/, '');
                const error = validationErrors[question.field];
                
                return (
                  <Input
                    key={question.id}
                    label={label}
                    value={value}
                    onChangeText={(text) => handleUpdateField(question.field, text)}
                    placeholder={question.example}
                    multiline={question.field.includes('Address')}
                    error={error}
                  />
                );
              })}
            </Card>
          ))}
        </ScrollView>
        
        <View style={styles.buttonContainer}>
          <Button
            title="Continue to Shipping Options"
            onPress={handleContinue}
            style={styles.button}
            size="large"
          />
          <Button
            title="Go Back to Voice Chat"
            variant="outline"
            onPress={handleGoBack}
            style={styles.button}
          />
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
  buttonContainer: {
    padding: 16,
    paddingTop: 8,
  },
  button: {
    marginBottom: 12,
  },
});