import { lazy, Suspense } from "react";
import { App as AntApp, ConfigProvider, Spin } from "antd";
import { BankFilled, TeamOutlined } from "@ant-design/icons";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import CustomerList from "./components/CustomerList";
import "antd/dist/reset.css";
import "./App.css";

const CustomerForm = lazy(() => import("./components/CustomerForm"));
const CustomerView = lazy(() => import("./components/CustomerView"));

export default function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#096961",
          colorText: "#172e44",
          borderRadius: 8,
          fontFamily: "Inter, system-ui, sans-serif",
        },
      }}
    >
      <AntApp>
        <BrowserRouter>
          <header>
            <nav>
              <Link className="brand" to="/customers">
                <BankFilled /> Nexa Bank
              </Link>
              <Link className="section" to="/customers">
                <TeamOutlined /> Customers
              </Link>
              <span className="demo">Local demo</span>
            </nav>
          </header>
          <main>
            <Suspense fallback={<Spin aria-label="Loading page" />}>
              <Routes>
                <Route path="/customers" element={<CustomerList />}>
                  <Route path=":id" element={<CustomerView />} />
                </Route>
                <Route path="/customers/new" element={<CustomerForm />} />
                <Route
                  path="/customers/:id/edit"
                  element={<CustomerView editing />}
                />
                <Route
                  path="*"
                  element={<Navigate to="/customers" replace />}
                />
              </Routes>
            </Suspense>
          </main>
        </BrowserRouter>
      </AntApp>
    </ConfigProvider>
  );
}
