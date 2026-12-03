import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADII } from '../theme/colors';

export default function SearchBar({
  value,
  onChangeText,
  onPressSearch,
  onPress,
  placeholder = 'Buscar recetas...',
  style,
}) {
  if (onPress) {
    return (
      <TouchableOpacity
        style={[styles.container, style]}
        onPress={onPress}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel="Buscar recetas"
      >
        <Text style={styles.placeholderText} numberOfLines={1}>
          {placeholder}
        </Text>
        <Ionicons name="search" size={24} color={COLORS.primary} />
      </TouchableOpacity>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.primary}
        returnKeyType="search"
        onSubmitEditing={onPressSearch}
      />
      <TouchableOpacity
        onPress={onPressSearch}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        accessibilityLabel="Buscar recetas"
      >
        <Ionicons name="search" size={24} color={COLORS.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADII.xl,
    paddingHorizontal: 18,
    height: 48,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    paddingVertical: 0,
    marginRight: 8,
  },
  placeholderText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
    marginRight: 8,
  },
});
