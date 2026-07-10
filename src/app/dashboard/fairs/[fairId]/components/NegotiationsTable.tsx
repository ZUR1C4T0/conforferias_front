import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { secureFetch } from "@/lib/axios";
import { AmountLabels } from "@/lib/constants";

export async function NegotiationsTable({ fairId }: { fairId: string }) {
  const contacts = await secureFetch<Contact[]>({
    url: `/fairs/${fairId}/contacts`,
    method: "GET",
  });

  // Filter contacts with sales
  const contactsWithSales = contacts.filter((contact) => contact.sale !== null);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-medium text-lg">Detalle de Negociaciones</h3>
        <p className="mt-1 text-muted-foreground text-sm">
          Total de contactos: <b>{contacts.length}</b> | Negociaciones
          concretadas: <b>{contactsWithSales.length}</b>
        </p>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-muted hover:bg-muted">
            <TableHead>Contacto</TableHead>
            <TableHead>Potencial</TableHead>
            <TableHead>Monto de venta</TableHead>
            <TableHead>Creador por</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {contactsWithSales.map((contact) => (
            <TableRow key={contact.id}>
              <TableCell>
                <div className="font-medium">{contact.name}</div>
                <div className="text-muted-foreground text-sm">
                  {contact.company || "N/A"}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline">{contact.estimatedPotential}</Badge>
              </TableCell>
              <TableCell>
                {contact.sale ? (
                  <Badge variant="secondary">
                    {AmountLabels[contact.sale.amount]}
                  </Badge>
                ) : (
                  "Sin venta"
                )}
              </TableCell>
              <TableCell>{contact.createdBy?.fullName || "N/A"}</TableCell>
            </TableRow>
          ))}
          {contactsWithSales.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} className="py-4 text-center">
                No hay negociaciones concretadas
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
