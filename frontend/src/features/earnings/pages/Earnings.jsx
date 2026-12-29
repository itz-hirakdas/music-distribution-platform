
import { useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  Clock3,
  CircleDollarSign,
  CalendarDays,
  ChevronDown,
  Download,
  Music2,
  Headphones,
  Play,
  Globe2,
  FileText,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";

import { releases } from "../../releases/data/releases";

const earningsData = {
  lifetime: 24580.75,
  available: 12840.50,
  pending: 11740.25,
  monthly: 4280.50,
};

const platformEarnings = [
  { name: "Spotify", amount: 12450.50, icon: Headphones, color: "#1ed760" },
  { name: "Apple Music", amount: 6840.25, icon: Music2, color: "#f26b8a" },
  { name: "YouTube Music", amount: 3210.00, icon: Play, color: "#ff5252" },
  { name: "Other Platforms", amount: 2080.00, icon: Globe2, color: "#a78bfa" },
];

const monthlyData = [
  { month: "Jan", amount: 1200 },
  { month: "Feb", amount: 1850 },
  { month: "Mar", amount: 1500 },
  { month: "Apr", amount: 2300 },
  { month: "May", amount: 1950 },
  { month: "Jun", amount: 2800 },
  { month: "Jul", amount: 2450 },
  { month: "Aug", amount: 3200 },
  { month: "Sep", amount: 2900 },
  { month: "Oct", amount: 3650 },
  { month: "Nov", amount: 3900 },
  { month: "Dec", amount: 4280 },
];

const transactions = [
  {
    id: "TXN-1001",
    title: "Spotify Royalties",
    description: "November 2026 earnings",
    date: "2026-12-10",
    amount: 3250.50,
    status: "Processed",
    type: "earning",
  },
  {
    id: "TXN-1002",
    title: "Apple Music Royalties",
    description: "November 2026 earnings",
    date: "2026-12-12",
    amount: 1840.25,
    status: "Processed",
    type: "earning",
  },
  {
    id: "TXN-1003",
    title: "YouTube Music Royalties",
    description: "November 2026 earnings",
    date: "2026-12-15",
    amount: 920.00,
    status: "Pending",
    type: "earning",
  },
  {
    id: "TXN-1004",
    title: "Other Platform Royalties",
    description: "November 2026 earnings",
    date: "2026-12-18",
    amount: 450.00,
    status: "Pending",
    type: "earning",
  },
];

const releaseEarnings = [
  { id: "PN-1001", amount: 8500.50 },
  { id: "PN-1002", amount: 5200.25 },
  { id: "PN-1004", amount: 6100.00 },
  { id: "PN-1005", amount: 4780.00 },
];

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount || 0);
}

