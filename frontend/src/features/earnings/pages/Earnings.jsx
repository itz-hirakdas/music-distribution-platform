
import { useMemo, useState } from "react";
import {
  Wallet,
  CircleDollarSign,
  ArrowDownLeft,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  XCircle,
  Music2,
  Info,
  Crown,
  Sparkles,
  TrendingUp,
  BarChart3,
  Headphones,
  Globe2,
  Target,
} from "lucide-react";

import { useAuth } from "../../../app/providers/AuthProvider";

const earningsData = {
  lifetime: 24580.75,
  available: 12840.50,
};

const earningHistory = [
  {
    id: "ERN-1001",
    title: "Spotify Royalties",
    description: "November 2026 · Streaming revenue",
    date: "2026-12-10",
    amount: 3250.50,
    status: "Processed",
  },
  {
    id: "ERN-1002",
    title: "Apple Music Royalties",
    description: "November 2026 · Streaming revenue",
    date: "2026-12-12",
    amount: 1840.25,
    status: "Processed",
  },
  {
    id: "ERN-1003",
    title: "YouTube Music Royalties",
    description: "November 2026 · Streaming revenue",
    date: "2026-12-15",
    amount: 920.00,
    status: "Pending",
  },
  {
    id: "ERN-1004",
    title: "Other Platform Royalties",
    description: "November 2026 · Streaming revenue",
    date: "2026-12-18",
    amount: 450.00,
    status: "Pending",
  },
];

const withdrawalHistory = [
  {
    id: "WDR-2001",
    date: "2026-11-20",
    amount: 3500.00,
    method: "Bank Transfer",
    account: "XXXXXX4821",
    status: "Completed",
  },
  {
    id: "WDR-2002",
    date: "2026-10-15",
    amount: 2200.00,
    method: "Bank Transfer",
    account: "XXXXXX4821",
    status: "Processing",
  },
  {
    id: "WDR-2003",
    date: "2026-09-08",
    amount: 1800.00,
    method: "Bank Transfer",
    account: "XXXXXX4821",
    status: "Rejected",
  },
];

const royaltyPlatforms = [
  {
    name: "Spotify",
    amount: 3250.50,
    icon: Headphones,
    color: "#1ed760",
  },
  {
    name: "Apple Music",
    amount: 1840.25,
    icon: Music2,
    color: "#f26b8a",
  },
  {
    name: "YouTube Music",
    amount: 920.00,
    icon: Globe2,
    color: "#ff5252",
  },
  {
    name: "Other Platforms",
    amount: 450.00,
    icon: BarChart3,
    color: "#a78bfa",
  },
];

