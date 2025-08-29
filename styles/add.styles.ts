import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        paddingVertical: 20,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
        marginTop: 5,
    },
    contentContainer: {
        flex: 1,
        padding: 25,
        alignItems: "center",
    },
    tabButton: {
        paddingVertical: '2%',
        alignItems: "center",
    },
    headerContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 5,
    },
    backButton: {
        marginRight: 10,
    },
    headerText: {
        fontSize: 24,
        fontFamily: "Poppins-Regular",
        fontStyle: "normal",
        fontWeight: "400",
        textAlign: "center",
        letterSpacing: -0.48,
        flex: 1,
    },
    subText: {
        fontSize: 10,
        fontFamily: "Poppins-Light",
        fontStyle: "normal",
        fontWeight: "300",
        textAlign: "center",
        marginBottom: 20,
    },
    tab: {
        flex: 1,
        padding: 10,
        justifyContent: "center",
        alignItems: "center",
        borderBottomWidth: 2,
        borderBottomColor: "transparent",
    },
    inputContainer: {
        position: "relative",
        width: "100%",
        marginBottom: 15,
    },
    input: {
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 15,
        width: "100%",
        borderColor: "#ccc",
        borderWidth: 0.5,
        fontSize: 14,
    },
    loader: {
        position: "absolute",
        right: 10,
        top: "50%",
        transform: [{ translateY: -12 }],
        color: "#11D8F9",
    },
    sendButton: {
        position: "absolute",
        right: 10,
        top: "50%",
        transform: [{ translateY: -12 }],
    },
    qrContainer: {

        justifyContent: "center",
        alignItems: "center",
        width: "100%",
    },
    tabContainer: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginBottom: '8%',
        borderBottomWidth: 1,
        gap: 70,
    },
    activeTab: {
        borderBottomWidth: 3,
        borderColor: "#00C6FF",
    },
    tabText: {
        fontSize: 14,
        textAlign: "center",
        fontFamily: "Poppins-Regular",
        fontStyle: "normal",
    },
    activeTabText: {
        fontWeight: "600",
    },
    inactiveTabText: {
        fontWeight: "400",
    },
    inputField: {
        height: 50,
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: '2%',
        marginBottom: '8%',
    },
    buttonContainer: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    rescanButton: {
        marginTop: 20,
    },
    rescanButtonText: {
        color: "#11D8F9",
        fontSize: 16,
        fontFamily: "Poppins-Regular",
    },
    scannedText: {
        marginTop: 20,
        fontSize: 16,
        fontFamily: "Poppins-Regular",
    },
    button: {
        borderRadius: 10,
        paddingVertical: 15,
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        backgroundColor: "#11D8F9",
    },
    buttonWrapper: {
        marginTop: 20,
        backgroundColor: "#11D8F9",
        borderRadius: 5,
        width:350
    },
});