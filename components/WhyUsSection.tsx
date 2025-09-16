import React from "react";
import Image from "next/image";
import whyUsImage from "@/public/images/whyUs.jpg";

export default function WhyUsSection() {
  return (
    <section className="bg-white py-12 md:py-16" dir="rtl">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* العنوان */}
        <header className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#003570] inline-flex items-center justify-center gap-3">
            <Image src="/منصة.svg" alt="منصّة" width={120} height={36} className="h-8 w-auto" />
          </h2>
          <Image
            src="/Vector%2019.svg"
            alt=""
            width={100}
            height={12}
            aria-hidden="true"
            className="mx-auto mt-4 h-3 w-auto"
          />
        </header>

        {/* المحتوى الرئيسي */}
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-white">
          {/* صورة */}
          <figure className="relative w-full h-80 sm:h-96 md:h-auto min-h-[360px]">
            <Image src={whyUsImage} alt="عيادة مجهّزة بالكامل" fill className="object-cover" priority />
          </figure>

          {/* النص */}
          <div className="bg-blue-600 text-white p-6 sm:p-8 md:p-12 flex flex-col justify-center">
            <div className="text-lg md:text-xl leading-8 md:leading-9 space-y-4">
              <p>
                نحن نجهز العيادة لك في لحظة
                <br />
                تتمتع معنا دنت بخبرة كبيرة في تقديم المشورة والدعم المهني في فتح
                عيادة أو توسيع عيادة موجودة.
              </p>
              <p>
                بعد اجتماع للتعرف عليك وفهم احتياجاتك، يقوم فريق المبيعات الماهر
                لدينا (المساعدون وأطباء الأسنان المحترفون) بإعداد عرض أسعار لك يضم
                جميع المعدات / الملحقات / المواد اللازمة لإعداد العيادة وبدء
                تشغيلها.
              </p>
              <p>
                عرض السعر خاص ولمرة واحدة لافتتاح العيادة.
                <br />
                سيرافقك وكيل دائم طوال العملية وبالطبع سيبقى بجانبك أثناء العمل
                اليومي والتأكد من تقديم أفضل خدمة لك بشكل احترافي وخبرة كبيرة.
              </p>
            </div>

            <div className="mt-6">
              <button className="press-grow press-offwhite inline-flex items-center justify-center gap-2 text-[18px] md:text-2xl w-full sm:w-56 bg-white text-black font-medium px-5 py-3 rounded-lg shadow-md hover:bg-gray-100 transition">
                اضغط هنا للمزيد
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
