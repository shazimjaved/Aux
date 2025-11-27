'use client';

import { useState, useEffect, useMemo } from 'react';
import { useUser, useFirestore } from '@/firebase';
import { collection, query, onSnapshot, orderBy, doc, updateDoc, writeBatch } from 'firebase/firestore';
import type { Notification as NotificationType } from '@/firebase/types';

export type Notification = NotificationType;

// Mock function to add notifications for demonstration purposes
async function addMockNotification(firestore: any, userId: string) {
    if (!firestore || !userId) return;
    const notifRef = collection(firestore, 'users', userId, 'notifications');
    const newNotif: Omit<Notification, 'id'> = {
        type: 'bid',
        message: 'You received a new $150.50 bid on "Cybernetic Bloom" from user NeonKnight.',
        link: '/asset/cybernetic-bloom',
        timestamp: new Date().toISOString(),
        read: false,
    };
    try {
        // This would be done on the server in a real app
        // await addDoc(notifRef, newNotif);
    } catch(e) {
        console.error("Couldn't add mock notif");
    }
}


export function useNotifications() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !firestore) {
      setLoading(false);
      return;
    }

    // Example of adding a mock notification after 5 seconds.
    // In a real app, this would be triggered by a server-side event.
    // setTimeout(() => addMockNotification(firestore, user.uid), 5000);

    const notifRef = collection(firestore, 'users', user.uid, 'notifications');
    const q = query(notifRef, orderBy('timestamp', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notifs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Notification));
      setNotifications(notifs);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching notifications:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, firestore]);

  const unreadCount = useMemo(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  const markAsRead = async (notificationId: string) => {
    if (!user || !firestore) return;
    const notifDocRef = doc(firestore, 'users', user.uid, 'notifications', notificationId);
    try {
      await updateDoc(notifDocRef, { read: true });
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const markAllAsRead = async () => {
    if (!user || !firestore || unreadCount === 0) return;
    const batch = writeBatch(firestore);
    notifications.forEach(n => {
        if (!n.read) {
            const notifDocRef = doc(firestore, 'users', user.uid, 'notifications', n.id);
            batch.update(notifDocRef, { read: true });
        }
    });
    try {
        await batch.commit();
    } catch (error) {
        console.error("Error marking all notifications as read:", error);
    }
  };


  return { notifications, loading, unreadCount, markAsRead, markAllAsRead };
}
