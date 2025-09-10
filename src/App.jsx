import { FaBagShopping, FaMoneyBill, FaUpwork } from "react-icons/fa6";
import Card from "./components/Card";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { FaPhone, FaPhoneAlt, FaSmile } from "react-icons/fa";

function App() {
 return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: 250, flex: 1 }}>
        <Header />
        <Card title="Leads" value={453} icon={<FaSmile />} />
        <Card title="Ligações" value={300} icon={<FaPhoneAlt />} />
        <Card title="Reuniões" value={200} icon={<FaBagShopping />} />
        <Card title="Vendas" value={100} icon={<FaMoneyBill />} />

      </div>
    </div>
  );
}

export default App;
