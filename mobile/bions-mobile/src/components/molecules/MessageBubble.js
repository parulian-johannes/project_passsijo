import { StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { radius, space, useTheme } from '../../theme';
import { formatDateTimeWib } from '../../utils/datetime';
import AppText from '../atoms/AppText';

/**
 * Satu pesan kasus bantuan: pesan saya di kanan (tealTint), balasan tim di kiri (canvas).
 * Nama staf tidak pernah dikirim API; ditulis "Tim BIONS".
 *
 * @param {object} props
 * @param {import('../../services/supportService').SupportMessage} props.message
 * @returns {JSX.Element}
 */
export default function MessageBubble({ message }) {
  const { colors, styles } = useTheme(makeStyles);
  const mine = message.authorType === 'CUSTOMER';
  const who = mine ? texts.postYou : texts.supportTeam;
  const when = formatDateTimeWib(message.createdAt);
  return (
    <View
      style={[styles.bubble, mine ? styles.mine : styles.theirs]}
      accessible
      accessibilityLabel={`${who}, ${when}. ${message.body}`}
    >
      <AppText variant="label" color={mine ? colors.primaryInk : colors.ink2}>
        {who}
      </AppText>
      <AppText>{message.body}</AppText>
      <AppText variant="caption" color={colors.ink3}>
        {when}
      </AppText>
    </View>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  bubble: {
    maxWidth: '85%',
    gap: space.s4,
    paddingVertical: space.s12,
    paddingHorizontal: space.s16,
    borderRadius: radius.r16,
  },
  mine: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primarySoft,
    borderBottomRightRadius: radius.r8,
  },
  theirs: {
    alignSelf: 'flex-start',
    backgroundColor: colors.panel,
    borderBottomLeftRadius: radius.r8,
  },
});
