import AcercaDe from '@/components/section/acerca-de/acerca-de-nosotros';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
    title: "Nuestra historia y filosofía botánica",
    description:
        "Conoce la historia de Claurea y cómo combinamos conocimientos de química e ingredientes botánicos para crear fórmulas de cuidado personal.",
    path: "/page/acerca-de",
});

export default function Acercadepage() {

    return (
        <>
            <AcercaDe />
        </>
    );
}