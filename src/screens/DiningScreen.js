import React, { useState, useCallback } from 'react';
import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity, StatusBar, Dimensions, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Clock, MapPin, ChevronRight, Star } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import PageFooter from '../components/PageFooter';

const { width } = Dimensions.get('window');

const EXPERIENCES = [];

const DiningScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1500);
    }, []);

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            <Image
                source={require('../Untitled design.png')}
                style={{ width: 120, height: 40, marginBottom: 16 }}
                resizeMode="contain"
            />
            <Text style={styles.headerTitle}>Experiences</Text>
            <Text style={styles.headerSubtitle}>Discover curated dining and entertainment options.</Text>
        </View>
    );

    const renderCard = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
        >
            <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.cardGradient} />

            <View style={styles.cardContent}>
                <View style={styles.topRow}>
                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>{item.category}</Text>
                    </View>
                    <View style={styles.ratingBadge}>
                        <Star size={12} color="#000" fill="#000" />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                </View>

                <View style={styles.bottomRow}>
                    <View>
                        <Text style={styles.cardTitle}>{item.name}</Text>
                        <View style={styles.timeRow}>
                            <Clock size={12} color="#D9FF3F" />
                            <Text style={styles.timeText}>{item.time}</Text>
                        </View>
                    </View>
                    <View style={styles.actionBtn}>
                        <ChevronRight size={20} color="#000" />
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <View style={[styles.safeArea, { paddingTop: insets.top }]}>
                <FlatList
                    data={EXPERIENCES}
                    renderItem={renderCard}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContent}
                    ListHeaderComponent={renderHeader}
                    ListFooterComponent={<View style={{ height: 100 }} />}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={{ alignItems: 'center', marginTop: 100 }}>
                            <Text style={{ color: '#888', fontSize: 16 }}>More experiences coming soon!</Text>
                        </View>
                    }
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#00D1FF" colors={["#00D1FF"]} />
                    }
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0A0A' },
    safeArea: { flex: 1 },
    headerContainer: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24 },
    headerTitle: { fontSize: 32, fontWeight: '900', color: '#FFF', letterSpacing: -1, marginBottom: 8 },
    headerSubtitle: { fontSize: 16, color: '#888', marginBottom: 24, lineHeight: 22 },
    filterRow: { flexDirection: 'row', gap: 12 },
    filterChip: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, backgroundColor: '#1A1A1A', borderWidth: 1, borderColor: '#2A2A2A' },
    filterChipActive: { backgroundColor: '#00D1FF', borderColor: '#00D1FF' },
    filterText: { color: '#888', fontSize: 14, fontWeight: '600' },
    filterTextActive: { color: '#000', fontWeight: 'bold' },
    listContent: { paddingBottom: 100 },
    card: { width: width - 40, height: 260, alignSelf: 'center', backgroundColor: '#1C1C1E', borderRadius: 28, marginBottom: 24, overflow: 'hidden', elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 15 },
    cardImage: { width: '100%', height: '100%' },
    cardGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%' },
    cardContent: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'space-between', padding: 20 },
    topRow: { flexDirection: 'row', justifyContent: 'space-between' },
    categoryBadge: { backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, backdropFilter: 'blur(10px)' },
    categoryText: { color: '#FFF', fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
    ratingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#00D1FF', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, gap: 4 },
    ratingText: { color: '#000', fontSize: 12, fontWeight: 'bold' },
    bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
    cardTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 8 },
    timeRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    timeText: { color: '#00D1FF', fontSize: 13, fontWeight: '600' },
    actionBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#00D1FF', justifyContent: 'center', alignItems: 'center' },
});

export default DiningScreen;
