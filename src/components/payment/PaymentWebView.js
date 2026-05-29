import React from 'react';
import { Modal, View, TouchableOpacity, StyleSheet, Text, ActivityIndicator, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { X } from 'lucide-react-native';

export default function PaymentWebView({ visible, url, onCancel, onSuccess, onFailure }) {
  const insets = useSafeAreaInsets();
  const handleNavigationStateChange = (navState) => {
    const { url: currentUrl } = navState;
    
    // Check for success markers
    if (currentUrl.includes('status=success') || currentUrl.includes('payment=success') || currentUrl.includes('success')) {
      onSuccess();
    } 
    // Check for failure markers
    else if (currentUrl.includes('status=failure') || currentUrl.includes('payment=failure') || currentUrl.includes('failure')) {
      onFailure();
    }
  };

  const handleShouldStartLoadWithRequest = (request) => {
    const { url: requestUrl } = request;
    
    // Check for non-http schemes (UPI, Banking apps, etc.)
    if (
      requestUrl.startsWith('upi://') || 
      requestUrl.startsWith('paytmmp://') || 
      requestUrl.startsWith('gpay://') || 
      requestUrl.startsWith('phonepe://') ||
      requestUrl.startsWith('intent://') ||
      (!requestUrl.startsWith('http://') && !requestUrl.startsWith('https://'))
    ) {
      Linking.canOpenURL(requestUrl).then(supported => {
        if (supported) {
          Linking.openURL(requestUrl);
        } else {
          // If scheme is intent:// but not supported directly, we might need a fallback or just ignore
          console.warn('No app supported for scheme:', requestUrl);
        }
      });
      return false; // Don't let WebView handle it
    }
    return true; // Continue normal loading
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Secure Payment</Text>
          <TouchableOpacity onPress={onCancel} style={styles.closeButton}>
            <X size={28} color="#fff" />
          </TouchableOpacity>
        </View>
        
        {url ? (
          <WebView
            source={{ uri: typeof url === 'string' ? url : url.uri }}
            onNavigationStateChange={handleNavigationStateChange}
            onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
            originWhitelist={['http://*', 'https://*', 'upi://*', 'paytmmp://*', 'gpay://*', 'phonepe://*', 'intent://*']}
            onError={(syntheticEvent) => {
              const { nativeEvent } = syntheticEvent;
              // If it's a scheme error, we might have already handled it in handleShouldStartLoadWithRequest
              // but if it still reaches here, we check again
              if (nativeEvent.description?.includes('UNKNOWN_URL_SCHEME')) {
                return; // Suppress the UI error if it's just a scheme issue
              }
              handleNavigationStateChange(nativeEvent);
            }}
            startInLoadingState={true}
            renderLoading={() => (
              <View style={[styles.loading, { backgroundColor: '#000' }]}>
                <ActivityIndicator size="large" color="#D9FF3F" />
              </View>
            )}
          />
        ) : (
          <View style={styles.error}>
            <Text style={{ color: '#FFF' }}>Error: Invalid Payment URL</Text>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#222' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#FFF' },
  closeButton: { padding: 5 },
  loading: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  error: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});


