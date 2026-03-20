import { useEffect, useState } from "react";
import API from "../api/api";

export default function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    const res = await API.get("/api/accounts");
    setAccounts(res.data);
  };

  // ✅ TOTAL BALANCE
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  // ✅ CREATE ACCOUNT
  const createAccount = async () => {
    await API.post("/api/accounts", {
      accountHolderName: name,
      balance: parseFloat(balance),
    });
    setName("");
    setBalance("");
    fetchAccounts();
  };

  // ✅ DEPOSIT
  const deposit = async () => {
    if (!selectedAccount) return alert("Select account");
    await API.put(`/api/accounts/${selectedAccount.id}/deposit`, {
      amount: parseFloat(amount),
    });
    fetchAccounts();
  };

  // ✅ WITHDRAW
  const withdraw = async () => {
    if (!selectedAccount) return alert("Select account");
    await API.put(`/api/accounts/${selectedAccount.id}/withdraw`, {
      amount: parseFloat(amount),
    });
    fetchAccounts();
  };

  const deleteAccount = async (id) => {
    await API.delete(`/api/accounts/${id}`);
    fetchAccounts();
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2>🏦 Banking Dashboard</h2>
        <button style={styles.logout} onClick={logout}>Logout</button>
      </div>

      {/* SUMMARY */}
      <div style={styles.summary}>
        <h3>Total Balance</h3>
        <h1>₹{totalBalance}</h1>
      </div>

      {/* CREATE ACCOUNT */}
      <div style={styles.section}>
        <h3>➕ Create Account</h3>
        <div style={styles.row}>
          <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
          <input placeholder="Initial Balance" onChange={(e) => setBalance(e.target.value)} />
          <button onClick={createAccount}>Create</button>
        </div>
      </div>

      {/* SELECT ACCOUNT */}
      <div style={styles.section}>
        <h3>💳 Select Account</h3>

        <select
          style={styles.select}
          onChange={(e) => {
            const acc = accounts.find(a => a.id == e.target.value);
            setSelectedAccount(acc);
          }}
        >
          <option>Select Account</option>
          {accounts.map(acc => (
            <option key={acc.id} value={acc.id}>
              {acc.accountHolderName} (ID: {acc.id})
            </option>
          ))}
        </select>

        {selectedAccount && (
          <div style={styles.accountInfo}>
            <p><b>Name:</b> {selectedAccount.accountHolderName}</p>
            <p><b>Available Balance:</b> ₹{selectedAccount.balance}</p>
          </div>
        )}
      </div>

      {/* TRANSACTIONS */}
      <div style={styles.section}>
        <h3>💰 Transactions</h3>
        <div style={styles.row}>
          <input placeholder="Amount" onChange={(e) => setAmount(e.target.value)} />
          <button onClick={deposit}>Deposit</button>
          <button onClick={withdraw}>Withdraw</button>
        </div>
      </div>

      {/* ACCOUNTS */}
      <div>
        <h3>📊 All Accounts</h3>

        <div style={styles.grid}>
          {accounts.map(acc => (
            <div key={acc.id} style={styles.card}>
              <h3>{acc.accountHolderName}</h3>
              <p>ID: {acc.id}</p>
              <h2>₹{acc.balance}</h2>

              <button style={styles.delete} onClick={() => deleteAccount(acc.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    background: "#0f172a",
    color: "white",
    minHeight: "100vh",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  logout: {
    background: "red",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "5px",
  },
  summary: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    marginBottom: "20px",
  },
  section: {
    background: "#1e293b",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px",
  },
  row: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  select: {
    padding: "10px",
    marginTop: "10px",
  },
  accountInfo: {
    marginTop: "10px",
    background: "#334155",
    padding: "10px",
    borderRadius: "8px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px",
  },
  card: {
    background: "#334155",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
  },
  delete: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px",
    marginTop: "10px",
    borderRadius: "5px",
  },
};