import SidebarOperator from "../../components/SidebarOperator";
import ExcelJS from "exceljs";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function LaporanDataSensorOperator() {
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
    a.download = "laporan-data-sensor-operator.xlsx";
    a.click();

    window.URL.revokeObjectURL(url);
  };

  // ================= DOWNLOAD PDF =================
  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.text("Laporan Data Sensor Operator", 14, 10);

    const tableColumn = ["Kandang", "Suhu", "Kelembaban", "Status"];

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

    doc.save("laporan-data-sensor-operator.pdf");
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR OPERATOR */}
      <SidebarOperator />

      {/* CONTENT */}
      <div className="flex-1 p-6">

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Laporan Data Sensor Operator
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Monitoring kondisi suhu dan kelembaban kandang
          </p>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-200">

          <table className="w-full text-sm">

            <thead className="bg-green-600 text-white">
              <tr>
                <th className="p-4 text-left">Kandang</th>
                <th className="p-4 text-center">Suhu</th>
                <th className="p-4 text-center">Kelembaban</th>
                <th className="p-4 text-center">Status</th>
              </tr>
            </thead>

            <tbody>
              {dataKandang.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-6 text-gray-500">
                    Tidak ada data laporan
                  </td>
                </tr>
              )}

              {dataKandang.map((item, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">

                  <td className="p-4">{item.kandang}</td>

                  <td className="p-4 text-center">{item.suhu}°C</td>

                  <td className="p-4 text-center">{item.kelembaban}%</td>

                  <td className="p-4 text-center">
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