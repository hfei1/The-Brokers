import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Package, ChevronRight } from 'lucide-react-native';
import { useThemeStore } from '../store/themeStore';
import { createTheme } from '../constants/theme';
import { Shipment, ShipmentStatus } from '../types/shipment';
import { formatDate } from '../utils/dateUtils';

interface ShipmentCardProps {
  shipment: Shipment;
  onPress: (shipment: Shipment) => void;
}

export default function ShipmentCard({ shipment, onPress }: ShipmentCardProps) {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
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
    <TouchableOpacity 
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.ups.brown,
        }
      ]}
      onPress={() => onPress(shipment)}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Package color={theme.colors.ups.brown} size={24} />
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.receiverName, { color: theme.colors.text }]}>
          {shipment.shipTo.fullName}
        </Text>
        <Text style={[styles.shipmentId, { color: theme.colors.textSecondary }]}>
          {shipment.id}
        </Text>
        <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
          {formatDate(shipment.createdAt)}
        </Text>
        
        <View style={styles.statusContainer}>
          <View 
            style={[
              styles.statusDot, 
              { backgroundColor: getStatusColor() }
            ]} 
          />
          <Text style={[styles.statusText, { color: getStatusColor() }]}>
            {shipment.status}
          </Text>
        </View>
      </View>
      
      <View style={styles.chevronContainer}>
        <ChevronRight color={theme.colors.textSecondary} size={20} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  iconContainer: {
    marginRight: 16,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  receiverName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  shipmentId: {
    fontSize: 14,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  chevronContainer: {
    justifyContent: 'center',
  },
});