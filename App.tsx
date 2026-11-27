import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
} from 'react-native';
import CustomInput from './components/CustomInput';
import CustomButton from './components/CustomButton';

interface User {
  fullName: string;
  email: string;
  dob: string;
  phone: string;
  password: string;
}

export default function App() {
  // Conditional rendering state: starts on 'signup' as required
  const [currentScreen, setCurrentScreen] = useState<'signup' | 'login'>('signup');

  // Array of objects storing registered users
  const [users, setUsers] = useState<User[]>([]);

  // Sign Up form states
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // Login form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Handle Register button
  const handleRegister = () => {
    if (!fullName.trim() || !signupEmail.trim() || !signupPassword.trim()) {
      Alert.alert('Error', 'Please fill in Full Name, Email, and Password.');
      return;
    }

    const newUser: User = {
      fullName: fullName.trim(),
      email: signupEmail.trim().toLowerCase(),
      dob: dob.trim(),
      phone: phone.trim(),
      password: signupPassword,
    };

    // Save user object into array
    setUsers([...users, newUser]);

    // Clear signup inputs & switch to Login screen automatically
    setFullName('');
    setSignupEmail('');
    setDob('');
    setPhone('');
    setSignupPassword('');

    Alert.alert('Success', 'Account registered successfully!');
    setCurrentScreen('login');
  };

  // Handle Login button
  const handleLogin = () => {
    const matchedUser = users.find(
      (u) =>
        u.email === loginEmail.trim().toLowerCase() &&
        u.password === loginPassword
    );

    if (matchedUser) {
      Alert.alert('User login successfully');
    } else {
      Alert.alert('User not found');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        {currentScreen === 'signup' ? (
          /* ================= SCREEN 1: SIGN UP ================= */
          <View style={styles.screenContainer}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setCurrentScreen('login')}
            >
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Sign up</Text>
            <Text style={styles.subtitle}>Create an account to continue!</Text>

            <View style={styles.form}>
              <CustomInput
                label="Full Name"
                placeholder="Lois Becket"
                value={fullName}
                onChangeText={setFullName}
              />

              <CustomInput
                label="Email"
                placeholder="Loisbecket@gmail.com"
                value={signupEmail}
                onChangeText={setSignupEmail}
                keyboardType="email-address"
              />

              <CustomInput
                label="Birth of date"
                placeholder="18/03/2024"
                value={dob}
                onChangeText={setDob}
                rightIconText="📅"
              />

              <CustomInput
                label="Phone Number"
                placeholder="(454) 726-0592"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                leftPrefix="🇵🇰 ▾"
              />

              <CustomInput
                label="Set Password"
                placeholder="*******"
                value={signupPassword}
                onChangeText={setSignupPassword}
                secureTextEntry={true}
              />

              <View style={styles.buttonSpacer}>
                <CustomButton title="Register" onPress={handleRegister} />
              </View>
            </View>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => setCurrentScreen('login')}>
                <Text style={styles.linkText}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          /* ================= SCREEN 2: LOGIN ================= */
          <View style={styles.screenContainer}>
            <View style={styles.logoRow}>
              <View style={styles.logoBadge}>
                <Text style={styles.logoSymbol}>❖</Text>
              </View>
              <Text style={styles.logoText}>Logoipsum</Text>
            </View>

            <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
            <Text style={styles.subtitle}>
              Enter your email and password to log in
            </Text>

            <View style={styles.form}>
              <CustomInput
                label="Email"
                placeholder="Loisbecket@gmail.com"
                value={loginEmail}
                onChangeText={setLoginEmail}
                keyboardType="email-address"
              />

              <CustomInput
                label="Password"
                placeholder="*******"
                value={loginPassword}
                onChangeText={setLoginPassword}
                secureTextEntry={true}
              />

              <TouchableOpacity
                style={styles.forgotBtn}
                onPress={() =>
                  Alert.alert('Forgot Password', 'Please register a new account or enter your saved password.')
                }
              >
                <Text style={styles.linkText}>Forgot Password ?</Text>
              </TouchableOpacity>

              <CustomButton title="Log In" onPress={handleLogin} />

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>Or</Text>
                <View style={styles.dividerLine} />
              </View>

              <CustomButton
                title="Continue with Google"
                variant="social"
                iconText="G"
                onPress={() => Alert.alert('Google Login', 'Google Sign-In clicked')}
              />

              <CustomButton
                title="Continue with Facebook"
                variant="social"
                iconText="f"
                onPress={() => Alert.alert('Facebook Login', 'Facebook Sign-In clicked')}
              />
            </View>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => setCurrentScreen('signup')}>
                <Text style={styles.linkText}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 30,
    justifyContent: 'space-between',
  },
  screenContainer: {
    flex: 1,
  },
  backButton: {
    marginBottom: 16,
    width: 32,
  },
  backArrow: {
    fontSize: 22,
    color: '#111827',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 24,
  },
  logoBadge: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: '#1D61E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  logoSymbol: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  logoText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 22,
  },
  form: {
    flex: 1,
  },
  buttonSpacer: {
    marginTop: 8,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 16,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 12,
    color: '#6B7280',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 13,
    color: '#6B7280',
  },
  linkText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D61E7',
  },
});
