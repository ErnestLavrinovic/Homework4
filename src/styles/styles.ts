import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f1f5f9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    loginForm: {
        width: '85%',
        maxWidth: 360,
        gap: 12,
        padding: 24,
        borderRadius: 16,
        backgroundColor: '#ffffff'
    },
    loginTitle: {
        fontSize: 24,
        fontWeight: '600',
    },
    input: {
        borderWidth: 1,
        borderColor: '#9ca3af',
        borderRadius: 8,
        padding: 12,
    },
    authButton: {
        minHeight: 50,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
        marginTop: 4,
        backgroundColor: '#1e40af'
    },
    authButtonText: {
        color: '#ffffff',
        fontWeight: '600',
    },
    authLink: {
        color: '#1e40af',
        textAlign: 'center',
        paddingVertical: 8,
    },
    formError: {
        color: '#b91c1c',
    },
    registerScroll: {
        flex: 1,
        backgroundColor: '#f1f5f9',
    },
    registerScrollContent: {
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 24,
        paddingBottom: 80,
    },
    scannerCamera: {
        flex: 1,
    },
    scannerOverlay: StyleSheet.absoluteFill,
    scannerShade: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.55)',
    },
    scannerGuideRow: {
        flexDirection: 'row',
        height: 220,
    },
    scannerGuide: {
        width: 220,
        height: 220,
        borderWidth: 2,
        borderColor: '#ffffff',
    },
    scannerCaptureButton: {
        position: 'absolute',
        bottom: 24,
        alignSelf: 'center',
    },
    scannerBottomShade: {
        flex: 1.4,
    },
});