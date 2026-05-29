import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity,  StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, Ticket } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { MotiView } from 'moti';
import NetInfo from '@react-native-community/netinfo';
import OfflinePlaceholder from '../components/OfflinePlaceholder';
import { useEffect, useState } from 'react';

const RideHistoryScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const { bookings, fetchBookings } = useCart();
    const [isConnected, setIsConnected] = useState(true);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            setIsConnected(state.isConnected);
        });
        return () => unsubscribe();
    }, []);

    const displayData = bookings.length > 0 ? bookings : [
        { id: '1', name: '2D Theatre', date: 'Feb 5, 2026', price: '₹100', status: 'Completed' },
        { id: '2', name: 'Giant Wheel', date: 'Feb 1, 2026', price: '₹150', status: 'Completed' },
        { id: '3', name: 'Bumper Cars', date: 'Jan 28, 2026', price: '₹120', status: 'Completed' },
    ];

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <StatusBar barStyle="light-content" />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ChevronLeft color="#FFF" size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Bookings</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {bookings.length === 0 && !isConnected ? (
                    <OfflinePlaceholder onRetry={fetchBookings} />
                ) : (
                    displayData.map((ride, index) => (
                        <MotiView
                            key={ride.id}
                            from={{ opacity: 0, translateY: 10 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ delay: index * 100 }}
                            style={styles.historyItem}
                        >
                            <View style={styles.historyIcon}>
                                <Ticket color="#D9FF3F" size={20} />
                            </View>
                            <View style={styles.historyDetails}>
                                <Text style={styles.historyName}>{ride.name}</Text>
                                <Text style={styles.historyDate}>{ride.date}</Text>
                            </View>
                            <View style={styles.historyPriceContainer}>
                                <Text style={styles.historyPrice}>{ride.price}</Text>
                                <Text style={styles.historyStatus}>{ride.status}</Text>
                            </View>
                        </MotiView>
                    ))
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#000',
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
    },
    scrollContent: {
        padding: 20,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#111',
        padding: 15,
        borderRadius: 15,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#222',
    },
    historyIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#333',
    },
    historyDetails: {
        flex: 1,
        marginLeft: 15,
    },
    historyName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#FFF',
    },
    historyDate: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    historyPriceContainer: {
        alignItems: 'flex-end',
    },
    historyPrice: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFF',
    },
    historyStatus: {
        fontSize: 10,
        color: '#4CAF50',
        fontWeight: 'bold',
        marginTop: 2,
    },
});

export default RideHistoryScreen;


