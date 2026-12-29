"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  Download,
  FileText,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Package,
  Plus,
  ReceiptIndianRupee,
  Search,
  Settings,
  ShoppingCart,
  Users,
  WalletCards,
  X,
  Check,
  Undo2,
  Redo2,
  ZoomIn,
  Save,
  Send,
  Printer,
  Building2,
  UserRound,
  Percent,
  ChevronRight,
  Landmark,
} from "lucide-react";
import { useMemo, useState } from "react";

type InvoiceItem = {
  id: number;
  description: string;
  hsn: string;
  qty: number;
  rate: number;
  tax: number;
};

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Invoices", icon: FileText, count: "12" },
  { name: "Customers", icon: Users },
  { name: "Products", icon: Package },
  { name: "Purchases", icon: ShoppingCart },
  { name: "Payments", icon: WalletCards },
];

const recentInvoices = [
  { number: "INV-2026-011", customer: "Aarav Retailers", date: "26 Dec 2026", amount: "₹48,000", status: "Paid" },
  { number: "INV-2026-010", customer: "Mehta Distributors", date: "24 Dec 2026", amount: "₹32,450", status: "Overdue" },
  { number: "INV-2026-009", customer: "Urban Furnishings", date: "23 Dec 2026", amount: "₹18,750", status: "Partially paid" },
  { number: "INV-2026-008", customer: "Brightline Enterprises", date: "21 Dec 2026", amount: "₹12,980", status: "Sent" },
];

function formatMoney(value: number) {
  return `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

export default function Home() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [editorOpen, setEditorOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [period, setPeriod] = useState("This month");

  const openEditor = () => {
    setEditorOpen(true);
    setActiveNav("Invoices");
  };

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><ReceiptIndianRupee size={21} strokeWidth={2.4} /></div>
          <div>
            <strong>Vyapar<span>Flow</span></strong>
            <small>Business Suite</small>
          </div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
        </div>

        <nav className="nav-list">
          <p className="nav-label">MAIN MENU</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${activeNav === item.name ? "active" : ""}`}
                onClick={() => { setActiveNav(item.name); setEditorOpen(false); setSidebarOpen(false); }}
              >
                <Icon size={18} />
                <span>{item.name}</span>
                {item.count && <b>{item.count}</b>}
              </button>
            );
          })}
          <p className="nav-label nav-label-spaced">MANAGEMENT</p>
          <button className="nav-item"><ReceiptIndianRupee size={18} /><span>GST Reports</span></button>
          <button className="nav-item"><Landmark size={18} /><span>Analytics</span></button>
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item"><CircleHelp size={18} /><span>Help &amp; Support</span></button>
          <button className="nav-item"><Settings size={18} /><span>Settings</span></button>
          <div className="business-switcher">
            <div className="avatar">RK</div>
            <div className="business-meta"><strong>Rohan&apos;s Kitchen</strong><small>Business account</small></div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <div className="search-box">
            <Search size={17} />
            <input aria-label="Search" placeholder="Search anything..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button>
            <button className="profile-button"><div className="avatar small">RA</div><span>Rahul Arora</span><ChevronDown size={15} /></button>
          </div>
        </header>

        {editorOpen ? (
          <InvoiceEditor onBack={() => { setEditorOpen(false); setActiveNav("Invoices"); }} notify={notify} />
        ) : activeNav === "Dashboard" ? (
          <Dashboard period={period} setPeriod={setPeriod} openEditor={openEditor} />
        ) : (
          <PlaceholderPage name={activeNav} openEditor={openEditor} />
        )}
      </main>

      {toast && (
        <div className="toast"><span><Check size={15} /></span>{toast}</div>
      )}
    </div>
  );
}

