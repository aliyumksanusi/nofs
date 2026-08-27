import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");

  const products = [
    {
      id: 1,
      name: "Product X",
      stock: 120,
      retailer: "Shoprite Abuja",
    },
    {
      id: 2,
      name: "Product Y",
      stock: 45,
      retailer: "Next Cash & Carry",
    },
    {
      id: 3,
      name: "Product Z",
      stock: 0,
      retailer: "Spar Wuse",
    },
  ];

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="logo">
          <h2>NOFS</h2>
          <p>Supply Chain Platform</p>
        </div>

        <nav className="sidebar-nav">

          <button
            className={page === "dashboard" ? "active" : ""}
            onClick={() => setPage("dashboard")}
          >
            <span>📊</span>
            Dashboard
          </button>

          <button
            className={page === "products" ? "active" : ""}
            onClick={() => setPage("products")}
          >
            <span>📦</span>
            Products
          </button>

          <button
            className={page === "requests" ? "active" : ""}
            onClick={() => setPage("requests")}
          >
            <span>📋</span>
            Requests
          </button>

          <button
            className={page === "shipments" ? "active" : ""}
            onClick={() => setPage("shipments")}
          >
            <span>🚚</span>
            Shipments
          </button>

          <button
            className={page === "alerts" ? "active" : ""}
            onClick={() => setPage("alerts")}
          >
            <span>⚠️</span>
            Alerts
          </button>

        </nav>

      </aside>

      {/* MAIN */}
      <main className="main">

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <>
            <header className="page-header">
              <h1>Never Out Of Stock</h1>
              <p>Real-Time Supply Chain Visibility</p>
            </header>

            {/* STATS */}
            <section className="stats">

              <div className="stat-card">
                <div className="stat-title">Products</div>
                <div className="stat-number">152</div>
              </div>

              <div className="stat-card">
                <div className="stat-title">Requests</div>
                <div className="stat-number">34</div>
              </div>

              <div className="stat-card">
                <div className="stat-title">Delays</div>
                <div className="stat-number">6</div>
              </div>

              <div className="stat-card">
                <div className="stat-title">Alerts</div>
                <div className="stat-number">12</div>
              </div>

            </section>

             <section className="dashboard-card">

  <h2>Supply Chain Flow</h2>

  <div className="supply-chain">

    {/* Manufacturer */}
    <div className="chain-node">
      <div className="node-icon">🏭</div>
      <span>Manufacturer</span>
    </div>

    <div className="chain-connection">
      <div className="shipment">📦</div>
      <div className="connection-line"></div>
      <span className="arrow">→</span>
    </div>

    {/* Distributor */}
    <div className="chain-node">
      <div className="node-icon">🚚</div>
      <span>Distributor</span>
    </div>

    <div className="chain-connection">
      <div className="shipment">📦</div>
      <div className="connection-line"></div>
      <span className="arrow">→</span>
    </div>

    {/* Wholesaler */}
    <div className="chain-node">
      <div className="node-icon">🏬</div>
      <span>Wholesaler</span>
    </div>

    <div className="chain-connection">
      <div className="shipment">📦</div>
      <div className="connection-line"></div>
      <span className="arrow">→</span>
    </div>

    {/* Retailer */}
    <div className="chain-node">
      <div className="node-icon">🏪</div>
      <span>Retailer</span>
    </div>

    <div className="chain-connection">
      <div className="shipment">📦</div>
      <div className="connection-line"></div>
      <span className="arrow">→</span>
    </div>

    {/* Consumer */}
    <div className="chain-node">
      <div className="node-icon">🛒</div>
      <span>Consumer</span>
    </div>

  </div>

</section>

            {/* BOTTLENECK */}
            <section className="dashboard-card bottleneck">

              <h2>Bottleneck Detection</h2>

              <div className="warning">
                ⚠️ Product X shortage detected. Distributor shipment delayed.
              </div>

            </section>

          </>
        )}

        {/* PRODUCTS */}
        {page === "products" && (
          <>
            <header className="page-header">
              <h1>Products</h1>
              <p>Monitor product availability across retailers</p>
            </header>

            <input
              className="search-input"
              type="text"
              placeholder="Search products..."
            />

            <div className="products-grid">

              {products.map((product) => (
                <div className="product-card" key={product.id}>

                  <h3>{product.name}</h3>

                  <p>
                    <strong>Retailer:</strong>{" "}
                    {product.retailer}
                  </p>

                  <p>
                    <strong>Stock:</strong>{" "}
                    {product.stock}
                  </p>

                  <button className="details-btn">
                    View Details
                  </button>

                </div>
              ))}

            </div>
          </>
        )}

        {/* REQUESTS */}
        {page === "requests" && (
          <>
            <header className="page-header">
              <h1>Supply Requests</h1>
              <p>Manage product supply requests</p>
            </header>

            <section className="dashboard-card">

              <div className="section-header">
                <h2>All Requests</h2>

                <button className="primary-btn">
                  + New Request
                </button>
              </div>

              <div className="table-wrapper">

                <table className="requests-table">

                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Product</th>
                      <th>Retailer</th>
                      <th>Quantity</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    <tr>
                      <td>REQ-001</td>
                      <td>Product X</td>
                      <td>Shoprite Abuja</td>
                      <td>100</td>
                      <td>
                        <span className="status pending">
                          Pending
                        </span>
                      </td>
                    </tr>

                    <tr>
                      <td>REQ-002</td>
                      <td>Product Y</td>
                      <td>Next Cash & Carry</td>
                      <td>50</td>
                      <td>
                        <span className="status approved">
                          Approved
                        </span>
                      </td>
                    </tr>

                    <tr>
                      <td>REQ-003</td>
                      <td>Product Z</td>
                      <td>Spar Wuse</td>
                      <td>75</td>
                      <td>
                        <span className="status delayed">
                          Delayed
                        </span>
                      </td>
                    </tr>

                  </tbody>

                </table>

              </div>

            </section>
          </>
        )}

        {/* SHIPMENTS */}
        {page === "shipments" && (
          <>
            <header className="page-header">
              <h1>Shipments</h1>
              <p>Track shipments across the supply chain</p>
            </header>

            <section className="dashboard-card">
              <h2>Active Shipments</h2>
              <p className="empty">
                No active shipments at the moment.
              </p>
            </section>
          </>
        )}

        {/* ALERTS */}
        {page === "alerts" && (
          <>
            <header className="page-header">
              <h1>Alerts</h1>
              <p>Supply chain issues requiring attention</p>
            </header>

            <section className="dashboard-card">

              <div className="alert-item">
                ⚠️ Product X stock is running low.
              </div>

              <div className="alert-item">
                🚚 Distributor shipment has been delayed.
              </div>

            </section>
          </>
        )}

      </main>
    </div>
  );
}

export default App;