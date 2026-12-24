import React,{useEffect,useState}from"react";
import{MessageCircle,Users,Plus,LogOut,Send,Copy,LockKeyhole}from"lucide-react";
import{auth,db,firebaseReady}from"./firebase";
import{makeRoomCode,normalizeRoomCode}from"./room-code";
import{onAuthStateChanged,signInAnonymously,updateProfile}from"firebase/auth";
import{addDoc,collection,doc,getDoc,setDoc,query,orderBy,onSnapshot,serverTimestamp,runTransaction}from"firebase/firestore";
async function hashRoomPassword(value){if(!value)return "";if(!globalThis.crypto?.subtle)throw new Error("Secure password hashing is unavailable on this device.");const bytes=new TextEncoder().encode(value);const digest=await crypto.subtle.digest("SHA-256",bytes);return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");}
function withFirestoreTimeout(promise, action){let timer;return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error(`${action} timed out. Check internet connection and Firebase Firestore setup/rules, then check whether the room was created before retrying.`)),20000);})]).finally(()=>clearTimeout(timer));}
export default function App(){
 const[u,U]=useState(null),[mode,M]=useState("login"),[email,E]=useState(""),[pw,P]=useState(""),[name,N]=useState(""),[room,R]=useState(null),[code,C]=useState(""),[roomName,RN]=useState("My Space"),[msg,MSG]=useState(""),[items,I]=useState([]),[err,ERR]=useState(""),[busy,B]=useState(false),[createPassword,CP]=useState(""),[joinPassword,JP]=useState("");
 useEffect(()=>auth?onAuthStateChanged(auth,U):undefined,[]);
 // Check the deployed build periodically. When a newer build is live, refresh the client automatically.
 useEffect(()=>{
  let stopped=false;
  const check=async()=>{
   try{
    const response=await fetch(`/version.json?t=${Date.now()}`,{cache:"no-store"});
    if(!response.ok)return;
    const data=await response.json();
    const latest=String(data.version||"");
    if(!latest)return;
    const current=sessionStorage.getItem("notespace-build");
    if(!current){sessionStorage.setItem("notespace-build",latest);return;}
    if(current!==latest&&!stopped){
     sessionStorage.setItem("notespace-build",latest);
     window.location.reload();
    }
   }catch{/* Keep the current session running if the update check is offline. */}
  };
  check();
  const timer=setInterval(check,60000);
  return()=>{stopped=true;clearInterval(timer);};
 },[]);
 useEffect(()=>{if(!u||!room||!db)return;return onSnapshot(query(collection(db,"rooms",room.id,"messages"),orderBy("createdAt","asc")),s=>I(s.docs.map(d=>({id:d.id,...d.data()}))),e=>ERR(e.message));},[u,room]);
 async function account(e){e.preventDefault();ERR("");try{const username=name.trim().replace(/\\s+/g," ").slice(0,24);if(!/^[A-Za-z0-9_]{3,24}$/.test(username))throw Error("Username must be 3–24 characters: letters, numbers or underscore.");const loginEmail=username.toLowerCase()+"@user.notespace.local";if(mode==="signup"){const x=await createUserWithEmailAndPassword(auth,loginEmail,pw);await updateProfile(x.user,{displayName:username});await setDoc(doc(db,"profiles",x.user.uid),{username,createdAt:serverTimestamp()});}else await signInWithEmailAndPassword(auth,loginEmail,pw);}catch(x){ERR(x.code==="auth/email-already-in-use"?"Username already taken. Choose another.":x.code==="auth/invalid-credential"?"Incorrect username or password.":x.message)}}
 async function create(){if(busy)return;B(true);ERR("");try{const displayName=await ensureGuestName();if(createPassword.length<6)throw Error("Room password must be at least 6 characters");const cleanName=roomName.trim().slice(0,40)||"My Space",passwordHash=await hashRoomPassword(createPassword);let created=null;for(let attempt=0;attempt<8&&!created;attempt++){const code=makeRoomCode(),roomRef=doc(collection(db,"rooms")),codeRef=doc(db,"roomCodes",code),memberRef=doc(db,"rooms",roomRef.id,"members",u.uid);try{await withFirestoreTimeout(runTransaction(db,async tx=>{const existing=await tx.get(codeRef);if(existing.exists())throw new Error("ROOM_CODE_COLLISION");tx.set(roomRef,{name:cleanName,code,owner:u.uid,createdAt:serverTimestamp()});tx.set(codeRef,{roomId:roomRef.id,passwordHash});tx.set(memberRef,{username:displayName,joinedAt:serverTimestamp()});}),"Create room");created={id:roomRef.id,name:cleanName,code};}catch(e){if(e.message!=="ROOM_CODE_COLLISION")throw e;}}if(!created)throw Error("Could not reserve a unique room code. Please try again.");R(created);CP("");}catch(x){ERR(x.message)}finally{B(false)}}
 async function join(){if(busy)return;B(true);ERR("");try{const displayName=await ensureGuestName();const codeValue=normalizeRoomCode(code);if(!codeValue)throw Error("Enter a valid 6-character room code.");const codeSnap=await withFirestoreTimeout(getDoc(doc(db,"roomCodes",codeValue)),"Find room");if(!codeSnap.exists())throw Error("Room code not found");const roomData=codeSnap.data();if(!roomData.passwordHash)throw Error("This room has no password configured. Ask its owner.");if(!joinPassword)throw Error("Enter the room password.");const enteredHash=await hashRoomPassword(joinPassword);if(enteredHash!==roomData.passwordHash)throw Error("Incorrect room password");const roomSnap=await withFirestoreTimeout(getDoc(doc(db,"rooms",roomData.roomId)),"Load room");if(!roomSnap.exists())throw Error("Room unavailable");await withFirestoreTimeout(setDoc(doc(db,"rooms",roomSnap.id,"members",u.uid),{username:displayName,joinedAt:serverTimestamp()}),"Join room");R({id:roomSnap.id,name:roomSnap.data().name,code:codeValue});JP("");}catch(x){ERR(x.message)}finally{B(false)}}
 async function send(e){e.preventDefault();if(!msg.trim()||!room)return;try{await addDoc(collection(db,"rooms",room.id,"messages"),{text:msg.trim(),uid:u.uid,username:u.displayName||"Member",createdAt:serverTimestamp()});MSG("");}catch(x){ERR(x.message)}}
 if(!firebaseReady)return <main className="center"><h1>NoteSpace <b>AI</b></h1><section className="panel"><h2>Firebase setup required</h2><p>Firebase configuration is missing.</p></section></main>;
 if(!u)return <main className="center"><h1>NoteSpace <b>AI</b></h1><section className="panel auth"><small>YOUR SPACE. YOUR RULES.</small><h2>Starting private guest session…</h2><p className="muted">No email, account username or account password required.</p>{err&&<p className="error">{err}</p>}</section></main>;
 return <main className="layout"><aside><h2>NoteSpace <b>AI</b></h2><p className="muted">WORKSPACE</p><p><MessageCircle/> Messages</p><p><Users/> Communities</p><p><LockKeyhole/> Private vault · Soon</p><div className="user">{name||u.displayName||"Guest session"}</div></aside><section className="content">{!room?<><h1>Your private space.</h1><div className="cards"><article className="panel"><Plus/><h2>Create a room</h2><label>Your display name<input value={name} onChange={e=>N(e.target.value)} maxLength={40} placeholder="What should others call you?"/></label><label>Room name<input value={roomName} onChange={e=>RN(e.target.value)}/></label><label>Room password<input type="password" minLength="6" value={createPassword} onChange={e=>CP(e.target.value)} placeholder="Minimum 6 characters" required/></label><button className="primary" disabled={busy} onClick={create}>{busy?"Please wait…":"Create room"}</button></article><article className="panel"><Users/><h2>Join a room</h2><label>Room code<input value={code} onChange={e=>C(e.target.value)} placeholder="E3A2D3"/></label><label>Room password<input type="password" value={joinPassword} onChange={e=>JP(e.target.value)} placeholder="Enter room password"/></label><button className="primary" disabled={busy} onClick={join}>{busy?"Please wait…":"Join room"}</button></article></div></>:<><button className="link" onClick={()=>{R(null);I([])}}>← Rooms</button><h2>{room.name}</h2><p className="muted">Room code: {room.code} <button className="link" onClick={()=>navigator.clipboard?.writeText(room.code)}><Copy size={14}/> Copy</button></p><div className="chatlog">{items.map(m=><div className={"bubble "+(m.uid===u.uid?"mine":"")} key={m.id}><small>{m.uid===u.uid?"You":m.username}</small><p>{m.text}</p></div>)}</div><form className="composer" onSubmit={send}><input value={msg} onChange={e=>MSG(e.target.value)} maxLength={4000} placeholder="Write a message…"/><button className="primary"><Send/></button></form></>}{err&&<p className="error">{err}</p>}</section></main>;
}
