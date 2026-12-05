import { Logo } from "../Logo";
import { HeaderActions } from "../HeaderActions";
import { ProductTabs } from "../ProductTabs";

/**
 * Ana sayfa başlığı: solda logo, ortada ürün sekmeleri (Vliegtickets · Auto huren), sağda ülke · dil · para birimi.
 */
export function HomeHeader() {
  return (
    <>
      <header className="mx-auto hidden max-w-page items-center justify-between gap-4 px-6 py-[22px] md:flex">
        <Logo tight />
        <ProductTabs />
        <HeaderActions />
      </header>
      <header className="flex flex-col gap-3 px-5 pt-5 md:hidden">
        <div className="flex items-center justify-between">
          <Logo compact />
          <HeaderActions compact />
        </div>
        <div className="flex justify-start">
          <ProductTabs compact />
        </div>
      </header>
    </>
  );
}
