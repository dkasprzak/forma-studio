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
      'Formularz niczego nie wysyła. Odpowiedzi z kroków o projekcie, inwestycji i preferencjach zapisujemy w pamięci tej karty przeglądarki (sessionStorage), żeby nie zginęły po odświeżeniu strony. Znikną, gdy zamkniesz kartę albo wybierzesz „Wyczyść odpowiedzi” w podsumowaniu.',
      'Imienia i nazwiska, adresu e-mail i telefonu nie zapisujemy nawet tam. Są tylko w otwartym formularzu i znikają po odświeżeniu strony.',
      'Przycisk „Skopiuj podsumowanie” umieszcza w schowku wszystkie odpowiedzi, także dane kontaktowe.',
    ],
  },
  {
    title: 'Asystent inwestora',
    text: [
      'Asystent działa dopiero wtedy, gdy wybierzesz „Przygotuj brief”. Na nasz serwer trafiają wtedy odpowiedzi z trzech pierwszych kroków, bez kroku z danymi kontaktowymi. Serwer ich nie zapisuje.',
      'Jeśli model AI jest podłączony, serwer przekazuje te odpowiedzi firmie Anthropic, która udostępnia model Claude. Wcześniej usuwa z opisów adresy e-mail i numery telefonów. Innych danych osobowych nie rozpozna, więc nie wpisuj ich w opisach.',
      'W trybie demonstracyjnym brief powstaje na naszym serwerze i odpowiedzi nie trafiają do Anthropic. Przy każdym wyniku piszemy, w którym trybie powstał.',
      'Żeby ograniczyć liczbę zapytań, serwer trzyma w pamięci adres IP i godziny zapytań z ostatnich 10 minut. Starsze wpisy usuwa przy następnym zapytaniu.',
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
