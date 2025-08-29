import { Skeleton } from 'moti/skeleton';
import React from 'react';
import { StyleSheet, useColorScheme, View } from 'react-native';

const DeviceItemSkeleton: React.FC = () => {
  const colorScheme = useColorScheme();

  const colors = {
    skeletonBackground: colorScheme === 'dark' ? '#333' : '#E0E0E0',
    skeletonHighlight: colorScheme === 'dark' ? '#4D4D4D' : '#F0F0F0',
  };

  return (
    <View style={styles.deviceItemWrapper}>
      <View
        style={[
          styles.deviceItem,
          { backgroundColor: colors.skeletonBackground },
        ]}
      >
        {/* Icon and Device Name */}
        <View style={styles.deviceIconContainer}>
          <View
            style={[
              styles.skeletonIcon,
              { backgroundColor: colors.skeletonHighlight },
            ]}
          />
          <Skeleton
            width={100}
            height={20}
            radius={8}
            colors={[colors.skeletonBackground, colors.skeletonHighlight]}
          />
        </View>

        {/* Device Code */}
        <Skeleton
          width={80}
          height={15}
          radius={8}
          colors={[colors.skeletonBackground, colors.skeletonHighlight]}
        />

        {/* Status Badge and Power Status */}
        <View style={styles.statusContainer}>
          <Skeleton
            width={50}
            height={20}
            radius={8}
            colors={[colors.skeletonBackground, colors.skeletonHighlight]}
          />
          <Skeleton
            width={30}
            height={20}
            radius={8}
            colors={[colors.skeletonBackground, colors.skeletonHighlight]}
          />
        </View>
      </View>
    </View>
  );
};

export default DeviceItemSkeleton;

const styles = StyleSheet.create({
  deviceItemWrapper: {
    flex: 1,
    padding: 4,
  },
  deviceItem: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deviceIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  skeletonIcon: {
    width: 24,
    height: 24,
    borderRadius: 5,
    marginRight: 10,
  },
  deviceNameSkeleton: {
    borderRadius: 4,
  },
  deviceCodeSkeleton: {
    borderRadius: 4,
    marginBottom: 10,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
  },
  deviceBadgeSkeleton: {
    borderRadius: 12,
  },
  devicePowerSkeleton: {
    borderRadius: 12,
  },
});
