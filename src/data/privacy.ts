/** Describes the current behaviour of the site. Update together with the form. */
export const privacySections = [
  {
    title: 'Kto prowadzi tę stronę',
    text: [
      'FORMA Studio nie istnieje. To projekt koncepcyjny do portfolio, więc nie ma tu firmy, która zbierałaby dane klientów.',
    ],
  },
  {
    title: 'Co zbieramy',
    text: [
      'Strona nie ma kont, newslettera ani narzędzi do statystyk. Nie zapisuje plików cookie i nie wczytuje skryptów z innych serwisów.',
      'Krój pisma i zdjęcia pochodzą z tego samego serwera co strona.',
    ],
  },
  {
    title: 'Formularz konsultacji',
    text: [
      'Formularz nie jest jeszcze dostępny. Na tej stronie nie da się teraz wpisać ani wysłać żadnych danych.',
      'Zanim zacznie działać, opiszemy tutaj, co dzieje się z odpowiedziami.',
    ],
  },
  {
    title: 'Adres e-mail',
    text: [
      'Adres pracowni jest w domenie .example, zarezerwowanej dla przykładów. Wiadomość wysłana na ten adres nie dojdzie do nikogo.',
    ],
  },
  {
    title: 'Serwer',
    text: [
      'Firma, na której serwerach działa strona, może zapisywać dane techniczne połączeń, na przykład adres IP i godzinę. Służą do utrzymania i ochrony serwera. Nie łączymy ich z żadnymi innymi informacjami.',
    ],
  },
] as const;
