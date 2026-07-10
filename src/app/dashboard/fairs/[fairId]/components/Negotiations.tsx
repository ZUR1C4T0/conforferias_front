import { secureFetch } from "@/lib/axios";
import { Amount } from "@/lib/constants";
import { NegotiationsChart } from "./NegotiationsChart";

export async function Negotiations({ fairId }: { fairId: string }) {
  const contacts = await secureFetch<Contact[]>({
    url: `/fairs/${fairId}/contacts`,
    method: "GET",
  });

  const amountCounts = {
    [Amount.BAJA]: 0,
    [Amount.MEDIO]: 0,
    [Amount.ALTA]: 0,
    [Amount.SUPERIOR]: 0,
    NONE: 0,
  };

  contacts.forEach((contact) => {
    if (contact.sale?.amount) {
      switch (contact.sale.amount) {
        case Amount.BAJA:
          amountCounts[Amount.BAJA]++;
          break;
        case Amount.MEDIO:
          amountCounts[Amount.MEDIO]++;
          break;
        case Amount.ALTA:
          amountCounts[Amount.ALTA]++;
          break;
        case Amount.SUPERIOR:
          amountCounts[Amount.SUPERIOR]++;
          break;
        default:
          amountCounts.NONE++;
          break;
      }
    } else {
      amountCounts.NONE++;
    }
  });

  const chartData = [
    {
      name: "baja",
      value: amountCounts[Amount.BAJA],
      fill: "var(--color-baja)",
    },
    {
      name: "media",
      value: amountCounts[Amount.MEDIO],
      fill: "var(--color-media)",
    },
    {
      name: "alta",
      value: amountCounts[Amount.ALTA],
      fill: "var(--color-alta)",
    },
    {
      name: "superior",
      value: amountCounts[Amount.SUPERIOR],
      fill: "var(--color-superior)",
    },
    {
      name: "sin-venta",
      value: amountCounts.NONE,
      fill: "var(--color-sin-venta)",
    },
  ].filter((item) => item.value > 0); // Filter out categories with zero values

  // Calculate total contacts
  const totalContacts = contacts.length;

  return (
    <NegotiationsChart chartData={chartData} totalContacts={totalContacts} />
  );
}
