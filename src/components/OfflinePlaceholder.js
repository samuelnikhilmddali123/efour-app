import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { WifiOff, RefreshCcw } from 'lucide-react-native';
import { MotiView } from 'moti';

const { width } = Dimensions.get('window');

export default function OfflinePlaceholder({ onRetry, message = "You are offline" }) {
    return (
        <View style={styles.container}>
            <MotiView
                from={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={styles.content}
            >
                <View style={styles.iconCircle}>
                    <WifiOff size={40} color="#64748b" />
                </View>
                <Text style={styles.title}>{message}</Text>
                <Text style={styles.subtitle}>Please check your internet connection to load new data.</Text>
                
                <TouchableOpacity 
                    style={styles.retryButton} 
                    onPress={onRetry}
                    activeOpacity={0.7}
                >
                    <RefreshCcw size={18} color="#000" style={{ marginRight: 8 }} />
                    <Text style={styles.retryText}>Retry Connection</Text>
                </TouchableOpacity>
            </MotiView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
        backgroundColor: '#000',
    },
    content: {
        alignItems: 'center',
        width: '100%',
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#1e293b',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 32,
        paddingHorizontal: 20,
    },
    retryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#D9FF3F',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 20,
    },
    retryText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 15,
    },
});


