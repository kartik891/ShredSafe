// // src/lib/firestoreService.ts
// import {
//   doc,
//   setDoc,
//   getDoc,
//   updateDoc,
//   collection,
//   addDoc,
//   runTransaction,
//   serverTimestamp,
//   DocumentData,
// } from "firebase/firestore";
// import { db } from "./firebase";

// /**
//  * Create user doc if not exists. Call this after sign-in (or onAuthStateChanged).
//  */
// export async function createUserIfNotExists(uid: string, email?: string) {
//   const userRef = doc(db, "users", uid);
//   const snap = await getDoc(userRef);
//   if (!snap.exists()) {
//     const license_id = "LIC-" + Math.random().toString(36).slice(2, 10).toUpperCase();
//     await setDoc(userRef, {
//       email: email ?? null,
//       license_id,
//       plan: "free",
//       runsLeft: 5, // default free runs — change as you want
//       createdAt: serverTimestamp(),
//       updatedAt: serverTimestamp(),
//     });
//   }
// }

// /**
//  * Register a download: atomically decrement runsLeft and create a download log entry.
//  * Returns the remaining runsLeft (number) after decrement.
//  *
//  * Throws Error when no runs left.
//  */
// export async function registerDownload(uid: string, fileId: string, meta: Record<string, any> = {}) {
//   const userRef = doc(db, "users", uid);
//   const downloadsCol = collection(db, "users", uid, "downloads");

//   return await runTransaction(db, async (tx) => {
//     const userSnap = await tx.get(userRef);
//     if (!userSnap.exists()) throw new Error("User not found");

//     const data = userSnap.data() as DocumentData;
//     const current = typeof data.runsLeft === "number" ? data.runsLeft : 0;

//     // treat -1 as unlimited
//     if (current === -1) {
//       // create log but do not decrement
//       const newLogRef = doc(downloadsCol);
//       tx.set(newLogRef, {
//         fileId,
//         meta,
//         createdAt: serverTimestamp(),
//         status: "success",
//       });
//       return -1;
//     }

//     if (current <= 0) {
//       throw new Error("No runs left. Please purchase a plan.");
//     }

//     const newCount = current - 1;
//     tx.update(userRef, { runsLeft: newCount, updatedAt: serverTimestamp() });

//     const newLogRef = doc(downloadsCol);
//     tx.set(newLogRef, {
//       fileId,
//       meta,
//       createdAt: serverTimestamp(),
//       status: "success",
//     });
//     return newCount;
//   });
// }

// /**
//  * Utility to read a user's doc once
//  */
// export async function getUserDoc(uid: string) {
//   const userRef = doc(db, "users", uid);
//   const snap = await getDoc(userRef);
//   return snap.exists() ? snap.data() : null;
// }

// /**
//  * (Optional) Admin-like client action: top up runs (should be called via cloud function)
//  */
// export async function topUpRuns(uid: string, add: number) {
//   const userRef = doc(db, "users", uid);
//   await updateDoc(userRef, {
//     runsLeft: (await getUserDoc(uid))?.runsLeft + add,
//     updatedAt: serverTimestamp(),
//   });
// }
// src/lib/firestoreService.ts
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  runTransaction,
  serverTimestamp,
  DocumentData,
} from "firebase/firestore";
import { db } from "./firebase";

/**
 * Create user doc if not exists. Call this after sign-in (or onAuthStateChanged).
 * Default new users use "free" with 5 runs.
 */
export async function createUserIfNotExists(uid: string, email?: string) {
  const userRef = doc(db, "users", uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) {
    const license_id = "LIC-" + Math.random().toString(36).slice(2, 10).toUpperCase();
    await setDoc(userRef, {
      email: email ?? null,
      license_id,
      plan: "free",
      runsLeft: 5, // default free runs
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
}

/**
 * Purchase or set a plan (should be called after payment verification).
 * Plan mapping:
 *  - "single" => 1
 *  - "basic"  => 10
 *  - "enterprise" => 500
 */
export async function setUserPlan(uid: string, plan: "single" | "basic" | "enterprise" | "free") {
  const planMap: Record<string, number> = {
    single: 1,
    basic: 10,
    enterprise: 500,
    free: 5,
  };
  const runs = planMap[plan] ?? 0;
  await updateDoc(doc(db, "users", uid), {
    plan,
    runsLeft: runs,
    updatedAt: serverTimestamp(),
  });
}

/**
 * Register a download: atomically decrement runsLeft and create a download log entry.
 * Returns remaining runsLeft after decrement (number) or -1 for unlimited.
 *
 * Throws Error when no runs left.
 */
export async function registerDownload(uid: string, fileId: string, meta: Record<string, any> = {}) {
  const userRef = doc(db, "users", uid);
  const downloadsCol = collection(db, "users", uid, "downloads");

  return await runTransaction(db, async (tx) => {
    const userSnap = await tx.get(userRef);
    if (!userSnap.exists()) throw new Error("User not found");

    const data = userSnap.data() as DocumentData;
    const current = typeof data.runsLeft === "number" ? data.runsLeft : 0;

    // If enterprise (we set to 500), or if you prefer unlimited you can set -1; here we treat numbers only.
    if (current <= 0) {
      throw new Error("No runs left. Please purchase a plan.");
    }

    const newCount = current - 1;
    tx.update(userRef, { runsLeft: newCount, updatedAt: serverTimestamp() });

    // create a download log entry with auto-id
    const newLogRef = doc(downloadsCol); // produces a new docRef with auto-id
    tx.set(newLogRef, {
      fileId,
      meta,
      createdAt: serverTimestamp(),
      status: "success",
    });

    return newCount;
  });
}

/**
 * Read user doc once
 */
export async function getUserDoc(uid: string) {
  const userRef = doc(db, "users", uid);
  const snap = await getDoc(userRef);
  return snap.exists() ? snap.data() : null;
}

/**
 * Top up runs (should be done server-side or by admin)
 */
export async function topUpRuns(uid: string, add: number) {
  const userRef = doc(db, "users", uid);
  const snap = await getDoc(userRef);
  const current = (snap.exists() && (snap.data() as any).runsLeft) ?? 0;
  await updateDoc(userRef, {
    runsLeft: current + add,
    updatedAt: serverTimestamp(),
  });
}
