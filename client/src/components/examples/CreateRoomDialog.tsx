import CreateRoomDialog from '../CreateRoomDialog';

export default function CreateRoomDialogExample() {
  return (
    <div className="p-6">
      <CreateRoomDialog
        onCreate={(config) => {
          console.log('Creating room with config:', config);
        }}
      />
    </div>
  );
}