function Earnings() {
  const [dateRange, setDateRange] = useState("This Year");
  const [transactionFilter, setTransactionFilter] = useState("All");
  const [platformFilter, setPlatformFilter] = useState("All Platforms");

  const filteredTransactions = useMemo(() => {
    if (transactionFilter === "All") return transactions;

    return transactions.filter(
      (transaction) => transaction.status === transactionFilter
    );
  }, [transactionFilter]);

  const filteredPlatforms =
    platformFilter === "All Platforms"
      ? platformEarnings
      : platformEarnings.filter(
          (platform) => platform.name === platformFilter
        );

  const maxAmount = Math.max(
    ...monthlyData.map((item) => item.amount),
    1
  );

  const releasesWithEarnings = releases
    .map((release) => ({
      ...release,
      earnings:
        releaseEarnings.find((item) => item.id === release.id)?.amount || 0,
    }))
    .filter((release) => release.earnings > 0)
    .sort((a, b) => b.earnings - a.earnings);

  const totalPlatformEarnings = platformEarnings.reduce(
    (total, item) => total + item.amount,
    0
  );

  return (
    <div className="earnings-page">

      {/* HEADER */}
      <div className="earnings-header">
        <div>
          <span className="earnings-eyebrow">PULSENOTE FINANCIALS</span>
          <h1>Earnings</h1>
          <p>Track your music revenue and royalty statements.</p>
        </div>

        <div className="earnings-demo-badge">
          <CircleDollarSign size={15} />
          Demo Data
        </div>
      </div>

      {/* DATE FILTER */}
      <div className="earnings-toolbar">
        <div className="earnings-date-filter">
          <CalendarDays size={17} />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option>This Month</option>
            <option>Last Month</option>
            <option>Last 3 Months</option>
            <option>This Year</option>
            <option>Last Year</option>
            <option>All Time</option>
          </select>
          <ChevronDown size={15} />
        </div>
      </div>

      {/* BALANCE CARDS */}
      <div className="earnings-overview-grid">

        <div className="earnings-balance-card primary">
          <div className="earnings-card-top">
            <span>Lifetime Earnings</span>
            <div className="earnings-card-icon">
              <Wallet size={19} />
            </div>
          </div>
          <h2>{formatCurrency(earningsData.lifetime)}</h2>
          <p>Total reported music royalties in this demo.</p>
        </div>

        <div className="earnings-balance-card">
          <div className="earnings-card-top">
            <span>Available Balance</span>
            <div className="earnings-card-icon green">
              <CircleDollarSign size={19} />
            </div>
          </div>
          <h2>{formatCurrency(earningsData.available)}</h2>
          <p>Illustrative available balance.</p>
        </div>

        <div className="earnings-balance-card">
          <div className="earnings-card-top">
            <span>Pending Earnings</span>
            <div className="earnings-card-icon orange">
              <Clock3 size={19} />
            </div>
          </div>
          <h2>{formatCurrency(earningsData.pending)}</h2>
          <p>Illustrative earnings awaiting processing.</p>
        </div>

        <div className="earnings-balance-card">
          <div className="earnings-card-top">
            <span>This Month</span>
            <div className="earnings-card-icon blue">
              <TrendingUp size={19} />
            </div>
          </div>
          <h2>{formatCurrency(earningsData.monthly)}</h2>
          <p>Illustrative monthly revenue.</p>
        </div>

      </div>

      {/* MONTHLY REVENUE */}
      <section className="earnings-panel">
        <div className="earnings-panel-header">
          <div>
            <h2>Revenue Overview</h2>
            <p>Your monthly royalty earnings.</p>
          </div>

          <span className="earnings-period-label">{dateRange}</span>
        </div>

        <div className="earnings-chart-summary">
          <div>
            <span>Total Revenue</span>
            <h3>{formatCurrency(earningsData.lifetime)}</h3>
          </div>
          <div className="earnings-chart-growth">
            <TrendingUp size={16} />
            <span>Demo performance</span>
          </div>
        </div>

        <div className="earnings-chart">
          <div className="earnings-chart-y">
            <span>â‚¹4.5K</span>
            <span>â‚¹3K</span>
            <span>â‚¹1.5K</span>
            <span>â‚¹0</span>
          </div>

          <div className="earnings-chart-main">
            <div className="earnings-chart-lines">
              {[0, 1, 2, 3].map((item) => (
                <div key={item} />
              ))}
            </div>

            <div className="earnings-chart-bars">
              {monthlyData.map((item) => (
                <div className="earnings-chart-column" key={item.month}>
                  <div
                    className="earnings-chart-bar"
                    style={{
                      height: `${(item.amount / maxAmount) * 90}%`,
                    }}
                    title={`${item.month}: ${formatCurrency(item.amount)}`}
                  />
                  <span>{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORM EARNINGS */}
      <section className="earnings-panel">
        <div className="earnings-panel-header">
          <div>
            <h2>Platform Earnings</h2>
            <p>Revenue generated by each music platform.</p>
          </div>
        </div>

        <div className="earnings-platform-filter">
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
          >
            <option>All Platforms</option>
            <option>Spotify</option>
            <option>Apple Music</option>
            <option>YouTube Music</option>
            <option>Other Platforms</option>
          </select>
        </div>

        <div className="earnings-platform-list">
          {filteredPlatforms.map((platform) => {
            const Icon = platform.icon;
            const percentage =
              totalPlatformEarnings > 0
                ? (platform.amount / totalPlatformEarnings) * 100
                : 0;

            return (
              <div className="earnings-platform-row" key={platform.name}>
                <div className="earnings-platform-info">
                  <div
                    className="earnings-platform-icon"
                    style={{ color: platform.color }}
                  >
                    <Icon size={19} />
                  </div>
                  <div>
                    <strong>{platform.name}</strong>
                    <span>{percentage.toFixed(1)}% of platform earnings</span>
                  </div>
                </div>

                <div className="earnings-platform-progress">
                  <div
                    style={{
                      width: `${percentage}%`,
                      background: platform.color,
                    }}
                  />
                </div>

                <strong className="earnings-platform-amount">
                  {formatCurrency(platform.amount)}
                </strong>
              </div>
            );
          })}
        </div>
      </section>

      {/* RELEASE EARNINGS */}
      <section className="earnings-panel">
        <div className="earnings-panel-header">
          <div>
            <h2>Release-wise Earnings</h2>
            <p>Discover which releases generate the most revenue.</p>
          </div>
        </div>

        {releasesWithEarnings.length > 0 ? (
          <div className="earnings-release-list">
            {releasesWithEarnings.map((release, index) => (
              <div className="earnings-release-row" key={release.id}>
                <div className="earnings-release-rank">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="earnings-release-art">
                  {release.artwork ? (
                    <img src={release.artwork} alt={release.title} />
                  ) : (
                    <Music2 size={19} />
                  )}
                </div>

                <div className="earnings-release-info">
                  <strong>{release.title}</strong>
                  <span>{release.artist} Â· {release.type}</span>
                </div>

                <div className="earnings-release-amount">
                  {formatCurrency(release.earnings)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="earnings-empty">No release earnings available.</p>
        )}
      </section>

      {/* TRANSACTION HISTORY */}
      <section className="earnings-panel">
        <div className="earnings-panel-header">
          <div>
            <h2>Transaction History</h2>
            <p>Review your royalty processing records.</p>
          </div>

          <button className="earnings-export-btn" disabled>
            <Download size={15} />
            Export
          </button>
        </div>

        <div className="earnings-transaction-filters">
          {["All", "Processed", "Pending"].map((filter) => (
            <button
              key={filter}
              className={
                transactionFilter === filter ? "active" : ""
              }
              onClick={() => setTransactionFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="earnings-table-wrapper">
          <table className="earnings-table">
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Date</th>
                <th>Status</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>
                    <div className="earnings-transaction-name">
                      <div className="earnings-transaction-icon">
                        <ArrowDownLeft size={16} />
                      </div>
                      <div>
                        <strong>{transaction.title}</strong>
                        <span>{transaction.description}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    {new Date(
                      `${transaction.date}T00:00:00`
                    ).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>

                  <td>
                    <span
                      className={`earnings-status ${transaction.status.toLowerCase()}`}
                    >
                      {transaction.status}
                    </span>
                  </td>

                  <td className="earnings-transaction-amount">
                    +{formatCurrency(transaction.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTransactions.length === 0 && (
          <p className="earnings-empty">No transactions found.</p>
        )}
      </section>

      {/* STATEMENTS */}
      <section className="earnings-panel">
        <div className="earnings-panel-header">
          <div>
            <h2>Royalty Statements</h2>
            <p>Monthly royalty statement section.</p>
          </div>
        </div>

        <div className="earnings-statement-placeholder">
          <div className="earnings-statement-icon">
            <FileText size={25} />
          </div>

          <div>
            <h3>Statements will appear here</h3>
            <p>
              Monthly downloadable royalty statements will be available
              after connecting verified distribution reports.
            </p>
          </div>
        </div>
      </section>

      <div className="earnings-disclaimer">
        <ArrowUpRight size={16} />
        <p>
          Demo financial information only. Actual royalty amounts,
          balances, transaction records and statements will be based
          on verified distributor reports. No real payments are
          processed by this demo page.
        </p>
      </div>
    </div>
  );
}

export default Earnings;

