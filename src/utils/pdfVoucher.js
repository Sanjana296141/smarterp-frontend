import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/* ===========================
   Receipt Voucher PDF
=========================== */

export const downloadReceiptPDF = (receipt) => {

  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.setTextColor(40);

  doc.text("Receipt Voucher", 20, 20);

  doc.setFontSize(14);

  doc.text(
    receipt.company_name || "Company",
    20,
    35
  );

  doc.text(
    `Voucher No : RV${String(receipt.id).padStart(4, "0")}`,
    20,
    45
  );

  doc.text(
    `Date : ${
      receipt.created_at
        ? new Date(receipt.created_at).toLocaleString()
        : "-"
    }`,
    20,
    55
  );

  autoTable(doc, {
    startY: 70,

    head: [["Field", "Value"]],

    body: [
      ["Ledger", receipt.ledger_name || receipt.ledger_id],
      ["Amount", `₹ ${receipt.amount}`],
      ["Narration", receipt.narration],
    ],
  });

  doc.text("Authorized Signature", 140, 260);
  doc.line(140, 255, 190, 255);

  doc.save(
    `RV${String(receipt.id).padStart(4, "0")}.pdf`
  );

};


/* ===========================
   Contra Voucher PDF
=========================== */

export const downloadContraPDF = (contra) => {

  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.text("Contra Voucher", 20, 20);

  doc.setFontSize(14);

  doc.text(
    contra.company_name || "Company",
    20,
    35
  );

  doc.text(
    `Voucher No : CV${String(contra.id).padStart(4, "0")}`,
    20,
    45
  );

  doc.text(
    `Date : ${
      contra.created_at
        ? new Date(contra.created_at).toLocaleString()
        : "-"
    }`,
    20,
    55
  );

  autoTable(doc, {

    startY: 70,

    head: [["Field", "Value"]],

    body: [

      ["From Ledger", contra.from_ledger_name || contra.from_ledger_id],

      ["To Ledger", contra.to_ledger_name || contra.to_ledger_id],

      ["Amount", `₹ ${contra.amount}`],

      ["Narration", contra.narration],

    ],

  });

  doc.text("Authorized Signature", 140, 260);
  doc.line(140, 255, 190, 255);

  doc.save(
    `CV${String(contra.id).padStart(4, "0")}.pdf`
  );

};


/* ===========================
   Journal Voucher PDF
=========================== */

export const downloadJournalPDF = (journal) => {

  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.text("Journal Voucher", 20, 20);

  doc.setFontSize(14);

  doc.text(
    journal.company_name || "Company",
    20,
    35
  );

  doc.text(
    `Voucher No : JV${String(journal.id).padStart(4, "0")}`,
    20,
    45
  );

  doc.text(
    `Date : ${
      journal.created_at
        ? new Date(journal.created_at).toLocaleString()
        : "-"
    }`,
    20,
    55
  );

  autoTable(doc, {

    startY: 70,

    head: [["Field", "Value"]],

    body: [

      [
        "Debit Ledger",
        journal.debit_ledger_name || journal.debit_ledger_id,
      ],

      [
        "Credit Ledger",
        journal.credit_ledger_name || journal.credit_ledger_id,
      ],

      ["Amount", `₹ ${journal.amount}`],

      ["Narration", journal.narration],

    ],

  });

  doc.text("Authorized Signature", 140, 260);
  doc.line(140, 255, 190, 255);

  doc.save(
    `JV${String(journal.id).padStart(4, "0")}.pdf`
  );

};

export const downloadPurchasePDF = (purchase) => {

  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.setTextColor(40);

  doc.text("Purchase Voucher", 20, 20);

  doc.setFontSize(14);

  doc.text(
    purchase.company_name || "Company",
    20,
    35
  );

  doc.text(
    `Voucher No : PV${String(purchase.id).padStart(4, "0")}`,
    20,
    45
  );

  doc.text(
    `Date : ${
      purchase.created_at
        ? new Date(purchase.created_at).toLocaleString()
        : "-"
    }`,
    20,
    55
  );

  autoTable(doc, {

    startY: 70,

    head: [["Field", "Value"]],

    body: [

      ["Ledger", purchase.ledger_name],

      ["Amount", `₹ ${purchase.amount}`],

      ["Narration", purchase.narration],

    ],

  });

  doc.text(
    "Authorized Signature",
    140,
    260
  );

  doc.line(
    140,
    255,
    190,
    255
  );

  doc.save(
    `PV${String(purchase.id).padStart(4, "0")}.pdf`
  );

};

export const downloadSalesPDF = (sale) => {

  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.setTextColor(40);

  doc.text("Sales Voucher", 20, 20);

  doc.setFontSize(14);

  doc.text(
    sale.company_name || "Company",
    20,
    35
  );

  doc.text(
    `Voucher No : SV${String(sale.id).padStart(4, "0")}`,
    20,
    45
  );

  doc.text(
    `Date : ${
      sale.created_at
        ? new Date(sale.created_at).toLocaleString()
        : "-"
    }`,
    20,
    55
  );

  autoTable(doc, {

    startY: 70,

    head: [["Field", "Value"]],

    body: [

      ["Customer Ledger", sale.ledger_name],

      ["Amount", `₹ ${sale.amount}`],

      ["Narration", sale.narration],

    ],

  });

  doc.text(
    "Authorized Signature",
    140,
    260
  );

  doc.line(
    140,
    255,
    190,
    255
  );

  doc.save(
    `SV${String(sale.id).padStart(4, "0")}.pdf`
  );

};

