import { collection, query, orderBy, limit, startAfter, getDocs, where } from "firebase/firestore";
import { db } from "../firebaseConfig";
const PAGE_SIZE = 10;

export const fetchItems = async (lastDoc = null, searchTerm = "") => {
  let q;

  if (searchTerm) {
    q = query(
      collection(db, "items"),
      where("title", ">=", searchTerm),
      where("title", "<=", searchTerm + "\uf8ff"),
      orderBy("title"),
      limit(PAGE_SIZE)
    );
  } else {
    q = query(
      collection(db, "items"),
      orderBy("created_at", "desc"),
      limit(PAGE_SIZE),
      ...(lastDoc ? [startAfter(lastDoc)] : [])
    );
  }
  const snapshot = await getDocs(q);
  const items = snapshot.docs.map(doc => ({
    id: doc.id,
    title: doc.data().title,
    description: doc.data().description,
    price: doc.data().price,
    updated_at: doc.data().updated_at.toDate(),
    created_at: doc.data().created_at.toDate(),
  }));
  const lastVisible = snapshot.docs[snapshot.docs.length - 1];
  return { items, lastVisible };
};