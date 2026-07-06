// Voucher Configuration

export const voucherConfig = {

  payment: {

    title: "Payment Voucher",

    createButton: "+ Create Payment",

    searchPlaceholder: "Search Payment...",

    statsTitle: "Today's Payments",

    columns: [

      {
        key: "amount",
        label: "Amount",
      },

      {
        key: "ledger",
        label: "Ledger",
      },

      {
        key: "narration",
        label: "Narration",
      },

    ],

    fields: [

      {
        name: "ledger_id",
        label: "Bank Ledger",
        type: "select",
      },

      {
        name: "amount",
        label: "Amount",
        type: "number",
      },

      {
        name: "narration",
        label: "Narration",
        type: "textarea",
      },

    ],

  },

  receipt: {

    title: "Receipt Voucher",

    createButton: "+ Create Receipt",

    searchPlaceholder: "Search Receipt...",

    statsTitle: "Today's Receipts",

    columns: [

      {
        key: "amount",
        label: "Amount",
      },

      {
        key: "ledger",
        label: "Ledger",
      },

      {
        key: "narration",
        label: "Narration",
      },

    ],

    fields: [

      {
        name: "ledger_id",
        label: "Customer Ledger",
        type: "select",
      },

      {
        name: "amount",
        label: "Amount",
        type: "number",
      },

      {
        name: "narration",
        label: "Narration",
        type: "textarea",
      },

    ],

  },

  contra: {

    title: "Contra Voucher",

    createButton: "+ Create Contra",

    searchPlaceholder: "Search Contra...",

    statsTitle: "Today's Contra",

    columns: [

      {
        key: "amount",
        label: "Amount",
      },

      {
        key: "from_ledger",
        label: "From",
      },

      {
        key: "to_ledger",
        label: "To",
      },

    ],

    fields: [

      {
        name: "from_ledger",
        label: "From Ledger",
        type: "select",
      },

      {
        name: "to_ledger",
        label: "To Ledger",
        type: "select",
      },

      {
        name: "amount",
        label: "Amount",
        type: "number",
      },

    ],

  },

  journal: {

    title: "Journal Voucher",

    createButton: "+ Create Journal",

    searchPlaceholder: "Search Journal...",

    statsTitle: "Today's Journal",

    columns: [

      {
        key: "amount",
        label: "Amount",
      },

      {
        key: "ledger",
        label: "Ledger",
      },

      {
        key: "narration",
        label: "Narration",
      },

    ],

    fields: [

      {
        name: "ledger_id",
        label: "Ledger",
        type: "select",
      },

      {
        name: "amount",
        label: "Amount",
        type: "number",
      },

      {
        name: "narration",
        label: "Narration",
        type: "textarea",
      },

    ],

  },

  purchase: {

    title: "Purchase Voucher",

    createButton: "+ Create Purchase",

    searchPlaceholder: "Search Purchase...",

    statsTitle: "Today's Purchases",

    columns: [

      {
        key: "amount",
        label: "Amount",
      },

      {
        key: "supplier",
        label: "Supplier",
      },

      {
        key: "narration",
        label: "Narration",
      },

    ],

    fields: [

      {
        name: "supplier_id",
        label: "Supplier",
        type: "select",
      },

      {
        name: "amount",
        label: "Amount",
        type: "number",
      },

      {
        name: "narration",
        label: "Narration",
        type: "textarea",
      },

    ],

  },

  sales: {

    title: "Sales Voucher",

    createButton: "+ Create Sale",

    searchPlaceholder: "Search Sale...",

    statsTitle: "Today's Sales",

    columns: [

      {
        key: "amount",
        label: "Amount",
      },

      {
        key: "customer",
        label: "Customer",
      },

      {
        key: "narration",
        label: "Narration",
      },

    ],

    fields: [

      {
        name: "customer_id",
        label: "Customer",
        type: "select",
      },

      {
        name: "amount",
        label: "Amount",
        type: "number",
      },

      {
        name: "narration",
        label: "Narration",
        type: "textarea",
      },

    ],

  },

};