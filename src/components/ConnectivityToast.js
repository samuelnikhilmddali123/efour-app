import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Dimensions, Platform, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MotiView, AnimatePresence } from 'moti';
import { WifiOff, Wifi, AlertTriangle, CheckCircle2 } from 'lucide-react-native';
import NetInfo from '@react-native-community/netinfo';

const { width } = Dimensions.get('window');

export default function ConnectivityToast() {
    const insets = useSafeAreaInsets();
    const [status, setStatus] = useState('online'); // online, offline, reconnecting
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            if (state.isConnected === false) {
                setStatus('offline');
                setVisible(true);
            } else if (state.isConnected === true && status === 'offline') {
                setStatus('reconnecting');
                setVisible(true);
                const timer = setTimeout(() => {
                    setVisible(false);
                    setStatus('online');
                }, 3000);
                return () => clearTimeout(timer);
            }
        });

        return () => unsubscribe();
    }, [status]);

    const getConfig = () => {
        if (status === 'offline') {
            return {
                message: 'No Internet Connection',
                color: '#EF4444',
                bgColor: 'rgba(20, 20, 20, 0.95)',
                Icon: WifiOff,
            };
        }
        return {
            message: 'Back Online',
            color: '#10B981',
            bgColor: 'rgba(20, 20, 20, 0.95)',
            Icon: Wifi,
        };
    };

    const config = getConfig();

    return (
        <AnimatePresence>
            {visible && (
                <MotiView
                    from={{ opacity: 0, translateY: -100 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    exit={{ opacity: 0, translateY: -100 }}
                    transition={{ type: 'spring', damping: 15 }}
                    style={[
                        styles.container,
                        { top: Math.max(insets.top, 10) + 5 }
                    ]}
                >
                    <View style={[styles.toast, { backgroundColor: config.bgColor }]}>
                        <View style={[styles.iconContainer, { backgroundColor: config.color + '20' }]}>
                            <config.Icon size={18} color={config.color} />
                        </View>
                        <Text style={styles.message}>{config.message}</Text>
                        {status === 'offline' && (
                            <MotiView
                                from={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ loop: true, duration: 1500 }}
                                style={styles.dot}
                            />
                        )}
                    </View>
                </MotiView>
            )}
        </AnimatePresence>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 10000,
        paddingHorizontal: 20,
    },
    toast: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 48,
        paddingHorizontal: 16,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
        minWidth: 200,
    },
    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    message: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: '600',
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#EF4444',
        marginLeft: 12,
    }
});
