import CaseCard from '@/components/CaseCard';

const cases = [
    { title: 'EcoBeauty Shop', description: 'Магазин косметики с IG-интеграцией.', results: '+2500 посетителей/мес., конверсия 8%.', image: '/images/ecobeauty.jpg' },
    // Добавь остальные 5...
];

export default function Cases() {
    return (
        <section className="py-16 px-4 max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-12">Кейсы</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cases.map((c, i) => (
                    <CaseCard key={i} {...c} />
                ))}
            </div>
        </section>
    );
}