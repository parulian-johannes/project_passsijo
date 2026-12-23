import { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { usePostPicture } from '../../hooks/useCommunityData';
import { texts } from '../../i18n/texts';
import { radius, space, useTheme } from '../../theme';
import { pictureState } from '../../utils/community';
import AppText from '../atoms/AppText';
import Button from '../atoms/Button';

/** Perbandingan lebar : tinggi selama ukuran gambar belum diketahui, dan batas untuk gambar yang sangat tinggi. */
const WAITING_RATIO = 16 / 9;
const TALLEST_RATIO = 4 / 5;

/**
 * Gambar postingan, dari tepi ke tepi kartu dan tidak pernah terpotong. Gambar yang masih diperiksa atau ditolak
 * hanya pernah dilihat penulisnya, dan dijelaskan dengan kata-kata.
 *
 * @param {object} props
 * @param {number} props.postId
 * @param {import('../../services/communityService').PostAttachment} props.picture
 * @param {string} props.authorName
 * @param {() => void} [props.onPress] Feed: membuka postingan.
 * @returns {JSX.Element}
 */
export default function PostPicture({ postId, picture, authorName, onPress }) {
  const { colors, styles } = useTheme(makeStyles);
  const state = pictureState(picture);
  const { data: uri, error, isLoading, refetch } = usePostPicture(postId, picture, state === 'ready');
  const [ratio, setRatio] = useState(null);
  const [isBroken, setBroken] = useState(false);

  if (state !== 'ready') {
    const isRefused = state === 'refused';
    return (
      <View style={[styles.note, isRefused && styles.refused]}>
        <AppText variant="small" color={isRefused ? colors.warning : colors.ink2}>
          {isRefused ? texts.postPictureRefused : texts.postPictureScanning}
        </AppText>
      </View>
    );
  }

  if (isBroken || (error && !uri && !isLoading)) {
    return (
      <View style={styles.note}>
        <AppText variant="small" color={colors.ink2}>
          {texts.postPictureFailed}
        </AppText>
        <Button
          variant="link"
          title={texts.postPictureReload}
          onPress={() => {
            setBroken(false);
            refetch();
          }}
        />
      </View>
    );
  }

  if (!uri) {
    return (
      <View
        style={[styles.frame, { aspectRatio: WAITING_RATIO }]}
        accessible
        accessibilityLabel={texts.postPictureLoading}
        accessibilityState={{ busy: true }}
      />
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'imagebutton' : 'image'}
      accessibilityLabel={texts.postPictureAlt(authorName)}
      style={styles.frame}
    >
      <Image
        source={{ uri }}
        resizeMode="contain"
        onLoad={({ nativeEvent }) => {
          const { width, height } = nativeEvent.source ?? {};
          if (width > 0 && height > 0) setRatio(width / height);
        }}
        onError={() => setBroken(true)}
        style={[styles.image, { aspectRatio: Math.max(ratio ?? WAITING_RATIO, TALLEST_RATIO) }]}
      />
    </Pressable>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    frame: {
      backgroundColor: colors.bg,
    },
    image: {
      width: '100%',
    },
    note: {
      marginHorizontal: space.s20,
      padding: space.s12,
      gap: space.s4,
      borderRadius: radius.r8,
      backgroundColor: colors.bg,
    },
    refused: {
      backgroundColor: colors.warningSoft,
    },
  });
