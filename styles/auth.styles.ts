import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
    },
    headerText: {
        fontFamily: "Poppins-Regular",
        fontStyle: "normal",
        fontWeight: "400",
        textAlign: "center",
        marginBottom: '1%',
    },
    subText: {
        fontFamily: "Poppins-Light",
        fontStyle: "normal",
        fontWeight: "300",
        textAlign: "center",
        marginBottom: '7%',
    },
    forgotPasswordText: {
        color: '#11D8F9',
        textAlign: 'center',
        fontFamily: 'Poppins-Regular',
        marginTop: '5%',
        marginBottom: '4%',
    },
    button: {
        backgroundColor: '#11D8F9',
        paddingHorizontal: '4%',
        paddingVertical: '3.5%',
        borderRadius: 10,
        width: '100%',
        alignItems: 'center',
        marginTop: '8%',
        fontFamily: 'Poppins-Regular',
    },
    container: {
        flex: 1,
        paddingHorizontal: 25,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 0,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '5%',
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    subHeaderText: {
        fontSize: 14,
        fontFamily: 'Poppins-Light',
        fontWeight: '300',
        textAlign: 'center',
    },
    backButton: {
        marginRight: 150,
    },
    signUpText: {
        color: '#11D8F9',
        fontSize: 14,
        fontFamily: 'Poppins-Light',
        fontWeight: 'bold',
    },
});