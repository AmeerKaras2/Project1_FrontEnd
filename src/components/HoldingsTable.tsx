type Holding = {
  symbol: string;
  name: string;
  shares: number;
  avgCost: string;
  lastPrice: string;
  todayChange: string;
  totalProfit: string;
  marketValue: string;
  todayPositive: boolean;
  profitPositive: boolean;
};

const holdings: Holding[] = [
  {
    symbol: "VOO",
    name: "Vanguard S&P 500 ETF",
    shares: 70,
    avgCost: "$465.00",
    lastPrice: "$539.00",
    todayChange: "+$333.20 (+0.89%)",
    totalProfit: "+$5,180.00 (+15.91%)",
    marketValue: "$37,730.00",
    todayPositive: true,
    profitPositive: true,
  },
  {
    symbol: "NVDA",
    name: "NVIDIA Corp.",
    shares: 240,
    avgCost: "$90.00",
    lastPrice: "$138.42",
    todayChange: "+$1,334.40 (+4.18%)",
    totalProfit: "+$11,620.80 (+53.80%)",
    marketValue: "$33,220.80",
    todayPositive: true,
    profitPositive: true,
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corp.",
    shares: 75,
    avgCost: "$360.00",
    lastPrice: "$432.10",
    todayChange: "+$522.75 (+1.64%)",
    totalProfit: "+$5,407.50 (+20.03%)",
    marketValue: "$32,407.50",
    todayPositive: true,
    profitPositive: true,
  },
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    shares: 60,
    avgCost: "$220.00",
    lastPrice: "$254.20",
    todayChange: "-$114.60 (-0.75%)",
    totalProfit: "+$2,052.00 (+15.55%)",
    marketValue: "$15,252.00",
    todayPositive: false,
    profitPositive: true,
  },
  {
    symbol: "META",
    name: "Meta Platforms Inc.",
    shares: 16,
    avgCost: "$607.36",
    lastPrice: "$598.40",
    todayChange: "-$65.65 (-0.68%)",
    totalProfit: "-$143.35 (-1.47%)",
    marketValue: "$9,574.40",
    todayPositive: false,
    profitPositive: false,
  },
  {
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    shares: 35,
    avgCost: "$210.00",
    lastPrice: "$224.10",
    todayChange: "-$168.00 (-2.10%)",
    totalProfit: "+$493.50 (+6.71%)",
    marketValue: "$7,843.50",
    todayPositive: false,
    profitPositive: true,
  },
];

function HoldingRow({ holding }: { holding: Holding }) {
  return (
    <tr className="hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
      <td className="px-4 py-3">
        <div className="flex flex-col">
          <span className="font-mono text-mono-md text-light-on-surface">
            {holding.symbol}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {holding.name}
          </span>
        </div>
      </td>

      <td className="px-4 py-3 text-right font-mono text-mono-md text-light-on-surface tabular-nums">
        {holding.shares}
      </td>
      <td className="px-4 py-3 text-right font-mono text-mono-md text-light-on-surface-variant tabular-nums">
        {holding.avgCost}
      </td>
      <td className="px-4 py-3 text-right font-mono text-mono-md text-light-on-surface tabular-nums">
        {holding.lastPrice}
      </td>
      <td
        className={`px-4 py-3 text-right font-mono text-mono-sm tabular-nums ${
          holding.todayPositive ? "text-success" : "text-light-error"
        }`}
      >
        {holding.todayChange}
      </td>
      <td
        className={`px-4 py-3 text-right font-mono text-mono-sm tabular-nums ${
          holding.profitPositive ? "text-success" : "text-light-error"
        }`}
      >
        {holding.totalProfit}
      </td>
      <td className="px-4 py-3 text-right font-mono text-mono-md text-light-on-surface tabular-nums">
        {holding.marketValue}
      </td>
    </tr>
  );
}

const columns = [
  "Asset",
  "Shares",
  "Avg Cost",
  "Last Price",
  "Today's Change",
  "Total Profit",
  "Market Value",
];

export default function HoldingsTable() {
  return (
    <section className="flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Holdings
        </h2>
        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
          Equities subtotal: $136,028.20
        </span>
      </div>

      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  className={`px-4 py-2.5 font-label text-label-md text-light-on-surface-variant ${
                    index > 0 ? "text-right" : ""
                  }`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-light-outline-variant">
            {holdings.map((holding) => (
              <HoldingRow key={holding.symbol} holding={holding} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
