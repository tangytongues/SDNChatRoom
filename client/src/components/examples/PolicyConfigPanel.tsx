import PolicyConfigPanel from '../PolicyConfigPanel';

export default function PolicyConfigPanelExample() {
  return (
    <div className="max-w-xl mx-auto p-6">
      <PolicyConfigPanel
        roomName="General Discussion"
        onApply={(config) => {
          console.log('Applying policy:', config);
        }}
      />
    </div>
  );
}
