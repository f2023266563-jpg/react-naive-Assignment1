import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'social';
  iconText?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  iconText,
}) => {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      style={[styles.button, isPrimary ? styles.primaryBtn : styles.socialBtn]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        {iconText ? <Text style={styles.icon}>{iconText}</Text> : null}
        <Text style={[styles.text, isPrimary ? styles.primaryText : styles.socialText]}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 6,
  },
  primaryBtn: {
    backgroundColor: '#1D61E7',
  },
  socialBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  socialText: {
    color: '#111827',
  },
});

export default CustomButton;
