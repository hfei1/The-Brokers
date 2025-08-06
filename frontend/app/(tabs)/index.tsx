import React from 'react';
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
import { Package, ArrowRight, Mic, Clock, Shield } from 'lucide-react-native';
import { useThemeStore } from '../../store/themeStore';
import { createTheme } from '../../constants/theme';
import UPSLogo from '../../components/UPSLogo';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { useShipmentStore } from '../../store/shipmentStore';
import { useVoiceStore } from '../../store/voiceStore';

export default function HomeScreen() {
  const router = useRouter();
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  const resetCurrentShipment = useShipmentStore((state) => state.resetCurrentShipment);
  const resetVoiceChat = useVoiceStore((state) => state.resetVoiceChat);
  
  const handleStartShipment = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    // Reset any existing shipment data
    resetCurrentShipment();
    resetVoiceChat();
    
    // Navigate to voice chat screen
    router.push('/voice-chat');
  };
  
  const handleViewShipments = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    router.push('/history');
  };
  
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <UPSLogo size="large" style={{ width: 180, height: 180 }} />
          <Text style={[styles.shipWithVoice, { color: theme.colors.text }]}>Ship with Voice</Text>
          <Text style={[styles.shipWithVoiceSubtitle, { color: theme.colors.textSecondary }]}>Create shipments using voice commands - fast, easy, and hands-free</Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.heroCard, { backgroundColor: theme.colors.ups.brown }]}
          onPress={handleStartShipment}
          activeOpacity={0.9}
        >
          <View style={styles.heroContent}>
            <View style={[styles.micContainer, { backgroundColor: theme.colors.ups.yellow }]}>
              <Mic color={theme.colors.ups.brown} size={32} />
            </View>
            <View style={styles.heroText}>
              <Text style={[styles.heroTitle, { color: theme.colors.ups.white }]}>
                Start New Shipment
              </Text>
              <Text style={[styles.heroSubtitle, { color: theme.colors.ups.white }]}>
                Tap to begin speaking your shipment details
              </Text>
            </View>
            <ArrowRight color={theme.colors.ups.yellow} size={24} />
          </View>
        </TouchableOpacity>
        
        <View style={styles.quickActions}>
          <Button 
            title="View Shipment History" 
            onPress={handleViewShipments} 
            style={styles.actionButton}
            size="large"
            variant="secondary"
          />
        </View>
        
        <Card style={styles.infoCard} elevation="medium">
          <Text style={[styles.infoTitle, theme.typography.h4]}>
            How Voice Shipping Works
          </Text>
          
          <View style={styles.steps}>
            {[
              {
                number: '1',
                title: 'Speak Your Details',
                description: 'Answer questions about sender, receiver, and package information',
                icon: Mic
              },
              {
                number: '2',
                title: 'Review & Edit',
                description: 'Check all details and make any necessary corrections',
                icon: Package
              },
              {
                number: '3',
                title: 'Choose Shipping',
                description: 'Select your preferred shipping method and options',
                icon: Clock
              },
              {
                number: '4',
                title: 'Confirm & Ship',
                description: 'Complete payment and get your tracking number',
                icon: Shield
              }
            ].map((step, index) => {
              const IconComponent = step.icon;
              return (
                <View key={index} style={styles.step}>
                  <View style={[styles.stepNumber, { backgroundColor: theme.colors.ups.yellow }]}>
                    <Text style={[styles.stepNumberText, { color: theme.colors.ups.brown }]}>
                      {step.number}
                    </Text>
                  </View>
                  <View style={styles.stepIcon}>
                    <IconComponent color={theme.colors.ups.yellow} size={20} />
                  </View>
                  <View style={styles.stepContent}>
                    <Text style={[styles.stepTitle, { color: theme.colors.text }]}>
                      {step.title}
                    </Text>
                    <Text style={[styles.stepDescription, { color: theme.colors.textSecondary }]}>
                      {step.description}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </Card>
        
        <View style={styles.features}>
          <Card style={styles.featureCard} elevation="small">
            <Package color={theme.colors.ups.yellow} size={32} />
            <Text style={[styles.featureTitle, { color: theme.colors.text }]}>
              Fast & Accurate
            </Text>
            <Text style={[styles.featureDescription, { color: theme.colors.textSecondary }]}>
              Voice recognition ensures quick and precise data entry
            </Text>
          </Card>
          
          <Card style={styles.featureCard} elevation="small">
            <Mic color={theme.colors.ups.yellow} size={32} />
            <Text style={[styles.featureTitle, { color: theme.colors.text }]}>
              Hands-Free
            </Text>
            <Text style={[styles.featureDescription, { color: theme.colors.textSecondary }]}>
              Create shipments while multitasking or on the go
            </Text>
          </Card>
        </View>
        
        <Text style={[styles.footer, { color: theme.colors.textSecondary }]}>
          © 2025 United Parcel Service of America, Inc.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    marginTop: 20,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  heroCard: {
    borderRadius: 20,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 28,
  },
  micContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  heroText: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  heroSubtitle: {
    fontSize: 15,
    opacity: 0.9,
    lineHeight: 20,
  },
  quickActions: {
    marginBottom: 32,
  },
  actionButton: {
    marginBottom: 16,
  },
  infoCard: {
    marginBottom: 32,
  },
  infoTitle: {
    marginBottom: 24,
    textAlign: 'center',
  },
  steps: {
    gap: 20,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    fontSize: 16,
    fontWeight: '800',
  },
  stepIcon: {
    marginRight: 16,
    marginTop: 4,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 6,
  },
  stepDescription: {
    fontSize: 15,
    lineHeight: 22,
  },
  features: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 40,
  },
  featureCard: {
    flex: 1,
    alignItems: 'center',
    padding: 24,
  },
  featureTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
  },
  shipWithVoice: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 16,
    textAlign: 'center',
  },
  shipWithVoiceSubtitle: {
    fontSize: 16,
    fontWeight: '400',
    marginTop: 8,
    textAlign: 'center',
    maxWidth: 320,
  },
});