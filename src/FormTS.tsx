import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Schema,
  SERTIFIKASI_OPTIONS,
  TOOLS_OPTIONS,
  type SantriFormData,
} from "./schema/Schema";

export default function FormTS() {
  const [dataSantri, setDataSantri] = useState<SantriFormData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<SantriFormData>({
    resolver: zodResolver(Schema),
    mode: "onChange",
    defaultValues: {
      nama: "",
      nis: undefined,
      umur: undefined,
      jenisKelamin: undefined,
      bidangSertifikasi: undefined,
      tools: [],
      setuju: false,
    },
  });

  const onSubmit = (data: SantriFormData) => {
    console.log(data);
    setDataSantri(data);
  };

  const inputClass =
    "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

  const labelClass =
    "block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5";

  const errorClass = "text-red-500 text-xs mt-1 font-medium";

  return (<div className="max-w-md mx-auto my-10 rounded-2xl bg-white border border-slate-200 shadow-md overflow-hidden">
  <div className="bg-indigo-600 px-7 py-7">
    <h1 className="text-2xl font-bold text-white">
      Form Pendaftaran Sertifikasi Santri
    </h1>
    <p className="mt-2 text-sm text-indigo-100">
      Silakan lengkapi data diri untuk mengikuti program sertifikasi.
    </p>
  </div>

  <div className="p-7">
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <label className={labelClass}>Nama Lengkap</label>
        <input
          type="text"
          placeholder="Masukkan nama lengkap"
          className={inputClass}
          {...register("nama")}
        />
        {errors.nama && <p className={errorClass}>{errors.nama.message}</p>}
      </div>

      <div>
        <label className={labelClass}>NIS</label>
        <input
          type="number"
          placeholder="Minimal 100"
          className={inputClass}
          {...register("nis", { valueAsNumber: true })}
        />
        {errors.nis && <p className={errorClass}>{errors.nis.message}</p>}
      </div>

      <div>
        <label className={labelClass}>Umur</label>
        <input
          type="number"
          placeholder="15 - 20 tahun"
          className={inputClass}
          {...register("umur", { valueAsNumber: true })}
        />
        {errors.umur && <p className={errorClass}>{errors.umur.message}</p>}
      </div>

      <div>
        <label className={labelClass}>Jenis Kelamin</label>
        <div className="flex gap-6 mt-2">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="radio"
              value="Laki-laki"
              className="accent-indigo-600"
              {...register("jenisKelamin")}
            />
            Laki-laki
          </label>

          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="radio"
              value="Perempuan"
              className="accent-indigo-600"
              {...register("jenisKelamin")}
            />
            Perempuan
          </label>
        </div>
        {errors.jenisKelamin && (
          <p className={errorClass}>{errors.jenisKelamin.message}</p>
        )}
      </div>

      <div>
        <label className={labelClass}>Bidang Sertifikasi</label>
        <select
          className={`${inputClass} cursor-pointer`}
          {...register("bidangSertifikasi")}
        >
          <option value="">-- Pilih Bidang Sertifikasi --</option>
          {SERTIFIKASI_OPTIONS.map((bidang) => (
            <option key={bidang} value={bidang}>
              {bidang}
            </option>
          ))}
        </select>
        {errors.bidangSertifikasi && (
          <p className={errorClass}>{errors.bidangSertifikasi.message}</p>
        )}
      </div>

      <div>
        <label className={labelClass}>Tools yang Dikuasai</label>
        <div className="flex flex-wrap gap-3 mt-2">
          {TOOLS_OPTIONS.map((tool) => (
            <label
              key={tool}
              className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-indigo-50"
            >
              <input
                type="checkbox"
                value={tool}
                className="accent-indigo-600"
                {...register("tools")}
              />
              {tool}
            </label>
          ))}
        </div>
        {errors.tools && <p className={errorClass}>{errors.tools.message}</p>}
      </div>

      <div>
        <label className="flex items-center gap-3 text-sm text-slate-700 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 cursor-pointer">
          <input
            type="checkbox"
            className="accent-indigo-600"
            {...register("setuju")}
          />
          Saya menyetujui tata tertib
        </label>
        {errors.setuju && (
          <p className={errorClass}>{errors.setuju.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={!isValid}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold transition hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed"
      >
        Kirim Pendaftaran
      </button>
    </form>

    {dataSantri && (
      <div className="mt-7 border border-emerald-200 bg-emerald-50 rounded-xl p-5">
        <h2 className="font-bold text-lg text-emerald-700 mb-4">
          Pendaftaran Berhasil
        </h2>

        <dl className="text-sm text-slate-700 space-y-3">
          <div className="flex">
            <dt className="w-32 font-semibold text-slate-500">Nama</dt>
            <dd>: {dataSantri.nama}</dd>
          </div>

          <div className="flex">
            <dt className="w-32 font-semibold text-slate-500">NIS</dt>
            <dd>: {dataSantri.nis}</dd>
          </div>

          <div className="flex">
            <dt className="w-32 font-semibold text-slate-500">Umur</dt>
            <dd>: {dataSantri.umur} tahun</dd>
          </div>

          <div className="flex">
            <dt className="w-32 font-semibold text-slate-500">Jenis Kelamin</dt>
            <dd>: {dataSantri.jenisKelamin}</dd>
          </div>

          <div className="flex">
            <dt className="w-32 font-semibold text-slate-500">Sertifikasi</dt>
            <dd>: {dataSantri.bidangSertifikasi}</dd>
          </div>

          <div className="flex">
            <dt className="w-32 font-semibold text-slate-500">Tools</dt>
            <dd>: {dataSantri.tools.join(", ")}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => {
            setDataSantri(null);
            reset();
          }}
          className="mt-5 text-sm font-semibold text-emerald-700 underline hover:text-emerald-900"
        >
          Isi form baru
        </button>
      </div>
    )}
  </div>
</div>);
}
