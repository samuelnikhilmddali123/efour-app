import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
    StyleSheet, Text, View, TouchableOpacity, Dimensions, TextInput, FlatList, ActivityIndicator, RefreshControl
} from 'react-native';
import { Image } from 'expo-image';
import { Search, Star, Bell, Mic, Heart, Zap, User } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../utils/api';
import OfflinePlaceholder from '../components/OfflinePlaceholder';

const { width } = Dimensions.get('window');
const COLUMN_COUNT = 2;
const GAP = 16;
const PADDING = 16;
const CARD_WIDTH = (width - (PADDING * 2) - GAP) / COLUMN_COUNT;
const CARD_HEIGHT = 280;

const FILTER_CHIPS = ['All', 'Thrill', 'Family', 'Kids', 'VR', 'Top Rated', 'Open Now'];

const HomeScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { user } = useAuth();
    const { addToCart } = useCart();

    const [searchQuery, setSearchQuery] = useState('');
    const [rides, setRides] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);
    const [activeFilter, setActiveFilter] = useState('All');
    const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

    const bannerScrollRef = useRef(null);

    useEffect(() => {
        fetchRides();
    }, []);

    // Auto-scroll banners (uses all rides)
    const bannerRides = rides;

    useEffect(() => {
        if (bannerRides.length === 0) return;
        const interval = setInterval(() => {
            const nextIndex = (currentBannerIndex + 1) % bannerRides.length;
            if (bannerScrollRef.current) {
                bannerScrollRef.current.scrollToIndex({
                    index: nextIndex,
                    animated: true,
                });
            }
            setCurrentBannerIndex(nextIndex);
        }, 3500);
        return () => clearInterval(interval);
    }, [currentBannerIndex, bannerRides.length]);

    const fetchRides = async () => {
        try {
            setError(null);
            const data = await api.get('/api/e4/rides');
            const formattedRides = (data.rides || data).map((ride, index) => {
                const id = ride.id || ride._id;
                let title = ride.name || ride.title;
                if (id == 1) title = "MEGA COMBO ADULTS";
                if (id == 2) title = "MEGA COMBO CHILD";

                return {
                    ...ride,
                    id,
                    title,
                    price: ride.price ? `₹${ride.price}` : '₹' + (100 + (index * 50)),
                    rating: (4.0 + (index % 10) * 0.1).toFixed(1),
                    duration: `${10 + (index * 5)} mins`,
                    distance: `${(1.2 + (index * 0.4)).toFixed(1)} km`,
                    popularity: index < 3 ? 'High Demand' : 'Trending',
                    imageSource: ride.image ? { uri: ride.image.trim() } : { uri: `https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop&sig=${index}` }
                };
            });
            setRides(formattedRides);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchRides();
    }, []);

    const handleBook = (item) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        addToCart({ ...item, quantity: 1, type: 'ride' });
    };

    const handleScroll = (event) => {
        const slideSize = event.nativeEvent.layoutMeasurement.width;
        const index = event.nativeEvent.contentOffset.x / slideSize;
        const roundIndex = Math.round(index);
        if (currentBannerIndex !== roundIndex) {
            setCurrentBannerIndex(roundIndex);
        }
    };

    // Filter logic
    const filteredRides = rides.filter(ride => {
        if (searchQuery) {
            return ride.title.toLowerCase().includes(searchQuery.toLowerCase());
        }
        return true; // Simplified for dummy data
    });

    const renderHeader = () => (
        <LinearGradient
            colors={['rgba(254, 193, 5, 0.1)', 'transparent']}
            style={[styles.headerGradient, { paddingTop: insets.top + 10 }]}
        >
            <View style={styles.topBar}>
                <View style={styles.locationWrap}>
                    <Image
                        source={require('../E4LOGOr.png')}
                        style={{ width: 120, height: 40, marginBottom: 4 }}
                        contentFit="contain"
                    />
                </View>

                <View style={styles.rightControls}>

                    <TouchableOpacity
                        style={styles.profileButton}
                        onPress={() => navigation.navigate('Profile')}
                    >
                        {user?.avatar ? (
                            <Image source={{ uri: user.avatar }} style={styles.avatarImage} contentFit="cover" />
                        ) : user && !user.isGuest ? (
                            <View style={styles.avatarPlaceholder}>
                                <Text style={styles.avatarText}>{user.name?.charAt(0)}</Text>
                            </View>
                        ) : (
                            <User size={20} color="#FFF" />
                        )}
                    </TouchableOpacity>
                </View>
            </View>

            {/* Floating Search Bar */}
            <View style={styles.searchContainer}>
                <Search color="#00D1FF" size={20} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search rides, combos, arcade..."
                    placeholderTextColor="#666"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>
        </LinearGradient>
    );

    const renderBanners = () => {
        if (bannerRides.length === 0) return null;

        return (
            <View style={styles.bannerSection}>
                <FlatList
                    ref={bannerScrollRef}
                    data={bannerRides}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onScroll={handleScroll}
                    scrollEventThrottle={16}
                    contentContainerStyle={styles.bannerScroll}
                    snapToInterval={width - 32 + 16} // card width + gap
                    decelerationRate="fast"
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.bannerCard}
                            activeOpacity={0.9}
                            onPress={() => handleBook(item)}
                        >
                            <Image source={item.imageSource} style={StyleSheet.absoluteFill} contentFit="cover" />
                            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.9)']} style={styles.bannerGradient}>
                            </LinearGradient>
                        </TouchableOpacity>
                    )}
                    keyExtractor={item => item.id.toString()}
                />

                {/* Pagination Dots */}
                <View style={styles.paginationContainer}>
                    {bannerRides.map((_, i) => (
                        <View
                            key={i}
                            style={[
                                styles.dot,
                                currentBannerIndex === i ? styles.activeDot : null
                            ]}
                        />
                    ))}
                </View>
            </View>
        );
    };

    const renderGridCard = ({ item }) => (
        <MotiView
            from={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 400 }}
            style={styles.gridCardWrapper}
        >
            <TouchableOpacity activeOpacity={0.95} style={styles.gridCardInner}>
                {/* Image Dominates (70% Height) */}
                <View style={styles.cardImageContainer}>
                    <Image source={item.imageSource} style={StyleSheet.absoluteFill} contentFit="cover" transition={300} />
                    <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={StyleSheet.absoluteFill} />


                </View>

                {/* Text & Button Area (Below Image) */}
                <View style={styles.cardContent}>
                    <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>

                    <View style={styles.cardFooter}>
                        <Text style={styles.cardPrice}>{item.price}</Text>
                        <TouchableOpacity
                            style={styles.bookButtonPill}
                            onPress={() => handleBook(item)}
                        >
                            <Text style={styles.bookButtonText}>BOOK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        </MotiView>
    );

    if (loading && rides.length === 0) {
        return (
            <View style={[styles.container, styles.centerContent]}>
                <ActivityIndicator size="large" color="#00D1FF" />
            </View>
        );
    }

    if (!loading && error && rides.length === 0) {
        return <OfflinePlaceholder onRetry={fetchRides} />;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={filteredRides}
                keyExtractor={item => item.id.toString()}
                numColumns={COLUMN_COUNT}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.mainScroll}
                columnWrapperStyle={styles.columnWrapper}
                ListHeaderComponent={
                    <>
                        {renderHeader()}
                        {renderBanners()}
                    </>
                }
                ListFooterComponent={<View style={{ height: 120 }} />}
                renderItem={renderGridCard}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#00D1FF" />
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0A0A', // Matte Black
    },
    centerContent: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    mainScroll: {
        flexGrow: 1,
        paddingBottom: 24,
    },
    headerGradient: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    locationWrap: {
        flex: 1,
    },
    rightControls: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.08)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeDot: {
        position: 'absolute',
        top: 10,
        right: 12,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#FF3B30',
        borderWidth: 1,
        borderColor: '#0A0A0A',
    },
    profileButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.08)',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },
    avatarPlaceholder: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFD700',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1A1A1A',
        height: 56,
        borderRadius: 28,
        paddingHorizontal: 20,
        borderWidth: 1,
        borderColor: 'rgba(0, 209, 255, 0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
    },
    searchInput: {
        flex: 1,
        marginLeft: 12,
        color: '#FFF',
        fontSize: 15,
        fontWeight: '500',
    },
    searchDivider: {
        width: 1,
        height: 24,
        backgroundColor: '#333',
        marginHorizontal: 12,
    },
    bannerSection: {
        marginBottom: 20,
    },
    bannerScroll: {
        paddingHorizontal: 16,
        gap: 16,
    },
    bannerCard: {
        width: width - 32,
        height: 200,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: '#1A1A1A',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 15,
    },
    bannerGradient: {
        flex: 1,
        justifyContent: 'flex-end',
        padding: 20,
    },
    bannerOfferBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#00D1FF',
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        marginBottom: 12,
        gap: 4,
    },
    bannerOfferText: {
        color: '#000',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1,
    },
    bannerTitle: {
        color: '#FFF',
        fontSize: 26,
        fontWeight: '900',
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    bannerSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        fontWeight: '600',
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 16,
        gap: 6,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#444',
    },
    activeDot: {
        width: 18,
        backgroundColor: '#00D1FF',
    },
    chipsSection: {
        marginBottom: 24,
    },
    chipsScroll: {
        paddingHorizontal: 16,
        gap: 12,
    },
    chipItem: {
        backgroundColor: '#1A1A1A',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#2A2A2A',
    },
    chipItemActive: {
        backgroundColor: 'rgba(0, 209, 255, 0.1)',
        borderColor: '#00D1FF',
    },
    chipText: {
        color: '#888',
        fontSize: 14,
        fontWeight: '600',
    },
    chipTextActive: {
        color: '#00D1FF',
        fontWeight: '800',
    },
    columnWrapper: {
        justifyContent: 'space-between',
        paddingHorizontal: PADDING,
        marginBottom: GAP,
    },
    gridCardWrapper: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 6,
    },
    gridCardInner: {
        flex: 1,
        backgroundColor: '#111', // Matte black cards
        borderRadius: 24,
        overflow: 'hidden',
    },
    cardImageContainer: {
        width: '100%',
        height: '70%',
        backgroundColor: '#1A1A1A',
    },
    cardTopBadges: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
    },
    glassBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 4,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
    },
    glassBadgeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    glassFavorite: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
    },
    cardBottomOverlays: {
        position: 'absolute',
        bottom: 10,
        left: 10,
        right: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    durationText: {
        color: '#FFF',
        fontSize: 11,
        fontWeight: 'bold',
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    cardContent: {
        flex: 1,
        padding: 12,
        justifyContent: 'space-between',
    },
    cardTitle: {
        color: '#FFF',
        fontSize: 15,
        fontWeight: '900',
        letterSpacing: -0.2,
    },
    cardSubtitle: {
        color: '#888',
        fontSize: 11,
        fontWeight: '500',
        marginTop: 2,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardPrice: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '900',
    },
    bookButtonPill: {
        backgroundColor: '#FF5A2A',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 16,
    },
    bookButtonText: {
        color: '#FFF',
        fontSize: 11,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
});

export default HomeScreen;
