import React, { useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  useWindowDimensions,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import PrimaryButton from '../components/PrimaryButton';

const slides = [
  {
    image: require('../assets/image1.jpg'),
    title: 'Fresh African flavors',
    description: 'Discover refined food staples and rich ingredients for a truly elevated dining experience.',
    gradient: ['#F5E8E0', '#E7DBCF'],
  },
  {
    image: require('../assets/image2.jpg'),
    title: 'Warm spice elegance',
    description: 'Browse premium pantry essentials like pepper, maggi, and tomatoes crafted for every menu.',
    gradient: ['#EFE6DF', '#D7C2B6'],
  },
  {
    image: require('../assets/image3.jpg'),
    title: 'Luxury protein picks',
    description: 'Select farm-fresh chicken and fish for bold, satisfying meals with subtle premium styling.',
    gradient: ['#F8F2EE', '#C9B4A9'],
  },
  {
    image: require('../assets/image4.jpg'),
    title: 'Curated food moments',
    description: 'Swipe through elegant dishes and discover ingredients designed for memorable dining.',
    gradient: ['#F5E7E0', '#D7B8A9'],
  },
];

export default function OnboardingScreen() {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    const nextIndex = currentIndex === slides.length - 1 ? currentIndex : currentIndex + 1;
    scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true });
    setCurrentIndex(nextIndex);
  };

  const handlePrevious = () => {
    const prevIndex = currentIndex === 0 ? 0 : currentIndex - 1;
    scrollRef.current?.scrollTo({ x: prevIndex * width, animated: true });
    setCurrentIndex(prevIndex);
  };

  const handleScrollEnd = (event) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(slideIndex);
  };

  return (
    <LinearGradient
      colors={slides[currentIndex].gradient}
      style={styles.safeArea}
      start={[0, 0]}
      end={[1, 1]}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <Text style={styles.brand}>NexCart</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScrollEnd}
          contentContainerStyle={styles.slider}
        >
          {slides.map((slide, index) => (
            <View key={index} style={[styles.slide, { width }]}> 
              <View style={styles.decorativeCircle} />
              <View style={styles.imageWrapper}>
                <Image source={slide.image} style={styles.image} resizeMode="cover" />
              </View>
              <View style={styles.textPanel}>
                <Text style={styles.slideTitle}>{slide.title}</Text>
                <Text style={styles.slideDescription}>{slide.description}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <View style={styles.pagination}>
            {slides.map((_, index) => (
              <View
                key={`dot-${index}`}
                style={[styles.dot, currentIndex === index ? styles.dotActive : null]}
              />
            ))}
          </View>

          <View style={styles.actionRow}>
            <PrimaryButton
              title="Previous"
              variant="secondary"
              onPress={handlePrevious}
              style={[styles.button, currentIndex === 0 && styles.disabledButton]}
              disabled={currentIndex === 0}
            />
            <PrimaryButton
              title={currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
              onPress={currentIndex === slides.length - 1 ? () => navigation.navigate('Register') : handleNext}
              style={styles.button}
            />
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 10,
  },
  brand: {
    color: '#5A473F',
    fontSize: 16,
    fontWeight: '800',
  },
  skipText: {
    color: '#5A473F',
    fontSize: 15,
    fontWeight: '700',
  },
  slider: {
    flexGrow: 1,
  },
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  decorativeCircle: {
    position: 'absolute',
    top: '18%',
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(154, 125, 109, 0.18)',
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 38,
    overflow: 'hidden',
    marginBottom: 28,
    shadowColor: '#5A473F',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 14 },
    shadowRadius: 30,
    elevation: 12,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textPanel: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.82)',
    borderRadius: 28,
    padding: 26,
    shadowColor: '#5A473F',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
    elevation: 9,
  },
  slideTitle: {
    color: '#2C2A29',
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 14,
  },
  slideDescription: {
    color: '#6E6B7B',
    fontSize: 16,
    lineHeight: 26,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(90, 71, 63, 0.25)',
    marginHorizontal: 6,
  },
  dotActive: {
    backgroundColor: '#8D6A5B',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
  },
  disabledButton: {
    opacity: 0.5,
  },
});
