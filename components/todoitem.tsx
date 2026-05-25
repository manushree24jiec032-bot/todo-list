// 1. Define all props passing from page.tsx to prevent the TS error
interface TodoItemProps {
  text: string;
  isEditing: boolean;
  editingText: string;
  onEditingTextChange: (value: string) => void;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
}

// 2. Pass the interface into your functional component
export default function TodoItem({
  text,
  isEditing,
  editingText,
  onEditingTextChange,
  onEdit,
  onSave,
  onCancel,
  onDelete
}: TodoItemProps) {
  return (
    <li style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 0',
      borderBottom: '1px solid #eee'
    }}>
      {isEditing ? (
        <input
          type="text"
          value={editingText}
          onChange={(e) => onEditingTextChange(e.target.value)}
          style={{
            flex: 1,
            padding: '4px 8px',
            marginRight: '10px',
            border: '1px solid #38bdf8',
            borderRadius: '4px'
          }}
        />
      ) : (
        <span style={{ color: '#010a13', wordBreak: 'break-all', marginRight: '10px' }}>
          {text}
        </span>
      )}

      <div style={{ display: 'flex', gap: '5px', flexShrink: 0 }}>
        {isEditing ? (
          <>
            <button onClick={onSave} style={{ background: '#4CAF50', color: 'white', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer' }}>Save</button>
            <button onClick={onCancel} style={{ background: '#9e9e9e', color: 'white', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
          </>
        ) : (
          <>
            <button onClick={onEdit} style={{ background: '#eab308', color: 'white', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
            <button onClick={onDelete} style={{ background: '#f44336', color: 'white', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
          </>
        )}
      </div>
    </li>
  );
}
