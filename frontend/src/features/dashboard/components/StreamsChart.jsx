
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Crown, TrendingUp, Sparkles } from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";

const streamData = [
  { day: "Mon", streams: 4200 },
  { day: "Tue", streams: 5800 },
  { day: "Wed", streams: 4900 },
  { day: "Thu", streams: 7200 },
  { day: "Fri", streams: 6500 },
  { day: "Sat", streams: 9100 },
  { day: "Sun", streams: 8400 },
];

function StreamsChart() {
  const { user } = useAuth();
  const isArtistPro = user?.role === "artist_pro";

  return (
    <div className={`streams-chart ${isArtistPro ? "streams-chart-pro" : ""}`}>
      <div className="streams-chart-header">
        <div>
          <div className="streams-chart-title-row">
            <h2>
              {isArtistPro ? "Advanced Streams Analytics" : "Streams Analytics"}
            </h2>

            {isArtistPro && (
              <span className="streams-pro-label">
                <Crown size={12} />
                PRO
              </span>
            )}
          </div>

          <p>
            {isArtistPro
              ? "A closer look at your weekly streaming performance."
              : "Your streaming performance this week"}
          </p>
        </div>

        <div className="chart-total">
          <strong>46,100</strong>
          <span>Streams this week</span>
        </div>
      </div>

      {isArtistPro && (
        <div className="pro-chart-note">
          <Sparkles size={15} />
          <span>
            Artist Pro analytics workspace
          </span>
          <span className="pro-chart-note-divider" />
          <span>
            Weekly performance overview
          </span>
        </div>
      )}

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={streamData}
            margin={{ top: 15, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="apdStreamGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="var(--accent)"
                  stopOpacity={0.28}
                />
                <stop
                  offset="95%"
                  stopColor="var(--accent)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="3 5"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tick={{
                fill: "var(--muted)",
                fontSize: 11,
              }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{
                fill: "var(--muted)",
                fontSize: 10,
              }}
              tickFormatter={(value) => `${value / 1000}k`}
              width={38}
            />

            <Tooltip
              cursor={{
                stroke: "var(--border-strong)",
                strokeDasharray: "4 4",
              }}
              contentStyle={{
                background: "var(--surface-card)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                color: "var(--text)",
                boxShadow: "var(--shadow-md)",
                padding: "10px 14px",
              }}
              labelStyle={{
                color: "var(--muted)",
                marginBottom: "5px",
              }}
              itemStyle={{
                color: "var(--accent)",
                fontWeight: 600,
              }}
              formatter={(value) => [
                `${Number(value).toLocaleString()} streams`,
                "Streams",
              ]}
            />

            <Area
              type="monotone"
              dataKey="streams"
              stroke="var(--accent)"
              strokeWidth={2.5}
              fill="url(#apdStreamGradient)"
              activeDot={{
                r: 6,
                fill: "var(--accent)",
                stroke: "var(--surface-card)",
                strokeWidth: 3,
              }}
              animationDuration={900}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {isArtistPro && (
        <div className="pro-chart-footer">
          <TrendingUp size={15} />
          <span>
            Explore your detailed performance from the Analytics section.
          </span>
        </div>
      )}
    </div>
  );
}

export default StreamsChart;
