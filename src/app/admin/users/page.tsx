/**
 * FILE: src/app/admin/users/page.tsx
 * PURPOSE: Admin user management page - list all users with actions
 * FEATURES: View all users, change status, delete users, sort & filter
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, getDocs, doc, updateDoc, deleteDoc, Timestamp } from 'firebase/firestore';
import { logUserStatusChange, logUserDeletion, logUserRoleChange } from '@/lib/activityLogger';
import { ChevronRight, Trash2, Lock, Unlock, ArrowUpDown } from 'lucide-react';

interface User {
  uid: string;
  email: string;
  displayName?: string;
  status: 'active' | 'inactive' | 'suspended';
  role: 'user' | 'admin';
  createdAt: Timestamp | null;
  lastLoginAt?: Timestamp | null;
  loginCount?: number;
}

type SortField = 'email' | 'createdAt' | 'lastLoginAt' | 'status';
type SortOrder = 'asc' | 'desc';

export default function AdminUsersPage() {
  const router = useRouter();
  const { user: currentUser, loading } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'suspended'>('all');
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [actioningUserId, setActioningUserId] = useState<string | null>(null);

  // Check admin access
  useEffect(() => {
    if (!loading && (!currentUser || currentUser.role !== 'admin')) {
      router.push('/login');
    }
  }, [currentUser, loading, router]);

  // Fetch users
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') return;

    const fetchUsers = async () => {
      try {
        setLoadingUsers(true);
        const q = query(
          collection(db, 'users'),
          orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);
        const userList: User[] = [];

        snapshot.forEach((doc) => {
          userList.push({
            uid: doc.id,
            email: doc.data().email,
            displayName: doc.data().displayName,
            status: doc.data().status || 'active',
            role: doc.data().role || 'user',
            createdAt: doc.data().createdAt,
            lastLoginAt: doc.data().lastLoginAt,
            loginCount: doc.data().loginCount || 0,
          });
        });

        setUsers(userList);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, [currentUser]);

  // Filter and sort users
  useEffect(() => {
    let result = [...users];

    // Search filter
    if (searchTerm) {
      result = result.filter(
        (u) =>
          u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.displayName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter((u) => u.status === statusFilter);
    }

    // Sort
    result.sort((a, b) => {
      let aVal: string | number | Timestamp | null | undefined = a[sortField];
      let bVal: string | number | Timestamp | null | undefined = b[sortField];

      if (sortField === 'createdAt' || sortField === 'lastLoginAt') {
        aVal = (aVal as Timestamp)?.toMillis?.() || 0;
        bVal = (bVal as Timestamp)?.toMillis?.() || 0;
      }

      // Provide defaults for null/undefined values
      const aCompare = aVal ?? '';
      const bCompare = bVal ?? '';

      if (aCompare < bCompare) return sortOrder === 'asc' ? -1 : 1;
      if (aCompare > bCompare) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredUsers(result);
  }, [users, searchTerm, statusFilter, sortField, sortOrder]);

  // Handle status toggle
  const handleStatusToggle = async (userId: string, currentStatus: string) => {
    if (!currentUser) return;

    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    const targetUser = users.find((u) => u.uid === userId);
    if (!targetUser) return;

    try {
      setActioningUserId(userId);
      await updateDoc(doc(db, 'users', userId), { status: newStatus });

      // Log activity
      await logUserStatusChange(
        currentUser.email || 'unknown',
        currentUser.uid || 'unknown',
        userId,
        targetUser.email,
        currentStatus,
        newStatus
      );

      // Update local state
      setUsers(users.map((u) => (u.uid === userId ? { ...u, status: newStatus as 'active' | 'inactive' | 'suspended' } : u)));
    } catch (error) {
      console.error('Error updating user status:', error);
      alert('Failed to update user status');
    } finally {
      setActioningUserId(null);
    }
  };

  // Handle role toggle
  const handleRoleToggle = async (userId: string, currentRole: string) => {
    if (!currentUser) return;

    const targetUser = users.find((u) => u.uid === userId);
    if (!targetUser) return;

    const newRole = currentRole === 'admin' ? 'user' : 'admin';

    if (!confirm(`Are you sure you want to change ${targetUser.email} to ${newRole}?`)) {
      return;
    }

    try {
      setActioningUserId(userId);
      await updateDoc(doc(db, 'users', userId), {
        role: newRole,
      });

      // Log activity
      await logUserRoleChange(
        currentUser.email || 'unknown',
        currentUser.uid || 'unknown',
        userId,
        targetUser.email,
        currentRole,
        newRole
      );

      // Update local state
      setUsers(users.map((u) => (u.uid === userId ? { ...u, role: newRole as 'user' | 'admin' } : u)));
    } catch (error) {
      console.error('Error updating user role:', error);
      alert('Failed to update user role');
    } finally {
      setActioningUserId(null);
    }
  };

  // Handle user deletion
  const handleDeleteUser = async (userId: string) => {
    if (!currentUser) return;

    const targetUser = users.find((u) => u.uid === userId);
    if (!targetUser) return;

    if (!confirm(`Are you sure you want to delete ${targetUser.email}? This action cannot be undone.`)) {
      return;
    }

    try {
      setActioningUserId(userId);
      await deleteDoc(doc(db, 'users', userId));

      // Log activity
      await logUserDeletion(
        currentUser.email || 'unknown',
        currentUser.uid || 'unknown',
        userId,
        targetUser.email
      );

      // Update local state
      setUsers(users.filter((u) => u.uid !== userId));
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Failed to delete user');
    } finally {
      setActioningUserId(null);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Not admin
  if (!currentUser || currentUser.role !== 'admin') {
    return null;
  }

  return (
    <>
      <Header hideLanguageSelector={true} />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => router.push('/admin')}
              className="mb-4 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">User Management</h1>
            <p className="text-slate-600">Manage all users and their permissions</p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Email or name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive' | 'suspended')}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="all">All</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>

              {/* Info */}
              <div className="flex items-end">
                <p className="text-sm text-slate-600">
                  Showing {filteredUsers.length} of {users.length} users
                </p>
              </div>
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
            {loadingUsers ? (
              <div className="p-8 text-center">
                <p className="text-slate-600">Loading users...</p>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-slate-600">No users found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 text-left">
                        <button
                          onClick={() => {
                            if (sortField === 'email') {
                              setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                            } else {
                              setSortField('email');
                              setSortOrder('asc');
                            }
                          }}
                          className="flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-slate-600"
                        >
                          Email {sortField === 'email' && <ArrowUpDown size={14} />}
                        </button>
                      </th>
                      <th className="px-6 py-3 text-left">
                        <button
                          onClick={() => {
                            if (sortField === 'status') {
                              setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                            } else {
                              setSortField('status');
                              setSortOrder('asc');
                            }
                          }}
                          className="flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-slate-600"
                        >
                          Status {sortField === 'status' && <ArrowUpDown size={14} />}
                        </button>
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Role</th>
                      <th className="px-6 py-3 text-left">
                        <button
                          onClick={() => {
                            if (sortField === 'createdAt') {
                              setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                            } else {
                              setSortField('createdAt');
                              setSortOrder('desc');
                            }
                          }}
                          className="flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-slate-600"
                        >
                          Created {sortField === 'createdAt' && <ArrowUpDown size={14} />}
                        </button>
                      </th>
                      <th className="px-6 py-3 text-right text-sm font-semibold text-slate-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredUsers.map((user) => (
                      <tr key={user.uid} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm font-medium text-slate-900">{user.email}</p>
                            {user.displayName && (
                              <p className="text-xs text-slate-500">{user.displayName}</p>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              user.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : user.status === 'inactive'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleRoleToggle(user.uid, user.role)}
                            disabled={actioningUserId === user.uid}
                            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                              user.role === 'admin'
                                ? 'bg-purple-100 text-purple-800 hover:bg-purple-200'
                                : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                            } disabled:opacity-50`}
                            title="Click to toggle role"
                          >
                            {user.role}
                          </button>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-slate-600">
                            {user.createdAt?.toDate?.()?.toLocaleDateString?.() || '-'}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {/* Toggle Status Button */}
                            <button
                              onClick={() => handleStatusToggle(user.uid, user.status)}
                              disabled={actioningUserId === user.uid}
                              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-50"
                              title={user.status === 'active' ? 'Deactivate' : 'Activate'}
                            >
                              {user.status === 'active' ? (
                                <Lock size={18} />
                              ) : (
                                <Unlock size={18} />
                              )}
                            </button>

                            {/* Delete Button */}
                            <button
                              onClick={() => handleDeleteUser(user.uid)}
                              disabled={actioningUserId === user.uid}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                              title="Delete user"
                            >
                              <Trash2 size={18} />
                            </button>

                            {/* View Details */}
                            <button
                              onClick={() => router.push(`/admin/users/${user.uid}`)}
                              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                              title="View details"
                            >
                              <ChevronRight size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <p className="text-sm text-slate-600 mb-1">Total Users</p>
              <p className="text-3xl font-bold text-slate-900">{users.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <p className="text-sm text-slate-600 mb-1">Active Users</p>
              <p className="text-3xl font-bold text-green-600">
                {users.filter((u) => u.status === 'active').length}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <p className="text-sm text-slate-600 mb-1">Admins</p>
              <p className="text-3xl font-bold text-blue-600">
                {users.filter((u) => u.role === 'admin').length}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
