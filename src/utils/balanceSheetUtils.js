import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/* ==========================================
   PRINT BALANCE SHEET
========================================== */

export const printBalanceSheet = (report) => {

  const printWindow = window.open("", "", "width=1200,height=800");

  printWindow.document.write(`

  <html>

  <head>

    <title>Balance Sheet</title>

    <style>

      body{
        font-family:Arial, Helvetica, sans-serif;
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

      td:nth-child(2),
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

    <h2>Balance Sheet</h2>

    <table>

      <thead>

        <tr>

          <th>Assets</th>

          <th>Amount</th>

          <th>Liabilities</th>

          <th>Amount</th>

        </tr>

      </thead>

      <tbody>

      ${Array.from({

        length: Math.max(

          report.assets.length,

          report.liabilities.length

        )

      })

      .map((_, index) => `

        <tr>

          <td>

            ${report.assets[index]?.ledger || ""}

          </td>

          <td>

            ${report.assets[index]

              ? "₹ " + Number(report.assets[index].amount).toLocaleString()

              : ""}

          </td>

          <td>

            ${report.liabilities[index]?.ledger || ""}

          </td>

          <td>

            ${report.liabilities[index]

              ? "₹ " + Number(report.liabilities[index].amount).toLocaleString()

              : ""}

          </td>

        </tr>

      `).join("")}

      </tbody>

      <tfoot>

        <tr>

          <td>Total Assets</td>

          <td>

            ₹ ${Number(report.total_assets).toLocaleString()}

          </td>

          <td>Total Liabilities</td>

          <td>

            ₹ ${Number(report.total_liabilities).toLocaleString()}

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

export const downloadBalanceSheetPDF = (report) => {

  const doc = new jsPDF();

  doc.setFontSize(22);

  doc.text("SmartERP", 14, 18);

  doc.setFontSize(16);

  doc.text("Balance Sheet", 14, 30);

  doc.setFontSize(10);

  doc.text(

    `Generated : ${new Date().toLocaleString()}`,

    14,

    38

  );

  const rows = [];

  const maxRows = Math.max(

    report.assets.length,

    report.liabilities.length

  );

  for (let i = 0; i < maxRows; i++) {

    rows.push([

      report.assets[i]?.ledger || "",

      report.assets[i]

        ? "₹ " + Number(report.assets[i].amount).toLocaleString()

        : "",

      report.liabilities[i]?.ledger || "",

      report.liabilities[i]

        ? "₹ " + Number(report.liabilities[i].amount).toLocaleString()

        : ""

    ]);

  }

  autoTable(doc, {

    startY:45,

    head:[

      [

        "Assets",

        "Amount",

        "Liabilities",

        "Amount"

      ]

    ],

    body:rows,

    foot:[

      [

        "Total Assets",

        `₹ ${Number(report.total_assets).toLocaleString()}`,

        "Total Liabilities",

        `₹ ${Number(report.total_liabilities).toLocaleString()}`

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

      fillColor:[22,163,74]

    }

  });

  doc.save("BalanceSheet.pdf");

};