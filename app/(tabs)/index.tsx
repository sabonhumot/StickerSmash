import { StyleSheet, Text, View } from "react-native";

import ImageViewer from '@/components/ImageViewer';
import Buttons from '@/components/Buttons';
import { Button } from "@react-navigation/elements";


const PlaceholderImage = require('@/assets/images/background-image.png');
export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceholderImage}/>
      </View>
    <View style={styles.footerContainer}>
      <Buttons theme="primary" label='Choose a photo' />
      <Buttons label='Use this photo'/>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
  },
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
  }
});