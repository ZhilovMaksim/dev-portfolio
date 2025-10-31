import Image from 'next/image';

interface CaseProps {
    title: string;
    description: string;
    results: string;
    image: string; // path to /public/images/
}

export default function CaseCard({ title, description, results, image }: CaseProps) {
    return (
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <Image src={image} alt={title} width={800} height={400} className="w-full h-48 object-cover" />
            <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{title}</h3>
                <p className="mb-4">{description}</p>
                <p className="font-semibold text-primary">{results}</p>
            </div>
        </div>
    );
}