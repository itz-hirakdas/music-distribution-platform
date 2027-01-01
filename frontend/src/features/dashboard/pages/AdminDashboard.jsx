
import {
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Search,
  RefreshCw,
  ArrowUpRight,
  Music2,
  Building2,
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react";

import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import api from "../../../services/api";

import "../styles/admin-dashboard.css";

const initialStats = {
  total: 0,
  active: 0,
  verified: 0,
  artists: 0,
  artistsPro: 0,
  labels: 0,
  admins: 0,
};

function StatCard({ title, value, icon: Icon, description }) {
  return (
    <div className="dashboard-card admin-stat-card">
      <div className="dashboard-card-icon admin-stat-icon">
        <Icon size={22} />
      </div>

      <p>{title}</p>

      <h2>{Number(value || 0).toLocaleString()}</h2>

      <span>{description}</span>
    </div>
  );
}

function StatusBadge({ active }) {
  return (
    <span className={`admin-status ${active ? "active" : "inactive"}`}>
      {active ? (
        <>
          <CheckCircle2 size={14} />
          Active
        </>
      ) : (
        <>
          <XCircle size={14} />
          Inactive
        </>
      )}
    </span>
  );
}

export default function AdminDashboard() {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(initialStats);

  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0,
  });

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const fetchUsers = useCallback(
    async (page = 1) => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: "10",
        });

        if (search.trim()) {
          params.set("search", search.trim());
        }

        if (role) {
          params.set("role", role);
        }

        if (status) {
          params.set("status", status);
        }

        const response = await api.get(
          `/admin/users?${params.toString()}`
        );

        setUsers(response.users || []);
        setStats(response.stats || initialStats);

        setPagination(
          response.pagination || {
            page: 1,
            pages: 1,
            total: 0,
          }
        );
      } catch (err) {
        setError(err.message || "Unable to load users.");
        setUsers([]);
      } finally {
        setLoading(false);
      }
    },
    [search, role, status]
  );

  useEffect(() => {
    fetchUsers(1);
  }, [fetchUsers]);

  async function updateUser(userId, changes) {
    const selectedUser = users.find(
      (item) => item._id === userId
    );

    if (!selectedUser) return;

    const description = changes.role
      ? `change ${selectedUser.name}'s role to ${changes.role.replace("_", " ")}`
      : `${changes.isActive ? "activate" : "deactivate"} ${selectedUser.name}'s account`;

    if (!window.confirm(`Are you sure you want to ${description}?`)) {
      return;
    }

    setUpdatingId(userId);
    setError("");

    try {
      await api.patch(`/admin/users/${userId}`, changes);
      await fetchUsers(pagination.page);
    } catch (err) {
      setError(err.message || "Unable to update user.");
    } finally {
      setUpdatingId("");
    }
  }

  function formatDate(date) {
    if (!date) return "Never";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <div className="dashboard-content admin-dashboard">

      {/* WELCOME */}

      <section className="dashboard-welcome admin-welcome">
        <div>
          <span className="dashboard-eyebrow">
            <ShieldCheck size={16} />
            APD RECORDS ADMINISTRATION
          </span>

          <h1>
            Welcome, {user?.name || "Administrator"}.
          </h1>

          <p>
            Manage platform users, account permissions and user
            activity from your administration workspace.
          </p>
        </div>

        <span className="dashboard-role-badge">
          <ShieldCheck size={15} />
          Administrator
        </span>
      </section>

      {/* PLATFORM OVERVIEW */}

      <section className="dashboard-section admin-overview">
        <div className="section-heading">
          <div>
            <h2>Platform Overview</h2>
            <p>Live user statistics from your database.</p>
          </div>

          <button
            type="button"
            className="admin-refresh-button"
            onClick={() => fetchUsers(pagination.page)}
            disabled={loading}
          >
            <RefreshCw
              size={16}
              className={loading ? "admin-spinning" : ""}
            />
            Refresh
          </button>
        </div>

        <div className="dashboard-grid admin-stats-grid">
          <StatCard
            title="Total Users"
            value={stats.total}
            icon={Users}
            description="Registered accounts"
          />

          <StatCard
            title="Active Users"
            value={stats.active}
            icon={UserCheck}
            description="Currently active accounts"
          />

          <StatCard
            title="Verified Users"
            value={stats.verified}
            icon={ShieldCheck}
            description="Email verified accounts"
          />

          <StatCard
            title="Artists"
            value={stats.artists}
            icon={Music2}
            description="Standard artist accounts"
          />

          <StatCard
            title="Artist Pro"
            value={stats.artistsPro}
            icon={UserCheck}
            description="Professional artist accounts"
          />

          <StatCard
            title="Labels"
            value={stats.labels}
            icon={Building2}
            description="Registered label accounts"
          />
        </div>
      </section>

      {/* USER MANAGEMENT */}

      <section className="dashboard-section admin-user-section">
        <div className="section-heading">
          <div>
            <h2>User Management</h2>
            <p>Search users and manage their accounts.</p>
          </div>

          <Link
            to="/admin/users"
            className="dashboard-card-link"
          >
            Manage all users
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="dashboard-card admin-users-card">

          {/* SEARCH FILTERS */}

          <div className="admin-toolbar">
            <div className="admin-search-box">
              <Search size={18} />

              <input
                type="text"
                aria-label="Search users"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name or email..."
              />
            </div>

            <select
              aria-label="Filter by role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              <option value="">All roles</option>
              <option value="artist">Artist</option>
              <option value="artist_pro">Artist Pro</option>
              <option value="label">Label</option>
              <option value="admin">Admin</option>
            </select>

            <select
              aria-label="Filter by account status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button
              type="button"
              className="admin-search-button"
              onClick={() => fetchUsers(1)}
              disabled={loading}
            >
              Search
            </button>
          </div>

          {/* ERROR */}

          {error && (
            <div className="admin-error" role="alert">
              {error}
            </div>
          )}

          {/* LOADING */}

          {loading ? (
            <div className="admin-empty-state">
              <Loader2 size={28} className="admin-spinning" />
              <p>Loading users...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="admin-empty-state">
              <UserX size={32} />
              <h3>No users found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-users-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Email status</th>
                    <th>Account</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <div className="admin-user-info">
                          <strong>{item.name}</strong>
                          <small>{item.email}</small>
                        </div>
                      </td>

                      <td>
                        <span className="admin-role">
                          {item.role.replace("_", " ")}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`admin-verification ${
                            item.isEmailVerified
                              ? "verified"
                              : "unverified"
                          }`}
                        >
                          {item.isEmailVerified
                            ? "Verified"
                            : "Unverified"}
                        </span>
                      </td>

                      <td>
                        <StatusBadge active={item.isActive} />
                      </td>

                      <td>{formatDate(item.createdAt)}</td>

                      <td>
                        <div className="admin-action-group">
                          {item.role !== "admin" ? (
                            <>
                              <select
                                aria-label={`Change role for ${item.name}`}
                                value={item.role}
                                disabled={updatingId === item._id}
                                onChange={(event) =>
                                  updateUser(item._id, {
                                    role: event.target.value,
                                  })
                                }
                              >
                                <option value="artist">Artist</option>
                                <option value="artist_pro">Artist Pro</option>
                                <option value="label">Label</option>
                              </select>

                              <button
                                type="button"
                                className={
                                  item.isActive
                                    ? "admin-deactivate-button"
                                    : "admin-activate-button"
                                }
                                disabled={updatingId === item._id}
                                onClick={() =>
                                  updateUser(item._id, {
                                    isActive: !item.isActive,
                                  })
                                }
                              >
                                {updatingId === item._id
                                  ? "Saving..."
                                  : item.isActive
                                    ? "Deactivate"
                                    : "Activate"}
                              </button>
                            </>
                          ) : (
                            <span className="admin-protected">
                              Protected
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* PAGINATION */}

          {!loading && pagination.pages > 1 && (
            <div className="admin-pagination">
              <span>
                Page {pagination.page} of {pagination.pages}
                {" · "}
                {pagination.total} users
              </span>

              <div>
                <button
                  type="button"
                  disabled={pagination.page <= 1}
                  onClick={() => fetchUsers(pagination.page - 1)}
                >
                  Previous
                </button>

                <button
                  type="button"
                  disabled={pagination.page >= pagination.pages}
                  onClick={() => fetchUsers(pagination.page + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ADMINISTRATION */}

      <section className="dashboard-section admin-administration">
        <div className="section-heading">
          <div>
            <h2>Administration</h2>
            <p>Account security and platform controls.</p>
          </div>
        </div>

        <div className="dashboard-grid admin-admin-grid">
          <Link
            to="/admin/users"
            className="dashboard-card admin-feature-card"
          >
            <div className="dashboard-card-icon">
              <Users size={22} />
            </div>

            <h3>User Directory</h3>

            <p>
              Browse and manage registered APD RECORDS users.
            </p>

            <span className="dashboard-card-link">
              Open users
              <ArrowUpRight size={16} />
            </span>
          </Link>

          <div className="dashboard-card admin-feature-card">
            <div className="dashboard-card-icon">
              <ShieldCheck size={22} />
            </div>

            <h3>Admin Accounts</h3>

            <p>
              {stats.admins} administrator account(s) on the platform.
            </p>

            <span>
              Admin accounts are protected from user management changes.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
