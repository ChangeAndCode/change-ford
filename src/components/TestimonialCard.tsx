import Image from 'next/image';

interface TestimonialCardProps {
  nombre: string;
  cargo: string;
  empresa: string;
  testimonio: string;
  imagen: string;
}

export default function TestimonialCard({ 
  nombre, 
  cargo, 
  empresa, 
  testimonio, 
  imagen 
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-[#6B8CFF]">
      <div className="flex items-center mb-4">
        <Image 
          src={imagen} 
          alt={nombre} 
          width={64}
          height={64}
          className="avatar avatar-lg ring-2 ring-[#D6FF1E]" 
        />
        <div className="ml-4">
          <h4 className="font-bold text-[#7B5FFF]">{nombre}</h4>
          <p className="text-sm text-[#7B5FAF]">{cargo} en {empresa}</p>
        </div>
      </div>
      <p className="text-black italic">&ldquo;{testimonio}&rdquo;</p>
    </div>
  );
}
