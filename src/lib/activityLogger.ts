/**
 * FILE: src/lib/activityLogger.ts
 * PURPOSE: Log admin activities to Firestore activity_logs collection
 * USAGE: await logActivity({ action: 'user_status_changed', targetUserId: 'uid123', ... })
 */

import { db } from './firebase';
import { collection, addDoc, serverTimestamp, Timestamp } from 'firebase/firestore';

export interface ActivityLogEntry {
  action: string; // e.g., 'user_status_changed', 'user_deleted', 'role_changed'
  adminEmail: string;
  adminUid: string;
  targetUserId?: string;
  targetUserEmail?: string;
  changes?: {
    old: Record<string, string | number | boolean | null>;
    new: Record<string, string | number | boolean | null>;
  };
  description: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, string | number | boolean | null>;
}

/**
 * Log an admin activity to Firestore
 */
export async function logActivity(
  entry: Omit<ActivityLogEntry, 'timestamp'>
): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'activity_logs'), {
      ...entry,
      timestamp: serverTimestamp(),
    });

    console.log(`✓ Activity logged: ${entry.action} (ID: ${docRef.id})`);
    return docRef.id;
  } catch (error) {
    console.error('❌ Failed to log activity:', error);
    // Don't throw - logging failures shouldn't break the app
    return '';
  }
}

/**
 * Log user status change
 */
export async function logUserStatusChange(
  adminEmail: string,
  adminUid: string,
  targetUserId: string,
  targetUserEmail: string,
  oldStatus: string,
  newStatus: string
): Promise<string> {
  return logActivity({
    action: 'user_status_changed',
    adminEmail,
    adminUid,
    targetUserId,
    targetUserEmail,
    changes: {
      old: { status: oldStatus },
      new: { status: newStatus },
    },
    description: `User status changed from ${oldStatus} to ${newStatus}`,
  });
}

/**
 * Log user role change
 */
export async function logUserRoleChange(
  adminEmail: string,
  adminUid: string,
  targetUserId: string,
  targetUserEmail: string,
  oldRole: string,
  newRole: string
): Promise<string> {
  return logActivity({
    action: 'user_role_changed',
    adminEmail,
    adminUid,
    targetUserId,
    targetUserEmail,
    changes: {
      old: { role: oldRole },
      new: { role: newRole },
    },
    description: `User role changed from ${oldRole} to ${newRole}`,
  });
}

/**
 * Log user deletion
 */
export async function logUserDeletion(
  adminEmail: string,
  adminUid: string,
  targetUserId: string,
  targetUserEmail: string
): Promise<string> {
  return logActivity({
    action: 'user_deleted',
    adminEmail,
    adminUid,
    targetUserId,
    targetUserEmail,
    description: `User account deleted`,
  });
}

/**
 * Log user creation
 */
export async function logUserCreation(
  adminEmail: string,
  adminUid: string,
  newUserId: string,
  newUserEmail: string
): Promise<string> {
  return logActivity({
    action: 'user_created',
    adminEmail,
    adminUid,
    targetUserId: newUserId,
    targetUserEmail: newUserEmail,
    description: `New user created`,
  });
}

/**
 * Log admin login
 */
export async function logAdminLogin(
  adminEmail: string,
  adminUid: string
): Promise<string> {
  return logActivity({
    action: 'admin_login',
    adminEmail,
    adminUid,
    description: `Admin logged in`,
    userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : undefined,
  });
}

/**
 * Log settings change
 */
export async function logSettingsChange(
  adminEmail: string,
  adminUid: string,
  settingKey: string,
  oldValue: string | number | boolean | null,
  newValue: string | number | boolean | null
): Promise<string> {
  return logActivity({
    action: 'settings_changed',
    adminEmail,
    adminUid,
    changes: {
      old: { [settingKey]: oldValue },
      new: { [settingKey]: newValue },
    },
    description: `Setting '${settingKey}' changed`,
  });
}
