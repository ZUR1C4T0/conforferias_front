"use client";

import { LabelList, Pie, PieChart } from "recharts";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { AmountLabels } from "@/lib/constants";

interface ChartDataItem {
  name: string;
  value: number;
}

export function NegotiationsChart({
  chartData,
  totalContacts,
}: {
  chartData: ChartDataItem[];
  totalContacts: number;
}) {
  // Chart configuration
  const chartConfig = {
    baja: {
      label: AmountLabels.BAJA,
      color: "var(--chart-1)",
    },
    media: {
      label: AmountLabels.MEDIO,
      color: "var(--chart-2)",
    },
    alta: {
      label: AmountLabels.ALTA,
      color: "var(--chart-3)",
    },
    superior: {
      label: AmountLabels.SUPERIOR,
      color: "var(--chart-4)",
    },
    "sin-venta": {
      label: "Sin venta",
      color: "var(--muted-foreground)",
    },
  } satisfies ChartConfig;

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto max-h-96 min-h-80 w-full"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <ChartLegend content={<ChartLegendContent className="flex-wrap" />} />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          innerRadius={60}
          strokeWidth={5}
          labelLine={false}
          label={({ payload, ...props }) => (
            <text
              cx={props.cx}
              cy={props.cy}
              x={props.x}
              y={props.y}
              textAnchor={props.textAnchor}
              dominantBaseline={props.dominantBaseline}
              fill="var(--foreground)"
            >
              {payload.value}
            </text>
          )}
        >
          <LabelList
            content={({ viewBox }) => {
              if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                return (
                  <text
                    x={viewBox.cx}
                    y={viewBox.cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan
                      x={viewBox.cx}
                      y={viewBox.cy}
                      className="fill-foreground font-bold text-2xl"
                    >
                      {totalContacts}
                    </tspan>
                    <tspan
                      x={viewBox.cx}
                      y={(viewBox.cy || 0) + 20}
                      className="fill-muted-foreground"
                    >
                      Contactos
                    </tspan>
                  </text>
                );
              }
            }}
          />
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}