function Dashboard({ period, setPeriod, openEditor }: { period: string; setPeriod: (value: string) => void; openEditor: () => void }) {
  const metrics = [
    { label: "Total sales", value: "₹4,82,900", change: "12.5%", up: true, icon: ArrowUpRight, tone: "blue" },
    { label: "Total expenses", value: "₹1,36,280", change: "3.2%", up: false, icon: ArrowDownRight, tone: "orange" },
    { label: "Outstanding", value: "₹94,350", change: "8.4%", up: true, icon: ArrowUpRight, tone: "purple" },
    { label: "Net profit", value: "₹2,41,620", change: "18.2%", up: true, icon: ArrowUpRight, tone: "green" },
  ];

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Friday, 26 December</p>
          <h1>Good morning, Rahul</h1>
        </div>
        <div className="heading-actions">
          <button className="period-button" onClick={() => setPeriod(period === "This month" ? "This year" : "This month")}>
            {period}<ChevronDown size={15} />
          </button>
          <button className="primary-button" onClick={openEditor}><Plus size={17} /> Create invoice</button>
        </div>
      </div>

      <section className="metrics-grid">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <article className="metric-card" key={metric.label}>
              <div className="metric-top">
                <span>{metric.label}</span>
                <div className={`metric-icon ${metric.tone}`}><Icon size={17} /></div>
              </div>
              <strong>{metric.value}</strong>
              <div className={`metric-change ${metric.up ? "positive" : "negative"}`}>
                <span>{metric.change}</span> vs last month
              </div>
            </article>
          );
        })}
      </section>

      <section className="dashboard-grid">
        <article className="panel revenue-panel">
          <div className="panel-header">
            <div><h2>Revenue overview</h2><p>Sales performance over time</p></div>
            <button className="panel-filter">Monthly <ChevronDown size={14} /></button>
          </div>
          <div className="chart-wrap">
            <div className="chart-y"><span>₹6L</span><span>₹4L</span><span>₹2L</span><span>₹0</span></div>
            <div className="chart-area">
              <div className="grid-lines"><i /><i /><i /><i /></div>
              <svg viewBox="0 0 700 220" role="img" aria-label="Revenue chart">
                <defs>
                  <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3468d4" stopOpacity=".18" />
                    <stop offset="100%" stopColor="#3468d4" stopOpacity=".01" />
                  </linearGradient>
                </defs>
                <path d="M0 170 C70 150 90 158 140 138 C210 112 240 125 290 104 C345 82 380 108 430 82 C492 50 530 72 575 48 C625 25 650 38 700 20 L700 220 L0 220 Z" fill="url(#areaFill)" />
                <path d="M0 170 C70 150 90 158 140 138 C210 112 240 125 290 104 C345 82 380 108 430 82 C492 50 530 72 575 48 C625 25 650 38 700 20" fill="none" stroke="#3468d4" strokeWidth="3" strokeLinecap="round" />
                <circle cx="575" cy="48" r="5" fill="#fff" stroke="#3468d4" strokeWidth="3" />
              </svg>
              <div className="chart-tooltip"><b>₹5,42,800</b><span>November</span></div>
              <div className="chart-x"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
            </div>
          </div>
        </article>

        <article className="panel gst-panel">
          <div className="panel-header">
            <div><h2>GST collected</h2><p>Tax breakdown</p></div>
            <button className="icon-button flat"><MoreHorizontal size={18} /></button>
          </div>
          <div className="gst-total">
            <div className="donut"><div><strong>₹72.8K</strong><span>Total GST</span></div></div>
          </div>
          <div className="gst-legend">
            <div><i className="cgst" /><span>CGST</span><strong>₹24,650</strong></div>
            <div><i className="sgst" /><span>SGST</span><strong>₹24,650</strong></div>
            <div><i className="igst" /><span>IGST</span><strong>₹23,520</strong></div>
          </div>
        </article>
      </section>

      <section className="panel recent-panel">
        <div className="panel-header">
          <div><h2>Recent invoices</h2><p>Latest invoice activity</p></div>
          <button className="text-button">View all <ChevronRight size={15} /></button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Invoice</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th><th /></tr></thead>
            <tbody>
              {recentInvoices.map((invoice) => (
                <tr key={invoice.number}>
                  <td><strong>{invoice.number}</strong></td>
                  <td>{invoice.customer}</td>
                  <td>{invoice.date}</td>
                  <td><strong>{invoice.amount}</strong></td>
                  <td><span className={`status ${invoice.status.toLowerCase().replace(" ", "-")}`}>{invoice.status}</span></td>
                  <td><button className="icon-button flat"><MoreHorizontal size={17} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function PlaceholderPage({ name, openEditor }: { name: string; openEditor: () => void }) {
  return (
    <div className="page">
      <div className="page-heading">
        <div><p className="eyebrow">BUSINESS</p><h1>{name}</h1></div>
        {name === "Invoices" && <button className="primary-button" onClick={openEditor}><Plus size={17} /> Create invoice</button>}
      </div>
      <section className="panel invoice-list-panel">
        <div className="empty-table-head">
          <div className="search-box table-search"><Search size={16} /><input placeholder={`Search ${name.toLowerCase()}...`} /></div>
          <button className="period-button"><Download size={15} /> Export</button>
        </div>
        {name === "Invoices" ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Invoice</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th><th /></tr></thead>
              <tbody>{recentInvoices.map((invoice) => (
                <tr key={invoice.number}><td><strong>{invoice.number}</strong></td><td>{invoice.customer}</td><td>{invoice.date}</td><td><strong>{invoice.amount}</strong></td><td><span className={`status ${invoice.status.toLowerCase().replace(" ", "-")}`}>{invoice.status}</span></td><td><MoreHorizontal size={17} /></td></tr>
              ))}</tbody>
            </table>
          </div>
        ) : (
          <div className="placeholder-state"><div><Building2 size={28} /></div><h3>No {name.toLowerCase()} records yet</h3><p>Add your first record to start managing {name.toLowerCase()}.</p><button className="primary-button" onClick={openEditor}><Plus size={16} /> Add new</button></div>
        )}
      </section>
    </div>
  );
}

function InvoiceEditor({ onBack, notify }: { onBack: () => void; notify: (message: string) => void }) {
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: 1, description: "Premium modular kitchen package", hsn: "9403", qty: 1, rate: 85000, tax: 18 },
    { id: 2, description: "Installation & fitting service", hsn: "9954", qty: 1, rate: 12000, tax: 18 },
  ]);
  const [zoom, setZoom] = useState("100%");
  const [discount, setDiscount] = useState(0);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.qty * item.rate, 0), [items]);
  const discounted = subtotal - discount;
  const gst = useMemo(() => items.reduce((sum, item) => sum + (item.qty * item.rate - (discount * item.qty * item.rate) / subtotal) * item.tax / 100, 0), [items, discount, subtotal]);
  const total = discounted + gst;

  const updateItem = (id: number, field: keyof InvoiceItem, value: string | number) => {
    setItems((current) => current.map((item) => item.id === id ? { ...item, [field]: value } : item));
  };
  const addItem = () => setItems((current) => [...current, { id: Date.now(), description: "New product or service", hsn: "", qty: 1, rate: 0, tax: 18 }]);

  return (
    <div className="editor-page">
      <div className="editor-header">
        <div className="editor-title">
          <button className="back-button" onClick={onBack}><ChevronLeft size={18} /></button>
          <div><p>INVOICE EDITOR</p><h1>INV-2026-012</h1></div>
          <span className="draft-status">Draft</span>
        </div>
        <div className="editor-actions">
          <button className="icon-button editor-tool" title="Undo"><Undo2 size={17} /></button>
          <button className="icon-button editor-tool" title="Redo"><Redo2 size={17} /></button>
          <button className="secondary-button" onClick={() => notify("Invoice saved successfully")}><Save size={16} /> Save</button>
          <button className="primary-button" onClick={() => notify("Invoice sent successfully")}><Send size={16} /> Send invoice</button>
        </div>
      </div>

      <div className="editor-layout">
        <aside className="editor-sidebar">
          <div className="editor-section open">
            <button><span><Building2 size={16} /> Business</span><ChevronDown size={15} /></button>
            <div className="field-group"><label>Business name</label><input defaultValue="Rohan's Kitchen" /></div>
            <div className="field-group"><label>GSTIN</label><input defaultValue="27AABCR1234F1Z5" /></div>
          </div>
          <div className="editor-section open">
            <button><span><UserRound size={16} /> Customer</span><ChevronDown size={15} /></button>
            <div className="customer-select"><div className="avatar customer-avatar">AR</div><div><strong>Aarav Retailers</strong><small>GSTIN: 29AAXCA4821K1ZP</small></div><ChevronDown size={14} /></div>
          </div>
          <div className="editor-section open">
            <button><span><FileText size={16} /> Invoice details</span><ChevronDown size={15} /></button>
            <div className="two-fields">
              <div className="field-group"><label>Invoice no.</label><input defaultValue="INV-2026-012" /></div>
              <div className="field-group"><label>Place of supply</label><input defaultValue="Karnataka" /></div>
            </div>
            <div className="two-fields">
              <div className="field-group"><label>Invoice date</label><input type="date" defaultValue="2026-12-26" /></div>
              <div className="field-group"><label>Due date</label><input type="date" defaultValue="2027-01-10" /></div>
            </div>
          </div>
          <div className="editor-section open">
            <button><span><Percent size={16} /> GST &amp; discounts</span><ChevronDown size={15} /></button>
            <div className="field-group"><label>Tax type</label><select defaultValue="igst"><option value="igst">Inter-state (IGST)</option><option value="intra">Intra-state (CGST + SGST)</option></select></div>
            <div className="field-group"><label>Additional discount</label><div className="input-prefix"><span>₹</span><input type="number" min="0" value={discount} onChange={(e) => setDiscount(Number(e.target.value) || 0)} /></div></div>
          </div>
          <div className="editor-section"><button><span><WalletCards size={16} /> Payment &amp; bank</span><ChevronRight size={15} /></button></div>
        </aside>

        <section className="canvas-area">
          <div className="canvas-toolbar">
            <div className="zoom-control"><ZoomIn size={15} /><select value={zoom} onChange={(e) => setZoom(e.target.value)}><option>50%</option><option>75%</option><option>100%</option><option>125%</option><option>Fit</option></select></div>
            <div className="canvas-actions">
              <button onClick={() => window.print()}><Printer size={15} /> Print</button>
              <button onClick={() => notify("PDF download prepared")}><Download size={15} /> PDF</button>
            </div>
          </div>

          <div className="paper-wrap">
            <article className="invoice-paper" style={{ transform: zoom === "Fit" ? "scale(.82)" : zoom === "125%" ? "scale(1.05)" : zoom === "75%" ? "scale(.75)" : zoom === "50%" ? "scale(.5)" : undefined }}>
              <header className="invoice-header">
                <div className="invoice-brand">
                  <div className="invoice-logo"><ReceiptIndianRupee size={25} /></div>
                  <div><input className="editable business-name" defaultValue="Rohan's Kitchen" /><input className="editable business-address" defaultValue="42, Phoenix Market City, Bengaluru, Karnataka 560048" /><input className="editable business-small" defaultValue="GSTIN: 27AABCR1234F1Z5 · +91 98765 43210" /></div>
                </div>
                <div className="invoice-title"><h2>INVOICE</h2><p>TAX INVOICE</p></div>
              </header>

              <section className="invoice-meta">
                <div className="customer-block">
                  <span>BILL TO</span>
                  <input className="editable customer-name" defaultValue="Aarav Retailers" />
                  <textarea className="editable customer-address" defaultValue={"#18, 3rd Main, Indiranagar&#10;Bengaluru, Karnataka 560038"} />
                  <input className="editable" defaultValue="GSTIN: 29AAXCA4821K1ZP" />
                </div>
                <div className="invoice-details">
                  <div><span>Invoice number</span><input className="editable" defaultValue="INV-2026-012" /></div>
                  <div><span>Invoice date</span><input className="editable" defaultValue="26 Dec 2026" /></div>
                  <div><span>Due date</span><input className="editable" defaultValue="10 Jan 2027" /></div>
                  <div><span>Place of supply</span><input className="editable" defaultValue="Bengaluru, Karnataka" /></div>
                </div>
              </section>

              <table className="invoice-table">
                <thead><tr><th>#</th><th>Item &amp; description</th><th>HSN/SAC</th><th>Qty</th><th>Rate</th><th>GST</th><th>Amount</th></tr></thead>
                <tbody>
                  {items.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td><input value={item.description} onChange={(e) => updateItem(item.id, "description", e.target.value)} /></td>
                      <td><input value={item.hsn} onChange={(e) => updateItem(item.id, "hsn", e.target.value)} /></td>
                      <td><input type="number" min="1" value={item.qty} onChange={(e) => updateItem(item.id, "qty", Number(e.target.value) || 0)} /></td>
                      <td><input type="number" min="0" value={item.rate} onChange={(e) => updateItem(item.id, "rate", Number(e.target.value) || 0)} /></td>
                      <td><input type="number" min="0" value={item.tax} onChange={(e) => updateItem(item.id, "tax", Number(e.target.value) || 0)} /></td>
                      <td>{formatMoney(item.qty * item.rate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button className="add-row" onClick={addItem}><Plus size={13} /> Add item</button>

              <section className="invoice-summary">
                <div className="invoice-notes">
                  <strong>Amount in words</strong>
                  <p>Indian Rupees {total >= 100000 ? "One Lakh " : ""}{total.toLocaleString("en-IN")} Only</p>
                  <strong>Bank details</strong>
                  <p>HDFC Bank · A/C 50200012345678<br />IFSC: HDFC0001234 · UPI: rohan@hdfc</p>
                </div>
                <div className="totals">
                  <div><span>Subtotal</span><strong>{formatMoney(subtotal)}</strong></div>
                  {discount > 0 && <div><span>Discount</span><strong>- {formatMoney(discount)}</strong></div>}
                  <div><span>IGST (18%)</span><strong>{formatMoney(gst)}</strong></div>
                  <div className="grand-total"><span>Total</span><strong>{formatMoney(total)}</strong></div>
                </div>
              </section>

              <footer className="invoice-footer">
                <div className="terms"><strong>Terms &amp; conditions</strong><p>Payment is due within 15 days. Please include the invoice number with your payment.</p></div>
                <div className="signature"><span>For Rohan&apos;s Kitchen</span><div className="signature-line">Authorized signature</div></div>
              </footer>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
