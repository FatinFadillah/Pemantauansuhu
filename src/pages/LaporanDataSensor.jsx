import Sidebar from "../components/Sidebar";
import ExcelJS from "exceljs";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function LaporanDataSensor() {

  const dataKandang = [
    { kandang: "Kandang 1", suhu: "30.2", kelembaban: "67", status: "Baik" },
    { kandang: "Kandang 2", suhu: "29.7", kelembaban: "64", status: "Baik" },
    { kandang: "Kandang 3", suhu: "31.4", kelembaban: "72", status: "Warning" },
  ];

  // ================= DOWNLOAD EXCEL =================
  const downloadExcel = async () => {

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Laporan Sensor");

    sheet.columns = [
      { header: "Kandang", key: "kandang", width: 20 },
      { header: "Suhu", key: "suhu", width: 10 },
      { header: "Kelembaban", key: "kelembaban", width: 15 },
      { header: "Status", key: "status", width: 15 },
    ];

    dataKandang.forEach((item) => {
      sheet.addRow(item);
    });

    const buffer = await workbook.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan-data-sensor.xlsx";
    a.click();
  };

  // ================= DOWNLOAD PDF =================
  const downloadPDF = () => {

    const doc = new jsPDF();

    doc.text("Laporan Data Sensor Kandang", 14, 10);

    const tableColumn = [
      "Kandang",
      "Suhu",
      "Kelembaban",
      "Status",
    ];

    const tableRows = dataKandang.map((item) => [
      item.kandang,
      item.suhu + "°C",
      item.kelembaban + "%",
      item.status,
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.save("laporan-data-sensor.pdf");
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-6">

        {/* FILTER LAPORAN */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 mb-6">

          <h2 className="text-2xl font-bold text-gray-800">
            Laporan Data Sensor
          </h2>

          <p className="text-gray-500 text-sm mt-1 mb-5">
            Unduh dan cetak laporan data lingkungan
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            {/* PILIH KANDANG */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Pilih Kandang
              </label>

              <select className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500">
                <option>Semua Kandang</option>
                <option>Kandang 1</option>
                <option>Kandang 2</option>
                <option>Kandang 3</option>
              </select>
            </div>

            {/* TANGGAL MULAI */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Tanggal Mulai
              </label>

              <input
                type="date"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* TANGGAL AKHIR */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Tanggal Akhir
              </label>

              <input
                type="date"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* BUTTON TAMPILKAN */}
            <div className="flex items-end">

              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-md transition">
                Tampilkan
              </button>

            </div>

          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">

          <table className="w-full border-collapse">

            <thead className="bg-green-600 text-white">
              <tr>
                <th className="px-4 py-4 text-left">Kandang</th>
                <th className="px-4 py-4 text-center">Suhu</th>
                <th className="px-4 py-4 text-center">Kelembaban</th>
                <th className="px-4 py-4 text-center">Status</th>
              </tr>
            </thead>

            <tbody>
              {dataKandang.map((item, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="px-4 py-4">
                    {item.kandang}
                  </td>

                  <td className="px-4 py-4 text-center">
                    {item.suhu}°C
                  </td>

                  <td className="px-4 py-4 text-center">
                    {item.kelembaban}%
                  </td>

                  <td className="px-4 py-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        item.status === "Baik"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* BUTTON DOWNLOAD */}
        <div className="flex justify-end gap-4 mt-6">

          <button
            onClick={downloadExcel}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold shadow-md"
          >
            Download Excel
          </button>

          <button
            onClick={downloadPDF}
            className="bg-green-800 hover:bg-green-900 text-white px-5 py-3 rounded-xl font-semibold shadow-md"
          >
            Download PDF
          </button>

        </div>

      </div>
    </div>
  );
}