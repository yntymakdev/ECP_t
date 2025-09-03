"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import phone_1 from "./images/photo_2025-09-03_14-54-14-removebg-preview.png";
import phone_2 from "./images/photo_2025-09-03_14-54-17-removebg-preview.png";
import phone_3 from "./images/photo_2025-09-03_14-54-19-removebg-preview.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
};

const Main = () => {
  return (
    <section className="py-12">
      <div className="container mx-auto text-center">
        <motion.h1
          className="text-3xl font-bold mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Как выйти из аккаунта или удалить аккаунт?
        </motion.h1>

        <div className="flex justify-center items-start gap-16 flex-wrap">
          <motion.div
            className="flex flex-col items-center max-w-[300px]"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-[#F5F5F5] w-[300px] h-[300px] rounded-xl relative overflow-hidden flex justify-center">
              <Image src={phone_1} alt="image" width={200} height={200} quality={80} className="absolute top-[-1px]" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Шаг 1</h3>
            <p className="text-gray-600">Нажмите на иконку выхода в правом верхнем углу экрана</p>
          </motion.div>

          <motion.div
            className="flex flex-col items-center max-w-[300px]"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-[#F5F5F5] w-[300px] h-[300px] rounded-xl relative overflow-hidden flex justify-center">
              <Image src={phone_2} alt="image" width={200} height={200} quality={80} className="absolute top-[-1px]" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Шаг 2</h3>
            <p className="text-gray-600">
              В открывшемся меню выберите нужное действие:{" "}
              <span className="text-red-600 font-bold">«Выйти из аккаунта» или «Удалить аккаунт»</span>.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col items-center max-w-[300px]"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-[#F5F5F5] w-[300px] h-[300px] rounded-xl relative overflow-hidden flex justify-center">
              <Image src={phone_3} alt="image" width={200} height={200} quality={80} className="absolute top-[-1px]" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Шаг 3</h3>
            <p className="text-gray-600">
              При удалении система запросит подтверждение, чтобы избежать случайного удаления.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Main;
