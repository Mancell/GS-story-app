import { HomeHeader } from '@/components/home/HomeHeader';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { StoriesList } from '@/components/stories/StoriesList';
import type { StoryItem } from '@/components/stories/types';
import { StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const stories: StoryItem[] = [
    {
      id: '1',
      title: '19.05 Ana Haber',
      image: require('@/assets/images/Adsız-tasarım.jpg'),
      segments: [
        { id: '1a', uri: require('@/assets/images/Adsız-tasarım.jpg') },
        { id: '1b', uri: require('@/assets/images/Adsız-tasarım-2.jpg') },
      ],
    },
    {
      id: '2',
      title: 'Günün Sorusu',
      image: require('@/assets/images/Adsız-tasarım-3.jpg'),
      segments: [
        { id: '2a', uri: require('@/assets/images/Adsız-tasarım-3.jpg') },
      ],
    },
    {
      id: '3',
      title: '6 Temmuz Antrenman',
      image: require('@/assets/images/Adsız-tasarım-4.jpg'),
      segments: [
        { id: '3a', uri: require('@/assets/images/Adsız-tasarım-4.jpg') },
        { id: '3b', uri: require('@/assets/images/3AA49E76-D753-4F77-B20C-5B9B479517A6_4_5005_c.jpeg') },
      ],
    },
    {
      id: '4',
      title: '4 Temmuz Antrenman',
      image: require('@/assets/images/Adsız-tasarım-2.jpg'),
      segments: [
        { id: '4a', uri: require('@/assets/images/95D7D8CA-FC9E-4C04-BEB1-DD0EF1530B74_4_5005_c.jpeg') },
      ],
    },
  ];

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: 'transparent', dark: 'transparent' }}
      headerImage={<HomeHeader />}>
      <View>
        <StoriesList data={stories} />
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({});
