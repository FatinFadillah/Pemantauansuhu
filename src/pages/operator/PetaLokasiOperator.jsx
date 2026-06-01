import SidebarOperator from "../../components/SidebarOperator";
import PetaMapOperator from "../../components/PetaMapOperator";

export default function PetaLokasiOperator() {

  const data = [
    {
      nama: "Kandang 1",
      latitude: -7.899,
      longitude: 112.667,
      status: "Aktif",
      jumlah: 10,
    },
    {
      nama: "Kandang 2",
      latitude: -7.902,
      longitude: 112.670,
      status: "Aktif",
      jumlah: 12,
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">

      <SidebarOperator />

      <div className="flex-1 p-6">

        <h1 className="text-2xl font-bold mb-4">
          Peta Lokasi Kandang Operator
        </h1>

        <PetaMapOperator data={data} />

      </div>

    </div>
  );
}