import AsciiModel from "./components/AsciiModel";
import FadeInSection from "./components/FadeInSection";

export default function Home() {
  return (
    <div className="w-full bg-black">
      <section className="snap-start snap-always h-screen w-full flex justify-center items-center relative">
        <AsciiModel
          modelPath="/model/mushroom.glb"
          height="100vh"
          rotationSpeed={0.002}
          enableControls
          className="absolute inset-0 pl-30"
        />
      </section>

      <FadeInSection className="snap-start snap-always text-white bg-black h-screen w-full flex justify-center items-center">
        <h1 className="text-[600px] text-white relative z-10">ЧУДЕСА</h1>
      </FadeInSection>

      <FadeInSection className="snap-start snap-always text-white bg-black h-screen w-full flex justify-center items-center">
        <div className="flex flex-col">
          <h1 className="text-9xl">Цифровая архитектура</h1>
          <p className="text-6xl">
            Собрать смыслы в конструкцию, проектируем каркас, который становится
            опорой
          </p>
        </div>
      </FadeInSection>

      <FadeInSection className="snap-start snap-always text-white bg-black h-screen w-full flex justify-center items-center">
        <div className="flex flex-col">
          <h1 className="text-9xl">Волны спроса</h1>
          <p className="text-6xl">
            Маркетинг, чтобы ваш сигнал становился ответом на вопрос, ещё не
            заданный вслух
          </p>
        </div>
      </FadeInSection>

      <FadeInSection className="snap-start snap-always text-white bg-black h-screen w-full flex justify-center items-center">
        <div className="flex flex-col">
          <h1 className="text-9xl">Проекции смыслов</h1>
          <p className="text-6xl">
            Превращаем идеи в форму, Делаем видимым то, что всегда было внутри
          </p>
        </div>
      </FadeInSection>

      <FadeInSection className="snap-start snap-always text-white bg-black h-screen w-full flex justify-center items-center">
        <div className="flex flex-col">
          <h1 className="text-9xl">Точка опоры</h1>
          <p className="text-6xl">
            Стратегия и консалтинг, когда опираться можно только на смыслы
          </p>
        </div>
      </FadeInSection>
    </div>
  );
}
