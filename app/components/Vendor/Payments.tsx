"use client";

import * as Styled from "./Vendor.styles";
import { useState } from "react";
import {
  DataRow,
  DataTable,
  IconButton,
  IconCell,
  Input,
  Message,
} from "@/app/globals.styles";
import { PaymentDetails, PaymentErrors } from "@/app/lib/types/VendorTypes";
import { submitPayment } from "./VendorActions";

interface PaymentsProps {
  vendorId: number;
  initialPayments?: PaymentDetails[];
}

const Payments = ({ vendorId, initialPayments }: PaymentsProps) => {
  const [payments, setPayments] = useState<PaymentDetails[]>(
    initialPayments ?? [],
  );
  const [updateIndex, setUpdateIndex] = useState<number | undefined>(undefined);
  const [updatedPayment, setUpdatedPayment] = useState<Partial<PaymentDetails>>(
    {},
  );
  const [createPaymentErrors, setCreatePaymentErrors] =
    useState<PaymentErrors>();

  const today = new Date().toLocaleDateString("en-CA");
  const dateOptions: Intl.DateTimeFormatOptions = {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "numeric",
  };

  const cancelPaymentUpdate = () => {
    setUpdateIndex(undefined);
    setCreatePaymentErrors(undefined);
  };

  const onSubmitPayment = async () => {
    if (updateIndex === undefined) return;
    setCreatePaymentErrors(undefined);
    const formState = await submitPayment(updatedPayment);

    if (formState.success && formState.addedPayments?.length) {
      setUpdateIndex(undefined);
      setUpdatedPayment({});
      setPayments(
        updateIndex === payments.length
          ? [...payments, ...formState.addedPayments]
          : payments.with(updateIndex, formState.addedPayments[0]),
      );
    } else {
      setCreatePaymentErrors(formState.errors);
    }
  };

  const paymentInputRow = (
    <>
      <td>
        <Input
          id="amount"
          name="amount"
          placeholder="Amount"
          type="number"
          step="0.01"
          value={updatedPayment?.amount ?? ""}
          onChange={(e) =>
            setUpdatedPayment({ ...updatedPayment, amount: e.target.value })
          }
          $error={!!createPaymentErrors?.amount}
        />
        {createPaymentErrors?.amount?.map((error) => (
          <Message key={error} $status="error" $spacing={false}>
            {error}
          </Message>
        ))}
      </td>
      <td>
        <Input
          id="dueDate"
          name="dueDate"
          placeholder="Due"
          type="date"
          value={updatedPayment?.dueDate ?? ""}
          onChange={(e) =>
            setUpdatedPayment({ ...updatedPayment, dueDate: e.target.value })
          }
          $error={!!createPaymentErrors?.dueDate}
        />
        {createPaymentErrors?.dueDate?.map((error) => (
          <Message key={error} $status="error" $spacing={false}>
            {error}
          </Message>
        ))}
      </td>
      <td>
        <Input
          id="paidDate"
          name="paidDate"
          placeholder="Paid"
          type="date"
          value={updatedPayment?.paidDate ?? ""}
          onChange={(e) =>
            setUpdatedPayment({ ...updatedPayment, paidDate: e.target.value })
          }
          $error={!!createPaymentErrors?.paidDate}
        />
        {createPaymentErrors?.paidDate?.map((error) => (
          <Message key={error} $status="error" $spacing={false}>
            {error}
          </Message>
        ))}
      </td>
      <IconCell>
        <div>
          <IconButton onClick={() => onSubmitPayment()}>
            <img src="/green-tick.svg" alt="Save" width={20} />
          </IconButton>
          <IconButton onClick={() => cancelPaymentUpdate()}>
            <img src="/red-cross.svg" alt="Cancel" width={20} />
          </IconButton>
        </div>
      </IconCell>
    </>
  );

  return (
    <Styled.VendorContainer>
      <Styled.VendorTitle>
        <h2>Payments</h2>
        {updateIndex === undefined && (
          <IconButton
            onClick={() => {
              setUpdateIndex(payments.length);
              setUpdatedPayment({ vendorId });
            }}
          >
            <img src="/green-plus.svg" alt="Add vendor type" width={20} />
          </IconButton>
        )}
      </Styled.VendorTitle>
      {(payments.length > 0 || updateIndex === 0) && (
        <DataTable>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Due</th>
              <th>Paid</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, index) => {
              const locked = payment.paidDate !== undefined;
              const dueDate = new Date(payment.dueDate);
              const overdue = payment.dueDate < today && !locked;

              return (
                <DataRow key={payment.id} $locked={locked} $overdue={overdue}>
                  {updateIndex === index ? (
                    paymentInputRow
                  ) : (
                    <>
                      <td>
                        {Number(payment.amount).toLocaleString("en-GB", {
                          style: "currency",
                          currency: "GBP",
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                      <td>
                        {dueDate.toLocaleDateString("en-GB", dateOptions)}
                      </td>
                      <td>
                        {payment.paidDate
                          ? new Date(payment.paidDate).toLocaleDateString(
                              "en-GB",
                              dateOptions,
                            )
                          : "-"}
                      </td>
                      <IconCell>
                        <div>
                          {locked && (
                            <img src="/lock.svg" alt="Paid" width={20} />
                          )}
                          <IconButton
                            onClick={() => {
                              setUpdateIndex(index);
                              setUpdatedPayment(payment);
                            }}
                          >
                            <img
                              src="/pencil.svg"
                              alt="Edit payment"
                              width={20}
                            />
                          </IconButton>
                        </div>
                      </IconCell>
                    </>
                  )}
                </DataRow>
              );
            })}
            {updateIndex === payments.length && (
              <DataRow>{paymentInputRow}</DataRow>
            )}
          </tbody>
        </DataTable>
      )}
    </Styled.VendorContainer>
  );
};
export default Payments;
