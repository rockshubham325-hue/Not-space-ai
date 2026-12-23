const {onCall,HttpsError}=require("firebase-functions/v2/https");
const {initializeApp}=require("firebase-admin/app");
const {getFirestore,FieldValue}=require("firebase-admin/firestore");
const crypto=require("node:crypto");

initializeApp();
const db=getFirestore();
const cleanName=(value)=>String(value||"My Space").trim().replace(/\s+/g," ").slice(0,40);

exports.createRoom=onCall(async(request)=>{
  if(!request.auth) throw new HttpsError("unauthenticated","Please sign in first.");
  const name=cleanName(request.data?.name);
  if(!name) throw new HttpsError("invalid-argument","Room name is required.");
  for(let attempt=0;attempt<5;attempt++){
    const code="NS-"+crypto.randomBytes(4).toString("hex").toUpperCase();
    const roomRef=db.collection("rooms").doc();
    const codeRef=db.collection("roomCodes").doc(code);
    const memberRef=roomRef.collection("members").doc(request.auth.uid);
    try{
      await db.runTransaction(async(tx)=>{
        const existing=await tx.get(codeRef);
        if(existing.exists) throw new Error("CODE_COLLISION");
        tx.create(roomRef,{name,code,owner:request.auth.uid,createdAt:FieldValue.serverTimestamp()});
        tx.create(codeRef,{roomId:roomRef.id});
        tx.create(memberRef,{username:String(request.auth.token.name||"Member").slice(0,40),joinedAt:FieldValue.serverTimestamp()});
      });
      return {id:roomRef.id,name,code};
    }catch(error){if(error.message!=="CODE_COLLISION") throw new HttpsError("internal","Could not create room.");}
  }
  throw new HttpsError("resource-exhausted","Could not allocate a room code. Try again.");
});

exports.joinRoom=onCall(async(request)=>{
  if(!request.auth) throw new HttpsError("unauthenticated","Please sign in first.");
  const code=String(request.data?.code||"").trim().toUpperCase();
  if(!/^NS-[A-F0-9]{8}$/.test(code)) throw new HttpsError("invalid-argument","Invalid room code.");
  const codeSnap=await db.collection("roomCodes").doc(code).get();
  if(!codeSnap.exists) throw new HttpsError("not-found","Room code not found.");
  const roomRef=db.collection("rooms").doc(codeSnap.data().roomId);
  const roomSnap=await roomRef.get();
  if(!roomSnap.exists) throw new HttpsError("not-found","Room unavailable.");
  await roomRef.collection("members").doc(request.auth.uid).set({
    username:String(request.auth.token.name||"Member").slice(0,40),
    joinedAt:FieldValue.serverTimestamp()
  },{merge:true});
  return {id:roomRef.id,name:roomSnap.data().name,code};
});
