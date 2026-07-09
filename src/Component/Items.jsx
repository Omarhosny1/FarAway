const Items = ({ item, onHandleDelete, onHandleChecked }) => {
    return (
        <div>
            <li>
                <input type="checkbox" checked={item.packed} onChange={() => onHandleChecked(item.id)} />
                <span style={item.packed ? { textDecoration: "line-through" } : {}}>{item.quantity} {item.description}</span>
                <button onClick={() => onHandleDelete(item.id)}>❌</button>
            </li>
        </div>
    )
}

export default Items
