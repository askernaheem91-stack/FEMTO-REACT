
import React, { useState } from "react";

function BookingPage({ user }) {
  const [booking, setBooking] = useState({
    consignmentNo: "",
    bookingDate: "",
    consignorName: "",
    consignorPhone: "",
    consignorAddress: "",
    consigneeName: "",
    consigneePhone: "",
    consigneeAddress: "",
    shipmentType: "",
    weight: "",
    quantity: "",
    paymentMode: "",
    amount: "",
    remarks: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setBooking({
      ...booking,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Booking Submitted Successfully!");

    console.log(booking);
  };

  return (
    <div style={styles.container}>
      <h1>Consignment Booking</h1>

      <p>Welcome, {user?.name}</p>

      <form onSubmit={handleSubmit}>

        {/* 1. Consignment Details */}
        <section style={styles.section}>
          <h2>1. Consignment Details</h2>

          <input
            name="consignmentNo"
            placeholder="Consignment Number"
            value={booking.consignmentNo}
            onChange={handleChange}
          />

          <input
            type="date"
            name="bookingDate"
            value={booking.bookingDate}
            onChange={handleChange}
          />
        </section>

        {/* 2. Consignor Details */}
        <section style={styles.section}>
          <h2>2. Consignor Details</h2>

          <input
            name="consignorName"
            placeholder="Consignor Name"
            value={booking.consignorName}
            onChange={handleChange}
          />

          <input
            name="consignorPhone"
            placeholder="Phone Number"
            value={booking.consignorPhone}
            onChange={handleChange}
          />

          <textarea
            name="consignorAddress"
            placeholder="Consignor Address"
            value={booking.consignorAddress}
            onChange={handleChange}
          />
        </section>

        {/* 3. Consignee Details */}
        <section style={styles.section}>
          <h2>3. Consignee Details</h2>

          <input
            name="consigneeName"
            placeholder="Consignee Name"
            value={booking.consigneeName}
            onChange={handleChange}
          />

          <input
            name="consigneePhone"
            placeholder="Phone Number"
            value={booking.consigneePhone}
            onChange={handleChange}
          />

          <textarea
            name="consigneeAddress"
            placeholder="Consignee Address"
            value={booking.consigneeAddress}
            onChange={handleChange}
          />
        </section>

        {/* 4. Shipment Details */}
        <section style={styles.section}>
          <h2>4. Shipment Details</h2>

          <select
            name="shipmentType"
            value={booking.shipmentType}
            onChange={handleChange}
          >
            <option value="">Select Shipment Type</option>
            <option value="Document">Document</option>
            <option value="Parcel">Parcel</option>
            <option value="Box">Box</option>
          </select>

          <input
            type="number"
            name="weight"
            placeholder="Weight (KG)"
            value={booking.weight}
            onChange={handleChange}
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={booking.quantity}
            onChange={handleChange}
          />
        </section>

        {/* 5. Billing Details */}
        <section style={styles.section}>
          <h2>5. Billing Details</h2>

          <select
            name="paymentMode"
            value={booking.paymentMode}
            onChange={handleChange}
          >
            <option value="">Select Payment Mode</option>
            <option value="Cash">Cash</option>
            <option value="Online">Online</option>
            <option value="Credit">Credit</option>
          </select>

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={booking.amount}
            onChange={handleChange}
          />
        </section>

        {/* 6. Info Details */}
        <section style={styles.section}>
          <h2>6. Info Details</h2>

          <textarea
            name="remarks"
            placeholder="Additional Information / Remarks"
            value={booking.remarks}
            onChange={handleChange}
          />
        </section>

        <button type="submit" style={styles.button}>
          Submit Booking
        </button>

      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Arial",
  },

  section: {
    border: "1px solid #ccc",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "8px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  button: {
    backgroundColor: "#2563eb",
    color: "white",
    padding: "12px 25px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default BookingPage;
