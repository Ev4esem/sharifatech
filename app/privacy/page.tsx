import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { legal } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Политика конфиденциальности — Nafa IT",
  description:
    "Как Nafa IT (ИП Магомедов Рашид Шамилевич) обрабатывает персональные данные, отправленные через форму заявки на сайте.",
};

const UPDATED_AT = "3 декабря 2026 г.";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(124,123,255,0.2),transparent)]"
      />

      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-24">
        <Link
          href="/"
          className="text-sm text-muted transition-colors hover:text-foreground"
        >
          ← На главную
        </Link>

        <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
          Политика конфиденциальности
        </h1>
        <p className="mt-4 text-sm text-muted">Редакция от {UPDATED_AT}</p>

        <Section title="1. Кто обрабатывает данные">
          <p>
            Оператор персональных данных — {legal.entity} (ИНН {legal.inn},
            ОГРНИП {legal.ogrnip}), осуществляющий деятельность под
            торговым названием «{legal.brand}» (далее — «Оператор»).
          </p>
          <p>
            Адрес: {legal.address}. Почта для обращений:{" "}
            <a
              href={`mailto:${legal.email}`}
              className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
            >
              {legal.email}
            </a>
            .
          </p>
          <p>
            Политика составлена в соответствии с Федеральным законом
            от 27.07.2006 № 152-ФЗ «О персональных данных» и относится ко всем
            данным, которые Оператор получает через форму заявки на этом
            сайте.
          </p>
        </Section>

        <Section title="2. Какие данные мы получаем">
          <p>Через форму «Обсудим проект» вы можете передать:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>имя — чтобы знать, как к вам обращаться;</li>
            <li>номер телефона — чтобы связаться с вами по заявке;</li>
            <li>
              описание проекта — сведения о задаче, которые вы указали
              по своему усмотрению.
            </li>
          </ul>
          <p>
            Просим не указывать в описании проекта лишние персональные данные,
            в том числе данные третьих лиц, платёжные и паспортные данные.
          </p>
        </Section>

        <Section title="3. Зачем мы обрабатываем данные">
          <ul className="list-disc space-y-2 pl-5">
            <li>чтобы ответить на заявку и связаться с вами;</li>
            <li>
              чтобы оценить задачу и подготовить предложение по разработке;
            </li>
            <li>
              чтобы вести переписку по проекту, если вы решите начать работу.
            </li>
          </ul>
          <p>
            Мы не используем данные из формы для рекламных рассылок и не
            принимаем на их основе автоматизированных решений.
          </p>
        </Section>

        <Section title="4. Основание обработки">
          <p>
            Данные обрабатываются на основании вашего согласия, которое вы
            даёте, отправляя заявку, а также для подготовки и заключения
            договора по вашей инициативе.
          </p>
        </Section>

        <Section title="5. Как мы храним и защищаем данные">
          <p>
            Заявка передаётся Оператору по защищённому соединению и хранится
            в рабочей почте и рабочих каналах связи Оператора. Доступ к ней
            есть только у Оператора и лиц, которые непосредственно работают
            над вашим запросом.
          </p>
          <p>
            Мы не продаём и не передаём ваши данные третьим лицам, кроме
            случаев, предусмотренных законодательством Российской Федерации.
          </p>
          <p>
            Данные хранятся не дольше, чем это нужно для целей обработки:
            если сотрудничество не началось — не более одного года с момента
            получения заявки, после чего они удаляются.
          </p>
        </Section>

        <Section title="6. Ваши права">
          <p>Вы можете в любой момент:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>узнать, какие ваши данные есть у Оператора;</li>
            <li>попросить уточнить или удалить их;</li>
            <li>отозвать согласие на обработку.</li>
          </ul>
          <p>
            Для этого напишите на{" "}
            <a
              href={`mailto:${legal.email}`}
              className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
            >
              {legal.email}
            </a>
            . Мы ответим в течение 10 рабочих дней.
          </p>
        </Section>

        <Section title="7. Изменения политики">
          <p>
            Оператор может обновлять эту политику. Актуальная редакция всегда
            опубликована на этой странице, дата редакции указана в начале.
          </p>
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
