import { ImageBackground, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ children, style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');
  return (
    <ImageBackground
      source={require('@/assets/images/aslan-arkaplan.jpg')}
      resizeMode="cover"
      style={[{ flex: 1, backgroundColor }, style]}
      imageStyle={{ opacity: 0.9 }}
      {...otherProps}
    >
      {children}
    </ImageBackground>
  );
}
