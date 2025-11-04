import RoomCard from '../RoomCard';

export default function RoomCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      <RoomCard
        name="General Discussion"
        userCount={24}
        bandwidthLimit={10}
        bandwidthUsage={6.2}
        qosPriority="high"
        isIsolated={true}
        onJoin={() => console.log('Joining General Discussion')}
      />
      <RoomCard
        name="Technical Support"
        userCount={8}
        bandwidthLimit={5}
        bandwidthUsage={1.8}
        qosPriority="medium"
        isIsolated={true}
        onJoin={() => console.log('Joining Technical Support')}
      />
      <RoomCard
        name="Random Chat"
        userCount={15}
        bandwidthLimit={8}
        bandwidthUsage={4.5}
        qosPriority="low"
        isIsolated={false}
        onJoin={() => console.log('Joining Random Chat')}
      />
    </div>
  );
}
