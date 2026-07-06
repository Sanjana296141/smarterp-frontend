import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/* ==========================================
   PRINT PROFIT & LOSS
========================================== */

export const printProfitLoss = (report) => {

  const printWindow = window.open("", "", "width=1000,height=800");

  printWindow.document.write(`
  <html>

  <head>

    <title>Profit & Loss Report</title>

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

        padding:12px;

        border:1px solid #ccc;

      }

      td:last-child{

        text-align:right;

      }

      tfoot td{

        font-weight:bold;

        background:#f4f4f4;

      }

      .profit{

        color:green;

        font-weight:bold;

      }

      .loss{

        color:red;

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

    <h2>Profit & Loss Statement</h2>

    <table>

      <thead>

        <tr>

          <th>Particular</th>

          <th>Amount</th>

        </tr>

      </thead>

      <tbody>

        <tr>

          <td>Total Sales</td>

          <td>₹ ${Number(report.total_sales).toLocaleString()}</td>

        </tr>

        <tr>

          <td>Total Purchase</td>

          <td>₹ ${Number(report.total_purchase).toLocaleString()}</td>

        </tr>

      </tbody>

      <tfoot>

        <tr>

          <td>Net Profit / Loss</td>

          <td class="${report.profit >= 0 ? "profit" : "loss"}">

            ₹ ${Number(report.profit).toLocaleString()}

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



/* ==========================================
   DOWNLOAD PDF
========================================== */

export const downloadProfitLossPDF = (report) => {

  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.text("SmartERP", 14, 18);

  doc.setFontSize(16);
  doc.text("Profit & Loss Statement", 14, 30);

  doc.setFontSize(10);

  doc.text(

    `Generated : ${new Date().toLocaleString()}`,

    14,

    38

  );

  autoTable(doc, {

    startY: 48,

    head: [

      [

        "Particular",

        "Amount"

      ]

    ],

    body: [

      [

        "Total Sales",

        `₹ ${Number(report.total_sales).toLocaleString()}`

      ],

      [

        "Total Purchase",

        `₹ ${Number(report.total_purchase).toLocaleString()}`

      ]

    ],

    foot: [

      [

        "Net Profit / Loss",

        `₹ ${Number(report.profit).toLocaleString()}`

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

      fillColor:

      report.profit >= 0

      ? [22,163,74]

      : [220,38,38]

    }

  });

  doc.save("ProfitLossReport.pdf");

};