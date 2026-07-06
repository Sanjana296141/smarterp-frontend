import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/* ==========================================
   PRINT BANK BOOK
========================================== */

export const printBankBook = (report) => {

  const printWindow = window.open("", "", "width=1200,height=800");

  const transactions = report.bank_book || [];

  printWindow.document.write(`

  <html>

  <head>

    <title>Bank Book</title>

    <style>

      body{
        font-family:Arial,Helvetica,sans-serif;
        padding:40px;
        color:#222;
      }

      h1{
        text-align:center;
        margin-bottom:5px;
      }

      h2{
        text-align:center;
        margin-top:0;
        color:#666;
        font-weight:normal;
      }

      table{
        width:100%;
        border-collapse:collapse;
        margin-top:30px;
      }

      th{
        background:#1F2937;
        color:white;
        padding:12px;
        border:1px solid #ccc;
      }

      td{
        padding:10px;
        border:1px solid #ccc;
      }

      td:nth-child(3),
      td:nth-child(4){
        text-align:right;
      }

      tfoot td{
        background:#f4f4f4;
        font-weight:bold;
      }

      .footer{
        margin-top:40px;
        text-align:right;
        color:#777;
      }

    </style>

  </head>

  <body>

    <h1>SmartERP</h1>

    <h2>Bank Book</h2>

    <table>

      <thead>

        <tr>

          <th>Type</th>

          <th>Narration</th>

          <th>Receipt</th>

          <th>Payment</th>

        </tr>

      </thead>

      <tbody>

      ${transactions.map(item => `

        <tr>

          <td>${item.type}</td>

          <td>${item.narration}</td>

          <td>

            ${item.type === "Receipt"

              ? "₹ " + Number(item.amount).toLocaleString()

              : "-"}

          </td>

          <td>

            ${item.type === "Payment"

              ? "₹ " + Number(item.amount).toLocaleString()

              : "-"}

          </td>

        </tr>

      `).join("")}

      </tbody>

      <tfoot>

        <tr>

          <td colspan="2">

            Total Receipts

          </td>

          <td>

            ₹ ${Number(report.total_receipts).toLocaleString()}

          </td>

          <td></td>

        </tr>

        <tr>

          <td colspan="2">

            Total Payments

          </td>

          <td></td>

          <td>

            ₹ ${Number(report.total_payments).toLocaleString()}

          </td>

        </tr>

        <tr>

          <td colspan="2">

            Closing Bank Balance

          </td>

          <td colspan="2">

            ₹ ${Number(report.closing_bank_balance).toLocaleString()}

          </td>

        </tr>

      </tfoot>

    </table>

    <div class="footer">

      Generated :
      ${new Date().toLocaleString()}

    </div>

  </body>

  </html>

  `);

  printWindow.document.close();

  printWindow.focus();

  printWindow.print();

  printWindow.close();

};



/* ==========================================
   DOWNLOAD PDF
========================================== */

export const downloadBankBookPDF = (report) => {

  const doc = new jsPDF();

  doc.setFontSize(22);

  doc.text("SmartERP", 14, 18);

  doc.setFontSize(16);

  doc.text("Bank Book", 14, 30);

  doc.setFontSize(10);

  doc.text(

    `Generated : ${new Date().toLocaleString()}`,

    14,

    38

  );

  autoTable(doc, {

    startY:45,

    head:[

      [

        "Type",

        "Narration",

        "Receipt",

        "Payment"

      ]

    ],

    body:(report.bank_book || []).map(item => [

      item.type,

      item.narration,

      item.type === "Receipt"

        ? `₹ ${Number(item.amount).toLocaleString()}`

        : "-",

      item.type === "Payment"

        ? `₹ ${Number(item.amount).toLocaleString()}`

        : "-"

    ]),

    foot:[

      [

        "Total Receipts",

        "",

        `₹ ${Number(report.total_receipts).toLocaleString()}`,

        ""

      ],

      [

        "Total Payments",

        "",

        "",

        `₹ ${Number(report.total_payments).toLocaleString()}`

      ],

      [

        "Closing Bank Balance",

        "",

        "",

        `₹ ${Number(report.closing_bank_balance).toLocaleString()}`

      ]

    ],

    styles:{

      fontSize:11,

      cellPadding:3

    },

    headStyles:{

      fillColor:[31,41,55]

    },

    footStyles:{

      fillColor:[37,99,235]

    }

  });

  doc.save("BankBook.pdf");

};