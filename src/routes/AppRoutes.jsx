import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing.jsx";
import Login from "../pages/Login";
import Register from "../pages/Register";
import CompanySelection from "../pages/CompanySelection";
import Dashboard from "../pages/Dashboard";
import Masters from "../pages/Masters";
import Transactions from "../pages/Transactions";
import Inventory from "../pages/inventory/Inventory";
import Accounting from "../pages/accounting/Accounting";
import Banking from "../pages/Banking";
import GST from "../pages/GST";
import Reports from "../pages/Reports";
import Administration from "../pages/Administration";
import LedgerPage from "../pages/LedgerPage";
import StockGroupPage from "../pages/StockGroupPage";
import StockItemPage from "../pages/StockItemPage";
import PaymentVoucherPage from "../pages/vouchers/PaymentVoucherPage";
import ReceiptVoucherPage from "../pages/vouchers/ReceiptVoucherPage";
import JournalVoucherPage from "../pages/vouchers/JournalVoucherPage";
import SalesVoucherPage from "../pages/vouchers/SalesVoucherPage";
import PurchaseVoucherPage from "../pages/vouchers/PurchaseVoucherPage";
import ContraVoucherPage from "../pages/vouchers/ContraVoucherPage";
import CreditNotePage from "../pages/vouchers/CreditNotePage";
import DebitNotePage from "../pages/vouchers/DebitNotePage";
import UnitPage from "../pages/inventory/UnitPage";
import GodownPage from "../pages/inventory/GodownPage";
import TrialBalancePage from "../pages/accounting/TrialBalancePage";
import ProfitLossPage from "../pages/accounting/ProfitLossPage";
import BalanceSheetPage from "../pages/accounting/BalanceSheetPage";
import DayBookPage from "../pages/accounting/DayBookPage";
import CashBookPage from "../pages/accounting/CashBookPage";
import BankBookPage from "../pages/accounting/BankBookPage";



export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
  path="/"
  element={<Landing />}
/>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/companies"
          element={<CompanySelection />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
  path="/masters"
  element={<Masters />}
/>

<Route
  path="/transactions"
  element={<Transactions />}
/>

<Route
    path="/transactions/payment"
    element={<PaymentVoucherPage />}
/>

<Route
    path="/transactions/receipt"
    element={<ReceiptVoucherPage />}
/>

<Route
    path="/transactions/journal"
    element={<JournalVoucherPage />}
/>


<Route
    path="/transactions/purchase"
    element={<PurchaseVoucherPage />}
/>

<Route
    path="/transactions/contra"
    element={<ContraVoucherPage />}
/>

<Route
    path="/transactions/credit-note"
    element={<CreditNotePage />}
/>

<Route
    path="/transactions/debit-note"
    element={<DebitNotePage />}
/>


<Route
  path="/accounting"
  element={<Accounting />}
/>

<Route
  path="/banking"
  element={<Banking />}
/>

<Route
  path="/gst"
  element={<GST />}
/>

<Route
  path="/reports"
  element={<Reports />}
/>

<Route
  path="/administration"
  element={<Administration />}
/>

<Route
    path="/masters/ledgers"
    element={<LedgerPage />}
/>

<Route
    path="/masters/stock-groups"
    element={<StockGroupPage />}
/>

<Route
    path="/masters/items"
    element={<StockItemPage />}
/>
      <Route
    path="/transactions/sales"
    element={<SalesVoucherPage />}
/>


<Route

path="/inventory"

element={<Inventory />}

/>

<Route

path="/inventory/units"

element={<UnitPage />}

/>

<Route

path="/inventory/stock-groups"

element={<StockGroupPage />}

/>

<Route
    path="/inventory/godowns"
    element={<GodownPage />}
/>

<Route

    path="/accounting/trial-balance"

    element={<TrialBalancePage />}

/>
<Route
    path="/accounting/profit-loss"
    element={<ProfitLossPage />}
/>

<Route

    path="/accounting/balance-sheet"

    element={<BalanceSheetPage />}

/>

<Route

    path="/accounting/day-book"

    element={<DayBookPage />}

/>

<Route

    path="/accounting/cash-book"

    element={<CashBookPage />}

/>

<Route

    path="/accounting/bank-book"

    element={<BankBookPage />}

/>


      </Routes>
    </BrowserRouter>
  );
}