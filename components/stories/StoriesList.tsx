import React, { memo, useCallback, useState } from 'react';
import { FlatList, ListRenderItem, StyleSheet, View } from 'react-native';
import { StoryCard } from './StoryCard';
import { StoryViewer } from './StoryViewer';
import type { StoryItem } from './types';

interface Props {
  data: StoryItem[];
  onPressItem?: (item: StoryItem) => void;
}

function KeyExtractor(item: StoryItem) {
  return item.id;
}

function StoriesListBase({ data, onPressItem }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const renderItem = useCallback<ListRenderItem<StoryItem>>(
    ({ item, index }) => (
      <StoryCard
        item={item}
        onPress={(it) => {
          onPressItem?.(it);
          setActiveIndex(index);
        }}
        isFirst={index === 0}
      />
    ),
    [onPressItem]
  );

  const ItemSeparator = useCallback(() => <View style={{ width: 0 }} />, []);

  return (
    <>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
        keyExtractor={KeyExtractor}
        ItemSeparatorComponent={ItemSeparator}
        style={styles.list}
        contentContainerStyle={styles.content}
        removeClippedSubviews
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={7}
      />
      <StoryViewer
        visible={activeIndex !== null}
        items={data}
        initialIndex={activeIndex ?? 0}
        onClose={() => setActiveIndex(null)}
      />
    </>
  );
}

export const StoriesList = memo(StoriesListBase);

const styles = StyleSheet.create({
  list: {
    paddingVertical: 12,
  },
  content: {
    paddingRight: 16,
  },
});


