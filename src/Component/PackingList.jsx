import { useState } from 'react'
import Items from './Items'
const PackingList = ({ Item, onHandleDelete, onHandleChecked, onClearList }) => {
    const [sortBy, setSortBy] = useState("input")
    let selectItems;
    if (sortBy === "input") selectItems = Item;
    if (sortBy === "description") selectItems = Item
        .slice()
        .sort((a, b) => a.description.localeCompare(b.description));
    if (sortBy === "packed") selectItems = Item.slice().sort((a, b) => Number(a.packed) - Number(b.packed));

    return (
        <div className='list'>
            <ul>
                {selectItems.map((item) => (
                    <Items
                        key={item.id}
                        item={item}
                        onHandleChecked={onHandleChecked}
                        onHandleDelete={onHandleDelete} />
                ))}
            </ul>

            <div className="actions">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="input">Sort by input order</option>
                    <option value="description">Sort by description</option>
                    <option value="packed">Sort by packed status</option>
                </select>
                <button onClick={onClearList}>Clear list</button>
            </div>
        </div>
    )
}

export default PackingList
