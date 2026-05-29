import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';
import { ChevronLeft, Trash2, ShoppingBag } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { MotiView } from 'moti';
import NetInfo from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';

const SLIDER_IMAGES = [
    { uri: 'https://via.placeholder.com/150' },
    { uri: 'https://via.placeholder.com/150' },
    { uri: 'https://via.placeholder.com/150' },
    { uri: 'https://via.placeholder.com/150' },
];

const CartItem = ({ item, addToCart, removeFromCart }) => {
    const [imageIndex, setImageIndex] = React.useState(0);
    const isMegaCombo = item.title.toLowerCase().includes('mega combo');

    React.useEffect(() => {
        let timer;
        if (isMegaCombo) {
            timer = setInterval(() => {
                setImageIndex((prev) => (prev + 1) % SLIDER_IMAGES.length);
            }, 3000);
        }
        return () => timer && clearInterval(timer);
    }, [isMegaCombo]);

    const currentImage = isMegaCombo ? SLIDER_IMAGES[imageIndex] : item.imageSource;
    const unitPrice = parseFloat(item.price?.toString().replace(/[^0-9.]/g, '')) || 0;
    const totalPrice = unitPrice * (item.quantity || 1);

    return (
        <View style={styles.cartItem}>
            <View style={styles.itemImageContainer}>
                <MotiView
                    key={imageIndex}
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1000 }}
                    style={StyleSheet.absoluteFill}
                >
                    <Image source={currentImage} style={styles.itemImage} resizeMode="cover" />
                </MotiView>
            </View>
            <View style={styles.itemDetails}>
                <View style={styles.itemHeader}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.itemTitle}>{item.title}</Text>
                        <Text style={styles.itemUnit}>{item.price} each</Text>
                    </View>
                    <View style={styles.quantityControl}>
                        <TouchableOpacity 
                            onPress={() => removeFromCart(item.id)}
                            style={styles.quantityBtn}
                        >
                            <Text style={styles.quantityBtnText}>-</Text>
                        </TouchableOpacity>
                        <Text style={styles.quantityText}>{item.quantity}</Text>
                        <TouchableOpacity 
                            onPress={() => addToCart(item)}
                            style={styles.quantityBtn}
                        >
                            <Text style={styles.quantityBtnText}>+</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.itemFooter}>
                    <Text style={styles.itemTotalPrice}>₹{totalPrice}</Text>
                </View>
            </View>
        </View>
    );
};

const CartScreen = () => {
    const { cartItems, addToCart, removeFromCart, totalPrice, clearCart } = useCart();
    const { user, isAuthenticated } = useAuth();
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const [selectedPayment] = React.useState('UPI');
    const [isConnected, setIsConnected] = useState(true);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            setIsConnected(state.isConnected);
        });
        return () => unsubscribe();
    }, []);

    const renderItem = ({ item }) => (
        <CartItem 
            item={item} 
            addToCart={addToCart} 
            removeFromCart={removeFromCart} 
        />
    );

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ChevronLeft color="#FFF" size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Detailed Cart</Text>
                <TouchableOpacity onPress={clearCart} style={styles.clearButton}>
                    <Text style={styles.clearText}>Clear</Text>
                </TouchableOpacity>
            </View>

            {cartItems.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <ShoppingBag color="#333" size={100} />
                    <Text style={styles.emptyTitle}>Your cart is empty</Text>
                    <Text style={styles.emptySubtitle}>Looks like limited items here.</Text>
                    <TouchableOpacity
                        style={styles.browseButton}
                        onPress={() => navigation.navigate('MainTabs')}
                    >
                        <Text style={styles.browseButtonText}>Browse Rides</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <>
                    <FlatList
                        data={cartItems}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={styles.listContent}
                        ListFooterComponent={() => <View style={{ height: 20 }} />}

                    />
                    <View style={styles.footer}>
                        <View style={styles.totalRow}>
                            <View>
                                <Text style={styles.totalLabel}>Total Amount</Text>

                            </View>
                            <Text style={styles.totalValue}>₹{totalPrice.toFixed(2)}</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.checkoutButton}

                            onPress={() => {
                                if (!isConnected) return;
                                if (!isAuthenticated) {
                                    navigation.navigate('Login');
                                    return;
                                }

                                // Mock data for Easebuzz
                                const txnid = `TXN${Date.now()}`;
                                const orderData = {
                                    amount: totalPrice.toFixed(2),
                                    firstname: user.name || "Customer",
                                    email: user.email || "customer@example.com",
                                    phone: user.phone || "9999999999",
                                    productinfo: "Cart Checkout",
                                    txnid: txnid,
                                };

                                navigation.navigate('Payment', orderData);
                            }}

                        >
                            <Text style={[styles.checkoutButtonText, !isConnected && { color: '#666' }]}>
                                {!isConnected 
                                    ? 'Offline - Check Connection' 
                                    : !isAuthenticated 
                                        ? 'Login to Checkout' 
                                        : `Pay ₹${totalPrice.toFixed(2)}`}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </>
            )}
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
    clearButton: {
        padding: 8,
    },
    clearText: {
        color: '#ff4444',
        fontWeight: '600',
    },
    listContent: {
        padding: 16,
    },
    cartItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#111',
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#222',
    },
    itemImageContainer: {
        width: 70,
        height: 70,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: '#f8f8f8',
    },
    itemImage: {
        width: '100%',
        height: '100%',
    },
    itemDetails: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'space-between',
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    itemTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFF',
    },
    itemUnit: {
        fontSize: 12,
        color: '#AAA',
        marginTop: 2,
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#222',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#333',
        padding: 4,
    },
    quantityBtn: {
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityBtnText: {
        fontSize: 18,
        color: '#FFF',
        fontWeight: '500',
    },
    quantityText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFF',
        marginHorizontal: 12,
    },
    itemFooter: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 10,
    },
    itemTotalPrice: {
        fontSize: 18,
        fontWeight: '900',
        color: '#FFF',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginTop: 20,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
        marginTop: 10,
    },
    browseButton: {
        backgroundColor: '#D9FF3F',
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 25,
        marginTop: 30,
    },
    browseButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#222',
        backgroundColor: '#000',
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    totalLabel: {
        fontSize: 16,
        color: '#AAA',
    },
    totalValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
    },
    checkoutButton: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        height: 55,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkoutButtonText: {
        color: '#000',
        fontSize: 16,
        fontWeight: 'bold',
    },
    paymentSection: {
        marginTop: 24,
        paddingTop: 24,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    paymentTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 16,
    },
    paymentOptions: {
        gap: 12,
    },
    paymentOption: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#111',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#222',
    },
    selectedPayment: {
        backgroundColor: '#111',
        borderColor: '#FFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    radio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#ddd',
        marginRight: 12,
    },
    radioSelected: {
        borderColor: '#000',
        backgroundColor: '#000',
        borderWidth: 5,
    },
    paymentText: {
        fontSize: 15,
        color: '#666',
        fontWeight: '500',
    },
    selectedPaymentText: {
        color: '#FFF',
        fontWeight: '700',
    },
    methodLabel: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    disabledButton: {
        backgroundColor: '#ccc',
    },
});

export default CartScreen;



