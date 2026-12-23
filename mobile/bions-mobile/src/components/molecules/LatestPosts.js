import { Fragment } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { texts } from '../../i18n/texts';
import { space, useLanguage, useTheme } from '../../theme';
import { postTimeLine, sponsorLabel } from '../../utils/community';
import AppText from '../atoms/AppText';
import Avatar from '../atoms/Avatar';
import Badge from '../atoms/Badge';
import Divider from './Divider';
import SectionBody from './SectionBody';
import SectionCard from './SectionCard';

/**
 * Kartu "Diskusi komunitas" di Beranda: postingan terbit terbaru dengan label bersponsor dan judulnya, isi dipotong
 * tiga baris, dan jumlah balasannya.
 *
 * @param {object} props
 * @param {ReturnType<typeof import('../../hooks/useCommunityData').useLatestPosts>} props.query
 * @param {(post: import('../../services/communityService').CommunityPost) => void} props.onOpen
 * @param {() => void} props.onSeeAll
 * @returns {JSX.Element}
 */
export default function LatestPosts({ query, onOpen, onSeeAll }) {
  useLanguage();
  return (
    <SectionCard
      title={texts.communityLatestTitle}
      pillar={{ tone: 'connect', label: texts.pillarConnect }}
      linkLabel={texts.communityOpen}
      onPressLink={onSeeAll}
    >
      <SectionBody query={query} errorTitle={texts.communityErrorTitle} emptyText={texts.communityEmptyTitle}>
        {(posts) =>
          posts.map((post, index) => (
            <Fragment key={post.postId}>
              {index > 0 ? <Divider /> : null}
              <LatestPost post={post} onOpen={onOpen} />
            </Fragment>
          ))
        }
      </SectionBody>
    </SectionCard>
  );
}

function LatestPost({ post, onOpen }) {
  const { colors, styles } = useTheme(makeStyles);
  const sponsor = sponsorLabel(post);
  return (
    <Pressable
      onPress={() => onOpen(post)}
      accessibilityRole="button"
      style={({ pressed }) => [styles.post, pressed && styles.pressed]}
    >
      <Avatar name={post.author.displayName} />
      <View style={styles.flex}>
        <View style={styles.head}>
          <AppText variant="label">{post.author.displayName}</AppText>
          <AppText variant="small" color={colors.ink2}>
            {postTimeLine(post)}
          </AppText>
        </View>
        {sponsor ? <Badge label={sponsor} tone="warning" /> : null}
        {post.content.title ? <AppText variant="bodyStrong">{post.content.title}</AppText> : null}
        <AppText numberOfLines={3}>{post.content.body}</AppText>
        <AppText variant="small" color={colors.ink2}>
          {texts.repliesTitle(post.replyCount ?? 0)}
        </AppText>
      </View>
    </Pressable>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    post: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: space.s12,
      paddingVertical: space.s12,
      paddingHorizontal: space.s20,
    },
    flex: {
      flex: 1,
      gap: space.s4,
    },
    head: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'baseline',
      columnGap: space.s8,
    },
    pressed: {
      backgroundColor: colors.bg,
    },
  });
