var firebaseConfig={apiKey:"AIzaSyD0PrL-zuB3LjSIQMHgDVDYhnkOonDE8KM",authDomain:"pointly-cafe-eb8f5.firebaseapp.com",projectId:"pointly-cafe-eb8f5",storageBucket:"pointly-cafe-eb8f5.firebasestorage.app",messagingSenderId:"487247982724",appId:"1:487247982724:web:986446e513948f574892d1"};
/* Separate name per page type, so logins do not overwrite each other */
function fb(name){var a=firebase.initializeApp(firebaseConfig,name);return{db:a.firestore(),auth:a.auth()}}
function day(d){d=d||new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function $(i){return document.getElementById(i)}
