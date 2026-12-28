// 전당 저장소
// picks/<무작위 id>          : 부문(c)과 제목(t)만. 누구나 읽어요.
// ledger/<uid>/cats/<부문>   : 어느 쪽지가 내 것인지. 본인만 읽어요.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, collection, doc, getDoc, getDocs, limit, query, writeBatch } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const MAX = 500; // 전당을 한 번 열 때 읽는 최대 쪽지 수

export async function open() {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app), db = getFirestore(app);
  await auth.authStateReady();
  // 익명 로그인은 처음 붙일 때만 해요. 구경만 하는 사람은 계정이 생기지 않아요.
  const uid = async () => (auth.currentUser ?? (await signInAnonymously(auth)).user).uid;
  const mine = async c => doc(db, "ledger", await uid(), "cats", c);
  return {
    async list() {
      return (await getDocs(query(collection(db, "picks"), limit(MAX)))).docs.map(d => d.data());
    },
    async put(c, t) {
      const own = await mine(c), had = await getDoc(own), b = writeBatch(db);
      const pick = had.exists() ? doc(db, "picks", had.data().pick) : doc(collection(db, "picks"));
      if (!had.exists()) b.set(own, { pick: pick.id });
      b.set(pick, { c, t });
      await b.commit();
    },
    async del(c) {
      const own = await mine(c), had = await getDoc(own);
      if (!had.exists()) return;
      const b = writeBatch(db);
      b.delete(doc(db, "picks", had.data().pick));
      b.delete(own);
      await b.commit();
    }
  };
}
