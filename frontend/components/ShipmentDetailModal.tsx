import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Modal, 
  TouchableOpacity, 
  ScrollView,
  Platform,
} from 'react-native';
import { X } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';
import { Shipment, ShipmentStatus } from '../types/shipment';
import { formatDateTime } from '../utils/dateUtils';
import Card from './Card';
import Button from './Button';

interface ShipmentDetailModalProps {
  shipment: Shipment | null;
  visible: boolean;
  onClose: () => void;
}

export default function ShipmentDetailModal({ 
  shipment, 
  visible, 
  onClose 
}: ShipmentDetailModalProps) {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  const handleClose = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onClose();
  };
  
  if (!shipment) return null;
  
  const getStatusColor = () => {
    switch (shipment.status) {
      case ShipmentStatus.SENT:
        return theme.colors.status.success;
      case ShipmentStatus.PENDING:
        return theme.colors.status.warning;
      case ShipmentStatus.FAILED:
        return theme.colors.status.error;
      default:
        return theme.colors.textSecondary;
    }
  };
  
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.background }]}>
          <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              Shipment Details
            </Text>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={handleClose}
            >
              <X color={theme.colors.textSecondary} size={24} />
            </TouchableOpacity>
          </View>
          
          <View style={[styles.trackingContainer, { backgroundColor: theme.colors.ups.brown }]}>
            <Text style={[styles.trackingLabel, { color: theme.colors.ups.white }]}>
              Tracking Number
            </Text>
            <Text style={[styles.trackingId, { color: theme.colors.ups.white }]}>
              {shipment.id}
            </Text>
          </View>
          
          <View style={[styles.statusContainer, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.statusLabel, { color: theme.colors.text }]}>
              Status
            </Text>
            <View style={[styles.statusBadge, { backgroundColor: theme.colors.card }]}>
              <View 
                style={[
                  styles.statusDot, 
                  { backgroundColor: getStatusColor() }
                ]} 
              />
              <Text style={[
                styles.statusText,
                { color: getStatusColor() }
              ]}>
                {shipment.status}
              </Text>
            </View>
          </View>
          
          <ScrollView style={styles.scrollContainer}>
            <Card style={styles.section} padding="large">
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                Sender Information
              </Text>
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Name
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.shipFrom.fullName}
                </Text>
              </View>
              
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Address
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.shipFrom.streetAddress}
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.shipFrom.city}, {shipment.shipFrom.state} {shipment.shipFrom.zipCode}
                </Text>
              </View>
            </Card>
            
            <Card style={styles.section} padding="large">
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                Receiver Information
              </Text>
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Name
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.shipTo.fullName}
                </Text>
              </View>
              
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Address
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.shipTo.streetAddress}
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.shipTo.city}, {shipment.shipTo.state} {shipment.shipTo.zipCode}
                </Text>
              </View>
            </Card>
            
            <Card style={styles.section} padding="large">
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                Package Information
              </Text>
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Contents
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.packageDetails.contents}
                </Text>
              </View>
              
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Weight & Dimensions
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.packageDetails.weight} • {shipment.packageDetails.dimensions}
                </Text>
              </View>
              
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Value
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.packageDetails.value}
                </Text>
              </View>
            </Card>
            
            <Card style={styles.section} padding="large">
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                Shipping Information
              </Text>
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Service
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.shippingMethod.name}
                </Text>
              </View>
              
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Delivery Date
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.shippingMethod.deliveryDate} • {shipment.shippingMethod.arrivalTime}
                </Text>
              </View>
              
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Total Cost
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {shipment.totalCost}
                </Text>
              </View>
              
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: theme.colors.textSecondary }]}>
                  Created
                </Text>
                <Text style={[styles.fieldValue, { color: theme.colors.text }]}>
                  {formatDateTime(shipment.createdAt)}
                </Text>
              </View>
            </Card>
          </ScrollView>
          
          <View style={[styles.footer, { borderTopColor: theme.colors.border }]}>
            <Button 
              title="Close" 
              variant="outline" 
              onPress={handleClose} 
              style={styles.button}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxHeight: '90%',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    padding: 4,
  },
  trackingContainer: {
    padding: 20,
  },
  trackingLabel: {
    fontSize: 14,
    opacity: 0.8,
  },
  trackingId: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
  },
  statusContainer: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  scrollContainer: {
    padding: 20,
    paddingTop: 0,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  field: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  fieldValue: {
    fontSize: 16,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  button: {
    width: '100%',
  },
});