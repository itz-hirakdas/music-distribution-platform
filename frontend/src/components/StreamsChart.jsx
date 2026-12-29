
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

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
  return (
    <div className="streams-chart">
      <div className="streams-chart-header">
        <div>
          <h2>Streams Analytics</h2>
          <p>Your streaming performance this week</p>
        </div>

        <div className="chart-total">
          <strong>46,100</strong>
          <span>Streams this week</span>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={streamData}
            margin={{ top: 15, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="streamGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9b75ff" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#9b75ff" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#252535"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              stroke="#777787"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#858594", fontSize: 11 }}
            />

            <YAxis
              stroke="#777787"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#858594", fontSize: 10 }}
              tickFormatter={(value) => `${value / 1000}k`}
              width={38}
            />

            <Tooltip
              contentStyle={{
                background: "#171722",
                border: "1px solid #39304e",
                borderRadius: "9px",
                color: "#fff",
              }}
              formatter={(value) => [
                `${Number(value).toLocaleString()} streams`,
                "Streams",
              ]}
            />

            <Area
              type="monotone"
              dataKey="streams"
              stroke="#a78bfa"
              strokeWidth={3}
              fill="url(#streamGradient)"
              activeDot={{ r: 6, fill: "#a78bfa", stroke: "#fff" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default StreamsChart;
