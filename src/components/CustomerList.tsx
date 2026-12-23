import { useState } from "react";
import {
  App,
  Alert,
  Avatar,
  Button,
  Empty,
  Input,
  Popconfirm,
  Select,
  Space,
  Table,
  Tag,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  ReloadOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Outlet, useNavigate } from "react-router-dom";
import { useCustomers, useDeleteCustomer } from "../hooks/useCustomers";
import { formatCustomerId, type Customer } from "../types/customer";

export default function CustomerList() {
  const navigate = useNavigate();
  const { message } = App.useApp();
  const {
    data: customers = [],
    isLoading,
    isFetching,
    error,
    refetch,
  } = useCustomers();
  const remove = useDeleteCustomer();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const query = search.trim().toLowerCase();
  const filtered = [...customers].reverse().filter((customer) => {
    const code = formatCustomerId(customer.id).toLowerCase();
    const matches = /^\d+$/.test(query)
      ? String(customer.id) === query || code === "c" + query
      : code.includes(query) ||
        customer.name.toLowerCase().includes(query) ||
        customer.pan.toLowerCase().includes(query);

    return matches && (status === "All" || customer.status === status);
  });

  function handleDelete(id: number) {
    remove.mutate(id, {
      onSuccess: () => message.success("Customer deleted."),
      onError: (error) => message.error(error.message),
    });
  }

  function actions(customer: Customer) {
    const path = "/customers/" + customer.id;
    return (
      <Space size={4}>
        <Button
          type="text"
          title="View"
          aria-label="View"
          icon={<EyeOutlined />}
          onClick={() => navigate(path)}
        />
        <Button
          type="text"
          title="Edit"
          aria-label="Edit"
          icon={<EditOutlined />}
          onClick={() => navigate(path + "/edit")}
        />
        <Popconfirm
          title={"Delete " + customer.name + "?"}
          description="This will remove the customer record."
          okText="Delete"
          okButtonProps={{ danger: true }}
          onConfirm={() => handleDelete(customer.id)}
        >
          <Button
            danger
            type="text"
            title="Delete"
            aria-label="Delete"
            icon={<DeleteOutlined />}
            disabled={remove.isPending}
          />
        </Popconfirm>
      </Space>
    );
  }

  return (
    <>
      <div className="heading">
        <h1>Customer directory</h1>
        <Button
          type="primary"
          size="large"
          aria-label="Add customer"
          icon={<PlusOutlined />}
          onClick={() => navigate("/customers/new")}
        >
          Add customer
        </Button>
      </div>
      <section className="directory">
        <div className="toolbar">
          <Input
            allowClear
            prefix={<SearchOutlined />}
            aria-label="Search customers"
            placeholder="Search by name, ID or PAN"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={setStatus}
            options={[
              { value: "All", label: "All statuses" },
              { value: "Active" },
              { value: "Inactive" },
            ]}
          />
          <Button
            aria-label="Refresh"
            icon={<ReloadOutlined />}
            loading={isFetching}
            onClick={() => refetch()}
          >
            Refresh
          </Button>
        </div>
        {error && (
          <Alert
            type="error"
            showIcon
            message={error.message}
            description={
              customers.length > 0 ? "Showing the last saved list." : undefined
            }
            action={<Button onClick={() => refetch()}>Retry</Button>}
          />
        )}
        <Table<Customer>
          key={query + ":" + status}
          rowKey="id"
          loading={isLoading || remove.isPending}
          dataSource={filtered}
          pagination={{
            pageSize: 5,
            showSizeChanger: false,
            showTotal: (total, range) =>
              range.join("–") + " of " + total + " customers",
          }}
          locale={{
            emptyText: (
              <Empty
                description={
                  error
                    ? "List unavailable"
                    : customers.length
                      ? "No matching customers"
                      : "Add your first customer"
                }
              />
            ),
          }}
          columns={[
            {
              title: "Customer",
              render: (_, customer) => {
                const initials = customer.name
                  .split(/\s+/)
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 2);
                return (
                  <div className="person">
                    <Avatar className="initials">{initials}</Avatar>
                    <div>
                      <strong>{customer.name}</strong>
                      <small>{formatCustomerId(customer.id)}</small>
                    </div>
                  </div>
                );
              },
            },
            { title: "PAN", dataIndex: "pan", responsive: ["lg"] },
            { title: "Mobile", dataIndex: "mobile", responsive: ["md"] },
            {
              title: "Status",
              dataIndex: "status",
              responsive: ["sm"],
              render: (value) => (
                <Tag
                  className={value === "Active" ? "active" : "inactive"}
                  bordered={false}
                >
                  {value}
                </Tag>
              ),
            },
            {
              title: "Actions",
              width: 148,
              align: "center",
              render: (_, customer) => actions(customer),
            },
          ]}
        />
      </section>
      <Outlet />
    </>
  );
}
