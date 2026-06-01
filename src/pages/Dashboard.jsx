import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
} from "recharts";

import { useState } from "react";

import {
  Thermometer,
  Droplets,
  Wind,
  Bell,
  Database,
  Activity,
  Server,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";
import logo from "../assets/logo.png";

export default function Dashboard() {

  /* ================= DATA BACKEND ================= */

  const backendData = [
    {
      id: "S001",
      nama: "Sensor Suhu A",
      jenis: "Suhu",
      lokasi: "Kandang A",
      status: "Aktif",
      suhu: 30,
      kelembaban: 70,
      amonia: 12,
      latitude: -7.892,
      longitude: 112.667,
    },

    {
      id: "S002",
      nama: "Sensor Kelembaban B",
      jenis: "Kelembaban",
      lokasi: "Kandang B",
      status: "Aktif",
      suhu: 31,
      kelembaban: 75,
      amonia: 10,
      latitude: -7.893,
      longitude: 112.668,
    },

    {
      id: "S003",
      nama: "Sensor Udara C",
      jenis: "Amonia",
      lokasi: "Kandang C",
      status: "Gangguan",
      suhu: 33,
      kelembaban: 80,
      amonia: 25,
      latitude: -7.894,
      longitude: 112.669,
    },
  ];

  const [selectedSensor, setSelectedSensor] =
    useState(backendData[0].id);

  const currentSensor =
    backendData.find(
      (item) => item.id === selectedSensor
    ) || backendData[0];

  const suhu = currentSensor.suhu;
  const kelembaban = currentSensor.kelembaban;
  const amonia = currentSensor.udara;

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENT */}
      <div className="flex-1 p-6 space-y-6">

        {/* ================= HEADER ================= */}
        <div className="flex justify-between items-start">

          {/* LEFT */}
          <div className="space-y-4">

            <div>
              <h1 className="text-3xl font-bold">
                Dashboard
              </h1>

              <p className="text-gray-500">
                Sistem Monitoring Kandang Ternak
              </p>
            </div>

            {/* DROPDOWN SENSOR */}
            <div className="w-[250px]">

              <select
                value={selectedSensor}
                onChange={(e) =>
                  setSelectedSensor(e.target.value)
                }
                className="w-full bg-white border rounded-xl px-4 py-3 shadow"
              >

                {backendData.map((item) => (
                  <option
                    key={item.id}
                    value={item.id}
                  >
                    {item.nama}
                  </option>
                ))}

              </select>

            </div>

          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-end gap-3">

            <div className="flex items-center gap-3">

              {/* NOTIFIKASI */}
              <div className="bg-white p-3 rounded-full shadow cursor-pointer">
                <Bell size={20} />
              </div>

              {/* ADMIN */}
              <div className="bg-white px-4 py-2 rounded-xl shadow flex items-center gap-3">

                <img
                  src={logo}
                  alt="logo"
                  className="w-10 h-10 rounded-full"
                />

                <div>
                  <p className="font-semibold">
                    Admin Backend
                  </p>

                  <p className="text-xs text-gray-500">
                    BBIB Singosari
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ================= CARD ================= */}
        <div className="grid grid-cols-4 gap-6">

          {/* SUHU */}
          <div className="bg-white p-6 rounded-3xl shadow">

            <div className="flex justify-between items-center">
              <h2 className="font-semibold">
                Jumlah Sensor
              </h2>

              <Thermometer size={24} />
            </div>

            <h1 className="text-4xl font-bold mt-4">
              3
            </h1>

            <div className="mt-4 bg-green-100 text-green-700 inline-block px-3 py-1 rounded-full text-sm font-semibold">
              {suhu > 32 ? "Panas" : "Normal"}
            </div>

          </div>

          {/* KELEMBABAN */}
          <div className="bg-white p-6 rounded-3xl shadow">

            <div className="flex justify-between items-center">
              <h2 className="font-semibold">
                Jumlah Kandang
              </h2>

              <Droplets size={24} />
            </div>

            <h1 className="text-4xl font-bold mt-4">
              16
            </h1>

            <div className="mt-4 bg-blue-100 text-blue-700 inline-block px-3 py-1 rounded-full text-sm font-semibold">
              Normal
            </div>

          </div>

          {/* STATUS */}
          <div className="bg-white p-6 rounded-3xl shadow">

            <div className="flex justify-between items-center">
              <h2 className="font-semibold">
                Server Backend
              </h2>

              <Server size={24} />
            </div>

            <h1 className="text-4xl font-bold mt-4">
              Online
            </h1>

            <div className="mt-4 bg-green-100 text-green-700 inline-block px-3 py-1 rounded-full text-sm font-semibold">
              Semua Sistem Aktif
            </div>

            <p className="text-gray-500 text-sm mt-3">
              Database Terhubung
            </p>

          </div>

         {/* PETA */}
    <div className="col-span-2 h-[500px] w-full">
      <MapView
        latitude={currentSensor.latitude}
        longitude={currentSensor.longitude}
        nama={currentSensor.lokasi}
      />
    </div>
    </div>
      </div>

    </div>
  );
}