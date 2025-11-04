import { useState } from 'react';
import ConnectionStatus from '../ConnectionStatus';
import { Button } from '@/components/ui/button';

export default function ConnectionStatusExample() {
  const [isConnected, setIsConnected] = useState(true);

  return (
    <div className="p-6 space-y-4">
      <ConnectionStatus isConnected={isConnected} />
      <Button onClick={() => setIsConnected(!isConnected)}>
        Toggle Connection
      </Button>
    </div>
  );
}
