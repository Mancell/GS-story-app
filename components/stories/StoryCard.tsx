import { ThemedText } from '@/components/ThemedText';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { StoryItem } from './types';

interface Props {
  item: StoryItem;
  isFirst?: boolean;
  onPress?: (item: StoryItem) => void;
}

function StoryCardBase({ item, isFirst, onPress }: Props) {
  function handlePress() {
    if (onPress) onPress(item);
  }

  const coverSource = (item as any).segments?.[0]?.uri ?? item.image;

  return (
    <Pressable onPress={handlePress} style={[styles.card, isFirst && styles.cardFirst]}>
      <View style={styles.imageWrapper}>
        <Image source={coverSource} style={styles.image} contentFit="cover" />
        <LinearGradient
          colors={["rgba(0,0,0,0.0)", "rgba(0,0,0,0.6)"]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.playBadge}>
          <View style={styles.playBadgeInner}>
            <Ionicons name="play" size={14} color="#000" style={{ marginLeft: 2 }} />
          </View>
        </View>
        <View style={styles.textContainer} pointerEvents="none">
          {item.subtitle ? (
            <ThemedText type="defaultSemiBold" style={styles.subtitle} numberOfLines={1}>
              {item.subtitle}
            </ThemedText>
          ) : null}
          <ThemedText type="title" style={styles.title} numberOfLines={1}>
            {item.title}
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

export const StoryCard = memo(StoryCardBase);

const CARD_WIDTH = 160;
const CARD_HEIGHT = 260;
const RADIUS = 18;

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginRight: 12,
  },
  cardFirst: {
    marginLeft: 16,
  },
  imageWrapper: {
    flex: 1,
    borderRadius: RADIUS,
    overflow: 'hidden',
    backgroundColor: '#ddd',
    borderWidth: 2,
    borderColor: '#d1d1d1',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: '100%',
    height: '100%',
  },
  playBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  playBadgeInner: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 10,
  },
  subtitle: {
    color: 'white',
    marginBottom: 2,
  },
  title: {
    color: 'white',
  },
});


