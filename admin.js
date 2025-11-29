firebase.initializeApp(firebaseConfig);
const db=firebase.firestore();
const storage=firebase.storage();

document.getElementById("uploadBtn").onclick=async()=>{
  const title=document.getElementById("pdfTitle").value;
  const pdf=document.getElementById("pdfFile").files[0];
  const thumb=document.getElementById("thumbFile").files[0];

  if(!title||!pdf||!thumb) return alert("Fill all!");

  const pdfRef=storage.ref("pdfs/"+pdf.name);
  await pdfRef.put(pdf);
  const pdfURL=await pdfRef.getDownloadURL();

  const tRef=storage.ref("thumbs/"+thumb.name);
  await tRef.put(thumb);
  const tURL=await tRef.getDownloadURL();

  await db.collection("pdfs").add({title, url: pdfURL, thumbnail: tURL});
  alert("Uploaded");
};
