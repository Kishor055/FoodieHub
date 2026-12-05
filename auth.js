const FIREBASE_SDK_VERSION = '10.14.1';
const firebaseConfig = window.FOODIEHUB_FIREBASE_CONFIG;
const authSetupStatus = document.getElementById('authSetupStatus');
const googleSignInButton = document.getElementById('googleSignInButton');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
let firebaseAuth;
let firebaseSdk;
let authInitialization;
let toastTimer;

document.addEventListener('DOMContentLoaded', initializeAuth);

function initializeAuth() {
  document.getElementById('logoutBtn').addEventListener('click', logoutUser);
  googleSignInButton.addEventListener('click', signInWithGoogle);
  loginForm.addEventListener('submit', signInWithEmail);
  registerForm.addEventListener('submit', registerWithEmail);
  document.getElementById('forgotPasswordButton').addEventListener('click', sendPasswordReset);
  authInitialization = initializeFirebase();
}

async function initializeFirebase() {
  if (!isFirebaseConfigured(firebaseConfig)) {
    setAuthStatus('Firebase is not configured yet. Add your web app config to firebase-config.js, then enable Google and Email/Password in Firebase Console.');
    return false;
  }

  setAuthStatus('Connecting to Firebase Authentication…');
  try {
    const sdkBase = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`;
    const [appSdk, authSdk] = await Promise.all([
      import(`${sdkBase}/firebase-app.js`),
      import(`${sdkBase}/firebase-auth.js`)
    ]);

    firebaseSdk = { ...appSdk, ...authSdk };
    const app = firebaseSdk.initializeApp(firebaseConfig);
    firebaseAuth = firebaseSdk.getAuth(app);
    await firebaseSdk.setPersistence(firebaseAuth, firebaseSdk.browserLocalPersistence);
    firebaseSdk.onAuthStateChanged(firebaseAuth, updateSignedInUser, (error) => {
      showAuthError(error);
      setAuthStatus('Firebase could not restore the signed-in session. Check the Firebase configuration and try again.');
    });
    setAuthStatus('Firebase Authentication is ready. Sign in with Google or your email.');
    return true;
  } catch (error) {
    console.error('Unable to initialize Firebase Authentication:', error);
    setAuthStatus('Firebase could not connect. Check the web app config, authorized domain, and network connection.');
    return false;
  }
}

function isFirebaseConfigured(config) {
  if (!config || typeof config !== 'object') return false;
  return ['apiKey', 'authDomain', 'projectId', 'appId'].every((key) => (
    typeof config[key] === 'string'
    && config[key].trim().length > 0
    && !config[key].includes('YOUR_')
  ));
}

async function getFirebaseAuth() {
  if (!authInitialization) authInitialization = initializeFirebase();
  if (!await authInitialization) {
    showToast('Firebase Authentication is not ready. Follow the setup instructions in README.md.');
    return null;
  }
  return firebaseAuth;
}

async function signInWithGoogle() {
  const auth = await getFirebaseAuth();
  if (!auth) return;

  await runAuthAction(googleSignInButton, async () => {
    const provider = new firebaseSdk.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await firebaseSdk.signInWithPopup(auth, provider);
    showToast('You are signed in with Google.');
  });
}

async function signInWithEmail(event) {
  event.preventDefault();
  const auth = await getFirebaseAuth();
  if (!auth) return;

  const email = new FormData(loginForm).get('email').toString().trim();
  const password = new FormData(loginForm).get('password').toString();
  const submitButton = loginForm.querySelector('[type="submit"]');
  await runAuthAction(submitButton, async () => {
    await firebaseSdk.signInWithEmailAndPassword(auth, email, password);
    loginForm.reset();
    showToast('You are signed in.');
  });
}

async function registerWithEmail(event) {
  event.preventDefault();
  const auth = await getFirebaseAuth();
  if (!auth) return;

  const formData = new FormData(registerForm);
  const name = formData.get('name').toString().trim();
  const email = formData.get('email').toString().trim();
  const password = formData.get('password').toString();
  const submitButton = registerForm.querySelector('[type="submit"]');
  await runAuthAction(submitButton, async () => {
    const credential = await firebaseSdk.createUserWithEmailAndPassword(auth, email, password);
    try {
      await firebaseSdk.updateProfile(credential.user, { displayName: name });
      await firebaseSdk.sendEmailVerification(credential.user);
      registerForm.reset();
      showToast('Account created. Check your email for a verification link.');
    } catch (error) {
      console.error('Account created but profile setup or verification email failed:', error);
      showToast('Your account was created, but profile setup or verification email did not finish. Check your email and try again.');
    }
  });
}

async function sendPasswordReset() {
  const auth = await getFirebaseAuth();
  if (!auth) return;

  const email = document.getElementById('loginEmail').value.trim();
  if (!email) {
    document.getElementById('loginEmail').focus();
    showToast('Enter your email address first, then choose Forgot password.');
    return;
  }

  const button = document.getElementById('forgotPasswordButton');
  await runAuthAction(button, async () => {
    await firebaseSdk.sendPasswordResetEmail(auth, email);
    showToast('If an account exists for that email, a password reset link is on its way.');
  });
}

async function logoutUser() {
  const auth = await getFirebaseAuth();
  if (!auth) return;
  await runAuthAction(document.getElementById('logoutBtn'), async () => {
    await firebaseSdk.signOut(auth);
    showToast('You have been logged out.');
  });
}

async function runAuthAction(button, action) {
  button.disabled = true;
  try {
    await action();
  } catch (error) {
    if (error.code !== 'auth/popup-closed-by-user') showAuthError(error);
  } finally {
    button.disabled = false;
  }
}

function updateSignedInUser(user) {
  const userInfo = user
    ? { username: user.displayName || user.email || 'FoodieHub member', email: user.email }
    : null;
  const signedIn = Boolean(userInfo);
  document.getElementById('loginBtn').classList.toggle('hidden', signedIn);
  document.getElementById('registerBtn').classList.toggle('hidden', signedIn);
  document.getElementById('logoutBtn').classList.toggle('hidden', !signedIn);

  const welcomeMessage = document.getElementById('welcomeMessage');
  welcomeMessage.textContent = signedIn ? `Hi, ${userInfo.username}` : '';
  welcomeMessage.title = signedIn && userInfo.email ? userInfo.email : '';
  welcomeMessage.classList.toggle('hidden', !signedIn);

  window.dispatchEvent(new CustomEvent('foodiehub:auth-state', { detail: userInfo }));
}

function showAuthError(error) {
  const messages = {
    'auth/email-already-in-use': 'An account already uses this email. Try logging in instead.',
    'auth/invalid-credential': 'That email or password is not correct.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/network-request-failed': 'Network error. Check your connection and try again.',
    'auth/operation-not-allowed': 'This sign-in method is disabled. Enable it in Firebase Console > Authentication > Sign-in method.',
    'auth/popup-blocked': 'Your browser blocked the Google sign-in window. Allow pop-ups and try again.',
    'auth/too-many-requests': 'Too many attempts. Wait a little while before trying again.',
    'auth/unauthorized-domain': 'This site is not authorized. Add its hostname in Firebase Console > Authentication > Settings > Authorized domains.',
    'auth/user-disabled': 'This account has been disabled. Contact the site administrator.',
    'auth/user-not-found': 'That email or password is not correct.',
    'auth/weak-password': 'Choose a stronger password with at least 6 characters.'
  };
  const message = messages[error.code]
    || `Firebase Authentication could not complete the request (${error.code || 'unknown error'}). Check Firebase Console settings and try again.`;
  showToast(message);
}

function setAuthStatus(message) {
  authSetupStatus.textContent = message;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 4500);
}
