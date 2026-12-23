import { Alert, Badge, Button, Descriptions, Modal, Spin } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import CustomerForm from "./CustomerForm";
import { useCustomer } from "../hooks/useCustomers";
import { formatCustomerId } from "../types/customer";

export default function CustomerView({
  editing = false,
}: {
  editing?: boolean;
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const customerId = Number(id);
  const { data: customer, error, isLoading, refetch } = useCustomer(customerId);
  const close = () => navigate("/customers");

  if (isLoading || !customer) {
    return (
      <Modal open title="Customer details" onCancel={close} footer={null}>
        {isLoading ? (
          <Spin aria-label="Loading customer" />
        ) : (
          <Alert
            type="error"
            showIcon
            message={error?.message ?? "Invalid customer ID."}
            action={
              error ? (
                <Button onClick={() => refetch()}>Retry</Button>
              ) : undefined
            }
          />
        )}
        <Button className="back" onClick={close}>
          Back to customers
        </Button>
      </Modal>
    );
  }

  if (editing) return <CustomerForm key={customer.id} customer={customer} />;

  return (
    <Modal
      open
      title={"Customer details · " + formatCustomerId(customer.id)}
      onCancel={close}
      cancelText="Close"
      okText="Edit customer"
      onOk={() => navigate("/customers/" + customer.id + "/edit")}
    >
      {error && <Alert type="warning" message={error.message} />}
      <Descriptions
        column={1}
        bordered
        size="small"
        items={[
          { label: "Full name", children: customer.name },
          { label: "PAN", children: customer.pan },
          { label: "Date of birth", children: customer.dob },
          { label: "Mobile", children: customer.mobile },
          { label: "Email", children: customer.email },
          { label: "Address", children: customer.address },
          {
            label: "Status",
            children: (
              <Badge
                status={customer.status === "Active" ? "success" : "default"}
                text={customer.status}
              />
            ),
          },
        ]}
      />
    </Modal>
  );
}
