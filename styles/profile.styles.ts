import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
export const horizontalPadding = width * 0.06;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: '10%',
    },
    avatarContainer: {
        alignItems: 'center',
        marginBottom: 10,
        marginTop: 10,
    },
    avatar: {
        backgroundColor: '#11D8F933',
        width: 70,
        height: 70,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 5,
    },
    avatarText: {
        fontSize: 24,
        color: '#11D8F9',
        fontFamily: 'Poppins-Medium',
    },
    nameText: {
        fontSize: 20,
        marginBottom: 5,
        fontFamily: 'Poppins-Medium',
    },
    joinDateText: {
        fontSize: 12,
        marginBottom: 5,
        fontFamily: 'Poppins-Light',
    },
    sectionContainer: {
        borderRadius: 10,
        paddingVertical: 5,
        paddingHorizontal: 10,
        marginBottom: 20,
        borderWidth: 0.3,
        borderColor: 'rgba(255, 255, 255, 0.50)',
        marginHorizontal: horizontalPadding,
    },
    sectionTitle: {
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
        color: '#FFFFFF',
        marginBottom: 10,
        marginTop: 20,
        marginHorizontal: horizontalPadding,
    },
    othersTitle: {
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
        color: '#FFFFFF',
        marginBottom: 10,
        marginTop: 2,
        marginHorizontal: horizontalPadding,
    },
    detailContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 5,
        paddingHorizontal: 5,
        borderBottomWidth: 0.25,
        borderBottomColor: 'rgba(255, 255, 255, 0.50)',
    },
    lastItem: {
        borderBottomWidth: 0,
    },
    detailText: {
        fontSize: 14,
        flex: 1,
        marginLeft: 10,
        fontFamily: 'Poppins-Light',
    },
    detailTextSpecial: {
        fontSize: 14,
        color: '#11D8F9',
        flex: 1,
        marginLeft: 10,
        fontFamily: 'Poppins-Light',
    },
    iconContainer: {
        borderRadius: 8,
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        marginRight: 10,
    },
    button: {
        backgroundColor: '#11D8F9',
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        height: 43,
        width: 123,
        alignSelf: 'center',
        marginTop: 10,
    },
    Logoutbutton: {
        backgroundColor: '#11D8F9',
        paddingHorizontal: '8%',
        paddingVertical: '3.5%',
        borderRadius: 10,
        width: '100%',
        alignItems: 'center',
        marginTop: '8%',
        fontFamily: 'Poppins-Regular',
    },
    buttonText: {
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
    },
});

export default styles;
