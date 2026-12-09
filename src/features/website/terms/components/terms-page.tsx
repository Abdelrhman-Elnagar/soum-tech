import { termsSections } from "../data/terms.data";
import type { TermsBlock } from "../types/terms.types";

const emailPattern = /([\w.+-]+@[\w-]+\.[\w.-]+)/g;

// بيحوّل أي إيميل داخل النص لرابط mailto
function RichText({ text }: { text: string }) {
  const parts = text.split(emailPattern);

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <a
            key={index}
            href={`mailto:${part}`}
            dir="ltr"
            className="font-semibold text-[#EEA820] hover:underline"
          >
            {part}
          </a>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function Block({ block }: { block: TermsBlock }) {
  switch (block.type) {
    case "subheading":
      return (
        <h3 className="pt-1 text-[13px] font-bold text-[#101D3A]">
          {block.text}
        </h3>
      );

    case "list":
      return (
        <ul className="list-disc space-y-2 ps-5 marker:text-[#EEA820]">
          {block.items.map((item, index) =>
            typeof item === "string" ? (
              <li key={index}>
                <RichText text={item} />
              </li>
            ) : (
              <li key={index}>
                <RichText text={item.text} />

                <ul className="mt-2 list-[circle] space-y-2 ps-5 marker:text-[#EEA820]">
                  {item.children.map((child, childIndex) => (
                    <li key={childIndex}>
                      <RichText text={child} />
                    </li>
                  ))}
                </ul>
              </li>
            ),
          )}
        </ul>
      );

    default:
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
  }
}

export function TermsPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-[#101D3A]">
          الشروط والأحكام
        </h1>
        <div className="mt-2 h-[3px] w-7 rounded-full bg-[#EEA820]" />
      </div>

      <div className="space-y-8">
        {termsSections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="mb-3 text-sm font-bold text-[#101D3A]">
              {section.title}
            </h2>

            <div className="space-y-3 text-xs leading-7 text-[#444] sm:text-[13px]">
              {section.blocks.map((block, index) => (
                <Block key={index} block={block} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}