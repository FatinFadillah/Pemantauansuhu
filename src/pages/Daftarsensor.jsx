import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { Pencil, Trash2, Plus, X } from "lucide-react";

export default function DaftarSensor() {

  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  // DATA SENSOR
  const [data, setData] = useState(() => {

    const saved =
      localStorage.getItem("daftarsensor");

    if (saved) {
      return JSON.parse(saved);
    }

    return [
      {
        id: "S001",
        lokasi: "Kandang A",
      },

      {
        id: "S002",
        lokasi: "Kandang B",
      },

      {
        id: "S003",
        lokasi: "Kandang Hospital",
      },
    ];
  });

  // FORM
  const [form, setForm] = useState({
    id: "",
    lokasi: "",
  });

  // SIMPAN KE LOCAL STORAGE
  useEffect(() => {

    localStorage.setItem(
      "daftarsensor",
      JSON.stringify(data)
    );

  }, [data]);

  // HANDLE INPUT
  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SUBMIT
  const handleSubmit = (e) => {

    e.preventDefault();

    // EDIT
    if (editIndex !== null) {

      const updated = [...data];

      updated[editIndex] = form;

      setData(updated);

    } else {

      // TAMBAH DATA
      setData([form, ...data]);
    }

    // RESET
    setForm({
      id: "",
      lokasi: "",
    });

    setEditIndex(null);
    setShowModal(false);
  };

  // EDIT
  const handleEdit = (index) => {

    setForm(data[index]);

    setEditIndex(index);

    setShowModal(true);
  };

  // DELETE
  const handleDelete = (index) => {

    const filtered =
      data.filter((_, i) => i !== index);

    setData(filtered);
  };

  // PAGINATION
  const perPage = 5;

  const start =
    (page - 1) * perPage;

  const currentData =
    data.slice(start, start + perPage);

  const totalPage =
    Math.ceil(data.length / perPage);

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENT */}
      <div className="flex-1 p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">

          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Daftar Sensor
            </h1>

            <p className="text-gray-500">
              Kelola data sensor
            </p>
          </div>

          {/* BUTTON TAMBAH */}
          <button
            onClick={() => {
              setShowModal(true);
              setEditIndex(null);
            }}
            className="bg-green-700 hover:bg-green-800 text-white px-4 py-3 rounded-xl flex items-center gap-2 shadow-md"
          >
            <Plus size={18} />
            Tambah Sensor
          </button>

        </div>

        {/* TABLE */}
        <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-200">

          <table className="w-full text-sm text-gray-700">

            {/* HEADER */}
            <thead className="bg-gray-100">

              <tr>

                <th className="py-5 px-4 text-center font-bold">
                  ID Sensor
                </th>

                <th className="py-5 px-4 text-center font-bold">
                  Lokasi
                </th>

                <th className="py-5 px-4 text-center font-bold">
                  Aksi
                </th>

              </tr>

            </thead>

            {/* BODY */}
            <tbody>

              {currentData.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    className="text-center py-10 text-gray-500"
                  >
                    Belum ada data sensor
                  </td>
                </tr>
              )}

              {currentData.map((item, index) => (

                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition"
                >

                  {/* ID */}
                  <td className="py-5 px-4 text-center">
                    {item.id}
                  </td>

                  {/* LOKASI */}
                  <td className="py-5 px-4 text-center">
                    {item.lokasi}
                  </td>

                  {/* AKSI */}
                  <td className="py-5 px-4">

                    <div className="flex justify-center items-center gap-4">

                      {/* EDIT */}
                      <button
                        onClick={() =>
                          handleEdit(start + index)
                        }
                        className="text-blue-600 hover:scale-110 transition"
                      >
                        <Pencil size={20} />
                      </button>

                      {/* DELETE */}
                      <button
                        onClick={() =>
                          handleDelete(start + index)
                        }
                        className="text-red-600 hover:scale-110 transition"
                      >
                        <Trash2 size={20} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="flex justify-center gap-2 mt-6">

          {Array.from(
            { length: totalPage },
            (_, i) => i + 1
          ).map((p) => (

            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-4 py-2 rounded-lg ${
                page === p
                  ? "bg-green-700 text-white"
                  : "bg-white border"
              }`}
            >
              {p}
            </button>

          ))}

        </div>

      </div>

      {/* MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white p-5 rounded-2xl w-[400px] relative">

            {/* CLOSE */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4"
            >
              <X />
            </button>

            {/* TITLE */}
            <h2 className="text-xl font-bold mb-5">

              {editIndex !== null
                ? "Edit Sensor"
                : "Tambah Sensor"}

            </h2>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              {/* ID */}
              <div>

                <label className="block mb-2 font-medium text-gray-700">
                  ID Sensor
                </label>

                <input
                  type="text"
                  name="id"
                  value={form.id}
                  onChange={handleChange}
                  placeholder="Masukkan ID Sensor"
                  className="w-full border border-gray-300 p-3 rounded-xl"
                  required
                />

              </div>

              {/* LOKASI */}
              <div>

                <label className="block mb-2 font-medium text-gray-700">
                  Lokasi
                </label>

                <input
                  type="text"
                  name="lokasi"
                  value={form.lokasi}
                  onChange={handleChange}
                  placeholder="Masukkan Lokasi"
                  className="w-full border border-gray-300 p-3 rounded-xl"
                  required
                />

              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold"
              >
                {editIndex !== null
                  ? "Update"
                  : "Simpan"}
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}