

export interface NotificationSettings {
    newBids: boolean;
    newSales: boolean;
    priceAlerts: boolean;
    newFollower: boolean;
    newReleases: boolean;
}

export interface UserProfile {
    uid?: string;
    firstName: string;
    lastName: string;
    email?: string;
    photoURL?: string;
    role: 'artist' | 'collector' | 'fan' | 'super-admin';
    favoriteGenres: string[];
    notificationSettings: NotificationSettings;
    status?: 'active' | 'suspended' | 'banned';
}

export interface Notification {
    id: string;
    type: 'sale' | 'bid' | 'price' | 'release' | 'follower';
    message: string;
    link?: string;
    timestamp: string; // ISO 8601 string
    read: boolean;
}
