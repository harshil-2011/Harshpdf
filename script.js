const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_APP.firebaseapp.com",
  projectId: "YOUR_ID",
  storageBucket: "YOUR_BUCKET.appspot.com",
  messagingSenderId: "000",
  appId: "APP_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

const pdfList=document.getElementById("pdfList");

db.collection("pdfs").onSnapshot(res=>{
  pdfList.innerHTML="";
  res.forEach(doc=>{
    const d=doc.data();
    pdfList.innerHTML+=`
      <div class="card glass">
        <img src="${d.thumbnail}">
        <h3>${d.title}</h3>
        <a class="btn" href="${d.url}" target="_blank">Open</a>
      </div>`;
  });
});
