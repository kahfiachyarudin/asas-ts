import { z } from "zod";

export const SERTIFIKASI_OPTIONS = [
  "Frontend Web",
  "Backend API",
  "UI/UX Design",
] as const;

export const TOOLS_OPTIONS = [
  "VS Code",
  "Git/GitHub",
  "Figma",
  "Postman",
] as const;

export const Schema = z.object({
  nama: z
    .string()
    .min(1, "Nama lengkap wajib diisi")
    .min(3, "Nama minimal 3 karakter"),

  nis: z.number({ error: "NIS wajib diisi" }).min(100, "NIS minimal 100"),

  umur: z
    .number({ error: "Umur wajib diisi" })
    .min(15, "Umur minimal 15 tahun")
    .max(20, "Umur maksimal 20 tahun"),

  jenisKelamin: z.enum(["Laki-laki", "Perempuan"], {
    error: "Pilih jenis kelamin",
  }),

  bidangSertifikasi: z.enum(SERTIFIKASI_OPTIONS, {
    error: "Pilih bidang sertifikasi",
  }),

  tools: z.array(z.enum(TOOLS_OPTIONS)).min(1, "Pilih minimal 1 tools"),

  setuju: z.boolean().refine((val) => val === true, {
    message: "Anda harus menyetujui tata tertib",
  }),
});

export type SantriFormData = z.infer<typeof Schema>;