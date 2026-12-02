import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PROJECT_INFO } from '../data/recipes';
import { COLORS, RADII, SHADOWS } from '../theme/colors';

export default function ProjectInfoModal({ visible, onClose }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>{PROJECT_INFO.appName}</Text>
            <TouchableOpacity
              onPress={onClose}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityLabel="Cerrar información"
            >
              <Ionicons name="close-circle" size={28} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.description}>
            Recetario personal para organizar tus platillos favoritos, consultar
            ingredientes y pasos de preparación, y registrar nuevas recetas.
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Información académica</Text>
          <Text style={styles.metaLine}>
            <Text style={styles.metaLabel}>Materia: </Text>
            {PROJECT_INFO.subject}
          </Text>
          <Text style={styles.metaLine}>
            <Text style={styles.metaLabel}>Profesor: </Text>
            {PROJECT_INFO.professor}
          </Text>
          <Text style={styles.metaLine}>
            <Text style={styles.metaLabel}>Calendario: </Text>
            {PROJECT_INFO.calendar}
          </Text>

          <Text style={[styles.sectionTitle, styles.membersTitle]}>
            Integrantes
          </Text>
          {PROJECT_INFO.members.map((member) => (
            <View key={member} style={styles.memberRow}>
              <View style={styles.dot} />
              <Text style={styles.memberText}>{member}</Text>
            </View>
          ))}

          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
            activeOpacity={0.85}
          >
            <Text style={styles.closeButtonText}>Entendido</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(26, 18, 12, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 20,
    ...SHADOWS.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: 14,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  membersTitle: {
    marginTop: 10,
  },
  metaLine: {
    fontSize: 13.5,
    lineHeight: 19,
    color: COLORS.textSecondary,
    marginBottom: 3,
  },
  metaLabel: {
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: COLORS.accent,
    marginRight: 8,
  },
  memberText: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    flexShrink: 1,
  },
  closeButton: {
    marginTop: 16,
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
});
