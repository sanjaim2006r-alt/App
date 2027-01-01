import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputKeyPressEvent,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { OTP_LENGTH, sanitizeDigits } from '../data/mockAuth';
import { Colors, Radii, Shadows, Typography } from '../theme';

interface OtpDigitInputProps {
  value: string;
  onChange: (nextValue: string) => void;
  hasError?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  onComplete?: (code: string) => void;
}

/**
 * Six-box OTP input with auto-advance, backspace navigation, paste support,
 * coral active highlight, and horizontal error shake animation.
 */
export const OtpDigitInput: React.FC<OtpDigitInputProps> = ({
  value,
  onChange,
  hasError = false,
  disabled = false,
  autoFocus = false,
  onComplete,
}) => {
  const inputRefs = useRef<Array<React.ComponentRef<typeof TextInput> | null>>([]);
  const [focusedIndex, setFocusedIndex] = React.useState<number | null>(
    autoFocus ? 0 : null,
  );
  const shakeX = useSharedValue(0);

  useEffect(() => {
    if (hasError) {
      shakeX.value = withSequence(
        withTiming(-8, { duration: 55 }),
        withTiming(8, { duration: 55 }),
        withTiming(-6, { duration: 55 }),
        withTiming(6, { duration: 55 }),
        withTiming(0, { duration: 55 }),
      );
    }
  }, [hasError, shakeX]);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));

  const digits = Array.from({ length: OTP_LENGTH }, (_, idx) => value[idx] ?? '');

  const updateDigit = (index: number, raw: string) => {
    const cleaned = sanitizeDigits(raw);

    // Full paste or SMS autofill detected (3+ digits or full code)
    if (cleaned.length >= 3) {
      const pasted = cleaned.slice(0, OTP_LENGTH);
      onChange(pasted);
      const nextFocus = Math.min(pasted.length, OTP_LENGTH - 1);
      inputRefs.current[nextFocus]?.focus();
      if (pasted.length === OTP_LENGTH) {
        inputRefs.current[OTP_LENGTH - 1]?.blur();
        onComplete?.(pasted);
      }
      return;
    }

    // Android sometimes appends a typed digit to an existing single-digit box
    const singleChar =
      cleaned.length === 2 && digits[index]
        ? cleaned[0] === digits[index]
          ? cleaned[1]
          : cleaned[0]
        : cleaned.slice(-1);

    const next = [...digits];
    next[index] = singleChar;
    const joined = next.join('').slice(0, OTP_LENGTH);
    onChange(joined);

    if (singleChar && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    } else if (singleChar && index === OTP_LENGTH - 1) {
      const filled = next.join('');
      if (filled.length === OTP_LENGTH && next.every(Boolean)) {
        onComplete?.(filled);
      }
    }
  };

  const handleKeyPress = (
    index: number,
    event: TextInputKeyPressEvent,
  ) => {
    if (event.nativeEvent.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        const next = [...digits];
        next[index - 1] = '';
        onChange(next.join(''));
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  return (
    <Animated.View style={[styles.row, containerStyle]}>
      {digits.map((digit, index) => {
        const isFocused = focusedIndex === index;
        const isFilled = digit.length > 0;
        return (
          <View
            key={index}
            style={[
              styles.box,
              Shadows.otpBox,
              isFilled && styles.boxFilled,
              isFocused && styles.boxFocused,
              hasError && styles.boxError,
            ]}
          >
            <TextInput
              ref={(ref) => {
                inputRefs.current[index] = ref;
              }}
              value={digit}
              onChangeText={(text) => updateDigit(index, text)}
              onKeyPress={(event) => handleKeyPress(index, event)}
              onFocus={() => setFocusedIndex(index)}
              onBlur={() => setFocusedIndex((prev) => (prev === index ? null : prev))}
              keyboardType="number-pad"
              textContentType={index === 0 ? 'oneTimeCode' : 'none'}
              autoComplete={index === 0 ? 'sms-otp' : 'off'}
              maxLength={OTP_LENGTH}
              selectTextOnFocus
              editable={!disabled}
              autoFocus={autoFocus && index === 0}
              style={[styles.input, hasError && styles.inputError]}
              caretHidden
              accessibilityLabel={`OTP digit ${index + 1} of ${OTP_LENGTH}`}
              accessibilityHint="Enter a numeric digit"
            />
          </View>
        );
      })}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    gap: 8,
  },
  box: {
    flex: 1,
    maxWidth: 54,
    height: 58,
    borderRadius: Radii.md,
    backgroundColor: Colors.white,
    borderWidth: 1.25,
    borderColor: Colors.coralBorderLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boxFilled: {
    borderColor: Colors.coralBorder,
  },
  boxFocused: {
    borderColor: Colors.coral,
    borderWidth: 1.8,
    backgroundColor: '#FFFDFC',
  },
  boxError: {
    borderColor: Colors.error,
    backgroundColor: Colors.errorBg,
  },
  input: {
    ...Typography.otpDigit,
    color: Colors.dark,
    width: '100%',
    height: '100%',
    textAlign: 'center',
    padding: 0,
  },
  inputError: {
    color: Colors.error,
  },
});
