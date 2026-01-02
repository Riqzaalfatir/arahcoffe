import { daftarTestimoni } from "../data/testimoni"
import TestimonialCard from "./TestimonialCard"


const Testimoni = () => {
  return (
    <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Testimoni Pengunjung</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {daftarTestimoni.map((item) => (
                    <TestimonialCard key={item.id} data={item} />
                ))}
            </div>
        </div>
    </section>
  )
}

export default Testimoni
