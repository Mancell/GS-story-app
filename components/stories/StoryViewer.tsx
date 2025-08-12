import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { cancelAnimation, Easing, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { StoryItem, StorySegment } from './types';

interface Props {
  visible: boolean;
  items: StoryItem[];
  initialIndex: number;
  onClose: () => void;
  durationMs?: number;
}

export function StoryViewer({ visible, items, initialIndex, onClose, durationMs = 5000 }: Props) {
  const progress = useSharedValue(0);
  const [index, setIndex] = useState(initialIndex);
  const [segmentIndex, setSegmentIndex] = useState(0);

  const item = items[index];
  const segments: StorySegment[] | undefined = item?.segments;
  const currentSegment = segments?.[segmentIndex];
  const isActive = visible && !!item;

  // Sync selected story when opened or when the caller changes initialIndex
  useEffect(() => {
    if (!visible) return;
    setIndex(initialIndex);
    setSegmentIndex(0);
  }, [visible, initialIndex]);

  useEffect(() => {
    if (!isActive) return;
    progress.value = 0;
    const ms = currentSegment?.durationMs ?? durationMs;
    progress.value = withTiming(1, { duration: ms, easing: Easing.linear }, finished => {
      if (!finished) return;
      goNextSegment();
    });
  }, [index, segmentIndex, isActive, durationMs, currentSegment?.durationMs]);

  function goNext() {
    setSegmentIndex(0);
    if (index < items.length - 1) setIndex(prev => prev + 1);
    else onClose();
  }

  function goPrev() {
    setSegmentIndex(0);
    if (index > 0) setIndex(prev => prev - 1);
  }

  function goNextSegment() {
    if (segments && segmentIndex < segments.length - 1) {
      setSegmentIndex(prev => prev + 1);
      return;
    }
    goNext();
  }

  function goPrevSegment() {
    if (segments && segmentIndex > 0) {
      setSegmentIndex(prev => prev - 1);
      return;
    }
    goPrev();
  }

  function getCurrentDurationMs(): number {
    return currentSegment?.durationMs ?? durationMs;
  }

  function pauseProgress() {
    cancelAnimation(progress);
  }

  function resumeProgress() {
    const remaining = Math.max(0, 1 - progress.value);
    if (remaining === 0) return;
    progress.value = withTiming(1, {
      duration: remaining * getCurrentDurationMs(),
      easing: Easing.linear,
    }, finished => {
      if (finished) runOnJS(goNextSegment)();
    });
  }

  const progressStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));
  const avatarSource = useMemo(() => item?.avatar ?? item?.image, [item]);

  const pan = Gesture.Pan()
    .onBegin(() => {
      cancelAnimation(progress);
    })
    .onEnd(e => {
      const absX = Math.abs(e.translationX);
      const absVX = Math.abs(e.velocityX);
      const isSwipeRight = e.translationX > 0 || e.velocityX > 600;
      const isSwipeLeft = e.translationX < 0 || e.velocityX < -600;

      if (absX > 60 || absVX > 800) {
        if (isSwipeLeft) runOnJS(goNext)();
        else if (isSwipeRight) runOnJS(goPrev)();
        return;
      }

      if (e.translationY > 80 || e.velocityY > 800) {
        runOnJS(onClose)();
        return;
      }

      // resume remaining progress
      const remaining = Math.max(0, 1 - progress.value);
      progress.value = withTiming(1, { duration: remaining * durationMs, easing: Easing.linear }, finished => {
        if (finished) runOnJS(goNext)();
      });
    });

  return (
    <Modal animationType="fade" visible={visible} onRequestClose={onClose} presentationStyle="fullScreen">
      <StatusBar barStyle="light-content" />
      <GestureDetector gesture={pan}>
        <View style={styles.container}>
          <View style={styles.imageFrame}>
            {item ? (
              <Image
                source={(currentSegment?.uri as any) ?? item.image}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
              />
            ) : null}

            <View style={styles.topBar}>
              <View style={styles.progressRow}>
                {Array.from({ length: segments?.length ?? 1 }).map((_, sIdx) => (
                  <View key={sIdx} style={styles.progressTrack}>
                    {sIdx < segmentIndex ? (
                      <View style={[styles.progressFill, styles.progressFillFull]} />
                    ) : sIdx === segmentIndex ? (
                      <Animated.View style={[styles.progressFill, progressStyle]} />
                    ) : (
                      <View style={[styles.progressFill, styles.progressFillZero]} />
                    )}
                  </View>
                ))}
              </View>

              <View style={styles.headerRow}>
                <View style={styles.profileRow}>
                  {avatarSource ? <Image source={avatarSource} style={styles.avatar} /> : null}
                  <Text style={styles.titleText} numberOfLines={1}>
                    {item?.title ?? ''}
                  </Text>
                </View>
                <Pressable accessibilityLabel="Close story" onPress={onClose} hitSlop={10}>
                  <Ionicons name="close" size={26} color="#ffffff" />
                </Pressable>
              </View>
            </View>
          </View>

          {/* Tap/hold areas */}
          <View style={styles.touchLayer}>
            <Pressable
              style={styles.leftZone}
              onPress={goPrevSegment}
              onPressIn={pauseProgress}
              onPressOut={resumeProgress}
            />
            <Pressable
              style={styles.rightZone}
              onPress={goNextSegment}
              onPressIn={pauseProgress}
              onPressOut={resumeProgress}
            />
          </View>
        </View>
      </GestureDetector>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  touchLayer: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
  },
  leftZone: { flex: 1 },
  rightZone: { flex: 1 },
  topBar: {
    position: 'absolute',
    left: 8,
    right: 8,
    top: 24,
  },
  progressTrack: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressRow: {
    flexDirection: 'row',
    gap: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#ffffff',
  },
  progressFillFull: { width: '100%' },
  progressFillZero: { width: 0 },
  headerRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: '#ff8a00',
  },
  titleText: { color: '#fff', fontSize: 18, fontWeight: '700', flexShrink: 1 },
  imageFrame: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 56,
    bottom: 48,
  },
});


