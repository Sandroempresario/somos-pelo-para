import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Videos(){
  const items = [
    { title: "Boas-vindas do Allen", url: "https://www.youtube.com/embed/VIDEO_ID_1" },
    { title: "Como participar do SPP", url: "https://www.youtube.com/embed/VIDEO_ID_2" },
    { title: "Como abrir um núcleo local", url: "https://www.youtube.com/embed/VIDEO_ID_3" },
  ];
  return (
    <>
      <Header />
      <section className="section">
        <div className="container-p">
          <h1 className="h1">Vídeos instrucionais</h1>
          <p className="p-lg mt-3">Conteúdo guiado para novos membros e lideranças locais.</p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {items.map((v)=> (
              <div key={v.title} className="card p-3">
                <div className="aspect-video rounded-xl overflow-hidden bg-neutral-100">
                  {/* troque os IDs pelos vídeos reais */}
                  <iframe className="w-full h-full" src={v.url} title={v.title} allowFullScreen />
                </div>
                <div className="font-semibold mt-3">{v.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
