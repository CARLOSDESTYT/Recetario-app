import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

export default function ScreenHeader({
  title,
  onPressBack,
  variant = 'inline',
  centered = false,
  style,
}) {
  if (variant === 'stacked') {
    return (
      <View style={[styles.stackedContainer, style]}>
        <TouchableOpacity
          onPress={onPressBack}
          activeOpacity={0.7}
          style={styles.backButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityLabel="Volver"
        >
          <Ionicons name="arrow-back" size={30} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={styles.stackedTitle}>{title}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.inlineContainer, style]}>
      <TouchableOpacity
        onPress={onPressBack}
        activeOpacity={0.7}
        style={styles.backButton}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        accessibilityLabel="Volver"
      >
        <Ionicons name="arrow-back" size={30} color={COLORS.primary} />
      </TouchableOpacity>
      <Text
        style={[
          styles.inlineTitle,
          centered ? styles.inlineTitleCentered : styles.inlineTitleLeft,
        ]}
        numberOfLines={1}
      >
        {title}
      </Text>
      {centered && <View style={styles.rightSpacer} />}
    </View>
  );
}

const styles = StyleSheet.create({
  stackedContainer: {
    marginBottom: 14,
  },
  inlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  stackedTitle: {
    marginTop: 6,
    fontSize: 25,
    fontWeight: '800',
    color: COLORS.primary,
  },
  inlineTitle: {
    flex: 1,
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.primary,
  },
  inlineTitleLeft: {
    marginLeft: 10,
  },
  inlineTitleCentered: {
    textAlign: 'center',
  },
  rightSpacer: {
    width: 36,
  },
});
