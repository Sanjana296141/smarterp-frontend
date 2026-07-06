import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/* ----------------------------------------
   Print Trial Balance
-----------------------------------------*/
export const printTrialBalance = (
  rows,
  totalDebit,
  totalCredit
) => {

  const printWindow = window.open("", "", "width=1000,height=800");

  printWindow.document.write(`
  <html>
    <head>
      <title>Trial Balance</title>

      <style>

        body{
          font-family:Arial,Helvetica,sans-serif;
          padding:40px;
          color:#222;
        }

        h1{
          text-align:center;
          margin-bottom:0;
        }

        h3{
          text-align:center;
          margin-top:8px;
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

        td:nth-child(2),

        td:nth-child(3){

          text-align:right;

        }

        tfoot td{

          font-weight:bold;

          background:#f4f4f4;

        }

        .footer{

          margin-top:40px;

          text-align:right;

          color:#666;

          font-size:13px;

        }

      </style>

    </head>

    <body>

      <h1>SmartERP</h1>

      <h3>Trial Balance</h3>

      <table>

        <thead>

          <tr>

            <th>Ledger</th>

            <th>Debit</th>

            <th>Credit</th>

          </tr>

        </thead>

        <tbody>

          ${rows
            .map(
              (row) => `
            <tr>

              <td>${row.ledger_name}</td>

              <td>₹ ${Number(row.debit).toLocaleString()}</td>

              <td>₹ ${Number(row.credit).toLocaleString()}</td>

            </tr>
          `
            )
            .join("")}

        </tbody>

        <tfoot>

          <tr>

            <td>Total</td>

            <td>

              ₹ ${Number(totalDebit).toLocaleString()}

            </td>

            <td>

              ₹ ${Number(totalCredit).toLocaleString()}

            </td>

          </tr>

        </tfoot>

      </table>

      <div class="footer">

        Generated on :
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



/* ----------------------------------------
   Download PDF
-----------------------------------------*/

export const downloadTrialBalancePDF = (

  rows,

  totalDebit,

  totalCredit

) => {

  const doc = new jsPDF();

  doc.setFontSize(22);

  doc.text("SmartERP", 14, 18);

  doc.setFontSize(16);

  doc.text("Trial Balance", 14, 28);

  doc.setFontSize(10);

  doc.text(

    `Generated : ${new Date().toLocaleString()}`,

    14,

    36

  );

  autoTable(doc, {

    startY: 45,

    head: [

      [

        "Ledger",

        "Debit",

        "Credit"

      ]

    ],

    body: rows.map((row) => [

      row.ledger_name,

      `₹ ${Number(row.debit).toLocaleString()}`,

      `₹ ${Number(row.credit).toLocaleString()}`

    ]),

    foot: [

      [

        "TOTAL",

        `₹ ${Number(totalDebit).toLocaleString()}`,

        `₹ ${Number(totalCredit).toLocaleString()}`

      ]

    ],

    styles: {

      fontSize:11,

      cellPadding:3

    },

    headStyles: {

      fillColor:[31,41,55]

    },

    footStyles: {

      fillColor:[22,163,74]

    }

  });

  doc.save("TrialBalance.pdf");

};