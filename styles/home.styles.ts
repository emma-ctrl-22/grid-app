import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
 container: {
    flex: 1,
    padding: '5%',
    paddingTop: '10%',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 24,
    fontFamily: 'Poppins-Medium',
    fontWeight: '500',
  },
  subText: {
    fontSize: 16,
    fontFamily: 'Poppins-Light',
    fontWeight: '300',
  },
  notificationIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  deviceStatsContainer: {
    marginBottom: 30,
    alignItems: "center",
  },
  statsBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingVertical: 15
  },
  statItem: {
    alignItems: "center",
    flex: 1,
    paddingVertical: 10,
  },
  statNumber: {
    fontSize: 36,
    fontWeight: "500",
    fontFamily: "Poppins-Medium",
  },
  statLabel: {
    fontSize: 14,
    fontFamily: "Poppins-Light",
    fontWeight: "300",
  },
    dateTextWithSuffix: {
    fontSize: 14,
    fontWeight: "300",
    fontFamily: "Poppins-Light",
    marginTop: 10,
  },
  dateTextWithoutSuffix: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
  },
  activeDevicesContainer: {
    marginTop: 20,
    flex: 1,
  },
  activeDevicesTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 2,
    fontFamily: 'Poppins-Regular',
  },
  activeDeviceSubtext: {
    fontSize: 14,
    marginBottom: 20,
    fontFamily: 'Poppins-Light',
    fontWeight: '300',
  },
  separator: {
    height: 10,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  }
});