import type { JSX } from 'react';
import type { ConnectionBridgeData } from '../domain/aboutTypes';
import ConnectionBridgeCard from './ConnectionBridgeCard';

interface ConnectionBridgeSectionProps {
  readonly data: ConnectionBridgeData;
}

export default function ConnectionBridgeSection({
  data,
}: ConnectionBridgeSectionProps): JSX.Element {
  return (
    <section
      aria-labelledby="about-bridge-heading"
      className="relative w-full pt-16 md:pt-20 pb-8 border-t border-outline-variant/20"
    >
      <h2 id="about-bridge-heading" className="sr-only">
        Conexión para clientes, equipos y comunidad
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ConnectionBridgeCard card={data.clientsCard} />
        <ConnectionBridgeCard card={data.communityCard} />
      </div>
    </section>
  );
}
