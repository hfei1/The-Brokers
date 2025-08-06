import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { CheckCircle, Package, Calendar, MapPin } from 'lucide-react-native';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';
import { useShipmentStore } from '../store/shipmentStore';
import { formatDateTime } from '../utils/dateUtils';
import Card from '../components/Card';
import Button from '../components/Button';

export default function ConfirmationScreen() {
  const router = useRouter();
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  const shipmentHistory = useShipmentStore((state) => state.shipmentHistory);
  const latestShipment = shipmentHistory[0];
  
  useEffect(() => {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, []);
  
  const handleViewShipments = () => {
    router.push('/(tabs)/history');
  };
  
  const handleNewShipment = () => {
    router.push('/(tabs)/');
  };
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom']}>
      <ScrollView 
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.successSection}>
          <View style={[styles.iconContainer, { backgroundColor: theme.colors.ups.brown }]}>
            <CheckCircle color={theme.colors.ups.yellow} size={60} />
          </View>
          
          <Text style={[styles.title, theme.typography.h2]}>
            Shipment Created!
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
            Your package is ready to ship
          </Text>
        </View>
        
        <Card style={styles.trackingCard} padding="large" elevation="medium">
          <Text style={[styles.trackingLabel, { color: theme.colors.textSecondary }]}>
            Tracking Number
          </Text>
          <Text style={[
            styles.trackingNumber,
            { fontSize: 24, lineHeight: 32, fontWeight: 600, color: isDark ? theme.colors.ups.yellow : theme.colors.ups.brown }
          ]}>
            {latestShipment?.id || 'SHP12345'}
          </Text>
        </Card>
        
        <Card style={styles.detailsCard} padding="large" elevation="small">
          <Text style={[styles.sectionTitle, theme.typography.h4]}>
            Shipment Details
          </Text>
          
          <View style={styles.detailRow}>
            <MapPin color={theme.colors.textSecondary} size={20} />
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>
                From
              </Text>
              <Text style={[styles.detailValue, { color: theme.colors.text }]}>
                {latestShipment?.shipFrom.fullName || 'John Smith'}
              </Text>
              <Text style={[styles.detailAddress, { color: theme.colors.textSecondary }]}>
                {latestShipment?.shipFrom.city || 'Seattle'}, {latestShipment?.shipFrom.state || 'WA'}
              </Text>
            </View>
          </View>
          
          <View style={styles.detailRow}>
            <MapPin color={theme.colors.textSecondary} size={20} />
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>
                To
              </Text>
              <Text style={[styles.detailValue, { color: theme.colors.text }]}>
                {latestShipment?.shipTo.fullName || 'Jane Doe'}
              </Text>
              <Text style={[styles.detailAddress, { color: theme.colors.textSecondary }]}>
                {latestShipment?.shipTo.city || 'San Francisco'}, {latestShipment?.shipTo.state || 'CA'}
              </Text>
            </View>
          </View>
          
          <View style={styles.detailRow}>
            <Package color={theme.colors.textSecondary} size={20} />
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>
                Package
              </Text>
              <Text style={[styles.detailValue, { color: theme.colors.text }]}>
                {latestShipment?.packageDetails.contents || 'Electronics'}
              </Text>
              <Text style={[styles.detailAddress, { color: theme.colors.textSecondary }]}>
                {latestShipment?.packageDetails.weight || '5.2 lbs'} • {latestShipment?.packageDetails.dimensions || '12 x 8 x 6 inches'}
              </Text>
            </View>
          </View>
          
          <View style={styles.detailRow}>
            <Calendar color={theme.colors.textSecondary} size={20} />
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>
                Service
              </Text>
              <Text style={[styles.detailValue, { color: theme.colors.text }]}>
                {latestShipment?.shippingMethod.name || 'UPS 2nd Day Air'}
              </Text>
              <Text style={[styles.detailAddress, { color: theme.colors.textSecondary }]}>
                Delivery by {latestShipment?.shippingMethod.deliveryDate || '2025-07-16'}
              </Text>
            </View>
          </View>
        </Card>
        
        <Card style={styles.statusCard} padding="large" elevation="small">
          <View style={styles.statusHeader}>
            <View style={[styles.statusDot, { backgroundColor: theme.colors.status.warning }]} />
            <Text style={[styles.statusText, { color: theme.colors.text }]}>
              PENDING
            </Text>
          </View>
          <Text style={[styles.statusDescription, { color: theme.colors.textSecondary }]}>
            Your shipment has been created and is pending processing. You'll receive updates as your package moves through our network.
          </Text>
        </Card>
        
        <Text style={[styles.footer, { color: theme.colors.textSecondary }]}>
          Created on {formatDateTime(latestShipment?.createdAt || new Date())}
        </Text>
      </ScrollView>
      
      <View style={styles.buttonContainer}>
        <Button
          title="View All Shipments"
          onPress={handleViewShipments}
          style={styles.button}
          size="large"
        />
        <Button
          title="Create New Shipment"
          variant="outline"
          onPress={handleNewShipment}
          style={styles.button}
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
  successSection: {
    alignItems: 'center',
    marginBottom: 40,
    paddingVertical: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 17,
    lineHeight: 24,
  },
  trackingCard: {
    marginBottom: 32,
    alignItems: 'center',
  },
  trackingLabel: {
    fontSize: 14,
    marginBottom: 12,
    fontWeight: 600,
  },
  trackingNumber: {
    textAlign: 'center',
  },
  detailsCard: {
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
    gap: 16,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: 700,
    textTransform: 'uppercase',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  detailValue: {
    fontSize: 17,
    fontWeight: 700,
    marginBottom: 4,
  },
  detailAddress: {
    fontSize: 15,
    lineHeight: 20,
  },
  statusCard: {
    marginBottom: 40,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 17,
    fontWeight: 700,
  },
  statusDescription: {
    fontSize: 15,
    lineHeight: 22,
  },
  buttonContainer: {
    padding: 16,
    paddingTop: 8,
  },
  button: {
    marginBottom: 12,
  },
  footer: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 32,
  },
});