export const downloadPaymentPDF = (payment) => {

  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.setTextColor(40);

  doc.text("Payment Voucher", 20, 20);

  doc.setFontSize(14);

  doc.text(
    payment.company_name || "Company",
    20,
    35
  );

  doc.text(
    `Voucher No : PV${String(payment.id).padStart(4, "0")}`,
    20,
    45
  );

  doc.text(
    `Date : ${
      payment.created_at
        ? new Date(payment.created_at).toLocaleString()
        : "-"
    }`,
    20,
    55
  );

  autoTable(doc, {

    startY: 70,

    head: [["Field", "Value"]],

    body: [

      ["Ledger", payment.ledger_name],

      ["Amount", `₹ ${payment.amount}`],

      ["Narration", payment.narration],

    ],

  });

  doc.text(
    "Authorized Signature",
    140,
    260
  );

  doc.line(
    140,
    255,
    190,
    255
  );

  doc.save(
    `PAY${String(payment.id).padStart(4, "0")}.pdf`
  );

};
export const downloadDebitNotePDF = (note) => {

  const doc = new jsPDF();

  // Title
  doc.setFontSize(22);
  doc.setTextColor(40);

  doc.text("Debit Note", 20, 20);

  // Company
  doc.setFontSize(14);

  doc.text(
    note.company_name || "Company",
    20,
    35
  );

  doc.text(
    `Debit Note No : DN${String(note.id).padStart(4, "0")}`,
    20,
    45
  );

  doc.text(
    `Date : ${
      note.created_at
        ? new Date(note.created_at).toLocaleString()
        : "-"
    }`,
    20,
    55
  );

  autoTable(doc, {

    startY: 70,

    head: [["Field", "Value"]],

    body: [

      ["Supplier Ledger", note.ledger_name],

      ["Amount", `₹ ${note.amount}`],

      ["Reason", note.reason],

      ["Reference Invoice", note.reference_invoice || "-"],

      ["Status", note.status],

      ["Narration", note.narration],

    ],

  });

  doc.text(

    "Authorized Signature",

    140,

    260

  );

  doc.line(

    140,

    255,

    190,

    255

  );

  doc.save(

    `DN${String(note.id).padStart(4, "0")}.pdf`

  );

};

export const downloadCreditNotePDF = (note) => {

  const doc = new jsPDF();

  // Title
  doc.setFontSize(22);
  doc.setTextColor(40);

  doc.text("Credit Note", 20, 20);

  // Company
  doc.setFontSize(14);

  doc.text(
    note.company_name || "Company",
    20,
    35
  );

  doc.text(
    `Credit Note No : CN${String(note.id).padStart(4, "0")}`,
    20,
    45
  );

  doc.text(
    `Date : ${
      note.created_at
        ? new Date(note.created_at).toLocaleString()
        : "-"
    }`,
    20,
    55
  );

  autoTable(doc, {

    startY: 70,

    head: [["Field", "Value"]],

    body: [

      ["Customer Ledger", note.ledger_name],

      ["Amount", `₹ ${note.amount}`],

      ["Reason", note.reason],

      ["Reference Invoice", note.reference_invoice || "-"],

      ["Status", note.status],

      ["Narration", note.narration],

    ],

  });

  doc.text(

    "Authorized Signature",

    140,

    260

  );

  doc.line(

    140,

    255,

    190,

    255

  );

  doc.save(

    `CN${String(note.id).padStart(4, "0")}.pdf`

  );

};

export const downloadUnitPDF = (unit) => {

  const doc = new jsPDF();

  doc.setFontSize(22);

  doc.text("Unit Details", 20, 20);

  doc.setFontSize(14);

  doc.text(

    `Unit No : UN${String(unit.id).padStart(4, "0")}`,

    20,

    35

  );

  doc.text(

    `Created : ${
      unit.created_at
        ? new Date(unit.created_at).toLocaleString()
        : "-"
    }`,

    20,

    45

  );

  autoTable(doc, {

    startY: 60,

    head: [["Field", "Value"]],

    body: [

      ["Unit Name", unit.name],

      ["Symbol", unit.symbol],

      ["Description", unit.description || "-"],

    ],

  });

  doc.text(

    "Authorized Signature",

    140,

    260

  );

  doc.line(

    140,

    255,

    190,

    255

  );

  doc.save(

    `UN${String(unit.id).padStart(4, "0")}.pdf`

  );

};
export const downloadGodownPDF = (godown) => {

  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.text("Godown Details", 20, 20);

  doc.setFontSize(14);

  doc.text(`Godown No : GD${String(godown.id).padStart(4, "0")}`, 20, 35);

  doc.text(
    `Created : ${
      godown.created_at
        ? new Date(godown.created_at).toLocaleString()
        : "-"
    }`,
    20,
    45
  );

  autoTable(doc, {

    startY: 60,

    head: [["Field", "Value"]],

    body: [

      ["Godown Name", godown.name],

      ["Location", godown.location],

      ["Manager", godown.manager || "-"],

      ["Contact", godown.contact || "-"],

      ["Description", godown.description || "-"],

    ],

  });

  doc.text("Authorized Signature", 140, 260);

  doc.line(140, 255, 190, 255);

  doc.save(`GD${String(godown.id).padStart(4, "0")}.pdf`);

};