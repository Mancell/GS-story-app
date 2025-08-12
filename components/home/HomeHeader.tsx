import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function HomeHeader() {
  return (
    <View style={styles.container}>
      <Text style={styles.topline} numberOfLines={2}>
        TÜRKİYE'NİN İLK VE TEK 5 YILDIZLI ŞAMPİYONU!
      </Text>
      <View style={styles.starsRow}>
        {Array.from({ length: 5 }).map((_, idx) => (
          <Ionicons key={idx} name="star" size={26} color="#F5B70A" />
        ))}
      </View>
      <Text style={styles.title} numberOfLines={1}>
        İYİ GECELER ŞAMPİYON!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10,
    paddingHorizontal: 16,
  },
  topline: {
    textAlign: 'center',
    color: '#AF1F2B',
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: '#111',
  },
});




