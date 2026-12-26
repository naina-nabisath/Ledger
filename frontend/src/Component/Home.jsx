
import { useState, useEffect } from 'react';
import { Pencil, Trash, Check, X } from 'lucide-react';

function Home() {
    const [Details, setDetails] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [transactionType, setTransactionType] = useState("credit");
    const [editingId, setEditingId] = useState(null);

    const [newRow, setNewRow] = useState({
        date: "",
        credit: "",
        debit: "",
        bank: "",
        quantity: ""
    });

    const [editRow, setEditRow] = useState({
        date: "",
        credit: "",
        debit: "",
        bank: "",
        quantity: ""
    });

    const fetchDetails = async () => {
        try {
            const response = await fetch(
                `https://ledger-yfy0.onrender.com/api/items/get`,
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch");
            }

            setDetails(result.data);
        } catch (error) {
            console.log("Fetch error:", error);
        }
    };

    useEffect(() => {
        fetchDetails();
    }, []);

    const handleChange = (e) => {
        setNewRow({
            ...newRow,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        const newDetails = {
            date: newRow.date,
            credit: transactionType === "credit" ? Number(newRow.credit) : 0,
            debit: transactionType === "debit" ? Number(newRow.debit) : 0,
            bank: transactionType === "debit" ? newRow.bank : "",
            quantity: transactionType === "credit" ? Number(newRow.quantity) : 0
        };

        try {
            const response = await fetch(
                `https://ledger-yfy0.onrender.com/api/items/add`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newDetails)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to save");
            }

            setDetails(prev => [...prev, result.data]);

            setNewRow({
                date: "",
                credit: "",
                debit: "",
                bank: "",
                quantity: ""
            });

            setTransactionType("credit");
            setShowForm(false);

            alert("Record saved successfully!");

        } catch (error) {
            console.log("Error:", error);
            alert(error.message);
        }
    };

    const handleEdit = (item) => {
        setEditingId(item._id);

        setEditRow({
            date: item.date ? item.date.slice(0, 10) : "",
            credit: item.credit ?? 0,
            debit: item.debit ?? 0,
            bank: item.bank ?? "",
            quantity: item.quantity ?? 0
        });
    };

    const handleEditChange = (e) => {
        setEditRow({
            ...editRow,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (id) => {
        try {
            const response = await fetch(
                `https://ledger-yfy0.onrender.com/api/items/update/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        date: editRow.date,
                        credit: Number(editRow.credit),
                        debit: Number(editRow.debit),
                        bank: editRow.bank,
                        quantity: Number(editRow.quantity)
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to update");
            }

            setDetails((prev) =>
                prev.map((item) =>
                    item._id === id ? result.data : item
                )
            );

            setEditingId(null);

            alert("Record updated successfully!");

        } catch (error) {
            console.error("Update error:", error);
            alert(error.message);
        }
    };

    const handleCancel = () => {
        setEditingId(null);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this row?")) {
            return;
        }

        try {
            const response = await fetch(
                `https://ledger-yfy0.onrender.com/api/items/delete/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete record");
            }

            setDetails((prev) =>
                prev.filter((item) => item._id !== id)
            );
        } catch (error) {
            console.error("Delete error:", error);
        }
    };

    const totalCredit = Details.reduce((total, item) => {
        return total + Number(item.credit || 0);
    }, 0);

    const totalDebit = Details.reduce((total, item) => {
        return total + Number(item.debit || 0);
    }, 0);

    const total = totalCredit - totalDebit;

    return (
        <div>
            <nav className='bg-[#142B4A] p-5'>
                <h1 className='text-white font-bold text-2xl sm:text-3xl lg:text-4xl text-center'>
                    Bismi <br />
                    <span className='text-[#D6AD60]'>
                        Sanitary
                    </span>
                </h1>
            </nav>

            <main className='flex flex-col justify-around text-white bg-[#23466D] min-h-screen px-5 py-10'>

                <div className='overflow-x-auto'>
                    <table className='w-full'>
                        <thead>
                            <tr className='border-2'>
                                <th>SI.No</th>
                                <th>Date</th>
                                <th>Credit</th>
                                <th>Debit</th>
                                <th>Bank</th>
                                <th>Quantity</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {Details.map((items, index) => (
                                <tr key={items._id}
                                    className='font-bold text-center'>
                                    <td>{index + 1}</td>
                                    {editingId === items._id ? (
                                        <>
                                            <td>
                                                <input
                                                    type='date'
                                                    name='date'
                                                    value={editRow.date}
                                                    onChange={handleEditChange}
                                                    className='w-32 text-black p-1 rounded'
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type='number'
                                                    name='credit'
                                                    value={editRow.credit}
                                                    onChange={handleEditChange}
                                                    className='w-24 text-black p-1 rounded'
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type='number'
                                                    name='debit'
                                                    value={editRow.debit}
                                                    onChange={handleEditChange}
                                                    className='w-24 text-black p-1 rounded'
                                                />
                                            </td>
                                            <td>
                                                <select
                                                    name='bank'
                                                    value={editRow.bank}
                                                    onChange={handleEditChange}
                                                    className='text-black p-1 rounded'
                                                >
                                                    <option value=''>Select Bank</option>
                                                    <option value='hdfc'>HDFC</option>
                                                    <option value='axis'>AXIS</option>
                                                </select>
                                            </td>
                                            <td>
                                                <input
                                                    type='number'
                                                    name='quantity'
                                                    value={editRow.quantity}
                                                    onChange={handleEditChange}
                                                    className='w-20 text-black p-1 rounded'
                                                />
                                            </td>
                                            <td className='flex gap-2 justify-center p-2'>
                                                <button onClick={() => handleUpdate(items._id)}
                                                    className='text-green-400'>
                                                    <Check size={20} />
                                                </button>
                                                <button onClick={handleCancel}
                                                    className='text-red-400'>
                                                    <X size={20} />
                                                </button>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td>{items.date?.slice(0, 10)}</td>
                                            <td>{items.credit}</td>
                                            <td>{items.debit}</td>
                                            <td>{items.bank}</td>
                                            <td>{items.quantity}</td>
                                            <td className='flex gap-2 justify-center p-2'>
                                                <button onClick={() => handleEdit(items)}>
                                                    <Pencil size={20} stroke='blue' />
                                                </button>
                                                <button onClick={() => handleDelete(items._id)}>
                                                    <Trash size={20} stroke='red' />
                                                </button>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className='flex justify-between items-center text-2xl font-bold m-5'>
                    <h1 className='text-[#f59e0b]'>
                        Balance : {total}
                    </h1>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className='border-2 rounded-2xl p-2 bg-[#f59e0b] border-[#f59e0b] hover:bg-[#142B4A] hover:border-[#142B4A]'
                    >
                        Add+
                    </button>
                </div>
                {showForm && (
                    <div className='w-full flex flex-col justify-center items-center'>
                        <div className='border-2 rounded-2xl p-5 flex flex-col gap-2'>

                            <h2 className='text-[#D6AD60] text-3xl font-bold text-center'>
                                Add New Record
                            </h2>
                            <div className='grid gap-5'>
                                <div className='flex justify-between border-2 rounded-2xl p-2'>
                                    <label htmlFor='date'>Date :</label>
                                    <input
                                        id='date'
                                        type='date'
                                        name='date'
                                        value={newRow.date}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className='flex justify-between border-2 rounded-2xl p-2'>
                                    <label htmlFor='money'>Type :</label>
                                    <select
                                        id='money'
                                        value={transactionType}
                                        onChange={(e) => setTransactionType(e.target.value)}
                                    >
                                        <option value='credit'>Credit</option>
                                        <option value='debit'>Debit</option>
                                    </select>
                                </div>
                                <div className='flex justify-between border-2 rounded-2xl p-2'>
                                    <label htmlFor='amount'>Amount :</label>
                                    <input
                                        id='amount'
                                        type='number'
                                        name={transactionType}
                                        value={newRow[transactionType]}
                                        onChange={handleChange}
                                        placeholder='Amount'
                                        className='w-24'
                                    />
                                </div>
                                {transactionType === "credit" && (
                                    <div className='flex justify-between border-2 rounded-2xl p-2'>
                                        <label htmlFor='quantity'>Quantity :</label>
                                        <input
                                            id='quantity'
                                            type='number'
                                            name='quantity'
                                            value={newRow.quantity}
                                            onChange={handleChange}
                                            placeholder='Quantity'
                                            className='w-24'
                                        />
                                    </div>
                                )}
                                {transactionType === "debit" && (
                                    <div className='flex justify-between border-2 rounded-2xl p-2'>
                                        <label htmlFor='bank'>Bank :</label>
                                        <select
                                            name='bank'
                                            id='bank'
                                            value={newRow.bank}
                                            onChange={handleChange}
                                        >
                                            <option value=''>Select Bank</option>
                                            <option value='hdfc'>HDFC</option>
                                            <option value='axis'>AXIS</option>
                                        </select>
                                    </div>
                                )}
                            </div>
                            <div className='flex justify-center'>
                                <button
                                    onClick={handleSubmit}
                                    className='text-2xl font-bold border-2 rounded-2xl p-2 bg-[#f59e0b] border-[#f59e0b] hover:bg-[#142B4A] hover:border-[#142B4A]'
                                >
                                    Submit
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Home;