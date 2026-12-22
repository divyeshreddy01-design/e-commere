// Add your Firebase web app credentials from Firebase Console > Project settings.
// The app works in local demo mode until valid credentials are supplied.
export const firebaseConfig={apiKey:'YOUR_API_KEY',authDomain:'YOUR_PROJECT.firebaseapp.com',projectId:'YOUR_PROJECT_ID',storageBucket:'YOUR_PROJECT.appspot.com',messagingSenderId:'YOUR_SENDER_ID',appId:'YOUR_APP_ID'};
export const firebaseReady=!Object.values(firebaseConfig).some(v=>String(v).includes('YOUR_'));
