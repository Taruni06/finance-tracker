import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function Dashboard() {

  const [transactions, setTransactions] = useState([]);

  const [title, setTitle] = useState("");

  const [amount, setAmount] = useState("");

  const [type, setType] = useState("income");

  const token = localStorage.getItem("token");

  const navigate = useNavigate();

  const fetchTransactions = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/transactions",
        {
          headers:{
            authorization: token
          }
        }
      );

      setTransactions(res.data);

    } catch(error){

      console.log(error);

      alert("Fetch Failed");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const addTransaction = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/transactions",
        {
          title,
          amount,
          type
        },
        {
          headers:{
            authorization: token
          }
        }
      );

      fetchTransactions();

      setTitle("");
      setAmount("");
      setType("income");

    } catch(error){

      console.log(error);

      alert("Add Failed");
    }
  };

  const deleteTransaction = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/transactions/${id}`,
        {
          headers:{
            authorization: token
          }
        }
      );

      fetchTransactions();

    } catch(error){

      console.log(error);

      alert("Delete Failed");
    }
  };

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce(
      (acc,item) =>
        acc + Number(item.amount),
      0
    );

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce(
      (acc,item) =>
        acc + Number(item.amount),
      0
    );

  const data = [
    {
      name:"Income",
      value:income
    },
    {
      name:"Expense",
      value:expense
    }
  ];

  const COLORS = [
    "#22c55e",
    "#ef4444"
  ];

  return (

    <div className="dashboard">

      <div
        style={{
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center",
          marginBottom:"30px"
        }}
      >

        <h1 className="title">
          Personal Finance Dashboard
        </h1>

        <button
          onClick={logout}
          style={{
            background:"#ef4444",
            border:"none",
            alignContent:"center",
            color:"white",
            padding:"10px 18px",
            borderRadius:"8px",
            cursor:"pointer",
            fontSize:"10px",
            height:"40px"
          }}
        >
          Logout
        </button>

      </div>

      <div className="top">

        <div className="box">

          <h2>Total Income</h2>

          <h1 className="income">
            ₹{income}
          </h1>

        </div>

        <div className="box">

          <h2>Total Expense</h2>

          <h1 className="expense">
            ₹{expense}
          </h1>

        </div>

        <div className="box">

          <h2>Balance</h2>

          <h1 className="balance">
            ₹{income - expense}
          </h1>

        </div>

      </div>

      <div className="middle">

        <div className="chart-container">

          <h2 style={{marginBottom:"20px"}}>
            Income vs Expense
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <PieChart>

              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >

                {
                  data.map((entry,index) => (

                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index % COLORS.length
                        ]
                      }
                    />
                  ))
                }

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

        <div className="form">

          <h2 style={{marginBottom:"20px"}}>
            Add Transaction
          </h2>

          <input
            className="input"
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <input
            className="input"
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
          />

          <select
            className="input"
            value={type}
            onChange={(e) =>
              setType(e.target.value)
            }
          >

            <option value="income">
              Income
            </option>

            <option value="expense">
              Expense
            </option>

          </select>

          <button
            className="btn"
            onClick={addTransaction}
          >
            Add Transaction
          </button>

        </div>

      </div>

      <div className="transactions">

        <h2 style={{marginBottom:"20px"}}>
          Recent Transactions
        </h2>

        {
          transactions.map((item) => (

            <div
              className="transaction"
              key={item.id}
            >

              <div className="transaction-left">

                <h3>
                  {item.title}
                </h3>

                <p>
                  ₹{item.amount}
                  {" • "}
                  {item.type}
                </p>

              </div>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteTransaction(item.id)
                }
              >
                Delete
              </button>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Dashboard;