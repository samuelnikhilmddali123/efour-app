import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    TextInput,
    Linking,
    Dimensions,
    Image,
    FlatList,
    RefreshControl
} from 'react-native';
import {
    MapPin,
    Phone,
    Clock,
    Car,
    Bus,
    Mail,
    ExternalLink,
    Send,
    User
} from 'lucide-react-native';

import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PageFooter from '../components/PageFooter';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');
const CYAN = '#FFD700';
const LIME = '#D9FF3F';

const VisitScreen = () => {

    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const { user } = useAuth();
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = () => {
        setRefreshing(true);
        // VisitScreen doesn't fetch data, but we'll simulate a refresh for UI consistency
        setTimeout(() => setRefreshing(false), 1000);
    };

    const openMaps = () => {
        const url = `https://www.google.com/maps/place/EFOUR/@16.7089304,81.0863275,17z/data=!3m1!4b1!4m6!3m5!1s0x3a36131a0e74054d:0x366c34d3c0b4589c!8m2!3d16.7089304!4d81.0889024!16s%2Fg%2F11wnjn71fc?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D`;
        Linking.openURL(url);
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <View style={styles.headerNav}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image
                        source={require('../Untitled design.png')}
                        style={{ width: 120, height: 40 }}
                        resizeMode="contain"
                    />
                </View>
                <TouchableOpacity
                    style={styles.profileButton}
                    onPress={() => navigation.navigate('Profile')}
                >
                    {user?.avatar ? (
                        <Image
                            source={{ uri: user.avatar }}
                            style={{ width: '100%', height: '100%', borderRadius: 20 }}
                        />
                    ) : user && !user.isGuest ? (
                        <View style={styles.avatarPlaceholder}>
                            <Text style={styles.avatarText}>{user.name?.charAt(0)}</Text>
                        </View>
                    ) : (
                        <User size={20} color="#FFF" />
                    )}
                </TouchableOpacity>

            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={CYAN}
                        colors={[CYAN]}
                    />
                }
            >
                {/* Hero Section */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    style={styles.hero}
                >
                    <Text style={styles.heroPreTitle}>VISIT Efour</Text>
                    <Text style={styles.heroTitle}>
                        Get in Touch With{"\n"}
                        <Text style={styles.cyanText}>The Efour.</Text>
                    </Text>
                    <View style={styles.cyanUnderline} />
                    <Text style={styles.heroDescription}>
                        Located at the heart of Eluru, Efour is easily accessible from any part of the city. We're right opposite the NEW RTC Bus Stand.
                    </Text>
                </MotiView>


                {/* Basic Info */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>BASIC INFO</Text>

                    <View style={styles.infoCard}>
                        <View style={styles.infoItem}>
                            <View style={styles.iconCircle}>
                                <MapPin color={CYAN} size={18} />
                            </View>
                            <View style={styles.infoTextContainer}>
                                <Text style={styles.infoLabel}>ADDRESS</Text>
                                <Text style={styles.infoValue}>BUS STAND, opp. NEW RTC, Ameenapet, Eluru, Andhra Pradesh 534006</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.infoItem}>
                            <View style={styles.iconCircle}>
                                <Phone color={CYAN} size={18} />
                            </View>
                            <TouchableOpacity style={styles.infoTextContainer} onPress={() => Linking.openURL('tel:07036923456')}>
                                <Text style={styles.infoLabel}>PHONE</Text>
                                <Text style={styles.infoValue}>070369 23456</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.infoItem}>
                            <View style={styles.iconCircle}>
                                <Clock color={CYAN} size={18} />
                            </View>
                            <View style={styles.infoTextContainer}>
                                <Text style={styles.infoLabel}>OPERATING HOURS</Text>
                                <Text style={styles.infoValue}>Daily: 9:00 AM – 11:00 PM</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Map Section */}
                <View style={[styles.section, { marginTop: 0 }]}>
                    <Text style={styles.sectionLabel}>MAP</Text>
                    <View style={styles.mapPlaceholder}>
                        <Image
                            source={require('../Screenshot 2026-05-23 144928.png')}
                            style={{ width: '100%', height: '100%' }}
                            resizeMode="contain"
                        />
                        <View style={{ ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)' }} />
                        <TouchableOpacity style={styles.mapButton} onPress={openMaps}>
                            <Text style={styles.mapButtonText}>OPEN IN MAPS</Text>
                            <ExternalLink color="#FFF" size={14} style={{ marginLeft: 8 }} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Transport Info */}
                <View style={styles.transportContainer}>
                    <View style={styles.transportItem}>
                        <View style={styles.transportHeader}>
                            <Car color="#FFF" size={20} />
                            <Text style={styles.transportTitle}>MANAGED PARKING</Text>
                        </View>
                        <Text style={styles.transportText}>Fixed rate of ₹30 for all vehicles.</Text>
                    </View>
                    <View style={styles.transportItem}>
                        <View style={styles.transportHeader}>
                            <Bus color="#FFF" size={20} />
                            <Text style={styles.transportTitle}>PUBLIC TRANSPORT</Text>
                        </View>
                        <Text style={styles.transportText}>Right opposite the main PNBS hub.</Text>
                    </View>
                </View>

                {/* Contact Form - Standout Orange Section */}
                <View style={styles.contactFormSection}>
                    <MotiView
                        from={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={styles.gradientCardWrapper}
                    >
                        <LinearGradient
                            colors={['#8A2387', '#E94057', '#F27121']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.gradientCard}
                        >
                            <Text style={styles.gradientCardTitle}>HAVE A QUESTION?</Text>
                            <Text style={styles.gradientCardSubtitle}>
                                Whether you're planning a large party or just want to know about today's special stall, our team is ready to help.
                            </Text>

                            <View style={styles.gradientDivider} />

                            <View style={styles.emailContainer}>
                                <Mail color="#fff" size={16} />
                                <Text style={styles.emailText}>hello@Efour.in</Text>
                            </View>

                            <View style={styles.form}>
                                <TextInput
                                    style={styles.whiteInput}
                                    placeholder="Full Name"
                                    placeholderTextColor="#999"
                                    value={form.name}
                                    onChangeText={t => setForm({ ...form, name: t })}
                                />
                                <TextInput
                                    style={styles.whiteInput}
                                    placeholder="Email Address"
                                    placeholderTextColor="#999"
                                    keyboardType="email-address"
                                    value={form.email}
                                    onChangeText={t => setForm({ ...form, email: t })}
                                />
                                <TextInput
                                    style={[styles.whiteInput, styles.textArea]}
                                    placeholder="Your Message"
                                    placeholderTextColor="#999"
                                    multiline
                                    numberOfLines={4}
                                    value={form.message}
                                    onChangeText={t => setForm({ ...form, message: t })}
                                />
                                <TouchableOpacity
                                    style={styles.limeButton}
                                    onPress={() => {
                                        if (!form.name || !form.email || !form.message) {
                                            alert("Please fill all fields.");
                                            return;
                                        }
                                        Linking.openURL(`mailto:hello@Efour.in?subject=Inquiry from ${form.name}&body=${form.message}`);
                                    }}
                                >
                                    <Text style={styles.limeButtonText}>SEND MESSAGE</Text>
                                    <Send color="#000" size={18} style={{ marginLeft: 10 }} />
                                </TouchableOpacity>
                            </View>
                        </LinearGradient>
                    </MotiView>
                </View>

                {/* Footer - Replaced with Shared Component */}
                <PageFooter />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    scrollContent: {
        paddingBottom: 0,
    },
    headerNav: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 10,
        backgroundColor: '#000',
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    logo: {
        width: 75,
        height: 35,
    },
    navBrand: {
        fontSize: 24,
        fontWeight: '900',
        color: '#FFF',
        marginLeft: 15,
        letterSpacing: -0.5,
    },
    hero: {
        padding: 24,
        paddingTop: 40,
        alignItems: 'center',
        textAlign: 'center', // Fix for center alignment
    },
    heroPreTitle: {
        fontSize: 12,
        fontWeight: '800',
        color: CYAN,
        letterSpacing: 2,
        marginBottom: 8,
    },
    heroTitle: {
        fontSize: 42,
        fontWeight: '900',
        color: '#FFF',
        lineHeight: 48,
        textAlign: 'center',
    },
    cyanText: {
        color: CYAN,
    },
    cyanUnderline: {
        width: 80,
        height: 6,
        backgroundColor: CYAN,
        marginTop: 15,
        marginBottom: 20,
        borderRadius: 3,
        alignSelf: 'center',
    },
    heroDescription: {
        fontSize: 16,
        color: '#AAA',
        lineHeight: 26,
        textAlign: 'center',
        paddingHorizontal: 10,
    },
    section: {
        padding: 20,
        marginTop: 20,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: '#999',
        letterSpacing: 2,
        marginBottom: 15,
    },
    infoCard: {
        backgroundColor: '#111',
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: '#222',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 5,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: CYAN + '15',
        justifyContent: 'center',
        alignItems: 'center',
    },
    infoTextContainer: {
        marginLeft: 15,
        flex: 1,
    },
    infoLabel: {
        fontSize: 11,
        color: '#999',
        fontWeight: '800',
        letterSpacing: 1,
    },
    infoValue: {
        fontSize: 15,
        color: '#FFF',
        fontWeight: '600',
        marginTop: 2,
        lineHeight: 22,
    },
    divider: {
        height: 1,
        backgroundColor: '#222',
        marginVertical: 4,
    },
    mapPlaceholder: {
        height: 300,
        backgroundColor: '#111',
        borderRadius: 24,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    mapMarker: {
        alignItems: 'center',
        backgroundColor: '#111',
        padding: 12,
        paddingRight: 20,
        borderRadius: 20,
        flexDirection: 'row',
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 15,
        elevation: 8,
    },
    markerCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#059669', // Teal-ish from logo
        justifyContent: 'center',
        alignItems: 'center',
    },
    markerText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    markerInfo: {
        marginLeft: 12,
    },
    markerTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: '#000',
    },
    markerSub: {
        fontSize: 11,
        color: '#AAA',
        fontWeight: '500',
    },
    mapButton: {
        position: 'absolute',
        bottom: 24,
        backgroundColor: '#4285F4',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 28,
        paddingVertical: 14,
        borderRadius: 30,
        shadowColor: '#4285F4',
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    mapButtonText: {
        color: '#FFF',
        fontWeight: '900',
        fontSize: 14,
        letterSpacing: 1,
    },
    transportContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        justifyContent: 'space-between',
        marginTop: 10,
    },
    transportItem: {
        width: '48%',
        backgroundColor: '#111',
        padding: 20,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#222',
    },
    transportHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    transportTitle: {
        fontSize: 11,
        fontWeight: '800',
        color: '#FFF',
        marginLeft: 8,
        letterSpacing: 0.5,
    },
    transportText: {
        fontSize: 12,
        color: '#AAA',
        lineHeight: 18,
        fontWeight: '500',
    },
    contactFormSection: {
        padding: 20,
        marginTop: 30,
        marginBottom: 40,
    },
    gradientCardWrapper: {
        borderRadius: 32,
        shadowColor: '#E94057',
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.3,
        shadowRadius: 25,
        elevation: 10,
        overflow: 'hidden',
    },
    gradientCard: {
        padding: 28,
    },
    gradientCardTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: '#fff',
        letterSpacing: 1,
        marginBottom: 10,
    },
    gradientCardSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        lineHeight: 22,
        fontWeight: '500',
    },
    gradientDivider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginVertical: 20,
    },
    emailContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    emailText: {
        marginLeft: 10,
        fontSize: 16,
        color: '#fff',
        fontWeight: 'bold',
    },
    form: {
        gap: 12,
    },
    whiteInput: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 18,
        fontSize: 15,
        color: '#000',
        fontWeight: '600',
    },
    textArea: {
        height: 120,
        textAlignVertical: 'top',
    },
    limeButton: {
        backgroundColor: LIME,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        borderRadius: 20,
        marginTop: 10,
        shadowColor: LIME,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    limeButtonText: {
        color: '#000',
        fontSize: 15,
        fontWeight: '900',
        letterSpacing: 1,
    },
    profileButton: {
        width: 40,
        height: 40,
        backgroundColor: '#222',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    avatarPlaceholder: {
        width: '100%',
        height: '100%',
        backgroundColor: CYAN,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default VisitScreen;



