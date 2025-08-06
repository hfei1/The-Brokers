import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Package } from 'lucide-react-native';
import { useThemeStore } from '../../store/themeStore';
import { createTheme } from '../../constants/theme';
import { useShipmentStore } from '../../store/shipmentStore';
import { Shipment } from '../../types/shipment';
import Card from '../../components/Card';
import ShipmentCard from '../../components/ShipmentCard';
import ShipmentDetailModal from '../../components/ShipmentDetailModal';

export default function HistoryScreen() {
  const isDark = useThemeStore((state) => state.isDark);
  const theme = createTheme(isDark);
  
  const shipmentHistory = useShipmentStore((state) => state.shipmentHistory);
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  
  const handleShipmentPress = (shipment: Shipment) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    setSelectedShipment(shipment);
    setModalVisible(true);
  };
  
  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedShipment(null);
  };
  
  const renderEmptyState = () => (
    <Card style={styles.emptyContainer} padding="large" elevation="small">
      <View style={[styles.emptyIconContainer, { backgroundColor: theme.colors.surface }]}>
        <Package color={theme.colors.ups.brown} size={48} />
      </View>
      <Text style={[styles.emptyTitle, theme.typography.h4]}>
        No Shipments Yet
      </Text>
      <Text style={[styles.emptyDescription, { color: theme.colors.textSecondary }]}>
        Your shipment history will appear here once you create a shipment using the voice assistant.
      </Text>
    </Card>
  );
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom']}>
      <Card style={styles.header} padding="large" elevation="small">
        <Text style={[styles.title, theme.typography.h3]}>
          Shipment History
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          {shipmentHistory.length} {shipmentHistory.length === 1 ? 'shipment' : 'shipments'} total
        </Text>
      </Card>
      
      <FlatList
        data={shipmentHistory}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ShipmentCard 
            shipment={item} 
            onPress={handleShipmentPress} 
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />
      
      <ShipmentDetailModal
        shipment={selectedShipment}
        visible={modalVisible}
        onClose={handleCloseModal}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    margin: 16,
    marginBottom: 8,
  },
  title: {
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  emptyTitle: {
    marginBottom: 16,
    textAlign: 'center',
  },
  emptyDescription: {
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
});