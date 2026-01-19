// // src/hooks/useUserDoc.ts
// import { useEffect, useState } from "react";
// import { doc, onSnapshot } from "firebase/firestore";
// import { db } from "@/lib/firebase";

// export function useUserDoc(uid?: string | null) {
//   const [data, setData] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!uid) {
//       setData(null);
//       setLoading(false);
//       return;
//     }
//     const ref = doc(db, "users", uid);
//     const unsub = onSnapshot(ref, (snap) => {
//       setData(snap.exists() ? snap.data() : null);
//       setLoading(false);
//     }, (err) => {
//       console.error("useUserDoc snapshot error:", err);
//       setLoading(false);
//     });

//     return () => unsub();
//   }, [uid]);

//   return { data, loading };
// }

// src/hooks/useUserDoc.ts
import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

export function useUserDoc(uid?: string | null) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) {
      setData(null);
      setLoading(false);
      return;
    }
    const ref = doc(db, "users", uid);
    const unsub = onSnapshot(ref, (snap) => {
      setData(snap.exists() ? snap.data() : null);
      setLoading(false);
    }, (err) => {
      console.error("useUserDoc error:", err);
      setLoading(false);
    });

    return () => unsub();
  }, [uid]);

  return { data, loading };
}

