import { useState } from 'react'
import { useEffect } from 'react';

function Home() {

    const fetchDetails = async () => {
        try {
            const response = await fetch(
                'http://localhost:5000/api/items/get'
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch")
            }

            setDetails(result.data);
        }
        catch (error) {
            console.log("Fetch error", error);
        }
    }

    useEffect(() => {
        fetch('http://localhost:5000/api/test')
            .then(response => response.json())

        fetchDetails();
    }, []);

    const [Details, setDetails] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [transactionType, setTransactionType] = useState("credit");

    const [newRow, setNewRow] = useState({
        date: "",
        credit: "",
        debit: "",
        bank: "",
        quantity: "",
    })

    const handleChange = (e) => {
        setNewRow({
            ...newRow,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async () => {
        const newDetails = {
            id: Details.length + 1,
            date: newRow.date,
            credit: transactionType === "credit" ? newRow.credit : "",
            debit: transactionType === "debit" ? newRow.debit : "",
            bank: transactionType === "debit" ? newRow.bank : "",
            quantity: transactionType === "credit" ? newRow.quantity : ""
        }
        try {
            const response = await fetch(
                `http://localhost:5000/api/items/add`,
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

    const totalCredit = Details.reduce((total, item) => {
        return total + Number(item.credit || 0);
    }, 0);
    console.log("Total Credit: ", totalCredit);

    const totalDebit = Details.reduce((total, item) => {
        return total + Number(item.debit || 0);
    }, 0);
    console.log("Total Debit", totalDebit);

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

            <main className='flex flex-col justify-around text-white bg-[#23466D] h-fit px-5 py-10'>
                <table className='w-full'>
                    <thead>
                        <tr className='border-2'>
                            <th>SI.No</th>
                            <th>Date</th>
                            <th>Credit</th>
                            <th>Debit</th>
                            <th>Bank</th>
                            <th>Quantity</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Details.map((items, index) => (
                            <tr key={index}
                                className='font-bold text-center'>
                                <td>{items.id}</td>
                                <td>{items.date}</td>
                                <td>{items.credit}</td>
                                <td>{items.debit}</td>
                                <td>{items.bank}</td>
                                <td>{items.quantity}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className='flex justify-between text-2xl font-bold m-5'>
                    <h1 className='text-[#f59e0b]'>
                        Balance :  {total}
                    </h1>
                    <button onClick={() => setShowForm(!showForm)}
                        className='border-2 rounded-2xl p-2 bg-[#f59e0b] border-[#f59e0b] hover:bg-[#142B4A] hover:border-[#142B4A]'>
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
                                    <label htmlFor="date">Date :</label>
                                    <input
                                        id="date"
                                        type="date"
                                        name="date"
                                        value={newRow.date}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className='flex justify-between border-2 rounded-2xl p-2'>
                                    <label htmlFor="money">Type :</label>
                                    <select
                                        id="money"
                                        value={transactionType}
                                        onChange={(e) => setTransactionType(e.target.value)}
                                    >
                                        <option value="credit">Credit</option>
                                        <option value="debit">Debit</option>
                                    </select>
                                </div>

                                <div className='flex justify-between border-2 rounded-2xl p-2'>
                                    <label htmlFor="amount">Amount :</label>
                                    <input
                                        id="amount"
                                        type="number"
                                        name={transactionType}
                                        value={newRow[transactionType]}
                                        onChange={handleChange}
                                        placeholder="Amount"
                                        className='w-24'
                                    />
                                </div>
                                {transactionType === "credit" && (
                                    <div className='flex justify-between border-2 rounded-2xl p-2'>
                                        <label htmlFor="quantity">Quantity :</label>
                                        <input
                                            id="quantity"
                                            type="number"
                                            name="quantity"
                                            value={newRow.quantity}
                                            onChange={handleChange}
                                            placeholder="Quantity"
                                            className='w-24'
                                        />
                                    </div>
                                )}
                                {transactionType === "debit" && (
                                    <div className='flex justify-between border-2 rounded-2xl p-2'>
                                        <label htmlFor="bank">Bank :</label>
                                        <select
                                            name="bank"
                                            id="bank"
                                            value={newRow.bank}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Bank</option>
                                            <option value="hdfc">HDFC</option>
                                            <option value="axis">AXIS</option>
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
    )
}

export default Home