const monthlyEarnings = [
  { month: "Jul", amount: 1250 },
  { month: "Aug", amount: 1680 },
  { month: "Sep", amount: 1420 },
  { month: "Oct", amount: 2150 },
  { month: "Nov", amount: 2980 },
  { month: "Dec", amount: 6460.75 },
];

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount || 0);
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function Earnings() {
  const { user } = useAuth();
  const isArtistPro = user?.role === "artist_pro";

  const [earningFilter, setEarningFilter] = useState("All");
  const [withdrawalFilter, setWithdrawalFilter] = useState("All");

  const filteredEarnings = useMemo(() => {
    if (earningFilter === "All") return earningHistory;

    return earningHistory.filter(
      (item) => item.status === earningFilter
    );
  }, [earningFilter]);

  const filteredWithdrawals = useMemo(() => {
    if (withdrawalFilter === "All") return withdrawalHistory;

    return withdrawalHistory.filter(
      (item) => item.status === withdrawalFilter
    );
  }, [withdrawalFilter]);

  const totalPlatformRoyalties = royaltyPlatforms.reduce(
    (total, platform) => total + platform.amount,
    0
  );

  const highestPlatform = [...royaltyPlatforms].sort(
    (a, b) => b.amount - a.amount
  )[0];

  const highestMonth = [...monthlyEarnings].sort(
    (a, b) => b.amount - a.amount
  )[0];

  const processedEarnings = earningHistory
    .filter((item) => item.status === "Processed")
    .reduce((total, item) => total + item.amount, 0);

  const pendingEarnings = earningHistory
    .filter((item) => item.status === "Pending")
    .reduce((total, item) => total + item.amount, 0);

  const maximumMonthlyEarning = Math.max(
    ...monthlyEarnings.map((item) => item.amount),
    1
  );

  return (
    <div className={`earnings-page ${isArtistPro ? "earnings-pro" : ""}`}>
      {/* HEADER */}

      <div className="earnings-header">
        <div>
          <span className="earnings-eyebrow">
            APD RECORDS FINANCIALS
          </span>

          <h1>Earnings</h1>

          <p>
            Manage your music royalties, available balance and withdrawals.
          </p>
        </div>
      </div>

      {/* PRO BANNER */}

      {isArtistPro && (
        <section className="earnings-pro-banner">
          <div className="earnings-pro-banner-icon">
            <Crown size={23} />
          </div>

          <div className="earnings-pro-banner-content">
            <span>ARTIST PRO FINANCIAL WORKSPACE</span>

            <h2>Your music. Your royalties. More clarity.</h2>

            <p>
              Explore your royalty distribution, platform performance
              and additional financial insights.
            </p>
          </div>

          <div className="earnings-pro-badge">
            <Sparkles size={14} />
            PRO
          </div>
        </section>
      )}

      {/* MAIN BALANCES */}

      <div className="earnings-overview-grid">
        <div className="earnings-balance-card primary">
          <div className="earnings-card-top">
            <span>Lifetime Earnings</span>

            <div className="earnings-card-icon">
              <Wallet size={20} />
            </div>
          </div>

          <h2>{formatCurrency(earningsData.lifetime)}</h2>

          <p>
            Total royalties earned across your music releases.
          </p>
        </div>

        <div className="earnings-balance-card available-card">
          <div className="earnings-card-top">
            <span>Available for Withdrawal</span>

            <div className="earnings-card-icon green">
              <CircleDollarSign size={20} />
            </div>
          </div>

          <h2>{formatCurrency(earningsData.available)}</h2>

          <p>
            Your current illustrative withdrawable balance.
          </p>

          <button
            type="button"
            className="earnings-withdraw-btn"
            disabled
            title="Withdrawal requests will be enabled after payout integration."
          >
            <ArrowUpRight size={16} />
            Request Withdrawal
          </button>

          <span className="earnings-withdraw-note">
            Withdrawal processing is not connected yet.
          </span>
        </div>
      </div>

      {/* PRO ROYALTY INSIGHTS */}

      {isArtistPro && (
        <section className="earnings-panel earnings-royalty-panel">
          <div className="earnings-panel-header">
            <div>
              <span className="earnings-pro-section-label">
                <Crown size={13} />
                ARTIST PRO
              </span>

              <h2>Royalty Insights</h2>

              <p>
                A detailed look at your illustrative royalty performance.
              </p>
            </div>

            <span className="earnings-pro-mini-badge">
              PRO INSIGHTS
            </span>
          </div>

          {/* ROYALTY SUMMARY */}

          <div className="earnings-royalty-summary">
            <div className="earnings-royalty-summary-card">
              <div className="earnings-royalty-summary-top">
                <span>Processed Royalties</span>

                <CheckCircle2 size={17} />
              </div>

              <h3>{formatCurrency(processedEarnings)}</h3>

              <p>Processed sample records</p>
            </div>

            <div className="earnings-royalty-summary-card">
              <div className="earnings-royalty-summary-top">
                <span>Pending Royalties</span>

                <Clock3 size={17} />
              </div>

              <h3>{formatCurrency(pendingEarnings)}</h3>

              <p>Pending sample records</p>
            </div>

            <div className="earnings-royalty-summary-card">
              <div className="earnings-royalty-summary-top">
                <span>Highest Platform</span>

                <TrendingUp size={17} />
              </div>

              <h3>{highestPlatform.name}</h3>

              <p>{formatCurrency(highestPlatform.amount)}</p>
            </div>
          </div>

          {/* PLATFORM BREAKDOWN */}

          <div className="earnings-pro-subsection">
            <div className="earnings-pro-subsection-header">
              <div>
                <h3>Platform Royalty Breakdown</h3>

                <p>
                  Illustrative distribution from the sample earnings records.
                </p>
              </div>

              <Globe2 size={19} />
            </div>

            <div className="earnings-platform-royalty-list">
              {royaltyPlatforms.map((platform) => {
                const Icon = platform.icon;

                const percentage =
                  totalPlatformRoyalties > 0
                    ? (platform.amount / totalPlatformRoyalties) * 100
                    : 0;

                return (
                  <div
                    className="earnings-platform-royalty-row"
                    key={platform.name}
                  >
                    <div className="earnings-platform-royalty-info">
                      <div
                        className="earnings-platform-royalty-icon"
                        style={{ color: platform.color }}
                      >
                        <Icon size={18} />
                      </div>

                      <div>
                        <strong>{platform.name}</strong>

                        <span>{percentage.toFixed(1)}% of sample royalties</span>
                      </div>
                    </div>

                    <div className="earnings-platform-royalty-progress">
                      <div
                        style={{
                          width: `${percentage}%`,
                          background: platform.color,
                        }}
                      />
                    </div>

                    <strong className="earnings-platform-royalty-amount">
                      {formatCurrency(platform.amount)}
                    </strong>
                  </div>
                );
              })}
            </div>
          </div>

          {/* MONTHLY CHART */}

          <div className="earnings-pro-subsection">
            <div className="earnings-pro-subsection-header">
              <div>
                <h3>Monthly Earnings Overview</h3>

                <p>
                  Illustrative monthly royalty activity.
                </p>
              </div>

              <BarChart3 size={19} />
            </div>

            <div className="earnings-monthly-chart">
              {monthlyEarnings.map((item) => (
                <div className="earnings-monthly-column" key={item.month}>
                  <span className="earnings-monthly-value">
                    {formatCurrency(item.amount)}
                  </span>

                  <div className="earnings-monthly-bar-track">
                    <div
                      className="earnings-monthly-bar"
                      style={{
                        height: `${(item.amount / maximumMonthlyEarning) * 100}%`,
                      }}
                    />
                  </div>

                  <span className="earnings-monthly-label">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* PRO INSIGHT */}

          <div className="earnings-pro-highlight">
            <div className="earnings-pro-highlight-icon">
              <Target size={19} />
            </div>

            <div>
              <strong>Royalty performance highlight</strong>

              <p>
                {highestPlatform.name} is the leading platform in the
                current sample royalty records, while {highestMonth.month}
                has the highest illustrative monthly earnings.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* BALANCE INFORMATION */}

      <div className="earnings-disclaimer">
        <Info size={17} />

        <p>
          Lifetime earnings include royalties already paid and royalties
          currently available. Available for withdrawal represents only
          the eligible balance, not your lifetime total.
        </p>
      </div>

      {/* EARNINGS HISTORY */}

      <section className="earnings-panel">
        <div className="earnings-panel-header">
          <div>
            <h2>Earnings History</h2>

            <p>
              A record of royalties received from your music platforms.
            </p>
          </div>

          <span className="earnings-history-count">
            {earningHistory.length} Records
          </span>
        </div>

        <div className="earnings-transaction-filters">
          {["All", "Processed", "Pending"].map((filter) => (
            <button
              key={filter}
              type="button"
              className={earningFilter === filter ? "active" : ""}
              onClick={() => setEarningFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="earnings-table-wrapper">
          <table className="earnings-table">
            <thead>
              <tr>
                <th>Royalty Details</th>
                <th>Reference ID</th>
                <th>Date</th>
                <th>Status</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {filteredEarnings.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="earnings-transaction-name">
                      <div className="earnings-transaction-icon">
                        <ArrowDownLeft size={17} />
                      </div>

                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.description}</span>
                      </div>
                    </div>
                  </td>

                  <td>{item.id}</td>

                  <td>{formatDate(item.date)}</td>

                  <td>
                    <span
                      className={`earnings-status ${item.status.toLowerCase()}`}
                    >
                      {item.status === "Processed" ? (
                        <CheckCircle2 size={12} />
                      ) : (
                        <Clock3 size={12} />
                      )}

                      {item.status}
                    </span>
                  </td>

                  <td className="earnings-transaction-amount">
                    +{formatCurrency(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredEarnings.length === 0 && (
          <p className="earnings-empty">
            No earnings records found.
          </p>
        )}
      </section>

      {/* WITHDRAWAL HISTORY */}

      <section className="earnings-panel">
        <div className="earnings-panel-header">
          <div>
            <h2>Withdrawal History</h2>

            <p>
              Track previous withdrawal requests and payment details.
            </p>
          </div>

          <span className="earnings-history-count">
            {withdrawalHistory.length} Records
          </span>
        </div>

        <div className="earnings-transaction-filters">
          {["All", "Completed", "Processing", "Rejected"].map((filter) => (
            <button
              key={filter}
              type="button"
              className={withdrawalFilter === filter ? "active" : ""}
              onClick={() => setWithdrawalFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="earnings-table-wrapper">
          <table className="earnings-table">
            <thead>
              <tr>
                <th>Withdrawal ID</th>
                <th>Date</th>
                <th>Payment Method</th>
                <th>Account</th>
                <th>Status</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {filteredWithdrawals.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="earnings-withdrawal-id">
                      <ArrowUpRight size={15} />
                      {item.id}
                    </div>
                  </td>

                  <td>{formatDate(item.date)}</td>

                  <td>{item.method}</td>

                  <td>{item.account}</td>

                  <td>
                    <span
                      className={`earnings-status ${item.status.toLowerCase()}`}
                    >
                      {item.status === "Completed" ? (
                        <CheckCircle2 size={12} />
                      ) : item.status === "Rejected" ? (
                        <XCircle size={12} />
                      ) : (
                        <Clock3 size={12} />
                      )}

                      {item.status}
                    </span>
                  </td>

                  <td className="earnings-withdrawal-amount">
                    -{formatCurrency(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredWithdrawals.length === 0 && (
          <p className="earnings-empty">
            No withdrawal records found.
          </p>
        )}
      </section>

      {/* FOOTNOTE */}

      {isArtistPro && (
        <div className="earnings-pro-footer">
          <Sparkles size={16} />

          <p>
            Artist Pro royalty insights currently use illustrative
            financial data. Verified distribution partner reports will
            replace these figures after backend integration.
          </p>
        </div>
      )}

      <div className="earnings-disclaimer">
        <Info size={17} />

        <p>
          The displayed financial records are sample data for the current
          interface. Actual earnings, withdrawable balances, payout methods
          and withdrawal statuses must come from verified backend records.
          No real payment or withdrawal is initiated from this page.
        </p>
      </div>
    </div>
  );
}

export default Earnings;
