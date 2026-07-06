import InventoryCard from "./InventoryCard";

export default function InventorySection() {

  return (

    <div className="mt-10">

      {/* Masters */}

      <h2 className="text-2xl font-bold text-white">

        Inventory Masters

      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">

        <InventoryCard
          title="Units"
          description="Manage Units"
          icon="📦"
          color="bg-blue-600"
          path="/inventory/units"
        />

        

        <InventoryCard
          title="Godowns"
          description="Warehouses"
          icon="🏬"
          color="bg-orange-600"
          path="/inventory/godowns"
        />

    

      </div>

      {/* Transactions */}

      <h2 className="text-2xl font-bold text-white mt-12">

        Inventory Transactions

      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">

        <InventoryCard
          title="Stock In"
          description="Increase Inventory"
          icon="⬇️"
          color="bg-green-500"
          path="/inventory/stock-in"
        />

        <InventoryCard
          title="Stock Out"
          description="Decrease Inventory"
          icon="⬆️"
          color="bg-red-500"
          path="/inventory/stock-out"
        />

        <InventoryCard
          title="Adjustment"
          description="Adjust Stock"
          icon="⚖️"
          color="bg-yellow-500"
          path="/inventory/adjustment"
        />

        <InventoryCard
          title="Transfer"
          description="Warehouse Transfer"
          icon="🔄"
          color="bg-cyan-600"
          path="/inventory/transfer"
        />

      </div>

      {/* Reports */}

      <h2 className="text-2xl font-bold text-white mt-12">

        Reports

      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">

        <InventoryCard
          title="Inventory Reports"
          description="Stock Summary & Reports"
          icon="📊"
          color="bg-pink-600"
          path="/inventory/reports"
        />

      </div>

    </div>

  );

}