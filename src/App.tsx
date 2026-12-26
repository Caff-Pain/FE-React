import { Footer } from "./components/layout/Footer";
import { Banner } from "./components/ui/Banner";

export function App() {
  return (
    <>
      <main>
        <Banner>
          <h1 className="mt-4 text-xl font-bold">아까 마신 커피까지 세어서, 다음 한 잔을 골라요</h1>
        </Banner>
      </main>
      <Footer />
    </>
  );
}
