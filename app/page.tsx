import { BookOpen, ClipboardList, Download, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

const features = [
  {
    icon: ClipboardList,
    title: "Manuel haftalık plan",
    description: "2-6 gün seç, her güne isim ver ve hareketleri detaylarıyla ekle."
  },
  {
    icon: SlidersHorizontal,
    title: "Düzenlenebilir hareketler",
    description: "Set, tekrar, dinlenme, ağırlık notu ve teknik notu aynı ekranda yönet."
  },
  {
    icon: BookOpen,
    title: "Egzersiz kütüphanesi",
    description: "Kas grubuna göre filtrelenen açıklamalı statik egzersiz verisi."
  },
  {
    icon: Download,
    title: "Kaydet ve dışa aktar",
    description: "Programı localStorage'a kaydet, kopyala veya PDF olarak indir."
  }
];

export default function Home() {
  return (
    <main className="page-shell">
      <Hero />

      <section className="py-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950 sm:text-3xl">Özellikler</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Araç otomatik program vermekle sınırlı değil; asıl akış kendi planını kurmak için.
            </p>
          </div>
          <Button asChild variant="secondary">
            <Link href="/exercises">Egzersiz kütüphanesi</Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                  <feature.icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-base">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-10">
        <h2 className="text-2xl font-semibold text-slate-950 sm:text-3xl">Nasıl çalışır?</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {[
            ["1", "Mod seç", "Boş manuel planla başla veya otomatik öneriyi düzenlenebilir hale getir."],
            ["2", "Hareketleri kur", "Kas grubuna göre filtrele, hareket ekle, özel egzersiz yaz ve sırala."],
            ["3", "Programı sakla", "Haftalık planı localStorage'a kaydet, kopyala veya PDF olarak indir."]
          ].map(([step, title, description]) => (
            <Card key={step}>
              <CardContent className="p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-orange-100 text-lg font-bold text-orange-700">
                  {step}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
